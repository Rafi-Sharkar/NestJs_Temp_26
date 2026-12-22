import { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { RedisService } from './redis.service';
export declare const CacheKey: (key: string, ttl?: number) => import("@nestjs/common").CustomDecorator<string>;
export declare class CacheInterceptor implements NestInterceptor {
    private redisService;
    constructor(redisService: RedisService);
    intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>>;
    private generateCacheKey;
}
export declare class InvalidateCacheInterceptor implements NestInterceptor {
    private redisService;
    constructor(redisService: RedisService);
    intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>>;
}
export declare const InvalidateCache: (pattern: string) => import("@nestjs/common").CustomDecorator<string>;
