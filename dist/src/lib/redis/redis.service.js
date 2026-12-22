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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisService = void 0;
const common_1 = require("@nestjs/common");
const ioredis_1 = __importDefault(require("ioredis"));
const config_1 = require("@nestjs/config");
const env_enum_1 = require("../../common/enum/env.enum");
let RedisService = class RedisService {
    configService;
    client;
    constructor(configService) {
        this.configService = configService;
        this.initializeRedis();
    }
    initializeRedis() {
        const host = this.configService.getOrThrow(env_enum_1.ENVEnum.REDIS_HOST);
        const port = parseInt(this.configService.getOrThrow(env_enum_1.ENVEnum.REDIS_PORT), 10);
        this.client = new ioredis_1.default({
            host,
            port,
            retryStrategy: (times) => {
                const delay = Math.min(times * 50, 2000);
                return delay;
            },
            maxRetriesPerRequest: null,
        });
        this.client.on('error', (err) => {
            console.error('Redis connection error:', err);
        });
        this.client.on('connect', () => {
            console.log('✅ Redis connected successfully');
        });
    }
    async get(key) {
        return this.client.get(key);
    }
    async getJson(key) {
        const value = await this.client.get(key);
        if (!value)
            return null;
        try {
            return JSON.parse(value);
        }
        catch {
            return null;
        }
    }
    async set(key, value, expirationInSeconds) {
        if (expirationInSeconds) {
            await this.client.setex(key, expirationInSeconds, value);
        }
        else {
            await this.client.set(key, value);
        }
    }
    async setJson(key, value, expirationInSeconds) {
        const jsonString = JSON.stringify(value);
        await this.set(key, jsonString, expirationInSeconds);
    }
    async delete(key) {
        return this.client.del(key);
    }
    async deleteMany(keys) {
        if (keys.length === 0)
            return 0;
        return this.client.del(...keys);
    }
    async exists(key) {
        const result = await this.client.exists(key);
        return result === 1;
    }
    async getTTL(key) {
        return this.client.ttl(key);
    }
    async expireAt(key, expirationInSeconds) {
        return this.client.expire(key, expirationInSeconds);
    }
    async flush() {
        await this.client.flushdb();
    }
    getClient() {
        return this.client;
    }
    async onModuleDestroy() {
        await this.close();
    }
    async close() {
        if (this.client.status !== 'end') {
            await this.client.quit();
        }
    }
};
exports.RedisService = RedisService;
exports.RedisService = RedisService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], RedisService);
//# sourceMappingURL=redis.service.js.map