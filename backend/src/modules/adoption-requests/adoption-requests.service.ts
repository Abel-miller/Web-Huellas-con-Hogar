import { randomInt } from 'node:crypto';
import { ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import type { RequestStatus } from '@prisma/client';
import { isUniqueViolation } from '../../common/prisma-errors.js';
import { NotificationsService } from '../notifications/notifications.service.js';
import type { AuthUser } from '../users/auth-user.js';
import { toDetail, toSummary, toTracking } from './adoption-requests.mapper.js';
import { AdoptionRequestsRepository } from './adoption-requests.repository.js';
import type { CreateRequest, ListRequestsQuery } from './adoption-requests.schemas.js';
import { canTransition } from './request-status.js';

// Sin I, L, O, 0 y 1 para que el código se pueda dictar por teléfono sin confusiones.
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

export function generateTrackingCode(): string {
  let code = '';
  for (let i = 0; i < 6; i++) code += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
  return `HCH-${code}`;
}

@Injectable()
export class AdoptionRequestsService {
  private readonly logger = new Logger(AdoptionRequestsService.name);

  constructor(
    private readonly repository: AdoptionRequestsRepository,
    private readonly notifications: NotificationsService,
  ) {}

  /** Registra una solicitud pública. Devuelve solo el código: nada más sale hacia el público. */
  async create(input: CreateRequest): Promise<{ trackingCode: string }> {
    const animal = await this.repository.findAvailableAnimal(input.animalId);
    if (!animal) throw new NotFoundException('Este animal no está disponible para adopción');

    const now = new Date();
    // Se inserta y se reintenta si el código choca: consultar primero dejaría pasar dos
    // peticiones simultáneas con el mismo código.
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        const created = await this.repository.create(
          {
            trackingCode: generateTrackingCode(),
            animalId: animal.id,
            applicantName: input.applicantName,
            phone: input.phone,
            email: input.email,
            housingType: input.housingType,
            hasOtherPets: input.hasOtherPets,
            petExperience: input.petExperience,
            message: input.message,
          },
          now,
        );
        // El aviso nunca debe impedir que la solicitud quede guardada.
        this.notifications
          .notifyNewRequest({
            trackingCode: created.trackingCode,
            animalName: animal.name,
            applicantName: input.applicantName,
          })
          .catch((error: unknown) => this.logger.error('No se pudo enviar el aviso de solicitud', error));
        return { trackingCode: created.trackingCode };
      } catch (error) {
        if (!isUniqueViolation(error)) throw error;
      }
    }
    throw new ConflictException('No se pudo generar el código de seguimiento. Inténtalo de nuevo.');
  }

  async track(code: string) {
    const found = await this.repository.findByTrackingCode(code);
    if (!found) throw new NotFoundException('No encontramos una solicitud con ese código');
    return toTracking(found);
  }

  async list(query: ListRequestsQuery) {
    const now = new Date();
    const status = query.status?.toUpperCase() as RequestStatus | undefined;
    return (await this.repository.list(status)).map((r) => toSummary(r, now));
  }

  async getDetail(id: string) {
    const found = await this.repository.findDetail(id);
    if (!found) throw new NotFoundException('Solicitud no encontrada');
    return toDetail(found);
  }

  async changeStatus(id: string, to: string, user: AuthUser) {
    const current = await this.repository.findStatus(id);
    if (!current) throw new NotFoundException('Solicitud no encontrada');

    const next = to.toUpperCase() as RequestStatus;
    if (!canTransition(current.status, next)) {
      throw new ConflictException(
        `No se puede pasar de "${current.status.toLowerCase()}" a "${to}"`,
      );
    }

    const applied = await this.repository.applyStatusChange(
      { id, from: current.status, to: next, userId: user.id, now: new Date() },
      current.animalId,
    );
    if (!applied) {
      throw new ConflictException('La solicitud cambió mientras la editabas. Recárgala e inténtalo de nuevo.');
    }
    return this.getDetail(id);
  }

  async addNote(id: string, body: string, user: AuthUser) {
    if (!(await this.repository.findStatus(id))) throw new NotFoundException('Solicitud no encontrada');
    await this.repository.addNote(id, user.id, body);
    return this.getDetail(id);
  }
}
