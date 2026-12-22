"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MainModule = void 0;
const common_1 = require("@nestjs/common");
const admin_module_1 = require("./admin/admin.module");
const guest_session_module_1 = require("./guest-session/guest-session.module");
const health_module_1 = require("./health/health.module");
const stranger_chat_module_1 = require("./stranger-chat/stranger-chat.module");
const vps_fileupload_module_1 = require("./vps-fileupload/vps-fileupload.module");
let MainModule = class MainModule {
};
exports.MainModule = MainModule;
exports.MainModule = MainModule = __decorate([
    (0, common_1.Module)({
        imports: [
            health_module_1.HealthModule,
            guest_session_module_1.GuestSessionModule,
            stranger_chat_module_1.StrangerChatModule,
            admin_module_1.AdminModule,
            vps_fileupload_module_1.VpsFileUploadModule,
        ],
    })
], MainModule);
//# sourceMappingURL=main.module.js.map