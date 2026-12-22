import {
  Controller,
  Get,
  HttpStatus,
  Res,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { SkipThrottle } from '@nestjs/throttler';
import { Response } from 'express';
import * as os from 'os';
import { PrismaService } from '@/lib/prisma/prisma.service';
import { RedisService } from '@/lib/redis/redis.service';

interface DependencyCheckResult {
  status: 'up' | 'down';
  latencyMs: number;
  error?: string;
}

@ApiTags('Health')
@SkipThrottle()
@Controller('api/v1/health')
export class HealthController {
  private readonly instanceId = process.env.INSTANCE_ID || os.hostname();

  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  @Get('live')
  @ApiOperation({ summary: 'Process liveness probe' })
  live() {
    return {
      status: 'ok',
      instanceId: this.instanceId,
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
    };
  }

  @Get('ready')
  @ApiOperation({ summary: 'Readiness probe checking PostgreSQL and Redis' })
  async ready(@Res({ passthrough: true }) res: Response) {
    const [postgres, redis] = await Promise.all([
      this.checkPostgres(),
      this.checkRedis(),
    ]);

    const allHealthy = postgres.status === 'up' && redis.status === 'up';
    if (!allHealthy) {
      res.status(HttpStatus.SERVICE_UNAVAILABLE);
      throw new ServiceUnavailableException({
        status: 'degraded',
        instanceId: this.instanceId,
        checks: { postgres, redis },
        timestamp: new Date().toISOString(),
      });
    }

    return {
      status: 'ready',
      instanceId: this.instanceId,
      checks: { postgres, redis },
      timestamp: new Date().toISOString(),
    };
  }

  @Get('details')
  @ApiOperation({
    summary: 'Internal diagnostic health status (restrict to monitoring network)',
  })
  async details() {
    const [postgres, redis] = await Promise.all([
      this.checkPostgres(),
      this.checkRedis(),
    ]);

    const memory = process.memoryUsage();
    return {
      status: postgres.status === 'up' && redis.status === 'up' ? 'healthy' : 'degraded',
      instanceId: this.instanceId,
      nodeVersion: process.version,
      uptimeSeconds: Math.floor(process.uptime()),
      memoryBytes: {
        rss: memory.rss,
        heapUsed: memory.heapUsed,
        heapTotal: memory.heapTotal,
      },
      checks: { postgres, redis },
      timestamp: new Date().toISOString(),
    };
  }

  private async checkPostgres(): Promise<DependencyCheckResult> {
    const start = Date.now();
    try {
      await Promise.race([
        this.prisma.client.$queryRaw`SELECT 1`,
        this.timeoutReject(1500, 'PostgreSQL healthcheck timeout'),
      ]);
      return { status: 'up', latencyMs: Date.now() - start };
    } catch (err) {
      return {
        status: 'down',
        latencyMs: Date.now() - start,
        error: err instanceof Error ? err.message : 'Unknown error',
      };
    }
  }

  private async checkRedis(): Promise<DependencyCheckResult> {
    const start = Date.now();
    try {
      const pong = await Promise.race([
        this.redis.getClient().ping(),
        this.timeoutReject(1500, 'Redis healthcheck timeout'),
      ]);
      if (pong !== 'PONG') {
        throw new Error(`Unexpected Redis PING response: ${pong}`);
      }
      return { status: 'up', latencyMs: Date.now() - start };
    } catch (err) {
      return {
        status: 'down',
        latencyMs: Date.now() - start,
        error: err instanceof Error ? err.message : 'Unknown error',
      };
    }
  }

  private timeoutReject(ms: number, message: string): Promise<never> {
    return new Promise((_, reject) =>
      setTimeout(() => reject(new Error(message)), ms),
    );
  }
}
