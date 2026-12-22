import { AbuseReportStatus, AdminRole, ModerationActionType } from "../../../../prisma/generated/client";
export declare class AdminLoginDto {
    email: string;
    password: string;
}
export declare class CreateAdminUserDto {
    email: string;
    password: string;
    role: AdminRole;
}
export declare class UpdateAdminUserDto {
    role?: AdminRole;
    isActive?: boolean;
}
export declare class ListReportsQueryDto {
    status?: AbuseReportStatus;
    cursor?: string;
    limit?: number;
}
export declare class UpdateReportStatusDto {
    status: AbuseReportStatus;
}
export declare class CreateModerationActionDto {
    targetSessionId: string;
    action: ModerationActionType;
    reason: string;
    durationHours?: number;
}
