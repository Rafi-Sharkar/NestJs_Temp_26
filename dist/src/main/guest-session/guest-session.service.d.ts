import { PrismaService } from "../../lib/prisma/prisma.service";
import { RedisService } from "../../lib/redis/redis.service";
import { ConfigService } from '@nestjs/config';
import { GuestSessionStatus } from "../../../prisma/generated/client";
import { CreateGuestSessionDto, UpdatePreferencesDto } from './dto/guest-session.dto';
export interface GuestSessionSummary {
    id: string;
    displayName: string;
    status: GuestSessionStatus;
    preferredLanguage: string | null;
    countryCode: string | null;
    expiresAt: string;
    interests: string[];
}
export declare class GuestSessionService {
    private readonly prisma;
    private readonly redis;
    private readonly configService;
    private readonly logger;
    private readonly tokenSecret;
    constructor(prisma: PrismaService, redis: RedisService, configService: ConfigService);
    hashToken(rawToken: string): string;
    private hashIp;
    private authCacheKey;
    private generateDisplayName;
    createSession(dto: CreateGuestSessionDto, clientIp?: string): Promise<{
        session: GuestSessionSummary;
        rawToken: string;
    }>;
    validateToken(rawToken: string): Promise<GuestSessionSummary>;
    refreshSession(rawToken: string): Promise<GuestSessionSummary>;
    revokeSessionByToken(rawToken: string): Promise<void>;
    updatePreferences(rawToken: string, dto: UpdatePreferencesDto): Promise<GuestSessionSummary>;
    invalidateSessionAuthCache(sessionId: string): Promise<void>;
}
