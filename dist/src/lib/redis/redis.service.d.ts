import { OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';
import { ConfigService } from '@nestjs/config';
export declare class RedisService implements OnModuleDestroy {
    private configService;
    private client;
    constructor(configService: ConfigService);
    private initializeRedis;
    get(key: string): Promise<string | null>;
    getJson<T>(key: string): Promise<T | null>;
    set(key: string, value: string, expirationInSeconds?: number): Promise<void>;
    setJson(key: string, value: any, expirationInSeconds?: number): Promise<void>;
    delete(key: string): Promise<number>;
    deleteMany(keys: string[]): Promise<number>;
    exists(key: string): Promise<boolean>;
    getTTL(key: string): Promise<number>;
    expireAt(key: string, expirationInSeconds: number): Promise<number>;
    flush(): Promise<void>;
    getClient(): Redis;
    onModuleDestroy(): Promise<void>;
    close(): Promise<void>;
}
