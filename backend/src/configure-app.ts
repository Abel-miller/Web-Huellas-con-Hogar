import { StandardSchemaValidationPipe, type INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import type { Env } from './config/env.schema.js';
import { resolveStorageRoot, UPLOADS_PUBLIC_PREFIX } from './modules/photos/local-media.storage.js';

/**
 * Configuración compartida entre `main.ts` y las pruebas e2e: la app de pruebas no pasa
 * por `main.ts`, así que sin esto no tendría prefijo, validación ni CORS.
 */
export function configureApp(app: INestApplication): void {
  const config = app.get<ConfigService<Env, true>>(ConfigService);
  const swaggerEnabled =
    config.get('SWAGGER_ENABLED', { infer: true }) ?? config.get('NODE_ENV', { infer: true }) !== 'production';

  // Las sondas de salud van sin prefijo, para el balanceador o el monitoreo.
  app.setGlobalPrefix('api', { exclude: ['health', 'ready'] });
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  // La interfaz de Swagger usa scripts en línea: solo se relaja la CSP cuando está activa.
  // CORP cross-origin permite que el frontend en otro puerto cargue fotos y videos servidos en /uploads.
  app.use(
    helmet({
      contentSecurityPolicy: swaggerEnabled ? false : undefined,
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  );
  app.enableCors({
    origin: config
      .get('CORS_ORIGIN', { infer: true })
      .split(',')
      .map((origin) => origin.trim()),
  });

  const uploadsRoot = resolveStorageRoot(config.get('STORAGE_LOCAL_PATH', { infer: true }));
  if ('useStaticAssets' in app && typeof app.useStaticAssets === 'function') {
    (app as NestExpressApplication).useStaticAssets(uploadsRoot, {
      prefix: UPLOADS_PUBLIC_PREFIX,
      maxAge: '365d',
      immutable: true,
    });
  }

  app.enableShutdownHooks();

  if (swaggerEnabled) {
    const document = new DocumentBuilder()
      .setTitle('Huellas con Hogar · API')
      .setDescription('API de la plataforma de adopción del Refugio Animal Patitas Seguras.')
      .setVersion('0.1.0')
      .addBearerAuth()
      .build();
    SwaggerModule.setup('docs', app, () => SwaggerModule.createDocument(app, document));
  }
}
