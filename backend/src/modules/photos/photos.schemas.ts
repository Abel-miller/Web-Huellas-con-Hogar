import { z } from 'zod';
import { MAX_MEDIA_PER_ANIMAL } from './media-validation.js';

export const animalIdParamSchema = z.uuid();
export const mediaIdParamSchema = z.uuid();

export const reorderMediaSchema = z.object({
  mediaIds: z.array(z.uuid()).min(1).max(MAX_MEDIA_PER_ANIMAL),
});

export type ReorderMedia = z.infer<typeof reorderMediaSchema>;
