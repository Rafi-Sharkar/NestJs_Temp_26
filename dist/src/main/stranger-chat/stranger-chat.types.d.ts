import { GuestSessionSummary } from '../guest-session/guest-session.service';
export declare const ClientEvents: {
    readonly SESSION_RESUME: "session:resume";
    readonly MATCH_START: "match:start";
    readonly MATCH_CANCEL: "match:cancel";
    readonly CHAT_MESSAGE_SEND: "chat:message:send";
    readonly CHAT_TYPING: "chat:typing";
    readonly CHAT_LEAVE: "chat:leave";
    readonly CHAT_NEXT: "chat:next";
    readonly CHAT_REPORT: "chat:report";
    readonly CHAT_BLOCK: "chat:block";
};
export declare const ServerEvents: {
    readonly SESSION_READY: "session:ready";
    readonly MATCH_QUEUED: "match:queued";
    readonly MATCH_FOUND: "match:found";
    readonly MATCH_CANCELLED: "match:cancelled";
    readonly CHAT_MESSAGE_NEW: "chat:message:new";
    readonly CHAT_MESSAGE_ACCEPTED: "chat:message:accepted";
    readonly CHAT_TYPING: "chat:typing";
    readonly CHAT_PEER_LEFT: "chat:peer:left";
    readonly CHAT_ENDED: "chat:ended";
    readonly CHAT_ERROR: "chat:error";
    readonly PRESENCE_UPDATE: "presence:update";
};
export interface RedisRoomState {
    roomId: string;
    participants: [string, string];
    displayNames: Record<string, string>;
    language: string | null;
    createdAt: string;
}
export interface SocketSessionData {
    session: GuestSessionSummary;
}
