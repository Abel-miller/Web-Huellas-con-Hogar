"use client";

import { ErrorView } from "@/components/ui/ErrorView";

export default function PublicError({ reset }: { error: Error; reset: () => void }) {
  return <ErrorView reset={reset} homeHref="/" homeLabel="Ir al inicio" />;
}
