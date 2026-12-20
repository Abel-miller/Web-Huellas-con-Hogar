"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Film, ImagePlus, Trash2, Upload } from "lucide-react";
import type { MediaType } from "@/types/animal";
import {
  MAX_MEDIA_PER_ANIMAL,
  MAX_VIDEOS_PER_ANIMAL,
  MEDIA_ACCEPT,
  formatFileSize,
} from "@/lib/media";
import { Button } from "@/components/ui/Button";

export interface MediaPreviewItem {
  id: string;
  previewUrl: string;
  type: MediaType;
  sizeBytes: number;
}

interface AnimalMediaGalleryEditorProps {
  items: MediaPreviewItem[];
  uploading?: boolean;
  busyId?: string | null;
  error?: string;
  status?: string;
  disabled?: boolean;
  emptyText?: string;
  onAddFiles: (files: FileList | null) => void;
  onMove: (index: number, direction: -1 | 1) => void;
  onRemove: (id: string) => void;
}

export function AnimalMediaGalleryEditor({
  items,
  uploading = false,
  busyId = null,
  error = "",
  status = "",
  disabled = false,
  emptyText = "Todavía no hay fotos ni videos cargados para este animal.",
  onAddFiles,
  onMove,
  onRemove,
}: AnimalMediaGalleryEditorProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const videoCount = items.filter((item) => item.type === "video").length;
  const firstPhotoId = items.find((item) => item.type === "photo")?.id;
  const isFull = items.length >= MAX_MEDIA_PER_ANIMAL;
  const locked = disabled || uploading;

  return (
    <section aria-labelledby="galeria-admin" className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 id="galeria-admin" className="font-display text-2xl font-extrabold text-ink">
            Fotos y videos
          </h2>
          <p className="mt-1 text-sm text-cocoa">
            La primera foto aparece como portada del cromo en el álbum público.
          </p>
        </div>
        <p className="tabular rounded-full border-2 border-ink bg-paper px-3 py-1 font-display text-xs font-bold text-ink">
          {items.length}/{MAX_MEDIA_PER_ANIMAL} archivos · {videoCount}/{MAX_VIDEOS_PER_ANIMAL} videos
        </p>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!isFull && !locked) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (!isFull && !locked) onAddFiles(e.dataTransfer.files);
        }}
        className={`flex flex-col items-center justify-center rounded-[22px] border-2 border-dashed p-6 text-center transition-colors ${
          dragging ? "border-ink bg-sky/35" : "border-ink/35 bg-paper"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={MEDIA_ACCEPT}
          disabled={isFull || locked}
          onChange={(e) => {
            onAddFiles(e.target.files);
            if (inputRef.current) inputRef.current.value = "";
          }}
          className="sr-only"
          aria-label="Seleccionar fotos o videos"
        />
        <Upload aria-hidden="true" className="size-8 text-ink" />
        <p className="mt-3 font-bold text-ink">
          {isFull ? "Alcanzaste el máximo de archivos para este perfil." : "Arrastra fotos o videos aquí"}
        </p>
        <p className="mt-1 text-sm text-cocoa">
          Fotos JPG, PNG o WebP (máx. 10 MB) · Videos MP4, WebM o MOV (máx. 50 MB)
        </p>
        <Button
          type="button"
          variant="secondary"
          disabled={isFull || locked}
          onClick={() => inputRef.current?.click()}
          className="mt-4"
        >
          <ImagePlus aria-hidden="true" className="size-4" />
          {uploading ? "Subiendo…" : "Elegir archivos"}
        </Button>
      </div>

      {error && (
        <p role="alert" className="rounded-2xl border-2 border-danger/40 bg-danger/10 p-4 text-sm font-bold text-danger">
          {error}
        </p>
      )}
      {status && (
        <p role="status" className="text-sm font-bold text-success">
          {status}
        </p>
      )}

      {items.length === 0 ? (
        <p className="rounded-2xl bg-paper p-6 text-center text-sm text-cocoa">{emptyText}</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {items.map((item, index) => {
            const isCover = item.id === firstPhotoId;
            const busy = locked || busyId === item.id;
            return (
              <li key={item.id} className="overflow-hidden rounded-[20px] border-2 border-ink bg-paper">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
                  {item.type === "video" ? (
                    <video
                      src={item.previewUrl}
                      controls
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <img
                      src={item.previewUrl}
                      alt={`Foto ${index + 1} del animal`}
                      className="h-full w-full object-cover"
                    />
                  )}
                  <span
                    className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border-2 border-ink px-2.5 py-0.5 font-display text-xs font-bold text-ink ${
                      isCover ? "bg-butter" : item.type === "video" ? "bg-sky" : "bg-card"
                    }`}
                  >
                    {item.type === "video" && <Film aria-hidden="true" className="size-3.5" />}
                    {isCover ? "Portada" : item.type === "video" ? "Video" : `Foto #${index + 1}`}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 p-3">
                  <span className="tabular text-xs font-semibold text-cocoa">{formatFileSize(item.sizeBytes)}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={index === 0 || busy}
                      onClick={() => onMove(index, -1)}
                      aria-label="Mover antes"
                      className="flex size-8 items-center justify-center rounded-full border-2 border-ink bg-card text-ink transition-colors hover:bg-sky disabled:opacity-35"
                    >
                      <ArrowLeft aria-hidden="true" className="size-4" />
                    </button>
                    <button
                      type="button"
                      disabled={index === items.length - 1 || busy}
                      onClick={() => onMove(index, 1)}
                      aria-label="Mover después"
                      className="flex size-8 items-center justify-center rounded-full border-2 border-ink bg-card text-ink transition-colors hover:bg-sky disabled:opacity-35"
                    >
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => onRemove(item.id)}
                      aria-label="Eliminar archivo"
                      className="inline-flex h-8 items-center gap-1 rounded-full border-2 border-danger/60 bg-card px-3 text-xs font-bold text-danger transition-colors hover:bg-danger/10 disabled:opacity-35"
                    >
                      <Trash2 aria-hidden="true" className="size-3.5" />
                      Eliminar
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
