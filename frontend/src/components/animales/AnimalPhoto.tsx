import Image from "next/image";
import type { Animal, PhotoTone } from "@/types/animal";
import { resolveMediaUrl } from "@/lib/media";
import { AnimalFace } from "@/components/brand/AnimalFace";

const INK = "#530100";
const COCOA = "#7A3430";
const BUTTER = "#FDDE86";
const SKY = "#AFCFFD";
const PAPER = "#F5F2EC";

const looks: Record<PhotoTone, { bg: string; blob: string; dog: [string, string]; cat: [string, string] }> = {
  olive: { bg: SKY, blob: PAPER, dog: [COCOA, BUTTER], cat: [BUTTER, COCOA] },
  blush: { bg: BUTTER, blob: PAPER, dog: [COCOA, SKY], cat: [PAPER, COCOA] },
  cream: { bg: PAPER, blob: SKY, dog: [COCOA, BUTTER], cat: [BUTTER, COCOA] },
  brown: { bg: COCOA, blob: INK, dog: [BUTTER, SKY], cat: [BUTTER, INK] },
};

interface AnimalPhotoProps {
  animal: Pick<Animal, "species" | "tone" | "name" | "photos">;
  className?: string;
}

export function AnimalPhoto({ animal, className = "" }: AnimalPhotoProps) {
  const photo = animal.photos?.[0];
  if (photo) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={resolveMediaUrl(photo)}
          alt={`Foto de ${animal.name}`}
          fill
          unoptimized
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
    );
  }

  const look = looks[animal.tone];
  const [head, patch] = look[animal.species];
  return (
    <div
      role="img"
      aria-label={`Ilustracion de ${animal.name} (foto pendiente)`}
      className={`relative flex items-end justify-center overflow-hidden ${className}`}
      style={{ backgroundColor: look.bg }}
    >
      <svg viewBox="0 0 200 150" aria-hidden="true" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <path d="M-10 118C30 92 70 104 104 96s70-34 110-14v80H-10z" fill={look.blob} />
      </svg>
      <AnimalFace
        species={animal.species}
        colors={{ head, ears: INK, patch, muzzle: PAPER, ink: INK }}
        className="relative h-[82%] w-auto translate-y-[6%]"
      />
      <span aria-hidden="true" className="absolute right-2 bottom-2 rounded-full bg-card/90 px-2 py-0.5 text-[0.7rem] font-bold text-cocoa">
        Foto pendiente
      </span>
    </div>
  );
}
