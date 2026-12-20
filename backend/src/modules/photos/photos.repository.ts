import { Injectable } from '@nestjs/common';
import type { AnimalPhoto, MediaType } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service.js';

export interface CreateMediaRecord {
  animalId: string;
  url: string;
  type: MediaType;
  mimeType: string;
  sizeBytes: number;
  position: number;
}

@Injectable()
export class PhotosRepository {
  constructor(private readonly prisma: PrismaService) {}

  async animalExists(animalId: string): Promise<boolean> {
    const found = await this.prisma.animal.findUnique({ where: { id: animalId }, select: { id: true } });
    return found !== null;
  }

  listByAnimal(animalId: string): Promise<AnimalPhoto[]> {
    return this.prisma.animalPhoto.findMany({
      where: { animalId },
      orderBy: [{ position: 'asc' }, { createdAt: 'asc' }],
    });
  }

  findById(animalId: string, mediaId: string): Promise<AnimalPhoto | null> {
    return this.prisma.animalPhoto.findFirst({ where: { id: mediaId, animalId } });
  }

  create(data: CreateMediaRecord): Promise<AnimalPhoto> {
    return this.prisma.animalPhoto.create({ data });
  }

  async reorder(animalId: string, mediaIds: string[]): Promise<AnimalPhoto[]> {
    await this.prisma.$transaction(
      mediaIds.map((id, position) =>
        this.prisma.animalPhoto.updateMany({
          where: { id, animalId },
          data: { position },
        }),
      ),
    );
    return this.listByAnimal(animalId);
  }

  async deleteAndCompact(animalId: string, mediaId: string): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      await tx.animalPhoto.delete({ where: { id: mediaId } });
      const remaining = await tx.animalPhoto.findMany({
        where: { animalId },
        orderBy: [{ position: 'asc' }, { createdAt: 'asc' }],
        select: { id: true },
      });
      for (let i = 0; i < remaining.length; i++) {
        await tx.animalPhoto.update({
          where: { id: remaining[i].id },
          data: { position: i },
        });
      }
    });
  }
}
