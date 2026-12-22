import { RedisService } from "../../lib/redis/redis.service";
import { RedisRoomState } from './stranger-chat.types';
export type EnqueueMatchResult = {
    status: 'ALREADY_IN_ROOM';
    roomId: string;
} | {
    status: 'QUEUED';
    queueKey: string;
} | {
    status: 'MATCHED';
    roomId: string;
    peerSessionId: string;
};
export declare class MatchingService {
    private readonly redis;
    private readonly queuedSetKey;
    constructor(redis: RedisService);
    private getQueueKey;
    private roomKey;
    private sessionRoomKey;
    enqueueOrMatch(sessionId: string, sessionDisplayName: string, peerNameResolver: (peerSessionId: string) => Promise<string>, preferredLanguage?: string | null): Promise<EnqueueMatchResult>;
    cancelMatch(sessionId: string, preferredLanguage?: string | null): Promise<boolean>;
    getSessionRoomId(sessionId: string): Promise<string | null>;
    getRoom(roomId: string): Promise<RedisRoomState | null>;
    verifyRoomMembership(roomId: string, sessionId: string): Promise<{
        room: RedisRoomState;
        peerSessionId: string;
    } | null>;
    endRoom(roomId: string, sessionId: string): Promise<{
        room: RedisRoomState;
        peerSessionId: string;
    } | null>;
    blockPeer(sessionId: string, peerSessionId: string): Promise<void>;
    isDuplicateMessage(sessionId: string, clientMessageId: string): Promise<boolean>;
    checkRateLimit(sessionId: string, action: string, limit: number, windowSeconds: number): Promise<boolean>;
    getQueueSize(language?: string | null): Promise<number>;
}
