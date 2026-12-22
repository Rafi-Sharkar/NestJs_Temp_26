"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GuestSessionStatus = exports.AdminRole = exports.ModerationActionType = exports.AbuseReportStatus = exports.AbuseReportReason = exports.ChatParticipantRole = exports.ChatRoomEndReason = exports.ChatRoomStatus = void 0;
exports.ChatRoomStatus = {
    ACTIVE: 'ACTIVE',
    ENDED: 'ENDED',
    EXPIRED: 'EXPIRED'
};
exports.ChatRoomEndReason = {
    PEER_LEFT: 'PEER_LEFT',
    NEXT: 'NEXT',
    TIMEOUT: 'TIMEOUT',
    DISCONNECT: 'DISCONNECT',
    BLOCKED: 'BLOCKED',
    REPORTED: 'REPORTED',
    SYSTEM: 'SYSTEM'
};
exports.ChatParticipantRole = {
    INITIATOR: 'INITIATOR',
    PEER: 'PEER'
};
exports.AbuseReportReason = {
    HARASSMENT: 'HARASSMENT',
    SPAM: 'SPAM',
    SEXUAL_CONTENT: 'SEXUAL_CONTENT',
    THREATS: 'THREATS',
    UNDERAGE_SAFETY: 'UNDERAGE_SAFETY',
    OTHER: 'OTHER'
};
exports.AbuseReportStatus = {
    OPEN: 'OPEN',
    REVIEWING: 'REVIEWING',
    ACTIONED: 'ACTIONED',
    DISMISSED: 'DISMISSED'
};
exports.ModerationActionType = {
    WARN: 'WARN',
    TEMP_BAN: 'TEMP_BAN',
    PERMANENT_BAN: 'PERMANENT_BAN',
    UNBAN: 'UNBAN'
};
exports.AdminRole = {
    SUPER_ADMIN: 'SUPER_ADMIN',
    OPERATIONS_ADMIN: 'OPERATIONS_ADMIN',
    MODERATOR: 'MODERATOR',
    SUPPORT: 'SUPPORT'
};
exports.GuestSessionStatus = {
    ACTIVE: 'ACTIVE',
    EXPIRED: 'EXPIRED',
    BANNED: 'BANNED',
    REVOKED: 'REVOKED'
};
//# sourceMappingURL=enums.js.map