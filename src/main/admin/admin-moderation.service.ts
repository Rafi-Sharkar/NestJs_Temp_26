import { PrismaService } from '@/lib/prisma/prisma.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import {
  AbuseReportStatus,
  GuestSessionStatus,
  ModerationActionType,
} from '@prisma';
import { GuestSessionService } from '../guest-session/guest-session.service';
import { PresenceService } from '../guest-session/presence.service';
import { MatchingService } from '../stranger-chat/matching.service';
import { StrangerChatGateway } from '../stranger-chat/stranger-chat.gateway';
import { AdminAuditService } from './admin-audit.service';
import {
  CreateModerationActionDto,
  ListReportsQueryDto,
  UpdateReportStatusDto,
} from './dto/admin.dto';

@Injectable()
export class AdminModerationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AdminAuditService,
    private readonly guestSessionService: GuestSessionService,
    private readonly presenceService: PresenceService,
    private readonly matchingService: MatchingService,
    private readonly chatGateway: StrangerChatGateway,
  ) {}

  async listReports(query: ListReportsQueryDto) {
    const limit = query.limit ?? 20;
    const items = await this.prisma.client.abuseReport.findMany({
      where: query.status ? { status: query.status } : undefined,
      take: limit + 1,
      ...(query.cursor ? { skip: 1, cursor: { id: query.cursor } } : {}),
      orderBy: { createdAt: 'desc' },
      include: {
        reporterSession: {
          select: { id: true, displayName: true, status: true },
        },
        reportedSession: {
          select: { id: true, displayName: true, status: true },
        },
      },
    });

    const hasMore = items.length > limit;
    const data = hasMore ? items.slice(0, limit) : items;
    const nextCursor = hasMore ? data[data.length - 1]?.id : null;

    return { data, nextCursor };
  }

  async getReportById(id: string) {
    const report = await this.prisma.client.abuseReport.findUnique({
      where: { id },
      include: {
        reporterSession: {
          select: { id: true, displayName: true, status: true },
        },
        reportedSession: {
          select: { id: true, displayName: true, status: true },
        },
        reviewedByAdmin: {
          select: { id: true, email: true, role: true },
        },
      },
    });

    if (!report) {
      throw new NotFoundException('Abuse report not found');
    }
    return report;
  }

  async updateReportStatus(
    adminId: string,
    reportId: string,
    dto: UpdateReportStatusDto,
  ) {
    const existing = await this.prisma.client.abuseReport.findUnique({
      where: { id: reportId },
      select: { id: true },
    });

    if (!existing) {
      throw new NotFoundException('Abuse report not found');
    }

    const updated = await this.prisma.client.abuseReport.update({
      where: { id: reportId },
      data: {
        status: dto.status,
        reviewedByAdminId: adminId,
        reviewedAt: new Date(),
      },
    });

    await this.auditService.log({
      adminId,
      action: 'REPORT_STATUS_UPDATED',
      targetType: 'AbuseReport',
      targetId: reportId,
      metadata: { status: dto.status },
    });

    return updated;
  }

  async listGuestSessions(limit = 50, cursor?: string) {
    const items = await this.prisma.client.guestSession.findMany({
      take: limit + 1,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        displayName: true,
        status: true,
        countryCode: true,
        preferredLanguage: true,
        lastSeenAt: true,
        expiresAt: true,
        createdAt: true,
      },
    });

    const hasMore = items.length > limit;
    const data = hasMore ? items.slice(0, limit) : items;
    const nextCursor = hasMore ? data[data.length - 1]?.id : null;

    return { data, nextCursor };
  }

  async listModerationActions(limit = 50, cursor?: string) {
    const items = await this.prisma.client.moderationAction.findMany({
      take: limit + 1,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      orderBy: { createdAt: 'desc' },
      include: {
        admin: { select: { id: true, email: true, role: true } },
        targetSession: {
          select: { id: true, displayName: true, status: true },
        },
      },
    });

    const hasMore = items.length > limit;
    const data = hasMore ? items.slice(0, limit) : items;
    const nextCursor = hasMore ? data[data.length - 1]?.id : null;

    return { data, nextCursor };
  }

  async applyModerationAction(adminId: string, dto: CreateModerationActionDto) {
    const target = await this.prisma.client.guestSession.findUnique({
      where: { id: dto.targetSessionId },
      select: { id: true, status: true },
    });

    if (!target) {
      throw new NotFoundException('Target guest session not found');
    }

    const expiresAt =
      dto.action === ModerationActionType.TEMP_BAN
        ? new Date(Date.now() + (dto.durationHours ?? 24) * 3600 * 1000)
        : null;

    const actionRecord = await this.prisma.client.$transaction(async (tx) => {
      const created = await tx.moderationAction.create({
        data: {
          targetSessionId: dto.targetSessionId,
          adminId,
          action: dto.action,
          reason: dto.reason,
          expiresAt,
        },
      });

      if (
        dto.action === ModerationActionType.TEMP_BAN ||
        dto.action === ModerationActionType.PERMANENT_BAN
      ) {
        await tx.guestSession.update({
          where: { id: dto.targetSessionId },
          data: { status: GuestSessionStatus.BANNED },
        });
      } else if (dto.action === ModerationActionType.UNBAN) {
        await tx.guestSession.update({
          where: { id: dto.targetSessionId },
          data: { status: GuestSessionStatus.ACTIVE },
        });
      }

      return created;
    });

    await this.guestSessionService.invalidateSessionAuthCache(
      dto.targetSessionId,
    );

    if (
      dto.action === ModerationActionType.TEMP_BAN ||
      dto.action === ModerationActionType.PERMANENT_BAN
    ) {
      await this.chatGateway.disconnectSession(
        dto.targetSessionId,
        'Your session has been restricted due to a policy violation.',
      );
    }

    await this.auditService.log({
      adminId,
      action: `MODERATION_${dto.action}`,
      targetType: 'GuestSession',
      targetId: dto.targetSessionId,
      metadata: {
        reason: dto.reason,
        expiresAt: expiresAt?.toISOString() ?? null,
      },
    });

    return actionRecord;
  }

  async getOverviewMetrics() {
    const [
      onlineSessionsApprox,
      globalQueueSize,
      openReportsCount,
      activeGuestSessionsCount,
      bannedGuestSessionsCount,
    ] = await Promise.all([
      this.presenceService.getApproximateOnlineCount(),
      this.matchingService.getQueueSize(null),
      this.prisma.client.abuseReport.count({
        where: { status: AbuseReportStatus.OPEN },
      }),
      this.prisma.client.guestSession.count({
        where: {
          status: GuestSessionStatus.ACTIVE,
          expiresAt: { gt: new Date() },
        },
      }),
      this.prisma.client.guestSession.count({
        where: { status: GuestSessionStatus.BANNED },
      }),
    ]);

    return {
      liveEstimates: {
        onlineGuestSessionsApprox: onlineSessionsApprox,
        globalMatchQueueSize: globalQueueSize,
      },
      durableCounts: {
        openAbuseReports: openReportsCount,
        activeGuestSessions: activeGuestSessionsCount,
        bannedGuestSessions: bannedGuestSessionsCount,
      },
      timestamp: new Date().toISOString(),
    };
  }
}
