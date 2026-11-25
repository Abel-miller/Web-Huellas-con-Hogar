import { Injectable, NotFoundException } from '@nestjs/common';
import type { AnimalStatus, Prisma } from '@prisma/client';
import { isRecordNotFound } from '../../common/prisma-errors.js';
import { toAnimalResponse, type AnimalResponse } from './animals.mapper.js';
import { AnimalsRepository } from './animals.repository.js';
import type {
  AdminListQuery,
  CreateAnimal,
  PublicListQuery,
  UpdateAnimal,
} from './animals.schemas.js';

/** Convierte los valores de la API (minúsculas) a los enums de la base de datos. */
function toData(input: UpdateAnimal): Prisma.AnimalUpdateInput {
  const { species, sex, size, status, breed, ...rest } = input;
  return {
    ...rest,
    ...(breed !== undefined && { breed: breed || null }),
    ...(species && { species: species.toUpperCase() as 'DOG' | 'CAT' }),
    ...(sex && { sex: sex.toUpperCase() as 'MALE' | 'FEMALE' }),
    ...(size && { size: size.toUpperCase() as 'SMALL' | 'MEDIUM' | 'LARGE' }),
    ...(status && { status: status.toUpperCase() as AnimalStatus }),
  };
}

@Injectable()
export class AnimalsService {
  constructor(private readonly repository: AnimalsRepository) {}

  async listPublished(query: PublicListQuery): Promise<AnimalResponse[]> {
    return (await this.repository.findPublished(query)).map(toAnimalResponse);
  }

  async getPublished(id: string): Promise<AnimalResponse> {
    const animal = await this.repository.findPublishedById(id);
    if (!animal) throw new NotFoundException('Animal no encontrado');
    return toAnimalResponse(animal);
  }

  async listAll(query: AdminListQuery): Promise<AnimalResponse[]> {
    return (await this.repository.findAll(query)).map(toAnimalResponse);
  }

  async getOne(id: string): Promise<AnimalResponse> {
    const animal = await this.repository.findById(id);
    if (!animal) throw new NotFoundException('Animal no encontrado');
    return toAnimalResponse(animal);
  }

  async create(input: CreateAnimal): Promise<AnimalResponse> {
    const data = toData(input) as Prisma.AnimalCreateInput;
    return toAnimalResponse(await this.repository.create(data));
  }

  async update(id: string, input: UpdateAnimal): Promise<AnimalResponse> {
    try {
      return toAnimalResponse(await this.repository.update(id, toData(input)));
    } catch (error) {
      if (isRecordNotFound(error)) throw new NotFoundException('Animal no encontrado');
      throw error;
    }
  }
}
