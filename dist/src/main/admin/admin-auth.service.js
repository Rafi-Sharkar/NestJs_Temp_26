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
var AdminAuthService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminAuthService = void 0;
const env_enum_1 = require("../../common/enum/env.enum");
const prisma_service_1 = require("../../lib/prisma/prisma.service");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const _prisma_1 = require("../../../prisma/generated/client");
const bcrypt = __importStar(require("bcrypt"));
const admin_audit_service_1 = require("./admin-audit.service");
const BCRYPT_ROUNDS = 12;
let AdminAuthService = AdminAuthService_1 = class AdminAuthService {
    prisma;
    jwtService;
    configService;
    auditService;
    logger = new common_1.Logger(AdminAuthService_1.name);
    constructor(prisma, jwtService, configService, auditService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
        this.configService = configService;
        this.auditService = auditService;
    }
    async onModuleInit() {
        await this.seedInitialSuperAdmin();
    }
    async seedInitialSuperAdmin() {
        const email = this.configService.get(env_enum_1.ENVEnum.SUPER_ADMIN_EMAIL);
        const password = this.configService.get(env_enum_1.ENVEnum.SUPER_ADMIN_PASS);
        if (!email || !password) {
            return;
        }
        const existingSuperAdmin = await this.prisma.client.adminUser.findFirst({
            where: { role: _prisma_1.AdminRole.SUPER_ADMIN },
            select: { id: true },
        });
        if (existingSuperAdmin) {
            return;
        }
        const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
        await this.prisma.client.adminUser.create({
            data: {
                email: email.trim().toLowerCase(),
                passwordHash,
                role: _prisma_1.AdminRole.SUPER_ADMIN,
                isActive: true,
            },
        });
        this.logger.log(`Seeded initial SUPER_ADMIN account: ${email}`);
    }
    async login(dto) {
        const normalizedEmail = dto.email.trim().toLowerCase();
        const admin = await this.prisma.client.adminUser.findUnique({
            where: { email: normalizedEmail },
        });
        if (!admin || !admin.isActive) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const passwordValid = await bcrypt.compare(dto.password, admin.passwordHash);
        if (!passwordValid) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        await this.prisma.client.adminUser.update({
            where: { id: admin.id },
            data: { lastLoginAt: new Date() },
        });
        const secret = this.configService.get('ADMIN_SESSION_SECRET') ??
            this.configService.getOrThrow(env_enum_1.ENVEnum.JWT_SECRET);
        const payload = {
            sub: admin.id,
            email: admin.email,
            role: admin.role,
            type: 'admin',
        };
        const accessToken = await this.jwtService.signAsync(payload, {
            secret,
            expiresIn: '8h',
        });
        await this.auditService.log({
            adminId: admin.id,
            action: 'ADMIN_LOGIN',
            targetType: 'AdminUser',
            targetId: admin.id,
        });
        return {
            accessToken,
            admin: {
                id: admin.id,
                email: admin.email,
                role: admin.role,
                mfaEnabled: admin.mfaEnabled,
            },
        };
    }
    async listAdminUsers() {
        return this.prisma.client.adminUser.findMany({
            orderBy: { createdAt: 'desc' },
            select: {
                id: true,
                email: true,
                role: true,
                mfaEnabled: true,
                isActive: true,
                lastLoginAt: true,
                createdAt: true,
            },
        });
    }
    async createAdminUser(actorAdminId, dto) {
        const email = dto.email.trim().toLowerCase();
        const existing = await this.prisma.client.adminUser.findUnique({
            where: { email },
            select: { id: true },
        });
        if (existing) {
            throw new common_1.ConflictException('Admin with this email already exists');
        }
        const passwordHash = await bcrypt.hash(dto.password, BCRYPT_ROUNDS);
        const created = await this.prisma.client.adminUser.create({
            data: {
                email,
                passwordHash,
                role: dto.role,
                isActive: true,
            },
            select: {
                id: true,
                email: true,
                role: true,
                isActive: true,
                createdAt: true,
            },
        });
        await this.auditService.log({
            adminId: actorAdminId,
            action: 'ADMIN_USER_CREATED',
            targetType: 'AdminUser',
            targetId: created.id,
            metadata: { email: created.email, role: created.role },
        });
        return created;
    }
    async updateAdminUser(actorAdminId, targetAdminId, dto) {
        const existing = await this.prisma.client.adminUser.findUnique({
            where: { id: targetAdminId },
            select: { id: true, role: true, isActive: true },
        });
        if (!existing) {
            throw new common_1.NotFoundException('Admin user not found');
        }
        const updated = await this.prisma.client.adminUser.update({
            where: { id: targetAdminId },
            data: {
                ...(dto.role !== undefined ? { role: dto.role } : {}),
                ...(dto.isActive !== undefined ? { isActive: dto.isActive } : {}),
            },
            select: {
                id: true,
                email: true,
                role: true,
                isActive: true,
                updatedAt: true,
            },
        });
        await this.auditService.log({
            adminId: actorAdminId,
            action: 'ADMIN_USER_UPDATED',
            targetType: 'AdminUser',
            targetId: targetAdminId,
            metadata: { role: updated.role, isActive: updated.isActive },
        });
        return updated;
    }
};
exports.AdminAuthService = AdminAuthService;
exports.AdminAuthService = AdminAuthService = AdminAuthService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService,
        config_1.ConfigService,
        admin_audit_service_1.AdminAuditService])
], AdminAuthService);
//# sourceMappingURL=admin-auth.service.js.map