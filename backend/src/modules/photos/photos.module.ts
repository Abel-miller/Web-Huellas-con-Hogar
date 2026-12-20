import { Module } from '@nestjs/common';
import { LocalMediaStorage } from './local-media.storage.js';
import { MEDIA_STORAGE } from './media-storage.port.js';
import { PhotosController } from './photos.controller.js';
import { PhotosRepository } from './photos.repository.js';
import { PhotosService } from './photos.service.js';

@Module({
  controllers: [PhotosController],
  providers: [
    PhotosService,
    PhotosRepository,
    LocalMediaStorage,
    { provide: MEDIA_STORAGE, useExisting: LocalMediaStorage },
  ],
})
export class PhotosModule {}
