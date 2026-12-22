"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const stripe_1 = __importDefault(require("stripe"));
const mail_module_1 = require("./mail/mail.module");
const prisma_module_1 = require("./prisma/prisma.module");
const utils_module_1 = require("./utils/utils.module");
const redis_module_1 = require("./redis/redis.module");
let LibModule = class LibModule {
};
exports.LibModule = LibModule;
exports.LibModule = LibModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule, mail_module_1.MailModule, utils_module_1.UtilsModule, redis_module_1.RedisModule],
        providers: [
            {
                provide: 'STRIPE_CLIENT',
                inject: [config_1.ConfigService],
                useFactory: (config) => {
                    const key = config.get('STRIPE_SECRET_KEY');
                    return key
                        ? new stripe_1.default(key, { apiVersion: '2026-02-25.clover' })
                        : null;
                },
            },
        ],
        exports: ['STRIPE_CLIENT', redis_module_1.RedisModule],
    })
], LibModule);
//# sourceMappingURL=lib.module.js.map