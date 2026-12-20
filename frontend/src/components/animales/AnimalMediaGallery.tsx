"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import type { Animal } from "@/types/animal";
import { resolveMediaUrl } from "@/lib/media";
import { AnimalPhoto } from "./AnimalPhoto";
import { cromoNumber } from "./AnimalCard";
import { Stamp } from "@/components/ui/Stamp";

interface AnimalMediaGalleryProps {
  animal: Animal;
  number: number;
}

export function AnimalMediaGallery({ animal, number }: AnimalMediaGalleryProps) {
  const media = animal.media ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const available = animal.status === "available";
  const current = media[activeIndex];

  function step(delta: -1 | 1) {
    if (media.length < 2) return;
    setActiveIndex((prev) => (prev + delta + media.length) % media.length);
  }

  return (
    <div className="cromo-stick mx-auto w-full max-w-xl -rotate-1 rounded-[30px] bg-card p-3.5 shadow-peel">
      <div className="relative overflow-hidden rounded-[20px]">
        {current ? (
          current.type === "video" ? (
            <video
              key={current.id}
              src={resolveMediaUrl(current.url)}
              controls
              playsInline
              preload="metadata"
              aria-label={`Video de ${animal.name}`}
              className="aspect-[4/3.4] w-full bg-ink object-contain"
            />
          ) : (
            <img
              src={resolveMediaUrl(current.url)}
              alt={`Foto ${activeIndex + 1} de ${animal.name}`}
              className="aspect-[4/3.4] w-full object-cover"
            />
          )
        ) : (
          <AnimalPhoto animal={animal} className="aspect-[4/3.4] w-full" />
        )}

        <span
          className={`tabular pointer-events-none absolute top-4 left-4 rounded-full border-2 border-ink px-3.5 py-1 font-display text-lg font-bold text-ink ${
            available ? "bg-butter" : "bg-card"
          }`}
        >
          {cromoNumber(number)}
        </span>

        {animal.status === "in_process" && (
          <span className="pointer-events-none absolute top-5 right-5">
            <Stamp className="text-lg" onDark={animal.tone === "brown"}>
              En proceso
            </Stamp>
          </span>
        )}

        {media.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Archivo anterior"
              className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-card/90 text-ink transition-colors hover:bg-sky"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Siguiente archivo"
              className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-card/90 text-ink transition-colors hover:bg-sky"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </>
        )}
      </div>

      {media.length > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto px-1 pb-1" aria-label="Galería de fotos y videos">
          {media.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <li key={item.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={item.type === "video" ? `Ver video ${idx + 1}` : `Ver foto ${idx + 1}`}
                  aria-pressed={active}
                  className={`relative block size-16 overflow-hidden rounded-xl border-2 transition-colors ${
                    active ? "border-ink ring-2 ring-butter" : "border-ink/25 hover:border-ink"
                  }`}
                >
                  {item.type === "video" ? (
                    <span className="flex h-full w-full items-center justify-center bg-ink text-paper">
                      <Play aria-hidden="true" className="size-6 fill-current" />
                    </span>
                  ) : (
                    <img
                      src={resolveMediaUrl(item.url)}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <p className="px-2 pt-3 pb-1 text-center font-display text-4xl font-extrabold text-ink">{animal.name}</p>
    </div>
  );
}
