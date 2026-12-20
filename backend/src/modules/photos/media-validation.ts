import { BadRequestException } from '@nestjs/common';

export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024;
export const MAX_MEDIA_PER_ANIMAL = 10;
export const MAX_VIDEOS_PER_ANIMAL = 2;

export type DetectedMediaType = 'PHOTO' | 'VIDEO';

export interface DetectedMedia {
  type: DetectedMediaType;
  mimeType: string;
  extension: string;
}

export interface UploadedMediaFile {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}

const MP4_BRANDS = new Set([
  'isom',
  'iso2',
  'iso3',
  'iso4',
  'iso5',
  'iso6',
  'mp41',
  'mp42',
  'avc1',
  'M4V ',
  'M4VH',
  'M4VP',
  'MSNV',
  '3gp4',
  '3gp5',
  '3gp6',
  'f4v ',
  'dash',
]);

/** Detecta el tipo real del archivo por sus magic bytes (evita extensiones o Content-Type falsificados). */
export function detectMediaSignature(buffer: Buffer): DetectedMedia | null {
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { type: 'PHOTO', mimeType: 'image/jpeg', extension: 'jpg' };
  }

  if (
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { type: 'PHOTO', mimeType: 'image/png', extension: 'png' };
  }

  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { type: 'PHOTO', mimeType: 'image/webp', extension: 'webp' };
  }

  if (
    buffer.length >= 4 &&
    buffer[0] === 0x1a &&
    buffer[1] === 0x45 &&
    buffer[2] === 0xdf &&
    buffer[3] === 0xa3
  ) {
    return { type: 'VIDEO', mimeType: 'video/webm', extension: 'webm' };
  }

  if (buffer.length >= 12 && buffer.subarray(4, 8).toString('ascii') === 'ftyp') {
    const brand = buffer.subarray(8, 12).toString('ascii');
    if (brand === 'qt  ') {
      return { type: 'VIDEO', mimeType: 'video/quicktime', extension: 'mov' };
    }
    if (MP4_BRANDS.has(brand)) {
      return { type: 'VIDEO', mimeType: 'video/mp4', extension: 'mp4' };
    }
  }

  return null;
}

export function validateUploadedMedia(file: UploadedMediaFile | undefined): DetectedMedia {
  if (!file || !file.buffer || file.buffer.length === 0) {
    throw new BadRequestException('Adjunta una foto o un video en el campo "file".');
  }

  const detected = detectMediaSignature(file.buffer);
  if (!detected) {
    throw new BadRequestException(
      'Formato no permitido. Usa fotos JPG, PNG o WebP, o videos MP4, WebM o MOV.',
    );
  }

  const size = file.size || file.buffer.length;
  if (detected.type === 'PHOTO' && size > MAX_PHOTO_BYTES) {
    throw new BadRequestException('La foto supera el límite máximo de 10 MB.');
  }
  if (detected.type === 'VIDEO' && size > MAX_VIDEO_BYTES) {
    throw new BadRequestException('El video supera el límite máximo de 50 MB.');
  }

  return detected;
}
