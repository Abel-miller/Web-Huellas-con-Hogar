import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { MEDIA_STORAGE, type MediaStorage } from './media-storage.port.js';
import {
  MAX_MEDIA_PER_ANIMAL,
  MAX_VIDEOS_PER_ANIMAL,
  validateUploadedMedia,
  type UploadedMediaFile,
} from './media-validation.js';
import { toMediaResponse, type AnimalMediaResponse } from './photos.mapper.js';
import { PhotosRepository } from './photos.repository.js';

@Injectable()
export class PhotosService {
  private readonly logger = new Logger(PhotosService.name);

  constructor(
    private readonly repository: PhotosRepository,
    @Inject(MEDIA_STORAGE) private readonly storage: MediaStorage,
  ) {}

  async list(animalId: string): Promise<AnimalMediaResponse[]> {
    await this.ensureAnimalExists(animalId);
    const items = await this.repository.listByAnimal(animalId);
    return items.map(toMediaResponse);
  }

  async upload(animalId: string, file: UploadedMediaFile | undefined): Promise<AnimalMediaResponse> {
    await this.ensureAnimalExists(animalId);
    const detected = validateUploadedMedia(file);

    const existing = await this.repository.listByAnimal(animalId);
    if (existing.length >= MAX_MEDIA_PER_ANIMAL) {
      throw new ConflictException(`Cada animal admite como máximo ${MAX_MEDIA_PER_ANIMAL} archivos.`);
    }
    if (detected.type === 'VIDEO') {
      const videoCount = existing.filter((item) => item.type === 'VIDEO').length;
      if (videoCount >= MAX_VIDEOS_PER_ANIMAL) {
        throw new ConflictException(`Cada animal admite como máximo ${MAX_VIDEOS_PER_ANIMAL} videos.`);
      }
    }

    const stored = await this.storage.save({
      animalId,
      extension: detected.extension,
      buffer: file!.buffer,
    });

    try {
      const created = await this.repository.create({
        animalId,
        url: stored.url,
        type: detected.type,
        mimeType: detected.mimeType,
        sizeBytes: file!.size || file!.buffer.length,
        position: existing.length,
      });
      return toMediaResponse(created);
    } catch (error) {
      // Compensación: si falla la DB, no dejar el archivo huérfano en disco.
      await this.storage.delete(stored.key).catch((cleanupError: unknown) => {
        this.logger.warn(`No se pudo limpiar archivo huérfano ${stored.key}: ${String(cleanupError)}`);
      });
      throw error;
    }
  }

  async reorder(animalId: string, mediaIds: string[]): Promise<AnimalMediaResponse[]> {
    await this.ensureAnimalExists(animalId);
    const existing = await this.repository.listByAnimal(animalId);

    const unique = new Set(mediaIds);
    if (unique.size !== mediaIds.length) {
      throw new BadRequestException('La lista de IDs contiene duplicados.');
    }

    const existingIds = new Set(existing.map((item) => item.id));
    if (existingIds.size !== unique.size || [...unique].some((id) => !existingIds.has(id))) {
      throw new BadRequestException(
        'La lista debe incluir exactamente todos los archivos actuales de este animal.',
      );
    }

    const reordered = await this.repository.reorder(animalId, mediaIds);
    return reordered.map(toMediaResponse);
  }

  async remove(animalId: string, mediaId: string): Promise<void> {
    await this.ensureAnimalExists(animalId);
    const target = await this.repository.findById(animalId, mediaId);
    if (!target) throw new NotFoundException('Archivo multimedia no encontrado');

    await this.repository.deleteAndCompact(animalId, mediaId);

    await this.storage.delete(target.url).catch((error: unknown) => {
      this.logger.warn(`No se pudo eliminar el archivo ${target.url} del almacenamiento: ${String(error)}`);
    });
  }

  private async ensureAnimalExists(animalId: string): Promise<void> {
    const exists = await this.repository.animalExists(animalId);
    if (!exists) throw new NotFoundException('Animal no encontrado');
  }
}
