import 'reflect-metadata';

import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';
import { ENVEnum } from './common/enum/env.enum';
import { AllExceptionsFilter } from './core/filter/http-exception.filter';
import { RedisIoAdapter } from './core/socket/redis-io.adapter';
import 'dotenv/config';

async function bootstrap() {
  // ✅ Remove rawBody: true — we handle it manually via verify callback
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const logger = new Logger();

  // Enable graceful shutdown hooks (SIGTERM/SIGINT) for containers & zero-downtime restarts
  app.enableShutdownHooks();

  // * -------------------- enable cors -----------------------------
  const rawCorsOrigins = configService.get<string>('CORS_ORIGINS');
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

  // * -------------------- distributed Socket.IO Redis adapter ----------------
  const redisIoAdapter = new RedisIoAdapter(app, corsOrigins);
  await redisIoAdapter.connectToRedis();
  app.useWebSocketAdapter(redisIoAdapter);

  // * ----------------- add global pipes ----------------------
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // * ------------------ add global filters error handler ------------------------
  app.useGlobalFilters(new AllExceptionsFilter());

  // * ✅ STEP 1 — Stripe webhook raw body parser MUST come FIRST
  // before any JSON parser, otherwise the body stream is already consumed
  app.use(
    '/webhook/stripe',
    bodyParser.raw({
      type: 'application/json',
      verify: (req: any, _res: any, buf: Buffer) => {
        req.rawBody = buf;
      },
    }),
  );

  // * ✅ STEP 2 — JSON + URL-encoded parsers for all other routes
  app.use(bodyParser.json({ limit: '50mb' }));
  app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

  // * ✅ STEP 3 — Cookie parser after body parsers
  app.use(cookieParser());

  // * ---------------- configure Swagger ---------------------------
  const config = new DocumentBuilder()
    .setTitle('Stranger Chat Platform API')
    .setDescription(
      'Anonymous Stranger Chat Platform — REST & Admin Operations API.',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // Count total endpoints (operations) and unique paths (routes)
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
          if ((pathItem as any)[method]) {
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

  SwaggerModule.setup('docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  // * -------------------- set port -----------------------------
  const port = parseInt(configService.get<string>(ENVEnum.PORT) ?? '5000', 10);

  await app.listen(port);
  logger.log(`Application is running on: http://localhost:${port}/docs`);
}
bootstrap();
