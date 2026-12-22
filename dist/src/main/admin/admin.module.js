"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminModule = void 0;
const common_1 = require("@nestjs/common");
const guest_session_module_1 = require("../guest-session/guest-session.module");
const stranger_chat_module_1 = require("../stranger-chat/stranger-chat.module");
const admin_audit_service_1 = require("./admin-audit.service");
const admin_auth_service_1 = require("./admin-auth.service");
const admin_controller_1 = require("./admin.controller");
const admin_moderation_service_1 = require("./admin-moderation.service");
const admin_auth_guard_1 = require("./guards/admin-auth.guard");
let AdminModule = class AdminModule {
};
exports.AdminModule = AdminModule;
exports.AdminModule = AdminModule = __decorate([
    (0, common_1.Module)({
        imports: [guest_session_module_1.GuestSessionModule, stranger_chat_module_1.StrangerChatModule],
        controllers: [admin_controller_1.AdminController],
        providers: [
            admin_audit_service_1.AdminAuditService,
            admin_auth_service_1.AdminAuthService,
            admin_moderation_service_1.AdminModerationService,
            admin_auth_guard_1.AdminAuthGuard,
        ],
    })
], AdminModule);
//# sourceMappingURL=admin.module.js.map