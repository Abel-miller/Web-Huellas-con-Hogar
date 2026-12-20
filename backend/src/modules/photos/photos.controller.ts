import {
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  UploadedFile,
  UseInterceptors,
  Body,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { Can } from '@nestjs/authorization';
import { memoryStorage } from 'multer';
import { MAX_VIDEO_BYTES, type UploadedMediaFile } from './media-validation.js';
import {
  animalIdParamSchema,
  mediaIdParamSchema,
  reorderMediaSchema,
  type ReorderMedia,
} from './photos.schemas.js';
import { PhotosService } from './photos.service.js';

@ApiTags('Medios (panel)')
@ApiBearerAuth()
@Can.Anyone()
@Controller('admin/animals/:animalId/media')
export class PhotosController {
  constructor(private readonly photos: PhotosService) {}

  @Get()
  list(@Param('animalId', { schema: animalIdParamSchema }) animalId: string) {
    return this.photos.list(animalId);
  }

  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['file'],
      properties: {
        file: {
          type: 'string',
          format: 'binary',
          description: 'Foto (JPG, PNG, WebP hasta 10 MB) o video (MP4, WebM, MOV hasta 50 MB).',
        },
      },
    },
  })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      limits: { fileSize: MAX_VIDEO_BYTES, files: 1 },
    }),
  )
  upload(
    @Param('animalId', { schema: animalIdParamSchema }) animalId: string,
    @UploadedFile() file: UploadedMediaFile | undefined,
  ) {
    return this.photos.upload(animalId, file);
  }

  @Patch('reorder')
  reorder(
    @Param('animalId', { schema: animalIdParamSchema }) animalId: string,
    @Body({ schema: reorderMediaSchema }) body: ReorderMedia,
  ) {
    return this.photos.reorder(animalId, body.mediaIds);
  }

  @Delete(':mediaId')
  @HttpCode(204)
  remove(
    @Param('animalId', { schema: animalIdParamSchema }) animalId: string,
    @Param('mediaId', { schema: mediaIdParamSchema }) mediaId: string,
  ) {
    return this.photos.remove(animalId, mediaId);
  }
}
