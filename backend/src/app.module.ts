import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { envSchema, type Env } from './config/env.schema.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AdoptionRequestsModule } from './modules/adoption-requests/adoption-requests.module.js';
import { AnimalsModule } from './modules/animals/animals.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { HealthModule } from './modules/health/health.module.js';
import { PhotosModule } from './modules/photos/photos.module.js';
import { ReportsModule } from './modules/reports/reports.module.js';
import { UsersModule } from './modules/users/users.module.js';

/** El módulo raíz solo compone: sin controladores ni servicios propios. */
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // backend/.env tiene prioridad; si no existe, se usa el .env de la raíz del repositorio.
      envFilePath: ['.env', '../.env'],
      validationSchema: envSchema,
    }),
    // Autenticación va antes que autorización: el guard de la segunda lee al usuario del primero.
    AuthenticationModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Env, true>) => ({
        accessToken: {
          key: config.get('JWT_SECRET', { infer: true }),
          ttl: config.get('JWT_EXPIRES_IN', { infer: true }),
        },
        // API solo con Bearer: al vencer el token, el personal vuelve a iniciar sesión.
        refreshToken: false,
      }),
    }),
    AuthorizationModule.forRoot(),
    // Límite general por IP; los endpoints públicos sensibles declaran uno más estricto.
    ThrottlerModule.forRoot({ throttlers: [{ ttl: 60_000, limit: 100 }] }),
    PrismaModule,
    HealthModule,
    UsersModule,
    AuthModule,
    AnimalsModule,
    PhotosModule,
    AdoptionRequestsModule,
    ReportsModule,
  ],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
