interface LogoProps {
  variant?: "inline" | "stacked";
  className?: string;
}

/** La "o" de Hogar convertida en huella: almohadilla y cuatro dedos que suben sobre la línea. */
function PawO() {
  return (
    <svg
      viewBox="0 0 40 50"
      aria-hidden="true"
      focusable="false"
      className="inline-block h-[0.86em] w-[0.7em] fill-current align-[-0.06em]"
    >
      <ellipse cx="7" cy="17" rx="4.6" ry="6" transform="rotate(-24 7 17)" />
      <ellipse cx="15.5" cy="8" rx="4.8" ry="6.4" />
      <ellipse cx="25" cy="8" rx="4.8" ry="6.4" />
      <ellipse cx="33.5" cy="17" rx="4.6" ry="6" transform="rotate(24 33.5 17)" />
      <path d="M20.2 22c-9.4 0-16.2 8-16.2 16.4C4 44.6 8.4 48 13 48c2.7 0 4.6-1.1 7.2-1.1s4.5 1.1 7.2 1.1c4.6 0 9-3.4 9-9.6C36.4 30 29.6 22 20.2 22z" />
    </svg>
  );
}

/**
 * Logotipo de Huellas con Hogar. Rotulación redondeada hecha a mano (Grandstander)
 * con la huella como "o". Toma el color del texto que lo rodea (`currentColor`).
 */
export function Logo({ variant = "inline", className = "" }: LogoProps) {
  const word = (
    <>
      H<PawO />
      gar
    </>
  );

  if (variant === "stacked") {
    return (
      <span
        role="img"
        aria-label="Huellas con Hogar"
        className={`inline-flex flex-col font-display font-extrabold leading-[0.86] tracking-[-0.02em] ${className}`}
      >
        <span aria-hidden="true">Huellas</span>
        <span aria-hidden="true" className="ml-[0.9em] whitespace-nowrap">
          <span className="text-[0.55em] font-bold">con </span>
          {word}
        </span>
      </span>
    );
  }

  return (
    <span
      role="img"
      aria-label="Huellas con Hogar"
      className={`inline-flex items-baseline gap-[0.22em] whitespace-nowrap font-display font-extrabold leading-none tracking-[-0.01em] ${className}`}
    >
      <span aria-hidden="true">Huellas</span>
      <span aria-hidden="true" className="text-[0.62em] font-bold">
        con
      </span>
      <span aria-hidden="true">{word}</span>
    </span>
  );
}
