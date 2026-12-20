import type { MediaType } from "@/types/animal";

const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api").replace(/\/$/, "");
const BACKEND_ORIGIN = API_BASE.replace(/\/api$/, "");

export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024;
export const MAX_MEDIA_PER_ANIMAL = 10;
export const MAX_VIDEOS_PER_ANIMAL = 2;

export const ALLOWED_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"] as const;
export const MEDIA_ACCEPT = [...ALLOWED_PHOTO_TYPES, ...ALLOWED_VIDEO_TYPES].join(",");

export type ClientMediaValidationResult = { ok: true; type: MediaType } | { ok: false; error: string };

export function validateClientMediaFile(file: File): ClientMediaValidationResult {
  const isPhoto = (ALLOWED_PHOTO_TYPES as readonly string[]).includes(file.type);
  const isVideo = (ALLOWED_VIDEO_TYPES as readonly string[]).includes(file.type);
  if (!isPhoto && !isVideo) {
    return { ok: false, error: `"${file.name}": formato no permitido. Usa JPG, PNG, WebP, MP4, WebM o MOV.` };
  }
  if (isPhoto && file.size > MAX_PHOTO_BYTES) {
    return { ok: false, error: `"${file.name}": supera los 10 MB permitidos para fotos.` };
  }
  if (isVideo && file.size > MAX_VIDEO_BYTES) {
    return { ok: false, error: `"${file.name}": supera los 50 MB permitidos para videos.` };
  }
  return { ok: true, type: isVideo ? "video" : "photo" };
}

/** Convierte rutas relativas del backend (`/uploads/...`) en URLs absolutas consumibles desde el navegador. */
export function resolveMediaUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  const normalized = url.startsWith("/") ? url : `/${url}`;
  return `${BACKEND_ORIGIN}${normalized}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes <= 0) return "0 KB";
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}
