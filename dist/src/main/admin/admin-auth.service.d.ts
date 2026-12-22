import { PrismaService } from "../../lib/prisma/prisma.service";
import { OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AdminRole } from "../../../prisma/generated/client";
import { AdminAuditService } from './admin-audit.service';
import { AdminLoginDto, CreateAdminUserDto, UpdateAdminUserDto } from './dto/admin.dto';
export declare class AdminAuthService implements OnModuleInit {
    private readonly prisma;
    private readonly jwtService;
    private readonly configService;
    private readonly auditService;
    private readonly logger;
    constructor(prisma: PrismaService, jwtService: JwtService, configService: ConfigService, auditService: AdminAuditService);
    onModuleInit(): Promise<void>;
    private seedInitialSuperAdmin;
    login(dto: AdminLoginDto): Promise<{
        accessToken: string;
        admin: {
            id: string;
            email: string;
            role: AdminRole;
            mfaEnabled: boolean;
        };
    }>;
    listAdminUsers(): Promise<{
        id: string;
        createdAt: Date;
        isActive: boolean;
        email: string;
        role: AdminRole;
        mfaEnabled: boolean;
        lastLoginAt: Date | null;
    }[]>;
    createAdminUser(actorAdminId: string, dto: CreateAdminUserDto): Promise<{
        id: string;
        createdAt: Date;
        isActive: boolean;
        email: string;
        role: AdminRole;
    }>;
    updateAdminUser(actorAdminId: string, targetAdminId: string, dto: UpdateAdminUserDto): Promise<{
        id: string;
        updatedAt: Date;
        isActive: boolean;
        email: string;
        role: AdminRole;
    }>;
}
