interface StampProps {
  children: React.ReactNode;
  /** Orden del cromo en la lámina, para que el sello caiga después de que se pegue. */
  index?: number;
  /** Sobre un retrato oscuro el sello se entinta en papel para seguir siendo legible. */
  onDark?: boolean;
  className?: string;
}

/**
 * Sello de goma: solo tinta, doble filete y letras, sin papel de fondo. Así se
 * imprimen los estados en el álbum. Se coloca junto al retrato, nunca sobre la cara.
 */
export function Stamp({ children, index = 0, onDark = false, className = "" }: StampProps) {
  const ink = onDark ? "border-paper text-paper outline-paper" : "border-ink text-ink outline-ink";
  return (
    <span
      className={`cromo-stamp pointer-events-none inline-block -rotate-[11deg] rounded-lg border-[2.5px] px-2.5 py-0.5 font-display text-sm font-extrabold tracking-[0.08em] uppercase outline-[1.5px] outline-offset-[2.5px] [outline-style:solid] ${ink} ${className}`}
      style={{ "--i": index } as React.CSSProperties}
    >
      {children}
    </span>
  );
}
