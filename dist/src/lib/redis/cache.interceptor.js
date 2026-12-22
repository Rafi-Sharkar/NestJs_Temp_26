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
exports.InvalidateCache = exports.InvalidateCacheInterceptor = exports.CacheInterceptor = exports.CacheKey = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
const operators_1 = require("rxjs/operators");
const redis_service_1 = require("./redis.service");
const CacheKey = (key, ttl) => (0, common_1.SetMetadata)('cacheKey', { key, ttl });
exports.CacheKey = CacheKey;
let CacheInterceptor = class CacheInterceptor {
    redisService;
    constructor(redisService) {
        this.redisService = redisService;
    }
    async intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        const metadata = Reflect.getMetadata('cacheKey', context.getHandler());
        if (!metadata) {
            return next.handle();
        }
        const { key: baseKey, ttl = 3600 } = metadata;
        const cacheKey = this.generateCacheKey(baseKey, request);
        try {
            const cachedData = await this.redisService.getJson(cacheKey);
            if (cachedData) {
                console.log(`✅ Cache hit for key: ${cacheKey}`);
                return (0, rxjs_1.of)({
                    ...cachedData,
                    _cacheHit: true,
                    _cacheKey: cacheKey,
                });
            }
        }
        catch (error) {
            console.error(`❌ Cache retrieval error: ${error.message}`);
        }
        return next.handle().pipe((0, operators_1.tap)(async (data) => {
            try {
                if (data && data.data) {
                    await this.redisService.setJson(cacheKey, {
                        ...data.data,
                        _cachedAt: new Date().toISOString(),
                    }, ttl);
                    console.log(`💾 Cached response for key: ${cacheKey} (TTL: ${ttl}s)`);
                }
            }
            catch (error) {
                console.error(`❌ Cache set error: ${error.message}`);
            }
        }));
    }
    generateCacheKey(baseKey, request) {
        const userId = request.user?.id;
        const queryString = JSON.stringify(request.query || {});
        if (userId) {
            return `${baseKey}:${userId}:${queryString}`;
        }
        return `${baseKey}:${queryString}`;
    }
};
exports.CacheInterceptor = CacheInterceptor;
exports.CacheInterceptor = CacheInterceptor = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [redis_service_1.RedisService])
], CacheInterceptor);
let InvalidateCacheInterceptor = class InvalidateCacheInterceptor {
    redisService;
    constructor(redisService) {
        this.redisService = redisService;
    }
    async intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        const metadata = Reflect.getMetadata('invalidateCache', context.getHandler());
        if (!metadata) {
            return next.handle();
        }
        const { pattern } = metadata;
        return next.handle().pipe((0, operators_1.tap)(async () => {
            try {
                const client = this.redisService.getClient();
                const keys = await client.keys(pattern);
                if (keys.length > 0) {
                    await this.redisService.deleteMany(keys);
                    console.log(`🗑️ Invalidated ${keys.length} cache keys matching: ${pattern}`);
                }
            }
            catch (error) {
                console.error(`❌ Cache invalidation error: ${error.message}`);
            }
        }));
    }
};
exports.InvalidateCacheInterceptor = InvalidateCacheInterceptor;
exports.InvalidateCacheInterceptor = InvalidateCacheInterceptor = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [redis_service_1.RedisService])
], InvalidateCacheInterceptor);
const InvalidateCache = (pattern) => (0, common_1.SetMetadata)('invalidateCache', { pattern });
exports.InvalidateCache = InvalidateCache;
//# sourceMappingURL=cache.interceptor.js.map