import type { Metadata } from "next";
import { Suspense } from "react";
import { MascotaViva } from "@/components/brand/MascotaViva";
import { ButtonLink } from "@/components/ui/Button";
import { Stamp } from "@/components/ui/Stamp";

export const metadata: Metadata = { title: "Solicitud enviada" };

async function Confirmation({ searchParams }: { searchParams: PageProps<"/solicitud/confirmacion">["searchParams"] }) {
  const { codigo } = await searchParams;
  const code = typeof codigo === "string" ? codigo : null;

  return (
    <div className="mx-auto max-w-2xl px-5 py-14 text-center">
      <MascotaViva className="mx-auto w-full max-w-xs" />
      <h1 className="mt-6 font-display text-5xl leading-none font-extrabold text-ink">¡Recibimos tu solicitud!</h1>
      <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-cocoa">
        Una persona del refugio la va a leer y te va a escribir. Guarda este código para consultar cómo va.
      </p>
      {code && (
        <div className="relative mx-auto mt-8 w-fit rounded-[22px] border-2 border-ink bg-card px-10 pt-6 pb-8 shadow-stuck">
          <p className="font-display text-sm font-bold text-cocoa">Tu código</p>
          <p className="tabular font-display text-4xl font-extrabold tracking-[0.08em] text-ink">{code}</p>
          <span className="absolute -right-6 -bottom-4">
            <Stamp>Recibida</Stamp>
          </span>
        </div>
      )}
      <div className="mt-12 flex flex-wrap justify-center gap-3">
        {code && <ButtonLink href={`/seguimiento?codigo=${encodeURIComponent(code)}`}>Seguir mi solicitud</ButtonLink>}
        <ButtonLink href="/animales" variant={code ? "secondary" : "primary"}>
          Ver más cromos
        </ButtonLink>
        <ButtonLink href="/" variant="secondary">
          Volver al inicio
        </ButtonLink>
      </div>
    </div>
  );
}

export default function ConfirmacionPage(props: PageProps<"/solicitud/confirmacion">) {
  return (
    <Suspense fallback={null}>
      <Confirmation searchParams={props.searchParams} />
    </Suspense>
  );
}
