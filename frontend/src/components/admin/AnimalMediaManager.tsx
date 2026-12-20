"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { AnimalMedia } from "@/types/animal";
import {
  MAX_MEDIA_PER_ANIMAL,
  MAX_VIDEOS_PER_ANIMAL,
  resolveMediaUrl,
  validateClientMediaFile,
} from "@/lib/media";
import { AnimalMediaGalleryEditor } from "./AnimalMediaGalleryEditor";

interface AnimalMediaManagerProps {
  animalId: string;
  initialMedia: AnimalMedia[];
}

export function AnimalMediaManager({ animalId, initialMedia }: AnimalMediaManagerProps) {
  const router = useRouter();
  const [items, setItems] = useState<AnimalMedia[]>(initialMedia);
  const [uploading, setUploading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setError("");
    setStatus("");

    const files = Array.from(fileList);
    const remainingSlots = MAX_MEDIA_PER_ANIMAL - items.length;
    if (remainingSlots <= 0) {
      setError(`Este animal ya tiene el máximo de ${MAX_MEDIA_PER_ANIMAL} archivos.`);
      return;
    }

    const errors: string[] = [];
    let currentVideos = items.filter((item) => item.type === "video").length;
    let uploadedCount = 0;

    setUploading(true);
    try {
      for (const file of files.slice(0, remainingSlots)) {
        const validation = validateClientMediaFile(file);
        if (!validation.ok) {
          errors.push(validation.error);
          continue;
        }
        if (validation.type === "video" && currentVideos >= MAX_VIDEOS_PER_ANIMAL) {
          errors.push(`"${file.name}": ya hay ${MAX_VIDEOS_PER_ANIMAL} videos en este perfil.`);
          continue;
        }

        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch(`/api/admin/animales/${encodeURIComponent(animalId)}/media`, {
          method: "POST",
          body: formData,
        });

        if (res.status === 401) {
          router.push("/admin/login");
          router.refresh();
          return;
        }

        const body = (await res.json().catch(() => null)) as (AnimalMedia & { message?: string }) | null;
        if (!res.ok || !body || !body.id) {
          errors.push(body?.message || `No se pudo subir "${file.name}".`);
          continue;
        }

        setItems((prev) => [...prev, body]);
        if (body.type === "video") currentVideos++;
        uploadedCount++;
      }

      if (files.length > remainingSlots) {
        errors.push(`Solo se subieron ${remainingSlots} archivos por el límite de ${MAX_MEDIA_PER_ANIMAL} por animal.`);
      }
      if (errors.length > 0) setError(errors.join(" "));
      if (uploadedCount > 0) {
        setStatus(uploadedCount === 1 ? "Archivo subido." : `${uploadedCount} archivos subidos.`);
        router.refresh();
      }
    } catch {
      setError("No se pudo conectar con el servidor al subir el archivo.");
    } finally {
      setUploading(false);
    }
  }

  async function moveItem(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;

    const next = [...items];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    const previous = items;
    setItems(next.map((item, position) => ({ ...item, position })));
    setBusyId(moved.id);
    setError("");
    setStatus("");

    try {
      const res = await fetch(`/api/admin/animales/${encodeURIComponent(animalId)}/media/reorder`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mediaIds: next.map((item) => item.id) }),
      });
      if (res.status === 401) {
        router.push("/admin/login");
        router.refresh();
        return;
      }
      const body = (await res.json().catch(() => null)) as AnimalMedia[] | { message?: string } | null;
      if (!res.ok || !Array.isArray(body)) {
        setItems(previous);
        setError((body as { message?: string } | null)?.message || "No se pudo reordenar la galería.");
        return;
      }
      setItems(body);
      setStatus("Orden actualizado.");
      router.refresh();
    } catch {
      setItems(previous);
      setError("No se pudo conectar con el servidor al reordenar.");
    } finally {
      setBusyId(null);
    }
  }

  async function deleteItem(mediaId: string) {
    setBusyId(mediaId);
    setError("");
    setStatus("");

    try {
      const res = await fetch(
        `/api/admin/animales/${encodeURIComponent(animalId)}/media/${encodeURIComponent(mediaId)}`,
        { method: "DELETE" },
      );
      if (res.status === 401) {
        router.push("/admin/login");
        router.refresh();
        return;
      }
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { message?: string } | null;
        setError(body?.message || "No se pudo eliminar el archivo.");
        return;
      }
      setItems((prev) => prev.filter((item) => item.id !== mediaId).map((item, position) => ({ ...item, position })));
      setStatus("Archivo eliminado.");
      router.refresh();
    } catch {
      setError("No se pudo conectar con el servidor al eliminar.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <AnimalMediaGalleryEditor
      items={items.map((item) => ({
        id: item.id,
        previewUrl: resolveMediaUrl(item.url),
        type: item.type,
        sizeBytes: item.sizeBytes,
      }))}
      uploading={uploading}
      busyId={busyId}
      error={error}
      status={status}
      onAddFiles={(files) => void handleFiles(files)}
      onMove={(index, direction) => void moveItem(index, direction)}
      onRemove={(id) => void deleteItem(id)}
    />
  );
}
