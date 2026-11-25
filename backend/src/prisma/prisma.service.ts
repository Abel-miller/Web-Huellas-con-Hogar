import { Injectable, type OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@prisma/client';
import type { Env } from '../config/env.schema.js';

/**
 * Único cliente de base de datos de la app. Conecta de forma perezosa en la primera
 * consulta, así que arrancar sin base de datos no falla; `/ready` es quien la comprueba.
 */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor(config: ConfigService<Env, true>) {
    super({ datasourceUrl: config.get('DATABASE_URL', { infer: true }) });
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
