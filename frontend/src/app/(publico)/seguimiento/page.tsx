import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { trackRequest } from "@/lib/api/requests";
import { requestStatusLabel } from "@/lib/labels";
import { formatDate } from "@/lib/format";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/Button";
import { Field, inputClass } from "@/components/ui/Field";

export const metadata: Metadata = { title: "Seguimiento de solicitud" };

async function SeguimientoContent({ searchParams }: { searchParams: Promise<{ codigo?: string }> }) {
  await connection();
  const { codigo = "" } = await searchParams;
  const code = codigo.trim().toUpperCase();
  const result = code ? await trackRequest(code) : null;

  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:py-14">
      <PageHeader title="Seguimiento" subtitle="Consulta el estado de tu solicitud con el código que recibiste al enviarla." />
      <form className="mt-6 rounded-[22px] border-2 border-ink bg-card p-6 shadow-stuck" action="/seguimiento" method="get">
        <Field id="codigo" label="Código de seguimiento">
          <input id="codigo" name="codigo" defaultValue={code} placeholder="HCH-XXXXXX" className={inputClass} />
        </Field>
        <Button type="submit" className="mt-4">Consultar</Button>
      </form>

      {code && (
        <section className="mt-6 rounded-[22px] border-2 border-ink bg-card p-6 shadow-stuck" aria-live="polite">
          {result ? (
            <>
              <p className="font-display text-sm font-bold text-cocoa">Solicitud {result.trackingCode}</p>
              <h2 className="mt-1 font-display text-3xl font-extrabold text-ink">{requestStatusLabel[result.status]}</h2>
              <dl className="mt-4 space-y-2 text-sm">
                <div><dt className="font-bold text-cocoa">Animal</dt><dd>{result.animalName}</dd></div>
                <div><dt className="font-bold text-cocoa">Recibida</dt><dd>{formatDate(result.createdAt)}</dd></div>
                <div><dt className="font-bold text-cocoa">Última actualización</dt><dd>{formatDate(result.updatedAt)}</dd></div>
              </dl>
            </>
          ) : (
            <p className="font-semibold text-cocoa">No encontramos una solicitud con ese código. Revisa que esté bien escrito.</p>
          )}
        </section>
      )}
    </div>
  );
}

export default function SeguimientoPage(props: PageProps<"/seguimiento">) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-5 py-14">Cargando...</div>}>
      <SeguimientoContent searchParams={props.searchParams} />
    </Suspense>
  );
}