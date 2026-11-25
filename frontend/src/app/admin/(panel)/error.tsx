"use client";

import { ErrorView } from "@/components/ui/ErrorView";

export default function PanelError({ reset }: { error: Error; reset: () => void }) {
  return <ErrorView reset={reset} homeHref="/admin" homeLabel="Volver al resumen" />;
}
