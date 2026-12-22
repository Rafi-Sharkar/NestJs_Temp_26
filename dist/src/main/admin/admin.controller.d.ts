import { AdminRole } from "../../../prisma/generated/client";
import { Request, Response } from 'express';
import { AdminAuditService } from './admin-audit.service';
import { AdminAuthService } from './admin-auth.service';
import { AdminModerationService } from './admin-moderation.service';
import { AdminLoginDto, CreateAdminUserDto, CreateModerationActionDto, ListReportsQueryDto, UpdateAdminUserDto, UpdateReportStatusDto } from './dto/admin.dto';
import { AuthenticatedAdmin } from './guards/admin-auth.guard';
type AdminRequest = Request & {
    admin: AuthenticatedAdmin;
};
export declare class AdminController {
    private readonly authService;
    private readonly moderationService;
    private readonly auditService;
    constructor(authService: AdminAuthService, moderationService: AdminModerationService, auditService: AdminAuditService);
    login(dto: AdminLoginDto, res: Response): Promise<{
        accessToken: string;
        admin: {
            id: string;
            email: string;
            role: AdminRole;
            mfaEnabled: boolean;
        };
    }>;
    logout(req: AdminRequest, res: Response): Promise<{
        loggedOut: boolean;
    }>;
    me(req: AdminRequest): {
        admin: AuthenticatedAdmin;
    };
    listAdminUsers(): Promise<{
        id: string;
        createdAt: Date;
        isActive: boolean;
        email: string;
        role: AdminRole;
        mfaEnabled: boolean;
        lastLoginAt: Date | null;
    }[]>;
    createAdminUser(req: AdminRequest, dto: CreateAdminUserDto): Promise<{
        id: string;
        createdAt: Date;
        isActive: boolean;
        email: string;
        role: AdminRole;
    }>;
    updateAdminUser(req: AdminRequest, id: string, dto: UpdateAdminUserDto): Promise<{
        id: string;
        updatedAt: Date;
        isActive: boolean;
        email: string;
        role: AdminRole;
    }>;
    listReports(query: ListReportsQueryDto): Promise<{
        data: ({
            reporterSession: {
                id: string;
                status: import("@prisma").GuestSessionStatus;
                displayName: string;
            } | null;
            reportedSession: {
                id: string;
                status: import("@prisma").GuestSessionStatus;
                displayName: string;
            } | null;
        } & {
            description: string | null;
            id: string;
            status: import("@prisma").AbuseReportStatus;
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
    getReport(id: string): Promise<{
        reporterSession: {
            id: string;
            status: import("@prisma").GuestSessionStatus;
            displayName: string;
        } | null;
        reportedSession: {
            id: string;
            status: import("@prisma").GuestSessionStatus;
            displayName: string;
        } | null;
        reviewedByAdmin: {
            id: string;
            email: string;
            role: AdminRole;
        } | null;
    } & {
        description: string | null;
        id: string;
        status: import("@prisma").AbuseReportStatus;
        createdAt: Date;
        roomId: string | null;
        reason: import("@prisma").AbuseReportReason;
        reviewedAt: Date | null;
        reporterSessionId: string | null;
        reportedSessionId: string | null;
        reviewedByAdminId: string | null;
    }>;
    updateReport(req: AdminRequest, id: string, dto: UpdateReportStatusDto): Promise<{
        description: string | null;
        id: string;
        status: import("@prisma").AbuseReportStatus;
        createdAt: Date;
        roomId: string | null;
        reason: import("@prisma").AbuseReportReason;
        reviewedAt: Date | null;
        reporterSessionId: string | null;
        reportedSessionId: string | null;
        reviewedByAdminId: string | null;
    }>;
    listSessions(limit?: string, cursor?: string): Promise<{
        data: {
            preferredLanguage: string | null;
            countryCode: string | null;
            id: string;
            status: import("@prisma").GuestSessionStatus;
            displayName: string;
            lastSeenAt: Date;
            expiresAt: Date;
            createdAt: Date;
        }[];
        nextCursor: string | null;
    }>;
    listModerationActions(limit?: string, cursor?: string): Promise<{
        data: ({
            admin: {
                id: string;
                email: string;
                role: AdminRole;
            };
            targetSession: {
                id: string;
                status: import("@prisma").GuestSessionStatus;
                displayName: string;
            } | null;
        } & {
            id: string;
            expiresAt: Date | null;
            createdAt: Date;
            reason: string;
            action: import("@prisma").ModerationActionType;
            adminId: string;
            targetSessionId: string | null;
        })[];
        nextCursor: string | null;
    }>;
    applyModerationAction(req: AdminRequest, dto: CreateModerationActionDto): Promise<{
        id: string;
        expiresAt: Date | null;
        createdAt: Date;
        reason: string;
        action: import("@prisma").ModerationActionType;
        adminId: string;
        targetSessionId: string | null;
    }>;
    listAuditLogs(limit?: string, cursor?: string): Promise<{
        data: ({
            admin: {
                id: string;
                email: string;
                role: AdminRole;
            };
        } & {
            id: string;
            metadata: import("@prisma/client/runtime/client").JsonValue | null;
            createdAt: Date;
            action: string;
            targetType: string;
            targetId: string | null;
            adminId: string;
        })[];
        nextCursor: string | null;
    }>;
    getOverview(): Promise<{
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
export {};
