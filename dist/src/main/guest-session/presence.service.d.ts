import { RedisService } from "../../lib/redis/redis.service";
export declare class PresenceService {
    private readonly redis;
    private readonly logger;
    private readonly instanceId;
    constructor(redis: RedisService);
    private sessionSocketsKey;
    private socketKey;
    private onlineSessionsZsetKey;
    registerSocket(sessionId: string, socketId: string): Promise<{
        allowed: boolean;
        activeSockets: number;
    }>;
    heartbeat(sessionId: string, socketId: string): Promise<void>;
    unregisterSocket(socketId: string): Promise<{
        sessionId: string | null;
        remainingSockets: number;
    }>;
    getSessionSocketIds(sessionId: string): Promise<string[]>;
    isSessionOnline(sessionId: string): Promise<boolean>;
    getApproximateOnlineCount(): Promise<number>;
}
