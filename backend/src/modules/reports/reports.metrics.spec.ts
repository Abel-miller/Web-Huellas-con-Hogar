import { computeSummary, type RequestFact } from './reports.metrics.js';

const now = new Date('2027-02-24T10:00:00-05:00'); // miércoles

const fact = (over: Partial<RequestFact>): RequestFact => ({
  status: 'RECEIVED',
  createdAt: new Date('2027-02-23T09:00:00-05:00'),
  firstResponseAt: null,
  ...over,
});

describe('computeSummary', () => {
  it('sin solicitudes devuelve ceros, sin dividir entre cero', () => {
    const s = computeSummary([], 12, now);
    expect(s.totalRequests).toBe(0);
    expect(s.respondedInTimePct).toBe(0);
    expect(s.activeProfiles).toBe(12);
  });

  it('cuenta como respondida a tiempo la primera respuesta en 3 días laborables o menos', () => {
    const s = computeSummary(
      [
        fact({ status: 'IN_REVIEW', createdAt: new Date('2027-02-15T08:00:00-05:00'), firstResponseAt: new Date('2027-02-16T09:00:00-05:00') }),
        // 12 feb (viernes) -> 18 feb (jueves) = 4 días laborables: fuera de plazo
        fact({ status: 'REJECTED', createdAt: new Date('2027-02-12T17:00:00-05:00'), firstResponseAt: new Date('2027-02-18T09:00:00-05:00') }),
      ],
      0,
      now,
    );
    expect(s.respondedInTimePct).toBe(50);
  });

  it('marca como fuera de plazo solo las pendientes con más de 3 días laborables', () => {
    const s = computeSummary(
      [
        fact({ createdAt: new Date('2027-02-17T16:00:00-05:00') }), // 5 días laborables sin respuesta
        fact({ createdAt: new Date('2027-02-23T09:00:00-05:00') }), // 1 día
      ],
      0,
      now,
    );
    expect(s.overdueRequests).toBe(1);
    expect(s.newRequests).toBe(2);
  });

  it('cuenta las adopciones formalizadas por estado', () => {
    const s = computeSummary([fact({ status: 'FORMALIZED', firstResponseAt: now }), fact({ status: 'RECEIVED' })], 0, now);
    expect(s.formalizedAdoptions).toBe(1);
    expect(s.byStatus.received).toBe(1);
  });
});
