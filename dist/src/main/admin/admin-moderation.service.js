"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminModerationService = void 0;
const prisma_service_1 = require("../../lib/prisma/prisma.service");
const common_1 = require("@nestjs/common");
const _prisma_1 = require("../../../prisma/generated/client");
const guest_session_service_1 = require("../guest-session/guest-session.service");
const presence_service_1 = require("../guest-session/presence.service");
const matching_service_1 = require("../stranger-chat/matching.service");
const stranger_chat_gateway_1 = require("../stranger-chat/stranger-chat.gateway");
const admin_audit_service_1 = require("./admin-audit.service");
let AdminModerationService = class AdminModerationService {
    prisma;
    auditService;
    guestSessionService;
    presenceService;
    matchingService;
    chatGateway;
    constructor(prisma, auditService, guestSessionService, presenceService, matchingService, chatGateway) {
        this.prisma = prisma;
        this.auditService = auditService;
        this.guestSessionService = guestSessionService;
        this.presenceService = presenceService;
        this.matchingService = matchingService;
        this.chatGateway = chatGateway;
    }
    async listReports(query) {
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
    async getReportById(id) {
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
            throw new common_1.NotFoundException('Abuse report not found');
        }
        return report;
    }
    async updateReportStatus(adminId, reportId, dto) {
        const existing = await this.prisma.client.abuseReport.findUnique({
            where: { id: reportId },
            select: { id: true },
        });
        if (!existing) {
            throw new common_1.NotFoundException('Abuse report not found');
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
    async listGuestSessions(limit = 50, cursor) {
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
    async listModerationActions(limit = 50, cursor) {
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
    async applyModerationAction(adminId, dto) {
        const target = await this.prisma.client.guestSession.findUnique({
            where: { id: dto.targetSessionId },
            select: { id: true, status: true },
        });
        if (!target) {
            throw new common_1.NotFoundException('Target guest session not found');
        }
        const expiresAt = dto.action === _prisma_1.ModerationActionType.TEMP_BAN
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
            if (dto.action === _prisma_1.ModerationActionType.TEMP_BAN ||
                dto.action === _prisma_1.ModerationActionType.PERMANENT_BAN) {
                await tx.guestSession.update({
                    where: { id: dto.targetSessionId },
                    data: { status: _prisma_1.GuestSessionStatus.BANNED },
                });
            }
            else if (dto.action === _prisma_1.ModerationActionType.UNBAN) {
                await tx.guestSession.update({
                    where: { id: dto.targetSessionId },
                    data: { status: _prisma_1.GuestSessionStatus.ACTIVE },
                });
            }
            return created;
        });
        await this.guestSessionService.invalidateSessionAuthCache(dto.targetSessionId);
        if (dto.action === _prisma_1.ModerationActionType.TEMP_BAN ||
            dto.action === _prisma_1.ModerationActionType.PERMANENT_BAN) {
            await this.chatGateway.disconnectSession(dto.targetSessionId, 'Your session has been restricted due to a policy violation.');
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
        const [onlineSessionsApprox, globalQueueSize, openReportsCount, activeGuestSessionsCount, bannedGuestSessionsCount,] = await Promise.all([
            this.presenceService.getApproximateOnlineCount(),
            this.matchingService.getQueueSize(null),
            this.prisma.client.abuseReport.count({
                where: { status: _prisma_1.AbuseReportStatus.OPEN },
            }),
            this.prisma.client.guestSession.count({
                where: {
                    status: _prisma_1.GuestSessionStatus.ACTIVE,
                    expiresAt: { gt: new Date() },
                },
            }),
            this.prisma.client.guestSession.count({
                where: { status: _prisma_1.GuestSessionStatus.BANNED },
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
};
exports.AdminModerationService = AdminModerationService;
exports.AdminModerationService = AdminModerationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        admin_audit_service_1.AdminAuditService,
        guest_session_service_1.GuestSessionService,
        presence_service_1.PresenceService,
        matching_service_1.MatchingService,
        stranger_chat_gateway_1.StrangerChatGateway])
], AdminModerationService);
//# sourceMappingURL=admin-moderation.service.js.map