"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatchingService = void 0;
const redis_service_1 = require("../../lib/redis/redis.service");
const common_1 = require("@nestjs/common");
const crypto = __importStar(require("crypto"));
const ROOM_TTL_SECONDS = 7200;
const BLOCK_TTL_SECONDS = 86400;
const COOLDOWN_TTL_SECONDS = 60;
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
let MatchingService = class MatchingService {
    redis;
    queuedSetKey = 'match:queued:sessions';
    constructor(redis) {
        this.redis = redis;
    }
    getQueueKey(language) {
        const normalized = language?.trim().toLowerCase();
        return normalized ? `match:queue:lang:${normalized}` : 'match:queue:global';
    }
    roomKey(roomId) {
        return `chat:room:${roomId}`;
    }
    sessionRoomKey(sessionId) {
        return `chat:session-room:${sessionId}`;
    }
    async enqueueOrMatch(sessionId, sessionDisplayName, peerNameResolver, preferredLanguage) {
        const client = this.redis.getClient();
        const queueKey = this.getQueueKey(preferredLanguage);
        const candidateRoomId = crypto.randomUUID();
        const result = (await client.eval(ATOMIC_MATCH_LUA, 2, queueKey, this.queuedSetKey, sessionId, candidateRoomId, ROOM_TTL_SECONDS, COOLDOWN_TTL_SECONDS));
        const [outcome, value] = result;
        if (outcome === 'ALREADY_IN_ROOM') {
            return { status: 'ALREADY_IN_ROOM', roomId: value };
        }
        if (outcome === 'MATCHED') {
            const peerSessionId = value;
            const peerDisplayName = await peerNameResolver(peerSessionId);
            const roomState = {
                roomId: candidateRoomId,
                participants: [sessionId, peerSessionId],
                displayNames: {
                    [sessionId]: sessionDisplayName,
                    [peerSessionId]: peerDisplayName,
                },
                language: preferredLanguage?.trim().toLowerCase() ?? null,
                createdAt: new Date().toISOString(),
            };
            await this.redis.setJson(this.roomKey(candidateRoomId), roomState, ROOM_TTL_SECONDS);
            return {
                status: 'MATCHED',
                roomId: candidateRoomId,
                peerSessionId,
            };
        }
        return { status: 'QUEUED', queueKey };
    }
    async cancelMatch(sessionId, preferredLanguage) {
        const client = this.redis.getClient();
        const removed = await client.srem(this.queuedSetKey, sessionId);
        const queueKey = this.getQueueKey(preferredLanguage);
        await client.lrem(queueKey, 0, sessionId);
        if (queueKey !== 'match:queue:global') {
            await client.lrem('match:queue:global', 0, sessionId);
        }
        return removed > 0;
    }
    async getSessionRoomId(sessionId) {
        return this.redis.get(this.sessionRoomKey(sessionId));
    }
    async getRoom(roomId) {
        return this.redis.getJson(this.roomKey(roomId));
    }
    async verifyRoomMembership(roomId, sessionId) {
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
    async endRoom(roomId, sessionId) {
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
    async blockPeer(sessionId, peerSessionId) {
        await this.redis.set(`block:${sessionId}:${peerSessionId}`, '1', BLOCK_TTL_SECONDS);
    }
    async isDuplicateMessage(sessionId, clientMessageId) {
        const result = await this.redis
            .getClient()
            .set(`chat:dedup:${sessionId}:${clientMessageId}`, '1', 'EX', DEDUP_TTL_SECONDS, 'NX');
        return result !== 'OK';
    }
    async checkRateLimit(sessionId, action, limit, windowSeconds) {
        const key = `rate:session:${sessionId}:${action}`;
        const client = this.redis.getClient();
        const count = await client.incr(key);
        if (count === 1) {
            await client.expire(key, windowSeconds);
        }
        return count <= limit;
    }
    async getQueueSize(language) {
        return this.redis.getClient().llen(this.getQueueKey(language));
    }
};
exports.MatchingService = MatchingService;
exports.MatchingService = MatchingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [redis_service_1.RedisService])
], MatchingService);
//# sourceMappingURL=matching.service.js.map