import { Module } from '@nestjs/common';
import { NotificationsModule } from '../notifications/notifications.module.js';
import {
  AdminAdoptionRequestsController,
  PublicAdoptionRequestsController,
} from './adoption-requests.controller.js';
import { AdoptionRequestsRepository } from './adoption-requests.repository.js';
import { AdoptionRequestsService } from './adoption-requests.service.js';

@Module({
  imports: [NotificationsModule],
  controllers: [PublicAdoptionRequestsController, AdminAdoptionRequestsController],
  providers: [AdoptionRequestsService, AdoptionRequestsRepository],
})
export class AdoptionRequestsModule {}
