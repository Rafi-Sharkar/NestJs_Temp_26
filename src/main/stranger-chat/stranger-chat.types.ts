import { GuestSessionSummary } from '../guest-session/guest-session.service';

export const ClientEvents = {
  SESSION_RESUME: 'session:resume',
  MATCH_START: 'match:start',
  MATCH_CANCEL: 'match:cancel',
  CHAT_MESSAGE_SEND: 'chat:message:send',
  CHAT_TYPING: 'chat:typing',
  CHAT_LEAVE: 'chat:leave',
  CHAT_NEXT: 'chat:next',
  CHAT_REPORT: 'chat:report',
  CHAT_BLOCK: 'chat:block',
} as const;

export const ServerEvents = {
  SESSION_READY: 'session:ready',
  MATCH_QUEUED: 'match:queued',
  MATCH_FOUND: 'match:found',
  MATCH_CANCELLED: 'match:cancelled',
  CHAT_MESSAGE_NEW: 'chat:message:new',
  CHAT_MESSAGE_ACCEPTED: 'chat:message:accepted',
  CHAT_TYPING: 'chat:typing',
  CHAT_PEER_LEFT: 'chat:peer:left',
  CHAT_ENDED: 'chat:ended',
  CHAT_ERROR: 'chat:error',
  PRESENCE_UPDATE: 'presence:update',
} as const;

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
