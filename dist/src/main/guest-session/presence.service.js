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
var PresenceService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PresenceService = void 0;
const redis_service_1 = require("../../lib/redis/redis.service");
const common_1 = require("@nestjs/common");
const os = __importStar(require("os"));
const PRESENCE_TTL_SECONDS = 120;
const MAX_SOCKETS_PER_SESSION = 5;
let PresenceService = PresenceService_1 = class PresenceService {
    redis;
    logger = new common_1.Logger(PresenceService_1.name);
    instanceId = process.env.INSTANCE_ID || os.hostname();
    constructor(redis) {
        this.redis = redis;
    }
    sessionSocketsKey(sessionId) {
        return `presence:session:${sessionId}`;
    }
    socketKey(socketId) {
        return `presence:socket:${socketId}`;
    }
    onlineSessionsZsetKey() {
        return 'presence:online:sessions';
    }
    async registerSocket(sessionId, socketId) {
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
        pipeline.setex(this.socketKey(socketId), PRESENCE_TTL_SECONDS, JSON.stringify({ sessionId, instanceId: this.instanceId }));
        pipeline.zadd(this.onlineSessionsZsetKey(), now, sessionId);
        await pipeline.exec();
        const activeSockets = await client.scard(sKey);
        return { allowed: true, activeSockets };
    }
    async heartbeat(sessionId, socketId) {
        const client = this.redis.getClient();
        const now = Date.now();
        const pipeline = client.pipeline();
        pipeline.expire(this.sessionSocketsKey(sessionId), PRESENCE_TTL_SECONDS);
        pipeline.expire(this.socketKey(socketId), PRESENCE_TTL_SECONDS);
        pipeline.zadd(this.onlineSessionsZsetKey(), now, sessionId);
        await pipeline.exec();
    }
    async unregisterSocket(socketId) {
        const client = this.redis.getClient();
        const raw = await client.get(this.socketKey(socketId));
        await client.del(this.socketKey(socketId));
        if (!raw) {
            return { sessionId: null, remainingSockets: 0 };
        }
        let sessionId = null;
        try {
            const parsed = JSON.parse(raw);
            sessionId = parsed.sessionId ?? null;
        }
        catch {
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
    async getSessionSocketIds(sessionId) {
        return this.redis.getClient().smembers(this.sessionSocketsKey(sessionId));
    }
    async isSessionOnline(sessionId) {
        const count = await this.redis
            .getClient()
            .scard(this.sessionSocketsKey(sessionId));
        return count > 0;
    }
    async getApproximateOnlineCount() {
        const client = this.redis.getClient();
        const cutoff = Date.now() - PRESENCE_TTL_SECONDS * 1000;
        await client.zremrangebyscore(this.onlineSessionsZsetKey(), '-inf', cutoff);
        return client.zcard(this.onlineSessionsZsetKey());
    }
};
exports.PresenceService = PresenceService;
exports.PresenceService = PresenceService = PresenceService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [redis_service_1.RedisService])
], PresenceService);
//# sourceMappingURL=presence.service.js.map