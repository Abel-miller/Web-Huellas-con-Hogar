import type {
  AdoptionRequest,
  Animal,
  RequestNote,
  RequestStatus,
  RequestStatusHistory,
  User,
} from '@prisma/client';
import { SLA_BUSINESS_DAYS, businessDaysBetween } from '../../common/business-days.js';

export type RequestDetailRow = AdoptionRequest & {
  animal: Pick<Animal, 'id' | 'name'>;
  notes: (RequestNote & { author: Pick<User, 'name'> })[];
  history: (RequestStatusHistory & { user: Pick<User, 'name'> | null })[];
};

export type RequestSummaryRow = AdoptionRequest & { animal: Pick<Animal, 'id' | 'name'> };

const lower = (s: RequestStatus) => s.toLowerCase() as Lowercase<RequestStatus>;

/** Sin primera respuesta y con más de 3 días laborables de espera. */
export function isOverdue(r: Pick<AdoptionRequest, 'createdAt' | 'firstResponseAt'>, now: Date): boolean {
  return !r.firstResponseAt && businessDaysBetween(r.createdAt, now) > SLA_BUSINESS_DAYS;
}

/** Fila de la bandeja del panel: sin datos personales sensibles ni notas. */
export function toSummary(r: RequestSummaryRow, now: Date) {
  return {
    id: r.id,
    trackingCode: r.trackingCode,
    applicantName: r.applicantName,
    animalId: r.animal.id,
    animalName: r.animal.name,
    status: lower(r.status),
    createdAt: r.createdAt,
    firstResponseAt: r.firstResponseAt,
    overdue: isOverdue(r, now),
    waitingBusinessDays: businessDaysBetween(r.createdAt, now),
  };
}

/** Misma forma que `AdoptionRequest` del frontend (src/types/request.ts). */
export function toDetail(r: RequestDetailRow) {
  return {
    id: r.id,
    trackingCode: r.trackingCode,
    animalId: r.animal.id,
    animalName: r.animal.name,
    applicantName: r.applicantName,
    phone: r.phone,
    email: r.email,
    housingType: r.housingType,
    hasOtherPets: r.hasOtherPets,
    petExperience: r.petExperience ?? '',
    message: r.message ?? '',
    consentAcceptedAt: r.consentAcceptedAt,
    status: lower(r.status),
    createdAt: r.createdAt,
    firstResponseAt: r.firstResponseAt,
    notes: r.notes.map((n) => ({
      id: n.id,
      author: n.author.name,
      body: n.body,
      createdAt: n.createdAt,
    })),
    history: r.history.map((h) => ({
      from: h.fromStatus ? lower(h.fromStatus) : null,
      to: lower(h.toStatus),
      by: h.user?.name ?? 'Sistema',
      at: h.changedAt,
    })),
  };
}

/** Consulta pública por código: solo lo mínimo, sin datos personales del solicitante. */
export function toTracking(r: RequestSummaryRow) {
  return {
    trackingCode: r.trackingCode,
    status: lower(r.status),
    animalName: r.animal.name,
    createdAt: r.createdAt,
    updatedAt: r.updatedAt,
  };
}
