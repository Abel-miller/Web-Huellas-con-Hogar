"use client";

import { useState } from "react";
import type { Animal } from "@/types/animal";
import { statusLabel } from "@/lib/labels";
import { Button } from "@/components/ui/Button";
import { Field, inputClass } from "@/components/ui/Field";

type Errors = Partial<Record<"name" | "ageMonths" | "description", string>>;

interface AnimalFormProps {
  /** Si se omite, el formulario crea un animal nuevo. */
  animal?: Animal;
}

export function AnimalForm({ animal }: AnimalFormProps) {
  const [errors, setErrors] = useState<Errors>({});
  const [saved, setSaved] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const next: Errors = {};
    if (get("name").length < 2) next.name = "Escribe el nombre del animal.";
    const age = Number(get("ageMonths"));
    if (!Number.isInteger(age) || age < 0 || age > 360) next.ageMonths = "Escribe la edad en meses, entre 0 y 360.";
    if (get("description").length < 20) next.description = "Cuenta un poco más: al menos 20 caracteres.";

    setErrors(next);
    setSaved(false);
    const first = Object.keys(next)[0];
    if (first) return document.getElementById(first)?.focus();

    // TODO(Dev 2): POST/PUT /api/animals y subida de fotos a /api/animals/:id/photos.
    setSaved(true);
  }

  const aria = (id: keyof Errors) =>
    ({
      "aria-invalid": errors[id] ? true : undefined,
      "aria-describedby": errors[id] ? `${id}-error` : undefined,
    }) as const;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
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
            defaultValue={animal?.ageMonths}
            className={inputClass}
            {...aria("ageMonths")}
          />
        </Field>
      </div>

      <Field id="temperament" label="Carácter" hint="Separa con comas. Por ejemplo: juguetón, bueno con niños.">
        <input id="temperament" name="temperament" defaultValue={animal?.temperament.join(", ")} className={inputClass} />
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

      <div>
        <p className="font-bold">Fotografías</p>
        <p className="mt-1 rounded-xl border-2 border-dashed border-ink/30 p-5 text-sm text-cocoa">
          La subida de fotos se activa cuando el backend esté conectado.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg">
          {animal ? "Guardar cambios" : "Crear animal"}
        </Button>
        {saved && (
          <p role="status" className="font-bold text-success">
            Guardado en modo demostración. Aún no se envía al servidor.
          </p>
        )}
      </div>
    </form>
  );
}
