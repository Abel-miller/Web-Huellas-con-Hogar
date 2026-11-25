import { SLA_BUSINESS_DAYS, businessDaysBetween } from '../../common/business-days.js';

type StatusName = 'RECEIVED' | 'IN_REVIEW' | 'INTERVIEW' | 'APPROVED' | 'REJECTED' | 'FORMALIZED';

export interface RequestFact {
  status: StatusName;
  createdAt: Date;
  firstResponseAt: Date | null;
}

export const GOALS = { profiles: 30, responsePct: 80 } as const;

/** Indicadores del acta (secciones 2 y 7). `now` se inyecta para poder probarlo. */
export function computeSummary(requests: RequestFact[], activeProfiles: number, now: Date) {
  const byStatus: Record<Lowercase<StatusName>, number> = {
    received: 0,
    in_review: 0,
    interview: 0,
    approved: 0,
    rejected: 0,
    formalized: 0,
  };
  for (const r of requests) byStatus[r.status.toLowerCase() as Lowercase<StatusName>]++;

  const answeredInTime = requests.filter(
    (r) => r.firstResponseAt && businessDaysBetween(r.createdAt, r.firstResponseAt) <= SLA_BUSINESS_DAYS,
  ).length;
  const overdue = requests.filter(
    (r) => !r.firstResponseAt && businessDaysBetween(r.createdAt, now) > SLA_BUSINESS_DAYS,
  ).length;

  return {
    activeProfiles,
    totalRequests: requests.length,
    newRequests: byStatus.received,
    overdueRequests: overdue,
    /** % de solicitudes registradas respondidas en máximo 3 días laborables. */
    respondedInTimePct: requests.length ? Math.round((answeredInTime / requests.length) * 100) : 0,
    formalizedAdoptions: byStatus.formalized,
    byStatus,
    goals: GOALS,
  };
}
