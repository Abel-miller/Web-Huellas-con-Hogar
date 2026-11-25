import type { Species } from "@/types/animal";

interface FaceColors {
  head: string;
  ears: string;
  patch: string;
  muzzle: string;
  ink: string;
}

/** Retrato plano de perro o gato, en el mismo dibujo que la mascota. */
export function AnimalFace({
  species,
  colors,
  className,
}: {
  species: Species;
  colors: FaceColors;
  className?: string;
}) {
  const { head, ears, patch, muzzle, ink } = colors;

  if (species === "dog") {
    return (
      <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false" className={className}>
        <path d="M28 40C12 46 8 80 20 92c10-10 14-30 20-46z" fill={ears} />
        <path d="M92 40c16 6 20 40 8 52-10-10-14-30-20-46z" fill={ears} />
        <circle cx="60" cy="62" r="38" fill={head} />
        <ellipse cx="76" cy="55" rx="11" ry="10" fill={patch} />
        <ellipse cx="60" cy="81" rx="21" ry="15.5" fill={muzzle} />
        <path d="M51 71q9-7 18 0-4 9-9 9t-9-9z" fill={ink} />
        <path d="M60 80v6m0 0q-6 6-11 1m11-1q6 6 11 1" stroke={ink} strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <circle cx="46" cy="56" r="4.8" fill={ink} />
        <circle cx="74" cy="56" r="4.8" fill={ink} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false" className={className}>
      <path d="M30 56l2-40 28 22z" fill={head} />
      <path d="M36 48l1-22 15 12z" fill={patch} />
      <path d="M62 38l28-22 2 40z" fill={head} />
      <path d="M70 38l15-12 1 22z" fill={patch} />
      <circle cx="60" cy="68" r="36" fill={head} />
      <path
        d="M51 39l3 9M60 37v10M69 39l-3 9M26 70h11M27 78h10M83 70h11M83 78h10"
        stroke={patch}
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <ellipse cx="47" cy="65" rx="4.8" ry="7" fill={ink} />
      <ellipse cx="73" cy="65" rx="4.8" ry="7" fill={ink} />
      <path d="M56 76h8l-4 5z" fill={ink} />
      <path
        d="M60 81q-4 5-8 2m8-2q4 5 8 2M38 78l-16-3m16 7l-16 2m60-6l16-3m-16 7l16 2"
        stroke={ink}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
