import { Module } from '@nestjs/common';
import { AdminAnimalsController, PublicAnimalsController } from './animals.controller.js';
import { AnimalsRepository } from './animals.repository.js';
import { AnimalsService } from './animals.service.js';

@Module({
  controllers: [PublicAnimalsController, AdminAnimalsController],
  providers: [AnimalsService, AnimalsRepository],
})
export class AnimalsModule {}
