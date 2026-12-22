"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisIoAdapter = void 0;
const env_enum_1 = require("../../common/enum/env.enum");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const platform_socket_io_1 = require("@nestjs/platform-socket.io");
const redis_adapter_1 = require("@socket.io/redis-adapter");
const ioredis_1 = __importDefault(require("ioredis"));
class RedisIoAdapter extends platform_socket_io_1.IoAdapter {
    app;
    corsOrigins;
    logger = new common_1.Logger(RedisIoAdapter.name);
    adapterConstructor = null;
    pubClient = null;
    subClient = null;
    constructor(app, corsOrigins) {
        super(app);
        this.app = app;
        this.corsOrigins = corsOrigins;
    }
    async connectToRedis() {
        const configService = this.app.get(config_1.ConfigService);
        const host = configService.getOrThrow(env_enum_1.ENVEnum.REDIS_HOST);
        const port = parseInt(configService.getOrThrow(env_enum_1.ENVEnum.REDIS_PORT), 10);
        this.pubClient = new ioredis_1.default({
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
        this.adapterConstructor = (0, redis_adapter_1.createAdapter)(this.pubClient, this.subClient);
        this.logger.log('Socket.IO Redis adapter connected');
    }
    createIOServer(port, options) {
        const server = super.createIOServer(port, {
            ...options,
            maxHttpBufferSize: 16 * 1024,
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
    async close() {
        await Promise.all([
            this.pubClient?.status !== 'end' ? this.pubClient?.quit() : Promise.resolve(),
            this.subClient?.status !== 'end' ? this.subClient?.quit() : Promise.resolve(),
        ]);
    }
    waitForReady(client) {
        if (client.status === 'ready') {
            return Promise.resolve();
        }
        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => reject(new Error('RedisIoAdapter connection timeout')), 5000);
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
exports.RedisIoAdapter = RedisIoAdapter;
//# sourceMappingURL=redis-io.adapter.js.map