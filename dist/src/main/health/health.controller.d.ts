import { Response } from 'express';
import { PrismaService } from "../../lib/prisma/prisma.service";
import { RedisService } from "../../lib/redis/redis.service";
interface DependencyCheckResult {
    status: 'up' | 'down';
    latencyMs: number;
    error?: string;
}
export declare class HealthController {
    private readonly prisma;
    private readonly redis;
    private readonly instanceId;
    constructor(prisma: PrismaService, redis: RedisService);
    live(): {
        status: string;
        instanceId: string;
        uptimeSeconds: number;
        timestamp: string;
    };
    ready(res: Response): Promise<{
        status: string;
        instanceId: string;
        checks: {
            postgres: DependencyCheckResult;
            redis: DependencyCheckResult;
        };
        timestamp: string;
    }>;
    details(): Promise<{
        status: string;
        instanceId: string;
        nodeVersion: string;
        uptimeSeconds: number;
        memoryBytes: {
            rss: number;
            heapUsed: number;
            heapTotal: number;
        };
        checks: {
            postgres: DependencyCheckResult;
            redis: DependencyCheckResult;
        };
        timestamp: string;
    }>;
    private checkPostgres;
    private checkRedis;
    private timeoutReject;
}
export {};
