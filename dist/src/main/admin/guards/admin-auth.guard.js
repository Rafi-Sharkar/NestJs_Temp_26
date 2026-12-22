"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminAuthGuard = exports.ADMIN_COOKIE_NAME = void 0;
const env_enum_1 = require("../../../common/enum/env.enum");
const prisma_service_1 = require("../../../lib/prisma/prisma.service");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const jwt_1 = require("@nestjs/jwt");
const admin_roles_decorator_1 = require("../decorators/admin-roles.decorator");
exports.ADMIN_COOKIE_NAME = 'sc_admin_token';
let AdminAuthGuard = class AdminAuthGuard {
    jwtService;
    configService;
    prisma;
    reflector;
    constructor(jwtService, configService, prisma, reflector) {
        this.jwtService = jwtService;
        this.configService = configService;
        this.prisma = prisma;
        this.reflector = reflector;
    }
    async canActivate(context) {
        const req = context.switchToHttp().getRequest();
        const token = this.extractToken(req);
        if (!token) {
            throw new common_1.UnauthorizedException('Admin authentication required');
        }
        let payload;
        try {
            const secret = this.configService.get('ADMIN_SESSION_SECRET') ??
                this.configService.getOrThrow(env_enum_1.ENVEnum.JWT_SECRET);
            payload = await this.jwtService.verifyAsync(token, {
                secret,
            });
        }
        catch {
            throw new common_1.UnauthorizedException('Invalid or expired admin token');
        }
        if (payload.type !== 'admin' || !payload.sub) {
            throw new common_1.UnauthorizedException('Invalid admin token payload');
        }
        const admin = await this.prisma.client.adminUser.findUnique({
            where: { id: payload.sub },
            select: { id: true, email: true, role: true, isActive: true },
        });
        if (!admin || !admin.isActive) {
            throw new common_1.UnauthorizedException('Admin account is inactive or missing');
        }
        const requiredRoles = this.reflector.getAllAndOverride(admin_roles_decorator_1.ADMIN_ROLES_KEY, [context.getHandler(), context.getClass()]);
        if (requiredRoles?.length && !requiredRoles.includes(admin.role)) {
            throw new common_1.ForbiddenException('Insufficient admin role permissions');
        }
        req.admin = {
            id: admin.id,
            email: admin.email,
            role: admin.role,
        };
        return true;
    }
    extractToken(req) {
        const cookieToken = req.cookies?.[exports.ADMIN_COOKIE_NAME];
        if (cookieToken)
            return cookieToken;
        const authHeader = req.headers.authorization;
        if (authHeader?.startsWith('Bearer ')) {
            return authHeader.slice(7).trim();
        }
        return null;
    }
};
exports.AdminAuthGuard = AdminAuthGuard;
exports.AdminAuthGuard = AdminAuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        config_1.ConfigService,
        prisma_service_1.PrismaService,
        core_1.Reflector])
], AdminAuthGuard);
//# sourceMappingURL=admin-auth.guard.js.map