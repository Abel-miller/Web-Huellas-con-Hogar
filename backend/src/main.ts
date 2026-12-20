import { ConsoleLogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';
import type { Env } from './config/env.schema.js';
import { configureApp } from './configure-app.js';

async function bootstrap() {
  const production = process.env.NODE_ENV === 'production';
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    // En producción: JSON por stdout, listo para que la plataforma lo recoja.
    logger: new ConsoleLogger({
      json: production,
      logLevels: production ? ['log', 'warn', 'error', 'fatal'] : undefined,
      redact: ['password', 'authorization'],
    }),
  });
  configureApp(app);

  const port = app.get<ConfigService<Env, true>>(ConfigService).get('BACKEND_PORT', { infer: true });
  // 0.0.0.0 para que también escuche dentro de un contenedor.
  await app.listen(port, '0.0.0.0');
}

await bootstrap();
