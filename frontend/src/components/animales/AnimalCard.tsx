import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Animal } from "@/types/animal";
import { ageLabel, sizeLabel, speciesLabel } from "@/lib/labels";
import { Stamp } from "@/components/ui/Stamp";
import { AnimalPhoto } from "./AnimalPhoto";

interface CromoProps {
  animal: Animal;
  /** Número del cromo en el álbum (1, 2, 3...). */
  number: number;
  /** Posición en la lámina: escalona la entrada. */
  index?: number;
  /** Versión más baja para la lámina de inicio, que debe caber entera en pantalla. */
  compact?: boolean;
}

export const cromoNumber = (n: number) => `Nº ${String(n).padStart(2, "0")}`;

/**
 * Un cromo del álbum: retrato troquelado con borde blanco, número y, si corresponde,
 * el sello de su estado. Toda la superficie abre la ficha del animal.
 */
export function AnimalCard({ animal, number, index = 0, compact = false }: CromoProps) {
  const available = animal.status === "available";
  return (
    <article className="group relative h-full" style={{ "--i": index } as React.CSSProperties}>
      {/* `translate` y `rotate` son propiedades propias en Tailwind 4: se animan por nombre. */}
      <div className="cromo-stick relative flex h-full flex-col rounded-[22px] bg-card p-2.5 shadow-stuck transition-[translate,rotate,box-shadow] duration-500 ease-expo group-focus-within:-translate-y-1.5 group-focus-within:-rotate-1 group-focus-within:shadow-peel group-hover:-translate-y-1.5 group-hover:-rotate-1 group-hover:shadow-peel">
        <div className="relative overflow-hidden rounded-[14px]">
          <AnimalPhoto animal={animal} className={`${compact ? "aspect-[16/9]" : "aspect-[4/3]"} w-full`} />
          <span
            className={`tabular absolute top-2.5 left-2.5 rounded-full border-2 border-ink px-2.5 py-0.5 font-display text-sm font-bold text-ink ${
              available ? "bg-butter" : "bg-card"
            }`}
          >
            {cromoNumber(number)}
          </span>
          {animal.status === "in_process" && (
            <span className="absolute top-2.5 right-2.5">
              <Stamp index={index} onDark={animal.tone === "brown"}>
                En proceso
              </Stamp>
            </span>
          )}
        </div>

        <div className={`flex flex-1 flex-col px-2 pb-1.5 ${compact ? "pt-2" : "pt-3"}`}>
          <h3 className={`font-display leading-tight font-bold text-ink ${compact ? "text-[1.4rem]" : "text-[1.65rem]"}`}>
            <Link
              href={`/animales/${animal.id}`}
              className="after:absolute after:inset-0 after:rounded-[22px] focus-visible:outline-none"
            >
              {animal.name}
            </Link>
          </h3>
          <p className={`mt-0.5 text-cocoa ${compact ? "mb-2 truncate text-[0.9rem]" : "mb-3 text-[0.95rem]"}`}>
            {speciesLabel[animal.species]} · {ageLabel(animal.ageMonths)} · {sizeLabel[animal.size]}
          </p>
          <p className="mt-auto flex items-center justify-between gap-3 border-t-2 border-dashed border-ink/15 pt-2 text-sm font-bold">
            <span className="truncate text-cocoa">{animal.temperament[0]}</span>
            <span aria-hidden="true" className="inline-flex shrink-0 items-center gap-1 text-ink">
              {available ? "Quiero conocerlo" : "Ver su historia"}
              <ArrowRight className="size-4 transition-[translate] duration-300 group-hover:translate-x-0.5" strokeWidth={2.5} />
            </span>
          </p>
        </div>

        {/* La esquina que se despega al pasar el cursor */}
        <span
          aria-hidden="true"
          className="absolute right-0 bottom-0 size-9 origin-bottom-right scale-0 rounded-tl-lg bg-paper shadow-stuck transition-[scale] duration-500 ease-expo [clip-path:polygon(0_100%,100%_0,100%_100%)] group-hover:scale-100"
        />
      </div>
    </article>
  );
}
