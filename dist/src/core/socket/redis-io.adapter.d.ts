import { INestApplicationContext } from '@nestjs/common';
import { IoAdapter } from '@nestjs/platform-socket.io';
import { ServerOptions } from 'socket.io';
export declare class RedisIoAdapter extends IoAdapter {
    private readonly app;
    private readonly corsOrigins;
    private readonly logger;
    private adapterConstructor;
    private pubClient;
    private subClient;
    constructor(app: INestApplicationContext, corsOrigins: string[]);
    connectToRedis(): Promise<void>;
    createIOServer(port: number, options?: ServerOptions): any;
    close(): Promise<void>;
    private waitForReady;
}
