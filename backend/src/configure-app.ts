import { StandardSchemaValidationPipe, type INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import type { Env } from './config/env.schema.js';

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
  app.use(helmet({ contentSecurityPolicy: swaggerEnabled ? false : undefined }));
  app.enableCors({
    origin: config
      .get('CORS_ORIGIN', { infer: true })
      .split(',')
      .map((origin) => origin.trim()),
  });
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
