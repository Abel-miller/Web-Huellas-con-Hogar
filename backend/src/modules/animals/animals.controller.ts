import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Public } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { AnimalsService } from './animals.service.js';
import {
  adminListQuerySchema,
  createAnimalSchema,
  idParamSchema,
  publicListQuerySchema,
  updateAnimalSchema,
  type AdminListQuery,
  type CreateAnimal,
  type PublicListQuery,
  type UpdateAnimal,
} from './animals.schemas.js';

/** Catálogo público: solo animales publicados (disponibles o en proceso). */
@ApiTags('Animales (público)')
@Public()
@Controller('animals')
export class PublicAnimalsController {
  constructor(private readonly animals: AnimalsService) {}

  @Get()
  list(@Query({ schema: publicListQuerySchema }) query: PublicListQuery) {
    return this.animals.listPublished(query);
  }

  @Get(':id')
  get(@Param('id', { schema: idParamSchema }) id: string) {
    return this.animals.getPublished(id);
  }
}

/** Gestión de animales: cualquier personal autenticado, incluidos borradores y adoptados. */
@ApiTags('Animales (panel)')
@ApiBearerAuth()
@Can.Anyone()
@Controller('admin/animals')
export class AdminAnimalsController {
  constructor(private readonly animals: AnimalsService) {}

  @Get()
  list(@Query({ schema: adminListQuerySchema }) query: AdminListQuery) {
    return this.animals.listAll(query);
  }

  @Get(':id')
  get(@Param('id', { schema: idParamSchema }) id: string) {
    return this.animals.getOne(id);
  }

  @Post()
  create(@Body({ schema: createAnimalSchema }) body: CreateAnimal) {
    return this.animals.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', { schema: idParamSchema }) id: string,
    @Body({ schema: updateAnimalSchema }) body: UpdateAnimal,
  ) {
    return this.animals.update(id, body);
  }
}
