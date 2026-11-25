"use client";

import { Button } from "@/components/ui/Button";

interface ErrorViewProps {
  reset: () => void;
  homeHref: string;
  homeLabel: string;
}

/** Vista de error compartida por el sitio público y el panel. No muestra detalles técnicos. */
export function ErrorView({ reset, homeHref, homeLabel }: ErrorViewProps) {
  return (
    <div className="mx-auto max-w-lg px-5 py-20 text-center">
      <h1 className="font-display text-4xl font-semibold">Algo salió mal</h1>
      <p className="mt-3 text-lg text-cocoa">
        No pudimos cargar esta página. Inténtalo de nuevo; si el problema sigue, avisa al refugio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button onClick={reset}>Intentar de nuevo</Button>
        <a
          href={homeHref}
          className="inline-flex items-center justify-center rounded-full px-5 py-2.5 font-bold text-ink hover:bg-sky/60"
        >
          {homeLabel}
        </a>
      </div>
    </div>
  );
}
