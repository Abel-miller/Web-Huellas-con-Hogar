"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, ClipboardList, HeartHandshake, MessagesSquare } from "lucide-react";
import { MascotaViva } from "@/components/brand/MascotaViva";
import { ButtonLink } from "@/components/ui/Button";

const steps = [
  {
    icon: BookOpen,
    title: "Elige un cromo",
    lead: "Recorre el álbum y abre la ficha del animal que te robó el corazón.",
    points: ["Lee su historia, su carácter y su salud básica.", "Piensa si encaja con tu espacio y tu rutina.", "Puedes hojear los cromos uno por uno o verlos todos en la lámina."],
    action: { href: "/animales", label: "Abrir el álbum" },
  },
  {
    icon: ClipboardList,
    title: "Envía tu solicitud",
    lead: "Llenas el cupón desde el celular en unos minutos.",
    points: ["Tu nombre, teléfono, correo y tipo de vivienda.", "Tu experiencia con mascotas, si la tienes.", "Recibes un código para seguir tu solicitud."],
    action: { href: "/solicitud", label: "Ver el cupón" },
  },
  {
    icon: MessagesSquare,
    title: "Conversamos",
    lead: "Una persona del refugio lee tu solicitud y te escribe para conocerte.",
    points: ["Nuestra meta es responderte en máximo 3 días laborables.", "Puede haber una entrevista para conocer a tu familia.", "Si el animal no es el indicado, te ayudamos a encontrar otro."],
  },
  {
    icon: HeartHandshake,
    title: "Se va contigo",
    lead: "Si es un buen encuentro para los dos, se formaliza la adopción.",
    points: ["La decisión siempre la toma una persona del refugio, contigo.", "Los documentos y requisitos los confirma el refugio.", "Su cromo pasa a decir «¡Ya tiene hogar!»."],
  },
];

/**
 * El camino de la adopción como un rastro de huellas: cada paso que abres llena
 * el tramo hasta él. Se navega por la lista, con los botones o con el teclado.
 */
export function AdoptionJourney() {
  const [active, setActive] = useState(0);
  const step = steps[active];
  const Icon = step.icon;

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
      {/* El rastro: la línea punteada se llena de granate hasta el paso abierto */}
      <ol className="relative grid grid-cols-2 gap-2 lg:flex lg:flex-col lg:gap-0 lg:self-start">
        <span aria-hidden="true" className="absolute top-6 bottom-6 left-6 hidden w-0 border-l-[3px] border-dotted border-ink/25 lg:block" />
        <span
          aria-hidden="true"
          className="absolute top-6 left-[1.4rem] hidden w-[5px] rounded-full bg-ink transition-[height] duration-500 ease-expo lg:block"
          style={{ height: `calc(${(active / (steps.length - 1)) * 100}% - ${(active / (steps.length - 1)) * 3}rem)` }}
        />
        {steps.map((s, i) => {
          const done = i <= active;
          return (
            <li key={s.title} className="relative min-w-0 lg:py-2">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={i === active ? "step" : undefined}
                className={`flex h-full w-full items-center gap-2.5 rounded-2xl py-2 pr-3 pl-1 text-left transition-colors duration-200 sm:gap-3 lg:w-auto lg:pr-4 ${
                  i === active ? "bg-card shadow-stuck" : "bg-card/40 hover:bg-card/70 lg:bg-transparent"
                }`}
              >
                <span
                  className={`tabular relative flex size-11 shrink-0 items-center justify-center rounded-full border-[3px] border-ink font-display text-xl font-extrabold transition-colors duration-300 ${
                    done ? "bg-butter text-ink" : "bg-paper text-cocoa"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="font-display text-base leading-tight font-bold text-ink sm:text-lg lg:whitespace-nowrap">{s.title}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* El detalle del paso: entra pegándose como un cromo */}
      <div
        key={active}
        className="cromo-stick relative overflow-hidden rounded-[28px] border-2 border-ink bg-card p-6 sm:p-8"
        aria-live="polite"
      >
        <div className="flex flex-wrap items-start gap-5">
          <span className="flex size-16 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-sky text-ink">
            <Icon aria-hidden="true" className="size-7" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-sm font-bold text-cocoa">
              Paso {active + 1} de {steps.length}
            </p>
            <h3 className="font-display text-4xl leading-tight font-extrabold text-ink">{step.title}</h3>
            <p className="mt-2 max-w-xl text-lg leading-relaxed text-ink">{step.lead}</p>
          </div>
        </div>

        <ul className="mt-6 space-y-3">
          {step.points.map((p) => (
            <li key={p} className="flex gap-3 text-ink">
              <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-full bg-ink" />
              <span className="leading-relaxed">{p}</span>
            </li>
          ))}
        </ul>

        {active === steps.length - 1 && <MascotaViva className="mx-auto mt-6 w-full max-w-[15rem]" />}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-ink/15 pt-5">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActive((a) => Math.max(0, a - 1))}
              disabled={active === 0}
              aria-label="Paso anterior"
              className="flex size-11 items-center justify-center rounded-full border-2 border-ink bg-card text-ink transition-colors hover:bg-sky disabled:opacity-40"
            >
              <ArrowLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => setActive((a) => Math.min(steps.length - 1, a + 1))}
              disabled={active === steps.length - 1}
              aria-label="Paso siguiente"
              className="flex size-11 items-center justify-center rounded-full border-2 border-ink bg-card text-ink transition-colors hover:bg-sky disabled:opacity-40"
            >
              <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>
          {step.action && (
            <ButtonLink href={step.action.href} variant="secondary">
              {step.action.label}
            </ButtonLink>
          )}
        </div>
      </div>
    </div>
  );
}
