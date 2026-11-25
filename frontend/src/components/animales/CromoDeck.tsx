"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Hand } from "lucide-react";
import type { Animal, Species } from "@/types/animal";
import { ageLabel, sexLabel, sizeLabel, speciesLabel } from "@/lib/labels";
import { AnimalPhoto } from "./AnimalPhoto";
import { cromoNumber } from "./AnimalCard";
import { buttonClasses } from "@/components/ui/Button";

interface CromoDeckProps {
  animals: Animal[];
  /** Número fijo de cada cromo en el álbum, por id. */
  numbers: Record<string, number>;
  /** Muestra las pestañas de especie encima de la pila. */
  showTabs?: boolean;
  /** Filtro de especie controlado desde fuera (vista "uno por uno" del álbum). */
  species?: Species | null;
}

const SWIPE_DISTANCE = 90;
const FLY_MS = 320;

const tabs: { value: Species | null; label: string }[] = [
  { value: "dog", label: "Perros" },
  { value: "cat", label: "Gatos" },
  { value: null, label: "Todos" },
];

/**
 * Pila de cromos para hojear uno por uno. Se desliza a cualquier lado para ver
 * el siguiente: no hay "rechazar", el cromo vuelve al fondo de la pila.
 * También funciona con botones y con las flechas del teclado.
 */
export function CromoDeck({ animals, numbers, showTabs = false, species: externalSpecies }: CromoDeckProps) {
  const [ownSpecies, setOwnSpecies] = useState<Species | null>(null);
  const species = externalSpecies !== undefined ? externalSpecies : ownSpecies;
  const list = useMemo(() => animals.filter((a) => !species || a.species === species), [animals, species]);

  const [index, setIndex] = useState(0);
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [leaving, setLeaving] = useState<0 | 1 | -1>(0);
  // Solo la primera aparición se "pega"; después, el cromo de abajo sube a su lugar.
  const [swapped, setSwapped] = useState(false);
  const start = useRef<number | null>(null);
  const reduced = useRef(false);
  const fallback = useRef<number | undefined>(undefined);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const count = list.length;
  const at = (offset: number) => (count ? list[(((index + offset) % count) + count) % count] : undefined);
  const current = at(0);

  function next(direction: 1 | -1 = 1) {
    if (count < 2 || leaving) return;
    setSwapped(true);
    if (reduced.current) {
      setIndex((i) => (i + 1) % count);
      setDx(0);
      return;
    }
    setLeaving(direction);
    // El cambio ocurre cuando termina la salida (onTransitionEnd). El temporizador es
    // solo un respaldo por si el navegador no emite el evento.
    fallback.current = window.setTimeout(finishLeave, FLY_MS + 250);
  }

  function finishLeave() {
    window.clearTimeout(fallback.current);
    setIndex((i) => (i + 1) % count);
    setLeaving(0);
    setDx(0);
  }

  function previous() {
    if (count < 2 || leaving) return;
    setSwapped(true);
    setIndex((i) => (i - 1 + count) % count);
  }

  function selectSpecies(value: Species | null) {
    setOwnSpecies(value);
    setIndex(0);
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (leaving || count < 2) return;
    start.current = e.clientX;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (start.current === null) return;
    setDx(e.clientX - start.current);
  }
  function onPointerUp() {
    if (start.current === null) return;
    start.current = null;
    setDragging(false);
    if (Math.abs(dx) > SWIPE_DISTANCE) next(dx > 0 ? 1 : -1);
    else setDx(0);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      previous();
    }
  }

  const topTransform = leaving
    ? `translateX(${leaving * 125}%) rotate(${leaving * 16}deg)`
    : `translateX(${dx}px) rotate(${dx / 18}deg)`;

  return (
    <div>
      {showTabs && (
        <div role="tablist" aria-label="Especie" className="mb-4 flex gap-1.5">
          {tabs.map((t) => {
            const active = species === t.value;
            return (
              <button
                key={t.label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectSpecies(t.value)}
                className={`rounded-full border-2 border-ink px-4 py-1.5 font-display text-sm font-bold transition-colors duration-200 ${
                  active ? "bg-ink text-paper" : "bg-card text-ink hover:bg-sky"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      )}

      {current ? (
        <div
          role="group"
          aria-roledescription="pila de cromos"
          aria-label="Cromos para hojear"
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="rounded-[26px] focus-visible:outline-offset-8"
        >
          {/* La altura la marca el cromo de arriba; los de atrás lo copian con inset-0 */}
          <div className="relative mx-auto w-full max-w-[22rem]">
            {/* Los cromos de atrás asoman girados, como una pila real */}
            {[2, 1].map((offset) => {
              const a = count > offset ? at(offset) : undefined;
              if (!a) return null;
              return (
                <div
                  key={`${a.id}-${offset}`}
                  aria-hidden="true"
                  className="absolute inset-0 transition-transform duration-300 ease-expo"
                  style={{
                    transform:
                      leaving && offset === 1
                        ? "none"
                        : `translateY(${offset * 12}px) scale(${1 - offset * 0.05}) rotate(${offset === 1 ? 3 : -4}deg)`,
                  }}
                >
                  <DeckCard animal={a} number={numbers[a.id]} muted />
                </div>
              );
            })}

            <div
              key={current.id}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onTransitionEnd={(e) => {
                if (leaving && e.target === e.currentTarget && e.propertyName === "transform") finishLeave();
              }}
              className={`relative touch-pan-y select-none ${count > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
              style={{
                transform: topTransform,
                // Salir acelera como algo que se lanza; volver a su sitio desacelera.
                transition: dragging
                  ? "none"
                  : leaving
                    ? `transform ${FLY_MS}ms cubic-bezier(0.5, 0, 0.75, 0)`
                    : "transform 420ms var(--ease-out-expo)",
              }}
            >
              {/* El arrastre mueve esta capa; la de adentro se "pega" al llegar arriba */}
              <div className={swapped ? "h-full" : "cromo-stick h-full"}>
                <DeckCard animal={current} number={numbers[current.id]} />
              </div>
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            {current.name}, cromo {index + 1} de {count}
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={previous}
              disabled={count < 2}
              aria-label="Cromo anterior"
              className="flex size-12 items-center justify-center rounded-full border-2 border-ink bg-card text-ink transition-colors hover:bg-sky disabled:opacity-40"
            >
              <ArrowLeft aria-hidden="true" className="size-5" />
            </button>
            <Link href={`/animales/${current.id}`} className={buttonClasses("primary", "lg")}>
              Quiero conocerlo
            </Link>
            <button
              type="button"
              onClick={() => next(1)}
              disabled={count < 2}
              aria-label="Otro cromo"
              className="flex size-12 items-center justify-center rounded-full border-2 border-ink bg-card text-ink transition-colors hover:bg-sky disabled:opacity-40"
            >
              <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>
          <p className="mt-3 flex items-center justify-center gap-2 text-sm font-semibold text-cocoa">
            <Hand aria-hidden="true" className="size-4" />
            Desliza para cambiar de cromo · <span className="tabular">{index + 1} de {count}</span>
          </p>
        </div>
      ) : (
        <p className="rounded-2xl border-2 border-dashed border-ink/30 p-8 text-center font-display text-xl font-bold text-ink">
          No hay cromos en esta lámina por ahora
        </p>
      )}
    </div>
  );
}

/** El cromo grande de la pila: más información que en la lámina, para decidir sin salir. */
function DeckCard({ animal, number, muted = false }: { animal: Animal; number: number; muted?: boolean }) {
  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-[24px] bg-card p-3 ${muted ? "shadow-stuck" : "shadow-peel"}`}
      aria-label={muted ? undefined : `${animal.name}, ${speciesLabel[animal.species]}`}
    >
      <div className="relative shrink-0 overflow-hidden rounded-[16px]">
        <AnimalPhoto animal={animal} className="aspect-[4/3] w-full" />
        <span className="tabular absolute top-3 left-3 rounded-full border-2 border-ink bg-butter px-3 py-0.5 font-display text-sm font-bold text-ink">
          {cromoNumber(number)}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-2 pt-3">
        <h3 className="font-display text-3xl leading-none font-extrabold text-ink">{animal.name}</h3>
        {/* Todas las filas tienen alto fijo: así cada cromo mide lo mismo y la página no salta al cambiar */}
        <p className="mt-1.5 truncate text-cocoa">
          {speciesLabel[animal.species]} · {sexLabel(animal.sex, animal.species)} · {ageLabel(animal.ageMonths)} ·{" "}
          {sizeLabel[animal.size]}
        </p>
        <ul className="mt-3 flex h-[1.65rem] flex-nowrap gap-1.5 overflow-hidden">
          {animal.temperament.slice(0, 2).map((t) => (
            <li
              key={t}
              className="shrink-0 rounded-full border-2 border-ink bg-sky px-2.5 py-0.5 font-display text-xs font-bold whitespace-nowrap text-ink"
            >
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-3 line-clamp-2 h-[2.75em] text-[0.95rem] leading-[1.375] text-ink">{animal.description}</p>
      </div>
    </article>
  );
}
