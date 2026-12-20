export const MEDIA_STORAGE = Symbol('MEDIA_STORAGE');

export interface SaveMediaInput {
  animalId: string;
  extension: string;
  buffer: Buffer;
}

export interface StoredMedia {
  key: string;
  url: string;
}

/** Puerto de almacenamiento de medios. Permite cambiar disco local por S3/R2 sin tocar servicios. */
export interface MediaStorage {
  save(input: SaveMediaInput): Promise<StoredMedia>;
  delete(keyOrUrl: string): Promise<void>;
}
