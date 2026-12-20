import { randomUUID } from 'node:crypto';
import { mkdir, unlink, writeFile } from 'node:fs/promises';
import { isAbsolute, join, resolve, sep } from 'node:path';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Env } from '../../config/env.schema.js';
import type { MediaStorage, SaveMediaInput, StoredMedia } from './media-storage.port.js';

export const UPLOADS_PUBLIC_PREFIX = '/uploads';

/** Resuelve STORAGE_LOCAL_PATH de forma estable tanto desde src/ como desde dist/. */
export function resolveStorageRoot(configuredPath: string): string {
  if (isAbsolute(configuredPath)) return resolve(configuredPath);
  return resolve(import.meta.dirname, '..', '..', '..', '..', configuredPath);
}

@Injectable()
export class LocalMediaStorage implements MediaStorage {
  private readonly rootDir: string;

  constructor(config: ConfigService<Env, true>) {
    this.rootDir = resolveStorageRoot(config.get('STORAGE_LOCAL_PATH', { infer: true }));
  }

  async save(input: SaveMediaInput): Promise<StoredMedia> {
    const filename = `${randomUUID()}.${input.extension}`;
    const relativeKey = join('animals', input.animalId, filename);
    const absolutePath = this.resolveSafePath(relativeKey);

    await mkdir(join(this.rootDir, 'animals', input.animalId), { recursive: true });
    await writeFile(absolutePath, input.buffer);

    const normalizedKey = relativeKey.split(sep).join('/');
    return {
      key: normalizedKey,
      url: `${UPLOADS_PUBLIC_PREFIX}/${normalizedKey}`,
    };
  }

  async delete(keyOrUrl: string): Promise<void> {
    const normalized = keyOrUrl.replace(/^\/uploads\/?/, '');
    if (!normalized) return;

    const absolutePath = this.resolveSafePath(normalized);
    try {
      await unlink(absolutePath);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return;
      throw error;
    }
  }

  private resolveSafePath(relativeKey: string): string {
    const target = resolve(this.rootDir, relativeKey);
    const rootWithSep = this.rootDir.endsWith(sep) ? this.rootDir : `${this.rootDir}${sep}`;
    if (target !== this.rootDir && !target.startsWith(rootWithSep)) {
      throw new Error('Ruta de almacenamiento inválida.');
    }
    return target;
  }
}
