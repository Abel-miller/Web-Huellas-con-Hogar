import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { SkipThrottle } from '@nestjs/throttler';
import { PrismaService } from '../../prisma/prisma.service.js';

/** Sondas fuera del prefijo `/api` para el balanceador o el monitoreo. */
@Public()
@SkipThrottle()
@Controller()
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  /** Liveness: el proceso está vivo. Nunca toca la base de datos. */
  @Get('health')
  health() {
    return { status: 'ok' };
  }

  /** Readiness: puede atender peticiones, es decir, la base de datos responde. */
  @Get('ready')
  async ready() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return { status: 'ready' };
    } catch {
      throw new ServiceUnavailableException({ status: 'unavailable', database: 'down' });
    }
  }
}
