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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const throttler_1 = require("@nestjs/throttler");
const _prisma_1 = require("../../../prisma/generated/client");
const admin_audit_service_1 = require("./admin-audit.service");
const admin_auth_service_1 = require("./admin-auth.service");
const admin_moderation_service_1 = require("./admin-moderation.service");
const admin_roles_decorator_1 = require("./decorators/admin-roles.decorator");
const admin_dto_1 = require("./dto/admin.dto");
const admin_auth_guard_1 = require("./guards/admin-auth.guard");
let AdminController = class AdminController {
    authService;
    moderationService;
    auditService;
    constructor(authService, moderationService, auditService) {
        this.authService = authService;
        this.moderationService = moderationService;
        this.auditService = auditService;
    }
    async login(dto, res) {
        const result = await this.authService.login(dto);
        res.cookie(admin_auth_guard_1.ADMIN_COOKIE_NAME, result.accessToken, {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.COOKIE_SECURE === 'true',
            maxAge: 8 * 3600 * 1000,
            path: '/',
        });
        return result;
    }
    async logout(req, res) {
        await this.auditService.log({
            adminId: req.admin.id,
            action: 'ADMIN_LOGOUT',
            targetType: 'AdminUser',
            targetId: req.admin.id,
        });
        res.clearCookie(admin_auth_guard_1.ADMIN_COOKIE_NAME, {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.COOKIE_SECURE === 'true',
            path: '/',
        });
        return { loggedOut: true };
    }
    me(req) {
        return { admin: req.admin };
    }
    listAdminUsers() {
        return this.authService.listAdminUsers();
    }
    createAdminUser(req, dto) {
        return this.authService.createAdminUser(req.admin.id, dto);
    }
    updateAdminUser(req, id, dto) {
        return this.authService.updateAdminUser(req.admin.id, id, dto);
    }
    listReports(query) {
        return this.moderationService.listReports(query);
    }
    getReport(id) {
        return this.moderationService.getReportById(id);
    }
    updateReport(req, id, dto) {
        return this.moderationService.updateReportStatus(req.admin.id, id, dto);
    }
    listSessions(limit, cursor) {
        const parsedLimit = Math.min(Math.max(parseInt(limit ?? '50', 10) || 50, 1), 100);
        return this.moderationService.listGuestSessions(parsedLimit, cursor);
    }
    listModerationActions(limit, cursor) {
        const parsedLimit = Math.min(Math.max(parseInt(limit ?? '50', 10) || 50, 1), 100);
        return this.moderationService.listModerationActions(parsedLimit, cursor);
    }
    applyModerationAction(req, dto) {
        return this.moderationService.applyModerationAction(req.admin.id, dto);
    }
    listAuditLogs(limit, cursor) {
        const parsedLimit = Math.min(Math.max(parseInt(limit ?? '50', 10) || 50, 1), 100);
        return this.auditService.listLogs(parsedLimit, cursor);
    }
    getOverview() {
        return this.moderationService.getOverviewMetrics();
    }
};
exports.AdminController = AdminController;
__decorate([
    (0, common_1.Post)('auth/login'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, throttler_1.Throttle)({ short: { limit: 5, ttl: 60000 } }),
    (0, swagger_1.ApiOperation)({ summary: 'Admin login' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [admin_dto_1.AdminLoginDto, Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "login", null);
__decorate([
    (0, common_1.Post)('auth/logout'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Admin logout' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "logout", null);
__decorate([
    (0, common_1.Get)('auth/me'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    (0, swagger_1.ApiOperation)({ summary: 'Get authenticated admin profile' }),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "me", null);
__decorate([
    (0, common_1.Get)('users'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    (0, admin_roles_decorator_1.AdminRoles)(_prisma_1.AdminRole.SUPER_ADMIN),
    (0, swagger_1.ApiOperation)({ summary: 'List admin accounts (SUPER_ADMIN only)' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "listAdminUsers", null);
__decorate([
    (0, common_1.Post)('users'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    (0, admin_roles_decorator_1.AdminRoles)(_prisma_1.AdminRole.SUPER_ADMIN),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a new admin/operations/moderator user (SUPER_ADMIN only)',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, admin_dto_1.CreateAdminUserDto]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "createAdminUser", null);
__decorate([
    (0, common_1.Patch)('users/:id'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    (0, admin_roles_decorator_1.AdminRoles)(_prisma_1.AdminRole.SUPER_ADMIN),
    (0, swagger_1.ApiOperation)({ summary: 'Update admin role or active status (SUPER_ADMIN only)' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, admin_dto_1.UpdateAdminUserDto]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "updateAdminUser", null);
__decorate([
    (0, common_1.Get)('reports'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    (0, admin_roles_decorator_1.AdminRoles)(_prisma_1.AdminRole.SUPER_ADMIN, _prisma_1.AdminRole.OPERATIONS_ADMIN, _prisma_1.AdminRole.MODERATOR, _prisma_1.AdminRole.SUPPORT),
    (0, swagger_1.ApiOperation)({ summary: 'List abuse reports' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [admin_dto_1.ListReportsQueryDto]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "listReports", null);
__decorate([
    (0, common_1.Get)('reports/:id'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    (0, admin_roles_decorator_1.AdminRoles)(_prisma_1.AdminRole.SUPER_ADMIN, _prisma_1.AdminRole.OPERATIONS_ADMIN, _prisma_1.AdminRole.MODERATOR, _prisma_1.AdminRole.SUPPORT),
    (0, swagger_1.ApiOperation)({ summary: 'Get abuse report details' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getReport", null);
__decorate([
    (0, common_1.Patch)('reports/:id'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    (0, admin_roles_decorator_1.AdminRoles)(_prisma_1.AdminRole.SUPER_ADMIN, _prisma_1.AdminRole.MODERATOR),
    (0, swagger_1.ApiOperation)({ summary: 'Update abuse report status' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, admin_dto_1.UpdateReportStatusDto]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "updateReport", null);
__decorate([
    (0, common_1.Get)('sessions'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    (0, admin_roles_decorator_1.AdminRoles)(_prisma_1.AdminRole.SUPER_ADMIN, _prisma_1.AdminRole.OPERATIONS_ADMIN, _prisma_1.AdminRole.MODERATOR, _prisma_1.AdminRole.SUPPORT),
    (0, swagger_1.ApiOperation)({ summary: 'List guest sessions (non-secret fields only)' }),
    __param(0, (0, common_1.Query)('limit')),
    __param(1, (0, common_1.Query)('cursor')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "listSessions", null);
__decorate([
    (0, common_1.Get)('moderation/actions'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    (0, admin_roles_decorator_1.AdminRoles)(_prisma_1.AdminRole.SUPER_ADMIN, _prisma_1.AdminRole.MODERATOR),
    (0, swagger_1.ApiOperation)({ summary: 'List moderation actions' }),
    __param(0, (0, common_1.Query)('limit')),
    __param(1, (0, common_1.Query)('cursor')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "listModerationActions", null);
__decorate([
    (0, common_1.Post)('moderation/actions'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    (0, admin_roles_decorator_1.AdminRoles)(_prisma_1.AdminRole.SUPER_ADMIN, _prisma_1.AdminRole.MODERATOR),
    (0, swagger_1.ApiOperation)({
        summary: 'Apply moderation action (ban immediately disconnects active sockets)',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, admin_dto_1.CreateModerationActionDto]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "applyModerationAction", null);
__decorate([
    (0, common_1.Get)('audit-logs'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    (0, admin_roles_decorator_1.AdminRoles)(_prisma_1.AdminRole.SUPER_ADMIN, _prisma_1.AdminRole.OPERATIONS_ADMIN),
    (0, swagger_1.ApiOperation)({ summary: 'List admin audit logs' }),
    __param(0, (0, common_1.Query)('limit')),
    __param(1, (0, common_1.Query)('cursor')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "listAuditLogs", null);
__decorate([
    (0, common_1.Get)('analytics/overview'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    (0, admin_roles_decorator_1.AdminRoles)(_prisma_1.AdminRole.SUPER_ADMIN, _prisma_1.AdminRole.OPERATIONS_ADMIN),
    (0, swagger_1.ApiOperation)({ summary: 'Live platform overview metrics' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getOverview", null);
exports.AdminController = AdminController = __decorate([
    (0, swagger_1.ApiTags)('Admin Operations'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('api/v1/admin'),
    __metadata("design:paramtypes", [admin_auth_service_1.AdminAuthService,
        admin_moderation_service_1.AdminModerationService,
        admin_audit_service_1.AdminAuditService])
], AdminController);
//# sourceMappingURL=admin.controller.js.map