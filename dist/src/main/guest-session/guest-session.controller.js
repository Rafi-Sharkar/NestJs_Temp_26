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
exports.GuestSessionController = exports.GUEST_SESSION_COOKIE = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const throttler_1 = require("@nestjs/throttler");
const guest_session_dto_1 = require("./dto/guest-session.dto");
const guest_session_service_1 = require("./guest-session.service");
exports.GUEST_SESSION_COOKIE = 'sc_guest_token';
let GuestSessionController = class GuestSessionController {
    guestSessionService;
    constructor(guestSessionService) {
        this.guestSessionService = guestSessionService;
    }
    async createGuestSession(dto, req, res) {
        const clientIp = req.headers['x-forwarded-for']
            ?.split(',')[0]
            ?.trim() || req.ip;
        const { session, rawToken } = await this.guestSessionService.createSession(dto, clientIp);
        this.setSessionCookie(res, rawToken, new Date(session.expiresAt));
        return {
            session,
            socketToken: rawToken,
        };
    }
    async refreshSession(req, res) {
        const rawToken = this.extractToken(req);
        const session = await this.guestSessionService.refreshSession(rawToken);
        this.setSessionCookie(res, rawToken, new Date(session.expiresAt));
        return { session };
    }
    async endSession(req, res) {
        const rawToken = this.extractOptionalToken(req);
        if (rawToken) {
            await this.guestSessionService.revokeSessionByToken(rawToken);
        }
        res.clearCookie(exports.GUEST_SESSION_COOKIE, {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.COOKIE_SECURE === 'true',
            path: '/',
        });
        return { ended: true };
    }
    async getMe(req) {
        const rawToken = this.extractToken(req);
        const session = await this.guestSessionService.validateToken(rawToken);
        return { session };
    }
    async updatePreferences(req, dto) {
        const rawToken = this.extractToken(req);
        const session = await this.guestSessionService.updatePreferences(rawToken, dto);
        return { session };
    }
    extractOptionalToken(req) {
        const cookieToken = req.cookies?.[exports.GUEST_SESSION_COOKIE];
        if (cookieToken)
            return cookieToken;
        const authHeader = req.headers.authorization;
        if (authHeader?.startsWith('Bearer ')) {
            return authHeader.slice(7).trim();
        }
        return undefined;
    }
    extractToken(req) {
        const token = this.extractOptionalToken(req);
        if (!token) {
            throw new common_1.UnauthorizedException('Missing guest session token');
        }
        return token;
    }
    setSessionCookie(res, rawToken, expires) {
        res.cookie(exports.GUEST_SESSION_COOKIE, rawToken, {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.COOKIE_SECURE === 'true',
            expires,
            path: '/',
        });
    }
};
exports.GuestSessionController = GuestSessionController;
__decorate([
    (0, common_1.Post)('sessions/guest'),
    (0, throttler_1.Throttle)({ short: { limit: 5, ttl: 60000 } }),
    (0, swagger_1.ApiOperation)({ summary: 'Create an anonymous guest session' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [guest_session_dto_1.CreateGuestSessionDto, Object, Object]),
    __metadata("design:returntype", Promise)
], GuestSessionController.prototype, "createGuestSession", null);
__decorate([
    (0, common_1.Post)('sessions/refresh'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Refresh active guest session' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], GuestSessionController.prototype, "refreshSession", null);
__decorate([
    (0, common_1.Post)('sessions/end'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'End and revoke guest session' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], GuestSessionController.prototype, "endSession", null);
__decorate([
    (0, common_1.Get)('sessions/me'),
    (0, swagger_1.ApiOperation)({ summary: 'Get current guest session summary' }),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GuestSessionController.prototype, "getMe", null);
__decorate([
    (0, common_1.Put)('preferences'),
    (0, swagger_1.ApiOperation)({ summary: 'Update guest matching preferences' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, guest_session_dto_1.UpdatePreferencesDto]),
    __metadata("design:returntype", Promise)
], GuestSessionController.prototype, "updatePreferences", null);
exports.GuestSessionController = GuestSessionController = __decorate([
    (0, swagger_1.ApiTags)('Guest Sessions'),
    (0, common_1.Controller)('api/v1'),
    __metadata("design:paramtypes", [guest_session_service_1.GuestSessionService])
], GuestSessionController);
//# sourceMappingURL=guest-session.controller.js.map