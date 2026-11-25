import { FlaskConical } from "lucide-react";

export function DemoNotice() {
  return (
    <p
      role="note"
      className="flex items-center justify-center gap-2 border-b-2 border-ink bg-sky px-5 py-2.5 text-center text-sm font-semibold text-ink md:px-8"
    >
      <FlaskConical aria-hidden="true" className="size-4 shrink-0" />
      Modo demostración: los datos son de ejemplo y los cambios no se guardan hasta conectar el backend.
    </p>
  );
}
