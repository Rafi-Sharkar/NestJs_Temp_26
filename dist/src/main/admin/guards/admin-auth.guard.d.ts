import { PrismaService } from "../../../lib/prisma/prisma.service";
import { CanActivate, ExecutionContext } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { AdminRole } from "../../../../prisma/generated/client";
export declare const ADMIN_COOKIE_NAME = "sc_admin_token";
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
export declare class AdminAuthGuard implements CanActivate {
    private readonly jwtService;
    private readonly configService;
    private readonly prisma;
    private readonly reflector;
    constructor(jwtService: JwtService, configService: ConfigService, prisma: PrismaService, reflector: Reflector);
    canActivate(context: ExecutionContext): Promise<boolean>;
    private extractToken;
}
