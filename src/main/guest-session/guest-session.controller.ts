import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Put,
  Req,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Request, Response } from 'express';
import {
  CreateGuestSessionDto,
  UpdatePreferencesDto,
} from './dto/guest-session.dto';
import { GuestSessionService } from './guest-session.service';

export const GUEST_SESSION_COOKIE = 'sc_guest_token';

@ApiTags('Guest Sessions')
@Controller('api/v1')
export class GuestSessionController {
  constructor(private readonly guestSessionService: GuestSessionService) {}

  @Post('sessions/guest')
  @Throttle({ short: { limit: 5, ttl: 60000 } })
  @ApiOperation({ summary: 'Create an anonymous guest session' })
  async createGuestSession(
    @Body() dto: CreateGuestSessionDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const clientIp =
      (req.headers['x-forwarded-for'] as string | undefined)
        ?.split(',')[0]
        ?.trim() || req.ip;

    const { session, rawToken } = await this.guestSessionService.createSession(
      dto,
      clientIp,
    );

    this.setSessionCookie(res, rawToken, new Date(session.expiresAt));

    return {
      session,
      // Returned once so Socket.IO clients without cookie support can also authenticate
      socketToken: rawToken,
    };
  }

  @Post('sessions/refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Refresh active guest session' })
  async refreshSession(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const rawToken = this.extractToken(req);
    const session = await this.guestSessionService.refreshSession(rawToken);
    this.setSessionCookie(res, rawToken, new Date(session.expiresAt));
    return { session };
  }

  @Post('sessions/end')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'End and revoke guest session' })
  async endSession(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const rawToken = this.extractOptionalToken(req);
    if (rawToken) {
      await this.guestSessionService.revokeSessionByToken(rawToken);
    }
    res.clearCookie(GUEST_SESSION_COOKIE, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.COOKIE_SECURE === 'true',
      path: '/',
    });
    return { ended: true };
  }

  @Get('sessions/me')
  @ApiOperation({ summary: 'Get current guest session summary' })
  async getMe(@Req() req: Request) {
    const rawToken = this.extractToken(req);
    const session = await this.guestSessionService.validateToken(rawToken);
    return { session };
  }

  @Put('preferences')
  @ApiOperation({ summary: 'Update guest matching preferences' })
  async updatePreferences(
    @Req() req: Request,
    @Body() dto: UpdatePreferencesDto,
  ) {
    const rawToken = this.extractToken(req);
    const session = await this.guestSessionService.updatePreferences(
      rawToken,
      dto,
    );
    return { session };
  }

  private extractOptionalToken(req: Request): string | undefined {
    const cookieToken = req.cookies?.[GUEST_SESSION_COOKIE] as
      | string
      | undefined;
    if (cookieToken) return cookieToken;

    const authHeader = req.headers.authorization;
    if (authHeader?.startsWith('Bearer ')) {
      return authHeader.slice(7).trim();
    }
    return undefined;
  }

  private extractToken(req: Request): string {
    const token = this.extractOptionalToken(req);
    if (!token) {
      throw new UnauthorizedException('Missing guest session token');
    }
    return token;
  }

  private setSessionCookie(res: Response, rawToken: string, expires: Date) {
    res.cookie(GUEST_SESSION_COOKIE, rawToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.COOKIE_SECURE === 'true',
      expires,
      path: '/',
    });
  }
}
