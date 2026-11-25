import type { Animal } from "@/types/animal";
import type { AdoptionRequest, RequestStatus } from "@/types/request";

/** Días laborables (lunes a viernes) transcurridos entre dos fechas. Sin feriados. */
export function businessDaysBetween(from: Date, to: Date): number {
  const cursor = new Date(from);
  cursor.setHours(0, 0, 0, 0);
  const end = new Date(to);
  end.setHours(0, 0, 0, 0);
  let count = 0;
  while (cursor < end) {
    cursor.setDate(cursor.getDate() + 1);
    const day = cursor.getDay();
    if (day !== 0 && day !== 6) count++;
  }
  return count;
}

export const SLA_BUSINESS_DAYS = 3;

export function isOverdue(r: AdoptionRequest, now: Date): boolean {
  return !r.firstResponseAt && businessDaysBetween(new Date(r.createdAt), now) > SLA_BUSINESS_DAYS;
}

export interface Metrics {
  vigentes: number;
  totalRequests: number;
  newRequests: number;
  overdue: AdoptionRequest[];
  /** % de solicitudes registradas respondidas en máximo 3 días laborables. */
  respondedInTimePct: number;
  formalized: number;
  byStatus: Record<RequestStatus, number>;
}

/** Indicadores del acta (secciones 2 y 7). */
export function computeMetrics(requests: AdoptionRequest[], animals: Animal[], now: Date): Metrics {
  const byStatus: Record<RequestStatus, number> = {
    received: 0,
    in_review: 0,
    interview: 0,
    approved: 0,
    rejected: 0,
    formalized: 0,
  };
  for (const r of requests) byStatus[r.status]++;

  const inTime = requests.filter(
    (r) =>
      r.firstResponseAt &&
      businessDaysBetween(new Date(r.createdAt), new Date(r.firstResponseAt)) <= SLA_BUSINESS_DAYS,
  ).length;

  return {
    vigentes: animals.filter((a) => a.status === "available" || a.status === "in_process").length,
    totalRequests: requests.length,
    newRequests: byStatus.received,
    overdue: requests.filter((r) => isOverdue(r, now)),
    respondedInTimePct: requests.length ? Math.round((inTime / requests.length) * 100) : 0,
    formalized: byStatus.formalized,
    byStatus,
  };
}
