"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Animal } from "@/types/animal";
import { submitAdoptionRequest } from "@/lib/api/adoption-requests";
import { Button } from "@/components/ui/Button";
import { Field, inputClass } from "@/components/ui/Field";
import Link from "next/link";

const housingOptions = ["Casa con patio", "Casa sin patio", "Departamento", "Otro"];

type Errors = Partial<Record<"animalId" | "applicantName" | "phone" | "email" | "housingType" | "consent", string>>;

export function AdoptionForm({ animals }: { animals: Animal[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const preselected = params.get("animal") ?? "";

  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const next: Errors = {};
    if (!get("animalId")) next.animalId = "Elige el animal que quieres adoptar.";
    if (get("applicantName").length < 3) next.applicantName = "Escribe tu nombre completo.";
    if (!/^[+\d][\d\s-]{6,}$/.test(get("phone"))) next.phone = "Escribe un teléfono válido, solo números.";
    if (!/^\S+@\S+\.\S+$/.test(get("email"))) next.email = "Escribe un correo válido, por ejemplo nombre@correo.com.";
    if (!get("housingType")) next.housingType = "Elige el tipo de vivienda.";
    if (data.get("consent") !== "on") next.consent = "Necesitamos tu autorización para contactarte.";

    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0];
      document.getElementById(first === "consent" ? "consent" : first)?.focus();
      return;
    }

    setSending(true);
    setServerError("");
    try {
      const { trackingCode } = await submitAdoptionRequest({
        animalId: get("animalId"),
        applicantName: get("applicantName"),
        phone: get("phone"),
        email: get("email"),
        housingType: get("housingType"),
        hasOtherPets: get("hasOtherPets") === "yes",
        petExperience: get("petExperience"),
        message: get("message"),
        consentAccepted: true,
      });
      router.push(`/solicitud/confirmacion?codigo=${encodeURIComponent(trackingCode)}`);
    } catch {
      setServerError("No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo.");
      setSending(false);
    }
  }

  const aria = (id: keyof Errors) =>
    ({
      "aria-invalid": errors[id] ? true : undefined,
      "aria-describedby": errors[id] ? `${id}-error` : undefined,
    }) as const;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <Field id="animalId" label="Animal que quieres adoptar" error={errors.animalId}>
        <select id="animalId" name="animalId" defaultValue={preselected} className={inputClass} {...aria("animalId")}>
          <option value="">Elige un animal</option>
          {animals
            .filter((a) => a.status === "available")
            .map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
        </select>
      </Field>

      <Field id="applicantName" label="Nombre completo" error={errors.applicantName}>
        <input id="applicantName" name="applicantName" autoComplete="name" className={inputClass} {...aria("applicantName")} />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="phone" label="Teléfono" error={errors.phone} hint="Para que el refugio pueda contactarte.">
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className={inputClass} {...aria("phone")} />
        </Field>
        <Field id="email" label="Correo electrónico" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" className={inputClass} {...aria("email")} />
        </Field>
      </div>

      <Field id="housingType" label="Tipo de vivienda" error={errors.housingType}>
        <select id="housingType" name="housingType" defaultValue="" className={inputClass} {...aria("housingType")}>
          <option value="">Elige una opción</option>
          {housingOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </Field>

      <fieldset>
        <legend className="font-bold">¿Tienes otras mascotas en casa?</legend>
        <div className="mt-2 flex gap-6">
          <label className="flex items-center gap-2">
            <input type="radio" name="hasOtherPets" value="no" defaultChecked className="h-5 w-5 accent-ink" />
            No
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="hasOtherPets" value="yes" className="h-5 w-5 accent-ink" />
            Sí
          </label>
        </div>
      </fieldset>

      <Field id="petExperience" label="Experiencia con mascotas" hint="Opcional. Cuéntanos si has tenido animales antes.">
        <textarea id="petExperience" name="petExperience" rows={3} className={inputClass} />
      </Field>

      <Field id="message" label="Algo más que quieras contarnos" hint="Opcional.">
        <textarea id="message" name="message" rows={3} className={inputClass} />
      </Field>

      <div>
        <label className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            className="mt-1 h-5 w-5 shrink-0 accent-ink"
            {...aria("consent")}
          />
          <span>
            Acepto la{" "}
            <Link href="/privacidad" className="font-bold text-ink underline underline-offset-4">
              política de privacidad
            </Link>{" "}
            y autorizo al refugio a contactarme por teléfono o correo sobre esta solicitud.
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" role="alert" className="mt-1.5 text-sm font-bold text-danger">
            {errors.consent}
          </p>
        )}
      </div>

      {serverError && (
        <p role="alert" className="rounded-xl bg-danger/10 p-4 font-bold text-danger">
          {serverError}
        </p>
      )}

      <Button type="submit" size="lg" disabled={sending} className="w-full sm:w-auto">
        {sending ? "Enviando…" : "Enviar solicitud"}
      </Button>
    </form>
  );
}
