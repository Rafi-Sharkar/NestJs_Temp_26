"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const bodyParser = __importStar(require("body-parser"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const app_module_1 = require("./app.module");
const env_enum_1 = require("./common/enum/env.enum");
const http_exception_filter_1 = require("./core/filter/http-exception.filter");
const redis_io_adapter_1 = require("./core/socket/redis-io.adapter");
require("dotenv/config");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const configService = app.get(config_1.ConfigService);
    const logger = new common_1.Logger();
    app.enableShutdownHooks();
    const rawCorsOrigins = configService.get('CORS_ORIGINS');
    const corsOrigins = rawCorsOrigins
        ? rawCorsOrigins
            .split(',')
            .map((origin) => origin.trim())
            .filter(Boolean)
        : [
            'http://localhost:3000',
            'http://localhost:3001',
            'http://localhost:5173',
            'http://localhost:5174',
            'http://localhost:5000',
            'http://localhost:5020',
        ];
    app.enableCors({
        origin: corsOrigins,
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
        credentials: true,
    });
    const redisIoAdapter = new redis_io_adapter_1.RedisIoAdapter(app, corsOrigins);
    await redisIoAdapter.connectToRedis();
    app.useWebSocketAdapter(redisIoAdapter);
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, transform: true }));
    app.useGlobalFilters(new http_exception_filter_1.AllExceptionsFilter());
    app.use('/webhook/stripe', bodyParser.raw({
        type: 'application/json',
        verify: (req, _res, buf) => {
            req.rawBody = buf;
        },
    }));
    app.use(bodyParser.json({ limit: '50mb' }));
    app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
    app.use((0, cookie_parser_1.default)());
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Stranger Chat Platform API')
        .setDescription('Anonymous Stranger Chat Platform — REST & Admin Operations API.')
        .setVersion('1.0')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    let totalEndpoints = 0;
    const totalPaths = document.paths ? Object.keys(document.paths).length : 0;
    if (document.paths) {
        const methods = [
            'get',
            'post',
            'put',
            'delete',
            'patch',
            'options',
            'head',
            'trace',
        ];
        for (const path in document.paths) {
            const pathItem = document.paths[path];
            if (pathItem) {
                for (const method of methods) {
                    if (pathItem[method]) {
                        totalEndpoints++;
                    }
                }
            }
        }
    }
    if (document.info) {
        document.info.description =
            `### 📊 API Stats\n* **Total Endpoints (APIs):** ${totalEndpoints}\n* **Total Paths:** ${totalPaths}\n\n` +
                (document.info.description || '');
    }
    swagger_1.SwaggerModule.setup('docs', app, document, {
        swaggerOptions: {
            persistAuthorization: true,
        },
    });
    const port = parseInt(configService.get(env_enum_1.ENVEnum.PORT) ?? '5000', 10);
    await app.listen(port);
    logger.log(`Application is running on: http://localhost:${port}/docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map