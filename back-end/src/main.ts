import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import * as cookieParser from 'cookie-parser';
import { MongoExceptionFilter } from './exception-filter/mongoException';
import { IoAdapter } from '@nestjs/platform-socket.io';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { allowedOrigins } from './config/corse';
import * as express from 'express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.use(express.json({ limit: '30mb' }));
  app.use(express.urlencoded({ extended: true, limit: '30mb' }));
  // Static file serving (e.g., images)
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });

  app.useStaticAssets(join(__dirname, '..', 'public'), {
    prefix: '/', // یا مثلاً '/web/' اگه بخوای همه رو با مسیر مشخص لود کنی
  });
  // Cookie parser
  app.use(cookieParser());

  // Versioning (v1, v2, etc.)
  app.enableVersioning({
    type: VersioningType.URI,
  });

  // Enable WebSocket adapter
  app.useWebSocketAdapter(new IoAdapter(app));

  // Swagger config
  const config = new DocumentBuilder()
    .setTitle('API')
    .setDescription('API description')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('/api', app, document);

  // CORS config
  app.enableCors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true); // allow tools like curl/Postman

      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.warn(`🚫 Blocked by CORS: ${origin}`);
        callback(null, false); // ❗ اینجا خطا نده، فقط رد کن
      }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
    credentials: true,
    preflightContinue: false,
    optionsSuccessStatus: 204,
  });

  // Helmet security
  app.use(
    helmet({
      crossOriginEmbedderPolicy: false,
    }),
  );

  // Global Pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
    }),
  );

  // Global Exception Filters
  app.useGlobalFilters(new MongoExceptionFilter());

  // Global API prefix
  app.setGlobalPrefix('api');

  // Start server
  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
