import { Injectable } from '@nestjs/common';
import { AnimalStatus, Prisma, RequestStatus } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service.js';
import type { RequestDetailRow, RequestSummaryRow } from './adoption-requests.mapper.js';

const animalRef = { select: { id: true, name: true } } as const;

const detailInclude = {
  animal: animalRef,
  notes: { include: { author: { select: { name: true } } }, orderBy: { createdAt: 'asc' } },
  history: { include: { user: { select: { name: true } } }, orderBy: { changedAt: 'asc' } },
} satisfies Prisma.AdoptionRequestInclude;

export interface NewRequestData {
  trackingCode: string;
  animalId: string;
  applicantName: string;
  phone: string;
  email: string;
  housingType: string;
  hasOtherPets: boolean;
  petExperience: string;
  message: string;
}

export interface StatusChangeData {
  id: string;
  from: RequestStatus;
  to: RequestStatus;
  userId: string;
  now: Date;
}

@Injectable()
export class AdoptionRequestsRepository {
  constructor(private readonly prisma: PrismaService) {}

  /** Solo se puede solicitar un animal disponible. */
  findAvailableAnimal(id: string) {
    return this.prisma.animal.findFirst({
      where: { id, status: AnimalStatus.AVAILABLE },
      select: { id: true, name: true },
    });
  }

  /** Crea la solicitud y su primera entrada de historial en una sola operación. */
  create(data: NewRequestData, now: Date): Promise<RequestDetailRow> {
    return this.prisma.adoptionRequest.create({
      data: {
        ...data,
        consentAcceptedAt: now,
        history: { create: { fromStatus: null, toStatus: RequestStatus.RECEIVED, changedBy: null } },
      },
      include: detailInclude,
    });
  }

  findByTrackingCode(trackingCode: string): Promise<RequestSummaryRow | null> {
    return this.prisma.adoptionRequest.findUnique({ where: { trackingCode }, include: { animal: animalRef } });
  }

  list(status?: RequestStatus): Promise<RequestSummaryRow[]> {
    return this.prisma.adoptionRequest.findMany({
      where: status ? { status } : {},
      include: { animal: animalRef },
      orderBy: { createdAt: 'desc' },
    });
  }

  findDetail(id: string): Promise<RequestDetailRow | null> {
    return this.prisma.adoptionRequest.findUnique({ where: { id }, include: detailInclude });
  }

  findStatus(id: string) {
    return this.prisma.adoptionRequest.findUnique({
      where: { id },
      select: { id: true, status: true, animalId: true },
    });
  }

  /**
   * Cambia el estado de forma atómica. El `where` incluye el estado anterior: si otra persona
   * lo cambió mientras tanto, no se actualiza nada y devuelve false (el servicio responde 409).
   * El animal acompaña el proceso: aprobada lo pone "en proceso"; formalizada, "adoptado".
   */
  async applyStatusChange(change: StatusChangeData, animalId: string): Promise<boolean> {
    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.adoptionRequest.updateMany({
        where: { id: change.id, status: change.from },
        data: { status: change.to },
      });
      if (updated.count === 0) return false;

      // La primera respuesta fija el reloj del indicador de 3 días laborables.
      await tx.adoptionRequest.updateMany({
        where: { id: change.id, firstResponseAt: null },
        data: { firstResponseAt: change.now },
      });
      await tx.requestStatusHistory.create({
        data: {
          requestId: change.id,
          fromStatus: change.from,
          toStatus: change.to,
          changedBy: change.userId,
          changedAt: change.now,
        },
      });

      if (change.to === RequestStatus.APPROVED) {
        await tx.animal.updateMany({
          where: { id: animalId, status: AnimalStatus.AVAILABLE },
          data: { status: AnimalStatus.IN_PROCESS },
        });
      } else if (change.to === RequestStatus.FORMALIZED) {
        await tx.animal.update({ where: { id: animalId }, data: { status: AnimalStatus.ADOPTED } });
      }
      return true;
    });
  }

  addNote(requestId: string, authorId: string, body: string) {
    return this.prisma.requestNote.create({ data: { requestId, authorId, body } });
  }
}
