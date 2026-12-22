import { ENVEnum } from '@/common/enum/env.enum';
import { INestApplicationContext, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { IoAdapter } from '@nestjs/platform-socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import Redis from 'ioredis';
import { ServerOptions } from 'socket.io';

export class RedisIoAdapter extends IoAdapter {
  private readonly logger = new Logger(RedisIoAdapter.name);
  private adapterConstructor: ReturnType<typeof createAdapter> | null = null;
  private pubClient: Redis | null = null;
  private subClient: Redis | null = null;

  constructor(
    private readonly app: INestApplicationContext,
    private readonly corsOrigins: string[],
  ) {
    super(app);
  }

  async connectToRedis(): Promise<void> {
    const configService = this.app.get(ConfigService);
    const host = configService.getOrThrow<string>(ENVEnum.REDIS_HOST);
    const port = parseInt(
      configService.getOrThrow<string>(ENVEnum.REDIS_PORT),
      10,
    );

    this.pubClient = new Redis({
      host,
      port,
      retryStrategy: (times) => Math.min(times * 50, 2000),
      maxRetriesPerRequest: null,
    });
    this.subClient = this.pubClient.duplicate();

    this.pubClient.on('error', (err) => {
      this.logger.error(`Socket.IO Redis pub error: ${err.message}`);
    });
    this.subClient.on('error', (err) => {
      this.logger.error(`Socket.IO Redis sub error: ${err.message}`);
    });

    await Promise.all([
      this.waitForReady(this.pubClient),
      this.waitForReady(this.subClient),
    ]);

    this.adapterConstructor = createAdapter(this.pubClient, this.subClient);
    this.logger.log('Socket.IO Redis adapter connected');
  }

  createIOServer(port: number, options?: ServerOptions) {
    const server = super.createIOServer(port, {
      ...options,
      maxHttpBufferSize: 16 * 1024, // 16 KB cap per socket payload
      cors: {
        origin: this.corsOrigins,
        methods: ['GET', 'POST'],
        credentials: true,
      },
    });

    if (this.adapterConstructor) {
      server.adapter(this.adapterConstructor);
    }

    return server;
  }

  async close(): Promise<void> {
    await Promise.all([
      this.pubClient?.status !== 'end' ? this.pubClient?.quit() : Promise.resolve(),
      this.subClient?.status !== 'end' ? this.subClient?.quit() : Promise.resolve(),
    ]);
  }

  private waitForReady(client: Redis): Promise<void> {
    if (client.status === 'ready') {
      return Promise.resolve();
    }
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(
        () => reject(new Error('RedisIoAdapter connection timeout')),
        5000,
      );
      client.once('ready', () => {
        clearTimeout(timeout);
        resolve();
      });
      client.once('error', (err) => {
        clearTimeout(timeout);
        reject(err);
      });
    });
  }
}
