"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { PawLogo } from "@/components/ui/PawLogo";
import { ButtonLink } from "@/components/ui/Button";

const items = [
  "Todos en casa estamos de acuerdo con adoptar.",
  "Tengo tiempo cada día para paseos, juego y compañía.",
  "Puedo cubrir comida, vacunas y visitas al veterinario.",
  "Mi vivienda permite tener mascotas.",
  "Sé que adoptar es un compromiso para toda su vida.",
];

/**
 * Lista para reflexionar antes de adoptar. Es solo para la familia: no se envía,
 * no se guarda y no decide nada. Cada punto marcado llena una huella.
 */
export function ReadinessCheck() {
  const [checked, setChecked] = useState<boolean[]>(items.map(() => false));
  const count = checked.filter(Boolean).length;
  const all = count === items.length;

  return (
    <div className="grid gap-8 rounded-[28px] border-2 border-ink bg-card p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr]">
      <ul className="space-y-3">
        {items.map((text, i) => (
          <li key={text}>
            <label
              className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 px-4 py-3.5 transition-colors duration-200 ${
                checked[i] ? "border-ink bg-sky/50" : "border-ink/20 hover:border-ink/50"
              }`}
            >
              <input
                type="checkbox"
                className="peer sr-only"
                checked={checked[i]}
                onChange={() => setChecked((c) => c.map((v, k) => (k === i ? !v : v)))}
              />
              <span
                aria-hidden="true"
                className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border-2 border-ink transition-colors duration-200 peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ${
                  checked[i] ? "bg-ink text-paper" : "bg-card"
                }`}
              >
                {checked[i] && <Check className="size-4" strokeWidth={3} />}
              </span>
              <span className="font-semibold text-ink">{text}</span>
            </label>
          </li>
        ))}
      </ul>

      <div className="flex flex-col items-center justify-center text-center">
        <div className="flex gap-2" aria-hidden="true">
          {items.map((_, i) => (
            <PawLogo
              key={i}
              className={`size-10 transition-[color,scale] duration-300 ease-expo ${i < count ? "scale-110 text-ink" : "scale-100 text-ink/15"}`}
              heartClassName={i < count ? "fill-butter" : "fill-transparent"}
            />
          ))}
        </div>
        <p className="tabular mt-4 font-display text-2xl font-extrabold text-ink" aria-live="polite">
          {count} de {items.length}
        </p>
        <p className="mt-2 max-w-xs text-cocoa">
          {all
            ? "¡Estás listo para dar el siguiente paso! Elige un cromo y envía tu solicitud."
            : count === 0
              ? "Marca lo que ya tienes resuelto. Es solo para ti."
              : "Vas muy bien. Lo que falte, conversémoslo con el refugio."}
        </p>
        {all && (
          <ButtonLink href="/animales" className="mt-5">
            Elegir un cromo
          </ButtonLink>
        )}
        <p className="mt-5 text-xs font-semibold text-cocoa">Esta lista no se envía ni decide nada.</p>
      </div>
    </div>
  );
}
