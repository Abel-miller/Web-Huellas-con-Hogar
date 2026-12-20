"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Animal, AnimalStatus, MediaType, Sex, Size, Species } from "@/types/animal";
import { statusLabel } from "@/lib/labels";
import {
  MAX_MEDIA_PER_ANIMAL,
  MAX_VIDEOS_PER_ANIMAL,
  validateClientMediaFile,
} from "@/lib/media";
import { Button } from "@/components/ui/Button";
import { Field, inputClass } from "@/components/ui/Field";
import { AnimalMediaGalleryEditor } from "./AnimalMediaGalleryEditor";

type Errors = Partial<Record<"name" | "ageMonths" | "temperament" | "description", string>>;

interface AnimalFormProps {
  /** Si se omite, el formulario crea un animal nuevo. */
  animal?: Animal;
}

interface AnimalPayload {
  name: string;
  species: Species;
  breed?: string;
  sex: Sex;
  ageMonths: number;
  size: Size;
  temperament: string[];
  description: string;
  vaccinated: boolean;
  sterilized: boolean;
  status: AnimalStatus;
}

interface StagedMediaItem {
  id: string;
  file: File;
  type: MediaType;
  previewUrl: string;
  sizeBytes: number;
}

function parseTemperament(raw: string): string[] {
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function AnimalForm({ animal }: AnimalFormProps) {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [savedMessage, setSavedMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitLabel, setSubmitLabel] = useState("");

  // Carga previa reutilizando la misma galería solo en modo creación.
  const [staged, setStaged] = useState<StagedMediaItem[]>([]);
  const stagedRef = useRef<StagedMediaItem[]>([]);
  const [mediaError, setMediaError] = useState("");
  const [mediaStatus, setMediaStatus] = useState("");
  const [createdAnimalId, setCreatedAnimalId] = useState<string | null>(null);

  useEffect(() => {
    stagedRef.current = staged;
  }, [staged]);

  useEffect(() => {
    return () => {
      for (const item of stagedRef.current) {
        URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, []);

  function handleAddStagedFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setMediaError("");
    setMediaStatus("");

    const files = Array.from(fileList);
    const remainingSlots = MAX_MEDIA_PER_ANIMAL - staged.length;
    if (remainingSlots <= 0) {
      setMediaError(`Cada animal admite como máximo ${MAX_MEDIA_PER_ANIMAL} archivos.`);
      return;
    }

    const errorsList: string[] = [];
    const additions: StagedMediaItem[] = [];
    let currentVideos = staged.filter((item) => item.type === "video").length;

    for (const file of files.slice(0, remainingSlots)) {
      const validation = validateClientMediaFile(file);
      if (!validation.ok) {
        errorsList.push(validation.error);
        continue;
      }
      if (validation.type === "video" && currentVideos >= MAX_VIDEOS_PER_ANIMAL) {
        errorsList.push(`"${file.name}": cada animal admite como máximo ${MAX_VIDEOS_PER_ANIMAL} videos.`);
        continue;
      }
      additions.push({
        id: crypto.randomUUID(),
        file,
        type: validation.type,
        previewUrl: URL.createObjectURL(file),
        sizeBytes: file.size,
      });
      if (validation.type === "video") currentVideos++;
    }

    if (files.length > remainingSlots) {
      errorsList.push(`Solo se agregaron ${remainingSlots} archivos por el límite de ${MAX_MEDIA_PER_ANIMAL}.`);
    }
    if (errorsList.length > 0) setMediaError(errorsList.join(" "));
    if (additions.length > 0) {
      setStaged((prev) => [...prev, ...additions]);
      setMediaStatus(
        additions.length === 1
          ? "Archivo listo para subir al crear el perfil."
          : `${additions.length} archivos listos para subir al crear el perfil.`,
      );
    }
  }

  function handleMoveStaged(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= staged.length) return;
    setStaged((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  }

  function handleRemoveStaged(id: string) {
    setStaged((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
    setMediaError("");
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const name = get("name");
    const age = Number(get("ageMonths"));
    const description = get("description");
    const breed = get("breed");
    const temperament = parseTemperament(get("temperament"));

    const next: Errors = {};
    if (name.length < 2 || name.length > 80) next.name = "Escribe un nombre entre 2 y 80 caracteres.";
    if (!Number.isInteger(age) || age < 0 || age > 360) next.ageMonths = "Escribe la edad en meses, entre 0 y 360.";
    if (temperament.length > 8) next.temperament = "Usa como máximo 8 rasgos separados por coma.";
    else if (temperament.some((tag) => tag.length > 40)) {
      next.temperament = "Cada rasgo debe tener como máximo 40 caracteres.";
    }
    if (description.length < 20 || description.length > 2000) {
      next.description = "Cuenta un poco más: entre 20 y 2000 caracteres.";
    }

    setErrors(next);
    setServerError("");
    setSavedMessage("");
    setMediaError("");
    const first = Object.keys(next)[0];
    if (first) return document.getElementById(first)?.focus();

    const payload: AnimalPayload = {
      name,
      species: get("species") as Species,
      ...(breed ? { breed } : {}),
      sex: get("sex") as Sex,
      ageMonths: age,
      size: get("size") as Size,
      temperament,
      description,
      vaccinated: data.get("vaccinated") === "on",
      sterilized: data.get("sterilized") === "on",
      status: get("status") as AnimalStatus,
    };

    setSubmitting(true);
    try {
      if (animal) {
        setSubmitLabel("Guardando…");
        const res = await fetch(`/api/admin/animales/${encodeURIComponent(animal.id)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (res.status === 401) {
          router.push("/admin/login");
          router.refresh();
          return;
        }
        const body = (await res.json().catch(() => null)) as { message?: string } | null;
        if (!res.ok) {
          setServerError(body?.message || "No se pudo guardar el perfil. Revisa los datos e intenta otra vez.");
          return;
        }
        setSavedMessage("Cambios guardados.");
        router.refresh();
        return;
      }

      // Modo creación: reutiliza createdAnimalId si un reintento solo necesita subir archivos pendientes.
      let animalId = createdAnimalId;
      if (!animalId) {
        setSubmitLabel("Creando…");
        const res = await fetch("/api/admin/animales", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (res.status === 401) {
          router.push("/admin/login");
          router.refresh();
          return;
        }
        const body = (await res.json().catch(() => null)) as { id?: string; message?: string } | null;
        if (!res.ok || !body?.id) {
          setServerError(body?.message || "No se pudo crear el perfil. Revisa los datos e intenta otra vez.");
          return;
        }
        animalId = body.id;
        setCreatedAnimalId(animalId);
      }

      if (staged.length > 0) {
        const failedIds = new Set<string>();
        const uploadErrors: string[] = [];

        for (let i = 0; i < staged.length; i++) {
          const item = staged[i];
          setSubmitLabel(`Subiendo ${i + 1} de ${staged.length}…`);
          const formData = new FormData();
          formData.append("file", item.file);

          const uploadRes = await fetch(`/api/admin/animales/${encodeURIComponent(animalId)}/media`, {
            method: "POST",
            body: formData,
          });
          if (uploadRes.status === 401) {
            router.push("/admin/login");
            router.refresh();
            return;
          }
          if (!uploadRes.ok) {
            const errBody = (await uploadRes.json().catch(() => null)) as { message?: string } | null;
            failedIds.add(item.id);
            uploadErrors.push(errBody?.message || `No se pudo subir "${item.file.name}".`);
            continue;
          }
          URL.revokeObjectURL(item.previewUrl);
        }

        if (failedIds.size > 0) {
          setStaged((prev) => prev.filter((item) => failedIds.has(item.id)));
          setMediaError(uploadErrors.join(" "));
          return;
        }
        setStaged([]);
      }

      router.push(`/admin/animales/${encodeURIComponent(animalId)}`);
      router.refresh();
    } catch {
      setServerError("No se pudo conectar con el servidor. Intenta otra vez.");
    } finally {
      setSubmitting(false);
      setSubmitLabel("");
    }
  }

  const aria = (id: keyof Errors) =>
    ({
      "aria-invalid": errors[id] ? true : undefined,
      "aria-describedby": errors[id] ? `${id}-error` : undefined,
    }) as const;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {serverError && (
        <p role="alert" className="rounded-2xl border-2 border-danger/40 bg-danger/10 p-4 text-sm font-bold text-danger">
          {serverError}
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Nombre" error={errors.name}>
          <input id="name" name="name" defaultValue={animal?.name} className={inputClass} {...aria("name")} />
        </Field>
        <Field id="status" label="Estado">
          <select id="status" name="status" defaultValue={animal?.status ?? "draft"} className={inputClass}>
            {Object.entries(statusLabel).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <Field id="species" label="Especie">
          <select id="species" name="species" defaultValue={animal?.species ?? "dog"} className={inputClass}>
            <option value="dog">Perro</option>
            <option value="cat">Gato</option>
          </select>
        </Field>
        <Field id="sex" label="Sexo">
          <select id="sex" name="sex" defaultValue={animal?.sex ?? "male"} className={inputClass}>
            <option value="male">Macho</option>
            <option value="female">Hembra</option>
          </select>
        </Field>
        <Field id="size" label="Tamaño">
          <select id="size" name="size" defaultValue={animal?.size ?? "medium"} className={inputClass}>
            <option value="small">Pequeño</option>
            <option value="medium">Mediano</option>
            <option value="large">Grande</option>
          </select>
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="breed" label="Raza" hint="Opcional. Por ejemplo: mestizo.">
          <input id="breed" name="breed" defaultValue={animal?.breed} className={inputClass} />
        </Field>
        <Field id="ageMonths" label="Edad en meses" error={errors.ageMonths}>
          <input
            id="ageMonths"
            name="ageMonths"
            type="number"
            inputMode="numeric"
            min={0}
            max={360}
            defaultValue={animal?.ageMonths}
            className={inputClass}
            {...aria("ageMonths")}
          />
        </Field>
      </div>

      <Field
        id="temperament"
        label="Carácter"
        hint="Separa con comas (máx. 8). Por ejemplo: juguetón, bueno con niños."
        error={errors.temperament}
      >
        <input
          id="temperament"
          name="temperament"
          defaultValue={animal?.temperament.join(", ")}
          className={inputClass}
          {...aria("temperament")}
        />
      </Field>

      <Field id="description" label="Descripción" error={errors.description}>
        <textarea
          id="description"
          name="description"
          rows={5}
          defaultValue={animal?.description}
          className={inputClass}
          {...aria("description")}
        />
      </Field>

      <fieldset>
        <legend className="font-bold">Salud básica</legend>
        <div className="mt-2 flex flex-wrap gap-6">
          <label className="flex items-center gap-2">
            <input type="checkbox" name="vaccinated" defaultChecked={animal?.vaccinated} className="h-5 w-5 accent-ink" />
            Vacunado
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="sterilized" defaultChecked={animal?.sterilized} className="h-5 w-5 accent-ink" />
            Esterilizado
          </label>
        </div>
      </fieldset>

      {!animal && (
        <div className="border-t-2 border-dashed border-ink/20 pt-6">
          <AnimalMediaGalleryEditor
            items={staged.map((item) => ({
              id: item.id,
              previewUrl: item.previewUrl,
              type: item.type,
              sizeBytes: item.sizeBytes,
            }))}
            uploading={submitting && Boolean(createdAnimalId)}
            disabled={submitting}
            error={mediaError}
            status={mediaStatus}
            emptyText="Opcional: puedes agregar fotos y videos ahora o después de crear el perfil."
            onAddFiles={handleAddStagedFiles}
            onMove={handleMoveStaged}
            onRemove={handleRemoveStaged}
          />
          {createdAnimalId && mediaError && (
            <p className="mt-3 text-sm font-semibold text-cocoa">
              El perfil ya quedó creado.{" "}
              <Link href={`/admin/animales/${encodeURIComponent(createdAnimalId)}`} className="font-bold text-ink underline">
                Ir a editar el animal
              </Link>{" "}
              o reintenta la subida con el botón de abajo.
            </p>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting
            ? submitLabel || (animal ? "Guardando…" : "Creando…")
            : animal
              ? "Guardar cambios"
              : createdAnimalId
                ? "Reintentar subida"
                : "Crear animal"}
        </Button>
        {savedMessage && (
          <p role="status" className="font-bold text-success">
            {savedMessage}
          </p>
        )}
      </div>
    </form>
  );
}
