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
var GuestSessionService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GuestSessionService = void 0;
const env_enum_1 = require("../../common/enum/env.enum");
const prisma_service_1 = require("../../lib/prisma/prisma.service");
const redis_service_1 = require("../../lib/redis/redis.service");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const _prisma_1 = require("../../../prisma/generated/client");
const crypto = __importStar(require("crypto"));
const SESSION_TTL_HOURS = 24;
const AUTH_CACHE_TTL_SECONDS = 300;
const ADJECTIVES = [
    'Curious',
    'Quiet',
    'Bright',
    'Calm',
    'Swift',
    'Misty',
    'Wandering',
    'Gentle',
    'Silver',
    'Cosmic',
];
const NOUNS = [
    'Panda',
    'Fox',
    'Owl',
    'Falcon',
    'Dolphin',
    'Lynx',
    'River',
    'Comet',
    'Cedar',
    'Sparrow',
];
let GuestSessionService = GuestSessionService_1 = class GuestSessionService {
    prisma;
    redis;
    configService;
    logger = new common_1.Logger(GuestSessionService_1.name);
    tokenSecret;
    constructor(prisma, redis, configService) {
        this.prisma = prisma;
        this.redis = redis;
        this.configService = configService;
        const explicitSecret = this.configService.get('SESSION_TOKEN_SECRET');
        if (explicitSecret) {
            this.tokenSecret = explicitSecret;
        }
        else {
            this.tokenSecret = this.configService.getOrThrow(env_enum_1.ENVEnum.JWT_SECRET);
            this.logger.warn('SESSION_TOKEN_SECRET not set; falling back to JWT_SECRET for guest token hashing');
        }
    }
    hashToken(rawToken) {
        return crypto
            .createHmac('sha256', this.tokenSecret)
            .update(rawToken)
            .digest('hex');
    }
    hashIp(ip) {
        if (!ip)
            return null;
        return crypto
            .createHmac('sha256', this.tokenSecret)
            .update(`ip:${ip}`)
            .digest('hex');
    }
    authCacheKey(tokenHash) {
        return `session:auth:${tokenHash}`;
    }
    generateDisplayName() {
        const adj = ADJECTIVES[crypto.randomInt(0, ADJECTIVES.length)];
        const noun = NOUNS[crypto.randomInt(0, NOUNS.length)];
        const num = crypto.randomInt(1000, 9999);
        return `${adj}${noun}${num}`;
    }
    async createSession(dto, clientIp) {
        if (!dto.acceptAgeGate) {
            throw new common_1.BadRequestException('Age gate (18+) must be accepted');
        }
        const rawToken = crypto.randomBytes(32).toString('base64url');
        const tokenHash = this.hashToken(rawToken);
        const expiresAt = new Date(Date.now() + SESSION_TTL_HOURS * 3600 * 1000);
        const displayName = this.generateDisplayName();
        const created = await this.prisma.client.$transaction(async (tx) => {
            const guest = await tx.guestSession.create({
                data: {
                    tokenHash,
                    displayName,
                    status: _prisma_1.GuestSessionStatus.ACTIVE,
                    preferredLanguage: dto.preferredLanguage?.toLowerCase() ?? null,
                    countryCode: dto.countryCode?.toUpperCase() ?? null,
                    ageGateAcceptedAt: new Date(),
                    createdIpHash: this.hashIp(clientIp),
                    expiresAt,
                },
            });
            let interestSlugs = [];
            if (dto.interestSlugs?.length) {
                const normalized = [
                    ...new Set(dto.interestSlugs.map((s) => s.trim().toLowerCase())),
                ].filter(Boolean);
                const matchedInterests = await tx.interest.findMany({
                    where: { slug: { in: normalized }, isActive: true },
                    select: { id: true, slug: true },
                });
                if (matchedInterests.length > 0) {
                    await tx.sessionInterest.createMany({
                        data: matchedInterests.map((item) => ({
                            sessionId: guest.id,
                            interestId: item.id,
                        })),
                        skipDuplicates: true,
                    });
                    interestSlugs = matchedInterests.map((i) => i.slug);
                }
            }
            return { guest, interestSlugs };
        });
        const summary = {
            id: created.guest.id,
            displayName: created.guest.displayName,
            status: created.guest.status,
            preferredLanguage: created.guest.preferredLanguage,
            countryCode: created.guest.countryCode,
            expiresAt: created.guest.expiresAt.toISOString(),
            interests: created.interestSlugs,
        };
        await this.redis.setJson(this.authCacheKey(tokenHash), summary, AUTH_CACHE_TTL_SECONDS);
        return { session: summary, rawToken };
    }
    async validateToken(rawToken) {
        if (!rawToken) {
            throw new common_1.UnauthorizedException('Missing guest session token');
        }
        const tokenHash = this.hashToken(rawToken);
        const cached = await this.redis.getJson(this.authCacheKey(tokenHash));
        if (cached &&
            cached.status === _prisma_1.GuestSessionStatus.ACTIVE &&
            new Date(cached.expiresAt).getTime() > Date.now()) {
            return cached;
        }
        const record = await this.prisma.client.guestSession.findUnique({
            where: { tokenHash },
            include: {
                interests: {
                    include: {
                        interest: {
                            select: { slug: true, isActive: true },
                        },
                    },
                },
            },
        });
        if (!record) {
            throw new common_1.UnauthorizedException('Invalid guest session');
        }
        if (record.status === _prisma_1.GuestSessionStatus.BANNED) {
            await this.redis.delete(this.authCacheKey(tokenHash));
            throw new common_1.UnauthorizedException('Session is banned');
        }
        if (record.status !== _prisma_1.GuestSessionStatus.ACTIVE ||
            record.expiresAt.getTime() <= Date.now()) {
            await this.redis.delete(this.authCacheKey(tokenHash));
            throw new common_1.UnauthorizedException('Guest session expired or revoked');
        }
        const summary = {
            id: record.id,
            displayName: record.displayName,
            status: record.status,
            preferredLanguage: record.preferredLanguage,
            countryCode: record.countryCode,
            expiresAt: record.expiresAt.toISOString(),
            interests: record.interests
                .filter((si) => si.interest.isActive)
                .map((si) => si.interest.slug),
        };
        await this.redis.setJson(this.authCacheKey(tokenHash), summary, AUTH_CACHE_TTL_SECONDS);
        return summary;
    }
    async refreshSession(rawToken) {
        const current = await this.validateToken(rawToken);
        const tokenHash = this.hashToken(rawToken);
        const newExpiresAt = new Date(Date.now() + SESSION_TTL_HOURS * 3600 * 1000);
        await this.prisma.client.guestSession.update({
            where: { id: current.id },
            data: {
                expiresAt: newExpiresAt,
                lastSeenAt: new Date(),
            },
        });
        const updated = {
            ...current,
            expiresAt: newExpiresAt.toISOString(),
        };
        await this.redis.setJson(this.authCacheKey(tokenHash), updated, AUTH_CACHE_TTL_SECONDS);
        return updated;
    }
    async revokeSessionByToken(rawToken) {
        if (!rawToken)
            return;
        const tokenHash = this.hashToken(rawToken);
        await this.redis.delete(this.authCacheKey(tokenHash));
        await this.prisma.client.guestSession.updateMany({
            where: { tokenHash, status: _prisma_1.GuestSessionStatus.ACTIVE },
            data: { status: _prisma_1.GuestSessionStatus.REVOKED },
        });
    }
    async updatePreferences(rawToken, dto) {
        const current = await this.validateToken(rawToken);
        const tokenHash = this.hashToken(rawToken);
        const updatedSummary = await this.prisma.client.$transaction(async (tx) => {
            const updated = await tx.guestSession.update({
                where: { id: current.id },
                data: {
                    preferredLanguage: dto.preferredLanguage !== undefined
                        ? dto.preferredLanguage?.toLowerCase() || null
                        : current.preferredLanguage,
                    countryCode: dto.countryCode !== undefined
                        ? dto.countryCode?.toUpperCase() || null
                        : current.countryCode,
                    lastSeenAt: new Date(),
                },
            });
            let interestSlugs = current.interests;
            if (dto.interestSlugs !== undefined) {
                await tx.sessionInterest.deleteMany({
                    where: { sessionId: current.id },
                });
                const normalized = [
                    ...new Set(dto.interestSlugs.map((s) => s.trim().toLowerCase())),
                ].filter(Boolean);
                if (normalized.length > 0) {
                    const matchedInterests = await tx.interest.findMany({
                        where: { slug: { in: normalized }, isActive: true },
                        select: { id: true, slug: true },
                    });
                    if (matchedInterests.length > 0) {
                        await tx.sessionInterest.createMany({
                            data: matchedInterests.map((item) => ({
                                sessionId: current.id,
                                interestId: item.id,
                            })),
                            skipDuplicates: true,
                        });
                    }
                    interestSlugs = matchedInterests.map((i) => i.slug);
                }
                else {
                    interestSlugs = [];
                }
            }
            return {
                id: updated.id,
                displayName: updated.displayName,
                status: updated.status,
                preferredLanguage: updated.preferredLanguage,
                countryCode: updated.countryCode,
                expiresAt: updated.expiresAt.toISOString(),
                interests: interestSlugs,
            };
        });
        await this.redis.setJson(this.authCacheKey(tokenHash), updatedSummary, AUTH_CACHE_TTL_SECONDS);
        return updatedSummary;
    }
    async invalidateSessionAuthCache(sessionId) {
        const record = await this.prisma.client.guestSession.findUnique({
            where: { id: sessionId },
            select: { tokenHash: true },
        });
        if (record) {
            await this.redis.delete(this.authCacheKey(record.tokenHash));
        }
    }
};
exports.GuestSessionService = GuestSessionService;
exports.GuestSessionService = GuestSessionService = GuestSessionService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        redis_service_1.RedisService,
        config_1.ConfigService])
], GuestSessionService);
//# sourceMappingURL=guest-session.service.js.map