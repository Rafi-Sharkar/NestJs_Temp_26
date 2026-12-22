import { RedisService } from '@/lib/redis/redis.service';
import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';
import { RedisRoomState } from './stranger-chat.types';

const ROOM_TTL_SECONDS = 7200; // 2 hours
const BLOCK_TTL_SECONDS = 86400; // 24 hours
const COOLDOWN_TTL_SECONDS = 60; // 1 minute
const DEDUP_TTL_SECONDS = 60;

const ATOMIC_MATCH_LUA = `
local queueKey = KEYS[1]
local queuedSetKey = KEYS[2]
local sessionId = ARGV[1]
local newRoomId = ARGV[2]
local roomTtl = tonumber(ARGV[3])
local cooldownTtl = tonumber(ARGV[4])

local existingRoom = redis.call('GET', 'chat:session-room:' .. sessionId)
if existingRoom then
  return {'ALREADY_IN_ROOM', existingRoom}
end

local skipped = {}
local matchedCandidate = nil

for i = 1, 25 do
  local candidate = redis.call('LPOP', queueKey)
  if not candidate then
    break
  end

  if candidate ~= sessionId then
    local candidateOnline = redis.call('SCARD', 'presence:session:' .. candidate)
    local candidateRoom = redis.call('GET', 'chat:session-room:' .. candidate)
    local isQueued = redis.call('SISMEMBER', queuedSetKey, candidate)

    if candidateOnline > 0 and not candidateRoom and isQueued == 1 then
      local blockedA = redis.call('EXISTS', 'block:' .. sessionId .. ':' .. candidate)
      local blockedB = redis.call('EXISTS', 'block:' .. candidate .. ':' .. sessionId)

      local minId = sessionId
      local maxId = candidate
      if candidate < sessionId then
        minId = candidate
        maxId = sessionId
      end
      local inCooldown = redis.call('EXISTS', 'cooldown:' .. minId .. ':' .. maxId)

      if blockedA == 0 and blockedB == 0 and inCooldown == 0 then
        matchedCandidate = candidate
        break
      else
        table.insert(skipped, candidate)
      end
    else
      redis.call('SREM', queuedSetKey, candidate)
    end
  end
end

-- Restore skipped valid candidates in original FIFO order
for i = #skipped, 1, -1 do
  redis.call('LPUSH', queueKey, skipped[i])
end

if matchedCandidate then
  redis.call('SREM', queuedSetKey, sessionId)
  redis.call('SREM', queuedSetKey, matchedCandidate)
  redis.call('SET', 'chat:session-room:' .. sessionId, newRoomId, 'EX', roomTtl)
  redis.call('SET', 'chat:session-room:' .. matchedCandidate, newRoomId, 'EX', roomTtl)

  local minId = sessionId
  local maxId = matchedCandidate
  if matchedCandidate < sessionId then
    minId = matchedCandidate
    maxId = sessionId
  end
  redis.call('SET', 'cooldown:' .. minId .. ':' .. maxId, '1', 'EX', cooldownTtl)

  return {'MATCHED', matchedCandidate}
end

-- No candidate found: enqueue caller if not already queued
if redis.call('SISMEMBER', queuedSetKey, sessionId) == 0 then
  redis.call('SADD', queuedSetKey, sessionId)
  redis.call('RPUSH', queueKey, sessionId)
end

return {'QUEUED', ''}
`;

export type EnqueueMatchResult =
  | { status: 'ALREADY_IN_ROOM'; roomId: string }
  | { status: 'QUEUED'; queueKey: string }
  | { status: 'MATCHED'; roomId: string; peerSessionId: string };

@Injectable()
export class MatchingService {
  private readonly queuedSetKey = 'match:queued:sessions';

  constructor(private readonly redis: RedisService) {}

  private getQueueKey(language?: string | null): string {
    const normalized = language?.trim().toLowerCase();
    return normalized ? `match:queue:lang:${normalized}` : 'match:queue:global';
  }

  private roomKey(roomId: string): string {
    return `chat:room:${roomId}`;
  }

  private sessionRoomKey(sessionId: string): string {
    return `chat:session-room:${sessionId}`;
  }

  async enqueueOrMatch(
    sessionId: string,
    sessionDisplayName: string,
    peerNameResolver: (peerSessionId: string) => Promise<string>,
    preferredLanguage?: string | null,
  ): Promise<EnqueueMatchResult> {
    const client = this.redis.getClient();
    const queueKey = this.getQueueKey(preferredLanguage);
    const candidateRoomId = crypto.randomUUID();

    // Try language-specific queue first; if none and language is set, fallback to global queue
    const result = (await client.eval(
      ATOMIC_MATCH_LUA,
      2,
      queueKey,
      this.queuedSetKey,
      sessionId,
      candidateRoomId,
      ROOM_TTL_SECONDS,
      COOLDOWN_TTL_SECONDS,
    )) as [string, string];

    const [outcome, value] = result;

    if (outcome === 'ALREADY_IN_ROOM') {
      return { status: 'ALREADY_IN_ROOM', roomId: value };
    }

    if (outcome === 'MATCHED') {
      const peerSessionId = value;
      const peerDisplayName = await peerNameResolver(peerSessionId);
      const roomState: RedisRoomState = {
        roomId: candidateRoomId,
        participants: [sessionId, peerSessionId],
        displayNames: {
          [sessionId]: sessionDisplayName,
          [peerSessionId]: peerDisplayName,
        },
        language: preferredLanguage?.trim().toLowerCase() ?? null,
        createdAt: new Date().toISOString(),
      };

      await this.redis.setJson(
        this.roomKey(candidateRoomId),
        roomState,
        ROOM_TTL_SECONDS,
      );

      return {
        status: 'MATCHED',
        roomId: candidateRoomId,
        peerSessionId,
      };
    }

    return { status: 'QUEUED', queueKey };
  }

  async cancelMatch(
    sessionId: string,
    preferredLanguage?: string | null,
  ): Promise<boolean> {
    const client = this.redis.getClient();
    const removed = await client.srem(this.queuedSetKey, sessionId);
    const queueKey = this.getQueueKey(preferredLanguage);
    await client.lrem(queueKey, 0, sessionId);
    if (queueKey !== 'match:queue:global') {
      await client.lrem('match:queue:global', 0, sessionId);
    }
    return removed > 0;
  }

  async getSessionRoomId(sessionId: string): Promise<string | null> {
    return this.redis.get(this.sessionRoomKey(sessionId));
  }

  async getRoom(roomId: string): Promise<RedisRoomState | null> {
    return this.redis.getJson<RedisRoomState>(this.roomKey(roomId));
  }

  async verifyRoomMembership(
    roomId: string,
    sessionId: string,
  ): Promise<{ room: RedisRoomState; peerSessionId: string } | null> {
    const [activeRoomId, room] = await Promise.all([
      this.getSessionRoomId(sessionId),
      this.getRoom(roomId),
    ]);

    if (!room || activeRoomId !== roomId) {
      return null;
    }

    const peerSessionId = room.participants.find((id) => id !== sessionId);
    if (!peerSessionId || !room.participants.includes(sessionId)) {
      return null;
    }

    return { room, peerSessionId };
  }

  async endRoom(
    roomId: string,
    sessionId: string,
  ): Promise<{ room: RedisRoomState; peerSessionId: string } | null> {
    const verified = await this.verifyRoomMembership(roomId, sessionId);
    if (!verified) {
      return null;
    }

    const { room, peerSessionId } = verified;
    await this.redis.deleteMany([
      this.roomKey(roomId),
      this.sessionRoomKey(sessionId),
      this.sessionRoomKey(peerSessionId),
    ]);

    return { room, peerSessionId };
  }

  async blockPeer(sessionId: string, peerSessionId: string): Promise<void> {
    await this.redis.set(
      `block:${sessionId}:${peerSessionId}`,
      '1',
      BLOCK_TTL_SECONDS,
    );
  }

  async isDuplicateMessage(
    sessionId: string,
    clientMessageId: string,
  ): Promise<boolean> {
    const result = await this.redis
      .getClient()
      .set(
        `chat:dedup:${sessionId}:${clientMessageId}`,
        '1',
        'EX',
        DEDUP_TTL_SECONDS,
        'NX',
      );
    return result !== 'OK';
  }

  async checkRateLimit(
    sessionId: string,
    action: string,
    limit: number,
    windowSeconds: number,
  ): Promise<boolean> {
    const key = `rate:session:${sessionId}:${action}`;
    const client = this.redis.getClient();
    const count = await client.incr(key);
    if (count === 1) {
      await client.expire(key, windowSeconds);
    }
    return count <= limit;
  }

  async getQueueSize(language?: string | null): Promise<number> {
    return this.redis.getClient().llen(this.getQueueKey(language));
  }
}
