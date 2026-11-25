import { businessDaysBetween } from './business-days.js';

// Las fechas llevan -05:00 para fijar la hora de Ecuador.
const at = (iso: string) => new Date(iso);

describe('businessDaysBetween', () => {
  it('es 0 el mismo día', () => {
    expect(businessDaysBetween(at('2027-02-24T08:00:00-05:00'), at('2027-02-24T17:00:00-05:00'))).toBe(0);
  });

  it('cuenta de miércoles a miércoles como 5 días laborables', () => {
    expect(businessDaysBetween(at('2027-02-17T16:40:00-05:00'), at('2027-02-24T10:00:00-05:00'))).toBe(5);
  });

  it('no cuenta sábados ni domingos', () => {
    // viernes -> lunes siguiente: solo cuenta el lunes
    expect(businessDaysBetween(at('2027-02-19T10:00:00-05:00'), at('2027-02-22T10:00:00-05:00'))).toBe(1);
  });

  it('usa la hora de Ecuador y no la del servidor', () => {
    // 23:30 en Ecuador del miércoles es ya jueves en UTC (04:30Z): sigue siendo el mismo día local.
    expect(businessDaysBetween(at('2027-02-24T23:30:00-05:00'), at('2027-02-24T23:59:00-05:00'))).toBe(0);
    expect(businessDaysBetween(at('2027-02-24T23:30:00-05:00'), at('2027-02-25T00:10:00-05:00'))).toBe(1);
  });
});
