/** Ecuador continental no usa horario de verano: UTC-5 todo el año. */
const EC_OFFSET_MS = -5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Número de día (desde 1970) en la hora de Ecuador, sin depender de la zona del servidor. */
function ecuadorDayNumber(date: Date): number {
  return Math.floor((date.getTime() + EC_OFFSET_MS) / DAY_MS);
}

/** 0 = domingo ... 6 = sábado. El 1 de enero de 1970 fue jueves. */
function weekday(dayNumber: number): number {
  return (((dayNumber + 4) % 7) + 7) % 7;
}

/**
 * Días laborables (lunes a viernes) transcurridos entre dos instantes, en hora de Ecuador.
 * No considera feriados. Es la base del indicador "responder en máximo 3 días laborables".
 */
export function businessDaysBetween(from: Date, to: Date): number {
  const start = ecuadorDayNumber(from);
  const end = ecuadorDayNumber(to);
  let count = 0;
  for (let day = start + 1; day <= end; day++) {
    const wd = weekday(day);
    if (wd !== 0 && wd !== 6) count++;
  }
  return count;
}

export const SLA_BUSINESS_DAYS = 3;
