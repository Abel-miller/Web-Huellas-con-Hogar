import type { RequestStatus } from '@prisma/client';

/**
 * Cambios de estado permitidos. Es la regla de negocio del acta: la plataforma ordena el
 * proceso y deja trazabilidad, pero cada paso lo da una persona del refugio.
 * Debe coincidir con `requestTransitions` del frontend (src/lib/labels.ts).
 */
export const TRANSITIONS: Record<RequestStatus, RequestStatus[]> = {
  RECEIVED: ['IN_REVIEW', 'REJECTED'],
  IN_REVIEW: ['INTERVIEW', 'APPROVED', 'REJECTED'],
  INTERVIEW: ['APPROVED', 'REJECTED'],
  APPROVED: ['FORMALIZED', 'REJECTED'],
  REJECTED: [],
  FORMALIZED: [],
};

export function canTransition(from: RequestStatus, to: RequestStatus): boolean {
  return TRANSITIONS[from].includes(to);
}
