import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, Public } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { Throttle } from '@nestjs/throttler';
import type { AuthUser } from '../users/auth-user.js';
import { AdoptionRequestsService } from './adoption-requests.service.js';
import {
  addNoteSchema,
  changeStatusSchema,
  createRequestSchema,
  idParamSchema,
  listRequestsQuerySchema,
  trackingCodeSchema,
  type AddNote,
  type ChangeStatus,
  type CreateRequest,
  type ListRequestsQuery,
} from './adoption-requests.schemas.js';

/** Endpoints públicos: enviar una solicitud y consultar su estado con el código. */
@ApiTags('Solicitudes (público)')
@Public()
@Controller('adoption-requests')
export class PublicAdoptionRequestsController {
  constructor(private readonly requests: AdoptionRequestsService) {}

  /** Límite bajo por IP contra spam en el formulario. */
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post()
  create(@Body({ schema: createRequestSchema }) body: CreateRequest) {
    return this.requests.create(body);
  }

  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  @Get('track/:code')
  track(@Param('code', { schema: trackingCodeSchema }) code: string) {
    return this.requests.track(code);
  }
}

/** Revisión de solicitudes: cualquier personal autenticado. */
@ApiTags('Solicitudes (panel)')
@ApiBearerAuth()
@Can.Anyone()
@Controller('admin/adoption-requests')
export class AdminAdoptionRequestsController {
  constructor(private readonly requests: AdoptionRequestsService) {}

  @Get()
  list(@Query({ schema: listRequestsQuerySchema }) query: ListRequestsQuery) {
    return this.requests.list(query);
  }

  @Get(':id')
  get(@Param('id', { schema: idParamSchema }) id: string) {
    return this.requests.getDetail(id);
  }

  @Patch(':id/status')
  changeStatus(
    @Param('id', { schema: idParamSchema }) id: string,
    @Body({ schema: changeStatusSchema }) body: ChangeStatus,
    @CurrentUser() user: AuthUser,
  ) {
    return this.requests.changeStatus(id, body.status, user);
  }

  @Post(':id/notes')
  addNote(
    @Param('id', { schema: idParamSchema }) id: string,
    @Body({ schema: addNoteSchema }) body: AddNote,
    @CurrentUser() user: AuthUser,
  ) {
    return this.requests.addNote(id, body.body, user);
  }
}
