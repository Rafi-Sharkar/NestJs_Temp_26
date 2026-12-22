export declare const ChatRoomStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly ENDED: "ENDED";
    readonly EXPIRED: "EXPIRED";
};
export type ChatRoomStatus = (typeof ChatRoomStatus)[keyof typeof ChatRoomStatus];
export declare const ChatRoomEndReason: {
    readonly PEER_LEFT: "PEER_LEFT";
    readonly NEXT: "NEXT";
    readonly TIMEOUT: "TIMEOUT";
    readonly DISCONNECT: "DISCONNECT";
    readonly BLOCKED: "BLOCKED";
    readonly REPORTED: "REPORTED";
    readonly SYSTEM: "SYSTEM";
};
export type ChatRoomEndReason = (typeof ChatRoomEndReason)[keyof typeof ChatRoomEndReason];
export declare const ChatParticipantRole: {
    readonly INITIATOR: "INITIATOR";
    readonly PEER: "PEER";
};
export type ChatParticipantRole = (typeof ChatParticipantRole)[keyof typeof ChatParticipantRole];
export declare const AbuseReportReason: {
    readonly HARASSMENT: "HARASSMENT";
    readonly SPAM: "SPAM";
    readonly SEXUAL_CONTENT: "SEXUAL_CONTENT";
    readonly THREATS: "THREATS";
    readonly UNDERAGE_SAFETY: "UNDERAGE_SAFETY";
    readonly OTHER: "OTHER";
};
export type AbuseReportReason = (typeof AbuseReportReason)[keyof typeof AbuseReportReason];
export declare const AbuseReportStatus: {
    readonly OPEN: "OPEN";
    readonly REVIEWING: "REVIEWING";
    readonly ACTIONED: "ACTIONED";
    readonly DISMISSED: "DISMISSED";
};
export type AbuseReportStatus = (typeof AbuseReportStatus)[keyof typeof AbuseReportStatus];
export declare const ModerationActionType: {
    readonly WARN: "WARN";
    readonly TEMP_BAN: "TEMP_BAN";
    readonly PERMANENT_BAN: "PERMANENT_BAN";
    readonly UNBAN: "UNBAN";
};
export type ModerationActionType = (typeof ModerationActionType)[keyof typeof ModerationActionType];
export declare const AdminRole: {
    readonly SUPER_ADMIN: "SUPER_ADMIN";
    readonly OPERATIONS_ADMIN: "OPERATIONS_ADMIN";
    readonly MODERATOR: "MODERATOR";
    readonly SUPPORT: "SUPPORT";
};
export type AdminRole = (typeof AdminRole)[keyof typeof AdminRole];
export declare const GuestSessionStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly EXPIRED: "EXPIRED";
    readonly BANNED: "BANNED";
    readonly REVOKED: "REVOKED";
};
export type GuestSessionStatus = (typeof GuestSessionStatus)[keyof typeof GuestSessionStatus];
