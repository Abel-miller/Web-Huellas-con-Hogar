import { TRANSITIONS, canTransition } from './request-status.js';
import { generateTrackingCode } from './adoption-requests.service.js';

describe('canTransition', () => {
  it('permite el avance normal del proceso', () => {
    expect(canTransition('RECEIVED', 'IN_REVIEW')).toBe(true);
    expect(canTransition('IN_REVIEW', 'INTERVIEW')).toBe(true);
    expect(canTransition('APPROVED', 'FORMALIZED')).toBe(true);
  });

  it('no permite saltarse pasos', () => {
    expect(canTransition('RECEIVED', 'APPROVED')).toBe(false);
    expect(canTransition('RECEIVED', 'FORMALIZED')).toBe(false);
  });

  it('rechazada y formalizada son estados finales', () => {
    expect(TRANSITIONS.REJECTED).toEqual([]);
    expect(TRANSITIONS.FORMALIZED).toEqual([]);
  });

  it('se puede rechazar desde cualquier estado no final', () => {
    for (const from of ['RECEIVED', 'IN_REVIEW', 'INTERVIEW', 'APPROVED'] as const) {
      expect(canTransition(from, 'REJECTED')).toBe(true);
    }
  });
});

describe('generateTrackingCode', () => {
  it('tiene el formato HCH-XXXXXX sin caracteres ambiguos', () => {
    for (let i = 0; i < 200; i++) {
      expect(generateTrackingCode()).toMatch(/^HCH-[A-HJKMNP-Z2-9]{6}$/);
    }
  });
});
