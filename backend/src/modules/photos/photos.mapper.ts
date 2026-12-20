import type { AnimalPhoto } from '@prisma/client';

export interface AnimalMediaResponse {
  id: string;
  url: string;
  type: 'photo' | 'video';
  mimeType: string;
  sizeBytes: number;
  position: number;
  createdAt?: Date;
}

/** Compatibilidad segura si una fila histórica o mock omite los metadatos nuevos. */
export function toMediaResponse(row: Partial<AnimalPhoto> & Pick<AnimalPhoto, 'id' | 'url' | 'position'>): AnimalMediaResponse {
  return {
    id: row.id,
    url: row.url,
    type: (row.type ?? 'PHOTO').toLowerCase() as 'photo' | 'video',
    mimeType: row.mimeType ?? 'image/jpeg',
    sizeBytes: row.sizeBytes ?? 0,
    position: row.position,
    ...(row.createdAt ? { createdAt: row.createdAt } : {}),
  };
}
