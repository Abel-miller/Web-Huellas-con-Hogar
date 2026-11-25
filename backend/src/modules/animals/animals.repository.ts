import { Injectable } from '@nestjs/common';
import { AnimalStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service.js';
import type { AnimalRow } from './animals.mapper.js';
import type { AdminListQuery, PublicListQuery } from './animals.schemas.js';

const include = { photos: true } as const;
const PUBLISHED: AnimalStatus[] = [AnimalStatus.AVAILABLE, AnimalStatus.IN_PROCESS];

/** Rangos de edad en meses: cachorro < 12, joven 12 a 47, adulto 48 o más. */
const AGE_RANGES = {
  puppy: { lt: 12 },
  young: { gte: 12, lt: 48 },
  adult: { gte: 48 },
} as const;

@Injectable()
export class AnimalsRepository {
  constructor(private readonly prisma: PrismaService) {}

  findPublished(query: PublicListQuery): Promise<AnimalRow[]> {
    const where: Prisma.AnimalWhereInput = {
      status: { in: PUBLISHED },
      ...(query.species && { species: query.species === 'dog' ? 'DOG' : 'CAT' }),
      ...(query.size && { size: query.size.toUpperCase() as 'SMALL' | 'MEDIUM' | 'LARGE' }),
      ...(query.age && { ageMonths: AGE_RANGES[query.age] }),
    };
    return this.prisma.animal.findMany({ where, include, orderBy: { createdAt: 'desc' }, take: 100 });
  }

  findPublishedById(id: string): Promise<AnimalRow | null> {
    return this.prisma.animal.findFirst({ where: { id, status: { in: PUBLISHED } }, include });
  }

  findAll(query: AdminListQuery): Promise<AnimalRow[]> {
    const where: Prisma.AnimalWhereInput = query.status
      ? { status: query.status.toUpperCase() as AnimalStatus }
      : {};
    return this.prisma.animal.findMany({ where, include, orderBy: { createdAt: 'desc' } });
  }

  findById(id: string): Promise<AnimalRow | null> {
    return this.prisma.animal.findUnique({ where: { id }, include });
  }

  create(data: Prisma.AnimalCreateInput): Promise<AnimalRow> {
    return this.prisma.animal.create({ data, include });
  }

  /** Lanza P2025 si no existe: el servicio lo traduce a 404. */
  update(id: string, data: Prisma.AnimalUpdateInput): Promise<AnimalRow> {
    return this.prisma.animal.update({ where: { id }, data, include });
  }
}
