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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HealthController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const throttler_1 = require("@nestjs/throttler");
const os = __importStar(require("os"));
const prisma_service_1 = require("../../lib/prisma/prisma.service");
const redis_service_1 = require("../../lib/redis/redis.service");
let HealthController = class HealthController {
    prisma;
    redis;
    instanceId = process.env.INSTANCE_ID || os.hostname();
    constructor(prisma, redis) {
        this.prisma = prisma;
        this.redis = redis;
    }
    live() {
        return {
            status: 'ok',
            instanceId: this.instanceId,
            uptimeSeconds: Math.floor(process.uptime()),
            timestamp: new Date().toISOString(),
        };
    }
    async ready(res) {
        const [postgres, redis] = await Promise.all([
            this.checkPostgres(),
            this.checkRedis(),
        ]);
        const allHealthy = postgres.status === 'up' && redis.status === 'up';
        if (!allHealthy) {
            res.status(common_1.HttpStatus.SERVICE_UNAVAILABLE);
            throw new common_1.ServiceUnavailableException({
                status: 'degraded',
                instanceId: this.instanceId,
                checks: { postgres, redis },
                timestamp: new Date().toISOString(),
            });
        }
        return {
            status: 'ready',
            instanceId: this.instanceId,
            checks: { postgres, redis },
            timestamp: new Date().toISOString(),
        };
    }
    async details() {
        const [postgres, redis] = await Promise.all([
            this.checkPostgres(),
            this.checkRedis(),
        ]);
        const memory = process.memoryUsage();
        return {
            status: postgres.status === 'up' && redis.status === 'up' ? 'healthy' : 'degraded',
            instanceId: this.instanceId,
            nodeVersion: process.version,
            uptimeSeconds: Math.floor(process.uptime()),
            memoryBytes: {
                rss: memory.rss,
                heapUsed: memory.heapUsed,
                heapTotal: memory.heapTotal,
            },
            checks: { postgres, redis },
            timestamp: new Date().toISOString(),
        };
    }
    async checkPostgres() {
        const start = Date.now();
        try {
            await Promise.race([
                this.prisma.client.$queryRaw `SELECT 1`,
                this.timeoutReject(1500, 'PostgreSQL healthcheck timeout'),
            ]);
            return { status: 'up', latencyMs: Date.now() - start };
        }
        catch (err) {
            return {
                status: 'down',
                latencyMs: Date.now() - start,
                error: err instanceof Error ? err.message : 'Unknown error',
            };
        }
    }
    async checkRedis() {
        const start = Date.now();
        try {
            const pong = await Promise.race([
                this.redis.getClient().ping(),
                this.timeoutReject(1500, 'Redis healthcheck timeout'),
            ]);
            if (pong !== 'PONG') {
                throw new Error(`Unexpected Redis PING response: ${pong}`);
            }
            return { status: 'up', latencyMs: Date.now() - start };
        }
        catch (err) {
            return {
                status: 'down',
                latencyMs: Date.now() - start,
                error: err instanceof Error ? err.message : 'Unknown error',
            };
        }
    }
    timeoutReject(ms, message) {
        return new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms));
    }
};
exports.HealthController = HealthController;
__decorate([
    (0, common_1.Get)('live'),
    (0, swagger_1.ApiOperation)({ summary: 'Process liveness probe' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "live", null);
__decorate([
    (0, common_1.Get)('ready'),
    (0, swagger_1.ApiOperation)({ summary: 'Readiness probe checking PostgreSQL and Redis' }),
    __param(0, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], HealthController.prototype, "ready", null);
__decorate([
    (0, common_1.Get)('details'),
    (0, swagger_1.ApiOperation)({
        summary: 'Internal diagnostic health status (restrict to monitoring network)',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HealthController.prototype, "details", null);
exports.HealthController = HealthController = __decorate([
    (0, swagger_1.ApiTags)('Health'),
    (0, throttler_1.SkipThrottle)(),
    (0, common_1.Controller)('api/v1/health'),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        redis_service_1.RedisService])
], HealthController);
//# sourceMappingURL=health.controller.js.map