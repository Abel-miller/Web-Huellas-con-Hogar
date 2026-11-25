import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

/** Infraestructura compartida: la única excepción global junto con la configuración. */
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
