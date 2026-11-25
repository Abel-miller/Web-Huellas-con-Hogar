interface PawLogoProps {
  className?: string;
  /** Color del corazón recortado en la almohadilla. */
  heartClassName?: string;
}

/** Huella con corazón. Toma el color del texto (`currentColor`). */
export function PawLogo({ className, heartClassName = "fill-paper" }: PawLogoProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <ellipse cx="15" cy="27" rx="5" ry="7" transform="rotate(-25 15 27)" />
        <ellipse cx="26" cy="17" rx="5.5" ry="8" />
        <ellipse cx="38" cy="17" rx="5.5" ry="8" />
        <ellipse cx="49" cy="27" rx="5" ry="7" transform="rotate(25 49 27)" />
        <path d="M32 30c-10 0-18 8-18 17 0 6 5 9 10 9 3 0 5-1 8-1s5 1 8 1c5 0 10-3 10-9 0-9-8-17-18-17z" />
      </g>
      <path className={heartClassName} d="M32 51c-5-4-8-6.5-8-10a4.2 4.2 0 0 1 8-1.8 4.2 4.2 0 0 1 8 1.8c0 3.5-3 6-8 10z" />
    </svg>
  );
}
