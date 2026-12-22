import { ENVEnum } from '@/common/enum/env.enum';
import { PrismaService } from '@/lib/prisma/prisma.service';
import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { AdminRole } from '@prisma';
import { Request } from 'express';
import { ADMIN_ROLES_KEY } from '../decorators/admin-roles.decorator';

export const ADMIN_COOKIE_NAME = 'sc_admin_token';

export interface AdminJwtPayload {
  sub: string;
  email: string;
  role: AdminRole;
  type: 'admin';
}

export interface AuthenticatedAdmin {
  id: string;
  email: string;
  role: AdminRole;
}

@Injectable()
export class AdminAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request>();
    const token = this.extractToken(req);

    if (!token) {
      throw new UnauthorizedException('Admin authentication required');
    }

    let payload: AdminJwtPayload;
    try {
      const secret =
        this.configService.get<string>('ADMIN_SESSION_SECRET') ??
        this.configService.getOrThrow<string>(ENVEnum.JWT_SECRET);

      payload = await this.jwtService.verifyAsync<AdminJwtPayload>(token, {
        secret,
      });
    } catch {
      throw new UnauthorizedException('Invalid or expired admin token');
    }

    if (payload.type !== 'admin' || !payload.sub) {
      throw new UnauthorizedException('Invalid admin token payload');
    }

    const admin = await this.prisma.client.adminUser.findUnique({
      where: { id: payload.sub },
      select: { id: true, email: true, role: true, isActive: true },
    });

    if (!admin || !admin.isActive) {
      throw new UnauthorizedException('Admin account is inactive or missing');
    }

    const requiredRoles = this.reflector.getAllAndOverride<AdminRole[]>(
      ADMIN_ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (requiredRoles?.length && !requiredRoles.includes(admin.role)) {
      throw new ForbiddenException('Insufficient admin role permissions');
    }

    (req as Request & { admin?: AuthenticatedAdmin }).admin = {
      id: admin.id,
      email: admin.email,
      role: admin.role,
    };

    return true;
  }

  private extractToken(req: Request): string | null {
    const cookieToken = req.cookies?.[ADMIN_COOKIE_NAME] as string | undefined;
    if (cookieToken) return cookieToken;

    const authHeader = req.headers.authorization;
    if (authHeader?.startsWith('Bearer ')) {
      return authHeader.slice(7).trim();
    }
    return null;
  }
}
