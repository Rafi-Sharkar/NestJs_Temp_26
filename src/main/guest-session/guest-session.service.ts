import { ENVEnum } from '@/common/enum/env.enum';
import { PrismaService } from '@/lib/prisma/prisma.service';
import { RedisService } from '@/lib/redis/redis.service';
import {
  BadRequestException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GuestSessionStatus } from '@prisma';
import * as crypto from 'crypto';
import {
  CreateGuestSessionDto,
  UpdatePreferencesDto,
} from './dto/guest-session.dto';

export interface GuestSessionSummary {
  id: string;
  displayName: string;
  status: GuestSessionStatus;
  preferredLanguage: string | null;
  countryCode: string | null;
  expiresAt: string;
  interests: string[];
}

const SESSION_TTL_HOURS = 24;
const AUTH_CACHE_TTL_SECONDS = 300; // 5 minutes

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

@Injectable()
export class GuestSessionService {
  private readonly logger = new Logger(GuestSessionService.name);
  private readonly tokenSecret: string;

  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly configService: ConfigService,
  ) {
    const explicitSecret = this.configService.get<string>('SESSION_TOKEN_SECRET');
    if (explicitSecret) {
      this.tokenSecret = explicitSecret;
    } else {
      this.tokenSecret = this.configService.getOrThrow<string>(ENVEnum.JWT_SECRET);
      this.logger.warn(
        'SESSION_TOKEN_SECRET not set; falling back to JWT_SECRET for guest token hashing',
      );
    }
  }

  hashToken(rawToken: string): string {
    return crypto
      .createHmac('sha256', this.tokenSecret)
      .update(rawToken)
      .digest('hex');
  }

  private hashIp(ip?: string): string | null {
    if (!ip) return null;
    return crypto
      .createHmac('sha256', this.tokenSecret)
      .update(`ip:${ip}`)
      .digest('hex');
  }

  private authCacheKey(tokenHash: string): string {
    return `session:auth:${tokenHash}`;
  }

  private generateDisplayName(): string {
    const adj = ADJECTIVES[crypto.randomInt(0, ADJECTIVES.length)];
    const noun = NOUNS[crypto.randomInt(0, NOUNS.length)];
    const num = crypto.randomInt(1000, 9999);
    return `${adj}${noun}${num}`;
  }

  async createSession(
    dto: CreateGuestSessionDto,
    clientIp?: string,
  ): Promise<{ session: GuestSessionSummary; rawToken: string }> {
    if (!dto.acceptAgeGate) {
      throw new BadRequestException('Age gate (18+) must be accepted');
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
          status: GuestSessionStatus.ACTIVE,
          preferredLanguage: dto.preferredLanguage?.toLowerCase() ?? null,
          countryCode: dto.countryCode?.toUpperCase() ?? null,
          ageGateAcceptedAt: new Date(),
          createdIpHash: this.hashIp(clientIp),
          expiresAt,
        },
      });

      let interestSlugs: string[] = [];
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

    const summary: GuestSessionSummary = {
      id: created.guest.id,
      displayName: created.guest.displayName,
      status: created.guest.status,
      preferredLanguage: created.guest.preferredLanguage,
      countryCode: created.guest.countryCode,
      expiresAt: created.guest.expiresAt.toISOString(),
      interests: created.interestSlugs,
    };

    await this.redis.setJson(
      this.authCacheKey(tokenHash),
      summary,
      AUTH_CACHE_TTL_SECONDS,
    );

    return { session: summary, rawToken };
  }

  async validateToken(rawToken: string): Promise<GuestSessionSummary> {
    if (!rawToken) {
      throw new UnauthorizedException('Missing guest session token');
    }

    const tokenHash = this.hashToken(rawToken);
    const cached = await this.redis.getJson<GuestSessionSummary>(
      this.authCacheKey(tokenHash),
    );

    if (
      cached &&
      cached.status === GuestSessionStatus.ACTIVE &&
      new Date(cached.expiresAt).getTime() > Date.now()
    ) {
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
      throw new UnauthorizedException('Invalid guest session');
    }

    if (record.status === GuestSessionStatus.BANNED) {
      await this.redis.delete(this.authCacheKey(tokenHash));
      throw new UnauthorizedException('Session is banned');
    }

    if (
      record.status !== GuestSessionStatus.ACTIVE ||
      record.expiresAt.getTime() <= Date.now()
    ) {
      await this.redis.delete(this.authCacheKey(tokenHash));
      throw new UnauthorizedException('Guest session expired or revoked');
    }

    const summary: GuestSessionSummary = {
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

    await this.redis.setJson(
      this.authCacheKey(tokenHash),
      summary,
      AUTH_CACHE_TTL_SECONDS,
    );

    return summary;
  }

  async refreshSession(rawToken: string): Promise<GuestSessionSummary> {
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

    const updated: GuestSessionSummary = {
      ...current,
      expiresAt: newExpiresAt.toISOString(),
    };

    await this.redis.setJson(
      this.authCacheKey(tokenHash),
      updated,
      AUTH_CACHE_TTL_SECONDS,
    );

    return updated;
  }

  async revokeSessionByToken(rawToken: string): Promise<void> {
    if (!rawToken) return;
    const tokenHash = this.hashToken(rawToken);
    await this.redis.delete(this.authCacheKey(tokenHash));
    await this.prisma.client.guestSession.updateMany({
      where: { tokenHash, status: GuestSessionStatus.ACTIVE },
      data: { status: GuestSessionStatus.REVOKED },
    });
  }

  async updatePreferences(
    rawToken: string,
    dto: UpdatePreferencesDto,
  ): Promise<GuestSessionSummary> {
    const current = await this.validateToken(rawToken);
    const tokenHash = this.hashToken(rawToken);

    const updatedSummary = await this.prisma.client.$transaction(async (tx) => {
      const updated = await tx.guestSession.update({
        where: { id: current.id },
        data: {
          preferredLanguage:
            dto.preferredLanguage !== undefined
              ? dto.preferredLanguage?.toLowerCase() || null
              : current.preferredLanguage,
          countryCode:
            dto.countryCode !== undefined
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
        } else {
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

    await this.redis.setJson(
      this.authCacheKey(tokenHash),
      updatedSummary,
      AUTH_CACHE_TTL_SECONDS,
    );

    return updatedSummary;
  }

  async invalidateSessionAuthCache(sessionId: string): Promise<void> {
    const record = await this.prisma.client.guestSession.findUnique({
      where: { id: sessionId },
      select: { tokenHash: true },
    });
    if (record) {
      await this.redis.delete(this.authCacheKey(record.tokenHash));
    }
  }
}
