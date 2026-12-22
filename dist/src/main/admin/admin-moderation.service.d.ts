import { PrismaService } from "../../lib/prisma/prisma.service";
import { AbuseReportStatus, GuestSessionStatus, ModerationActionType } from "../../../prisma/generated/client";
import { GuestSessionService } from '../guest-session/guest-session.service';
import { PresenceService } from '../guest-session/presence.service';
import { MatchingService } from '../stranger-chat/matching.service';
import { StrangerChatGateway } from '../stranger-chat/stranger-chat.gateway';
import { AdminAuditService } from './admin-audit.service';
import { CreateModerationActionDto, ListReportsQueryDto, UpdateReportStatusDto } from './dto/admin.dto';
export declare class AdminModerationService {
    private readonly prisma;
    private readonly auditService;
    private readonly guestSessionService;
    private readonly presenceService;
    private readonly matchingService;
    private readonly chatGateway;
    constructor(prisma: PrismaService, auditService: AdminAuditService, guestSessionService: GuestSessionService, presenceService: PresenceService, matchingService: MatchingService, chatGateway: StrangerChatGateway);
    listReports(query: ListReportsQueryDto): Promise<{
        data: ({
            reporterSession: {
                id: string;
                status: GuestSessionStatus;
                displayName: string;
            } | null;
            reportedSession: {
                id: string;
                status: GuestSessionStatus;
                displayName: string;
            } | null;
        } & {
            description: string | null;
            id: string;
            status: AbuseReportStatus;
            createdAt: Date;
            roomId: string | null;
            reason: import("@prisma").AbuseReportReason;
            reviewedAt: Date | null;
            reporterSessionId: string | null;
            reportedSessionId: string | null;
            reviewedByAdminId: string | null;
        })[];
        nextCursor: string | null;
    }>;
    getReportById(id: string): Promise<{
        reporterSession: {
            id: string;
            status: GuestSessionStatus;
            displayName: string;
        } | null;
        reportedSession: {
            id: string;
            status: GuestSessionStatus;
            displayName: string;
        } | null;
        reviewedByAdmin: {
            id: string;
            email: string;
            role: import("@prisma").AdminRole;
        } | null;
    } & {
        description: string | null;
        id: string;
        status: AbuseReportStatus;
        createdAt: Date;
        roomId: string | null;
        reason: import("@prisma").AbuseReportReason;
        reviewedAt: Date | null;
        reporterSessionId: string | null;
        reportedSessionId: string | null;
        reviewedByAdminId: string | null;
    }>;
    updateReportStatus(adminId: string, reportId: string, dto: UpdateReportStatusDto): Promise<{
        description: string | null;
        id: string;
        status: AbuseReportStatus;
        createdAt: Date;
        roomId: string | null;
        reason: import("@prisma").AbuseReportReason;
        reviewedAt: Date | null;
        reporterSessionId: string | null;
        reportedSessionId: string | null;
        reviewedByAdminId: string | null;
    }>;
    listGuestSessions(limit?: number, cursor?: string): Promise<{
        data: {
            preferredLanguage: string | null;
            countryCode: string | null;
            id: string;
            status: GuestSessionStatus;
            displayName: string;
            lastSeenAt: Date;
            expiresAt: Date;
            createdAt: Date;
        }[];
        nextCursor: string | null;
    }>;
    listModerationActions(limit?: number, cursor?: string): Promise<{
        data: ({
            admin: {
                id: string;
                email: string;
                role: import("@prisma").AdminRole;
            };
            targetSession: {
                id: string;
                status: GuestSessionStatus;
                displayName: string;
            } | null;
        } & {
            id: string;
            expiresAt: Date | null;
            createdAt: Date;
            reason: string;
            action: ModerationActionType;
            adminId: string;
            targetSessionId: string | null;
        })[];
        nextCursor: string | null;
    }>;
    applyModerationAction(adminId: string, dto: CreateModerationActionDto): Promise<{
        id: string;
        expiresAt: Date | null;
        createdAt: Date;
        reason: string;
        action: ModerationActionType;
        adminId: string;
        targetSessionId: string | null;
    }>;
    getOverviewMetrics(): Promise<{
        liveEstimates: {
            onlineGuestSessionsApprox: number;
            globalMatchQueueSize: number;
        };
        durableCounts: {
            openAbuseReports: number;
            activeGuestSessions: number;
            bannedGuestSessions: number;
        };
        timestamp: string;
    }>;
}
