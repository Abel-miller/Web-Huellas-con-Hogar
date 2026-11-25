import { ButtonLink } from "@/components/ui/Button";

export default function PanelNotFound() {
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <h1 className="font-display text-4xl font-extrabold text-ink">No encontramos ese registro</h1>
      <p className="mt-3 text-cocoa">Puede que se haya eliminado o que el enlace no sea correcto.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/admin/solicitudes">Ir a solicitudes</ButtonLink>
        <ButtonLink href="/admin" variant="secondary">
          Volver al resumen
        </ButtonLink>
      </div>
    </div>
  );
}
