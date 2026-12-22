import { RedisService } from '@/lib/redis/redis.service';
import { Injectable, Logger } from '@nestjs/common';
import * as os from 'os';

const PRESENCE_TTL_SECONDS = 120;
const MAX_SOCKETS_PER_SESSION = 5;

@Injectable()
export class PresenceService {
  private readonly logger = new Logger(PresenceService.name);
  private readonly instanceId = process.env.INSTANCE_ID || os.hostname();

  constructor(private readonly redis: RedisService) {}

  private sessionSocketsKey(sessionId: string): string {
    return `presence:session:${sessionId}`;
  }

  private socketKey(socketId: string): string {
    return `presence:socket:${socketId}`;
  }

  private onlineSessionsZsetKey(): string {
    return 'presence:online:sessions';
  }

  async registerSocket(
    sessionId: string,
    socketId: string,
  ): Promise<{ allowed: boolean; activeSockets: number }> {
    const client = this.redis.getClient();
    const sKey = this.sessionSocketsKey(sessionId);
    const currentCount = await client.scard(sKey);

    if (currentCount >= MAX_SOCKETS_PER_SESSION) {
      return { allowed: false, activeSockets: currentCount };
    }

    const now = Date.now();
    const pipeline = client.pipeline();
    pipeline.sadd(sKey, socketId);
    pipeline.expire(sKey, PRESENCE_TTL_SECONDS);
    pipeline.setex(
      this.socketKey(socketId),
      PRESENCE_TTL_SECONDS,
      JSON.stringify({ sessionId, instanceId: this.instanceId }),
    );
    pipeline.zadd(this.onlineSessionsZsetKey(), now, sessionId);
    await pipeline.exec();

    const activeSockets = await client.scard(sKey);
    return { allowed: true, activeSockets };
  }

  async heartbeat(sessionId: string, socketId: string): Promise<void> {
    const client = this.redis.getClient();
    const now = Date.now();
    const pipeline = client.pipeline();
    pipeline.expire(this.sessionSocketsKey(sessionId), PRESENCE_TTL_SECONDS);
    pipeline.expire(this.socketKey(socketId), PRESENCE_TTL_SECONDS);
    pipeline.zadd(this.onlineSessionsZsetKey(), now, sessionId);
    await pipeline.exec();
  }

  async unregisterSocket(
    socketId: string,
  ): Promise<{ sessionId: string | null; remainingSockets: number }> {
    const client = this.redis.getClient();
    const raw = await client.get(this.socketKey(socketId));
    await client.del(this.socketKey(socketId));

    if (!raw) {
      return { sessionId: null, remainingSockets: 0 };
    }

    let sessionId: string | null = null;
    try {
      const parsed = JSON.parse(raw) as { sessionId?: string };
      sessionId = parsed.sessionId ?? null;
    } catch {
      this.logger.warn(`Failed to parse presence payload for socket ${socketId}`);
    }

    if (!sessionId) {
      return { sessionId: null, remainingSockets: 0 };
    }

    const sKey = this.sessionSocketsKey(sessionId);
    await client.srem(sKey, socketId);
    const remainingSockets = await client.scard(sKey);

    if (remainingSockets === 0) {
      await client.zrem(this.onlineSessionsZsetKey(), sessionId);
    }

    return { sessionId, remainingSockets };
  }

  async getSessionSocketIds(sessionId: string): Promise<string[]> {
    return this.redis.getClient().smembers(this.sessionSocketsKey(sessionId));
  }

  async isSessionOnline(sessionId: string): Promise<boolean> {
    const count = await this.redis
      .getClient()
      .scard(this.sessionSocketsKey(sessionId));
    return count > 0;
  }

  async getApproximateOnlineCount(): Promise<number> {
    const client = this.redis.getClient();
    const cutoff = Date.now() - PRESENCE_TTL_SECONDS * 1000;
    // Prune stale heartbeats before counting
    await client.zremrangebyscore(this.onlineSessionsZsetKey(), '-inf', cutoff);
    return client.zcard(this.onlineSessionsZsetKey());
  }
}
