/** Aviso visible de que los animales son de ejemplo hasta que el refugio cargue los reales. */
export function SampleNotice({ className = "" }: { className?: string }) {
  return (
    <p role="note" className={`text-sm font-semibold text-cocoa ${className}`}>
      Cromos de ejemplo: los animales reales y sus fotos los carga el refugio.
    </p>
  );
}
