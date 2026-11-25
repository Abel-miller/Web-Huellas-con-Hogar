"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LayoutGrid, Layers } from "lucide-react";
import type { Animal, Size, Species } from "@/types/animal";
import { ageGroup, ageGroupLabel, sizeLabel, type AgeGroup } from "@/lib/labels";
import { AnimalCard } from "./AnimalCard";
import { CromoDeck } from "./CromoDeck";

type Filters = { species: Species | null; size: Size | null; age: AgeGroup | null };
type View = "lamina" | "pila";

const speciesTabs: { value: Species | null; label: string }[] = [
  { value: null, label: "Todos" },
  { value: "dog", label: "Perros" },
  { value: "cat", label: "Gatos" },
];

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border-2 border-ink px-4 py-1.5 font-display text-sm font-bold transition-colors duration-200 ${
        active ? "bg-ink text-paper" : "bg-card text-ink hover:bg-sky"
      }`}
    >
      {children}
    </button>
  );
}

function Group<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Record<T, string>;
  value: T | null;
  onChange: (v: T | null) => void;
}) {
  return (
    <fieldset className="flex flex-wrap items-center gap-2">
      <legend className="sr-only">{label}</legend>
      <span aria-hidden="true" className="mr-1 w-16 font-display text-sm font-bold text-cocoa">
        {label}
      </span>
      {(Object.keys(options) as T[]).map((key) => (
        <Chip key={key} active={value === key} onClick={() => onChange(value === key ? null : key)}>
          {options[key]}
        </Chip>
      ))}
    </fieldset>
  );
}

export function AnimalCatalog({ animals }: { animals: Animal[] }) {
  const params = useSearchParams();
  const initial = params.get("especie");
  const [filters, setFilters] = useState<Filters>({
    species: initial === "dog" || initial === "cat" ? initial : null,
    size: null,
    age: null,
  });
  const [view, setView] = useState<View>("lamina");

  // El número del cromo es fijo en el álbum: no cambia al filtrar.
  const numbers = useMemo(() => Object.fromEntries(animals.map((a, i) => [a.id, i + 1])), [animals]);
  const visible = animals.filter(
    (a) =>
      (!filters.species || a.species === filters.species) &&
      (!filters.size || a.size === filters.size) &&
      (!filters.age || ageGroup(a.ageMonths) === filters.age),
  );
  const hasFilters = filters.species || filters.size || filters.age;
  const laminaName = filters.species === "dog" ? "Perros" : filters.species === "cat" ? "Gatos" : "Todos";

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div role="tablist" aria-label="Especie" className="flex gap-1.5 pl-4">
          {speciesTabs.map((t) => {
            const active = filters.species === t.value;
            return (
              <button
                key={t.label}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilters((f) => ({ ...f, species: t.value }))}
                className={`rounded-t-xl border-2 border-b-0 border-ink px-4 py-2 font-display font-bold transition-colors duration-200 ${
                  active ? "bg-sky text-ink" : "bg-card text-cocoa hover:bg-butter hover:text-ink"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Cómo mirar el álbum: todos pegados en la lámina, o hojeando uno por uno */}
        <div role="radiogroup" aria-label="Forma de ver el álbum" className="mb-2 flex rounded-full border-2 border-ink bg-card p-1">
          {(
            [
              ["lamina", "Lámina", LayoutGrid],
              ["pila", "Uno por uno", Layers],
            ] as const
          ).map(([value, label, Icon]) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={view === value}
              onClick={() => setView(value)}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-display text-sm font-bold transition-colors duration-200 ${
                view === value ? "bg-ink text-paper" : "text-ink hover:bg-sky"
              }`}
            >
              <Icon aria-hidden="true" className="size-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-[24px] border-2 border-ink bg-sky/45 p-4 sm:p-6">
        <div className="flex flex-col gap-3 rounded-2xl bg-card/70 p-4">
          <Group
            label="Tamaño"
            options={sizeLabel}
            value={filters.size}
            onChange={(size) => setFilters((f) => ({ ...f, size }))}
          />
          <Group label="Edad" options={ageGroupLabel} value={filters.age} onChange={(age) => setFilters((f) => ({ ...f, age }))} />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-extrabold text-ink">
            Lámina · {laminaName}
            <span className="tabular ml-2 text-lg text-cocoa" aria-live="polite">
              {visible.length === 1 ? "1 cromo" : `${visible.length} cromos`}
            </span>
          </h2>
          {hasFilters && (
            <button
              type="button"
              onClick={() => setFilters({ species: null, size: null, age: null })}
              className="font-display font-bold text-ink underline"
            >
              Quitar filtros
            </button>
          )}
        </div>

        {visible.length === 0 ? (
          <div className="mt-6 rounded-2xl border-2 border-dashed border-ink/40 bg-card/70 p-10 text-center">
            <p className="font-display text-2xl font-bold text-ink">Esta lámina está vacía con esos filtros</p>
            <p className="mt-2 text-cocoa">Quita algún filtro para ver más cromos.</p>
          </div>
        ) : view === "lamina" ? (
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((animal, i) => (
              // La casilla impresa del álbum: el cromo se pega en su lugar numerado
              <li key={animal.id} className="rounded-[28px] border-2 border-dashed border-ink/25 p-1.5">
                <AnimalCard animal={animal} number={numbers[animal.id]} index={i} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 pb-2">
            <CromoDeck animals={visible} numbers={numbers} species={null} />
          </div>
        )}
      </div>
    </div>
  );
}
