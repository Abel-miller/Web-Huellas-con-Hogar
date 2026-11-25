import { Prisma } from '@prisma/client';

/** Violación de restricción única (por ejemplo, correo o código de seguimiento repetido). */
export function isUniqueViolation(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002';
}

/** El registro que se quería actualizar o borrar no existe. */
export function isRecordNotFound(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025';
}
