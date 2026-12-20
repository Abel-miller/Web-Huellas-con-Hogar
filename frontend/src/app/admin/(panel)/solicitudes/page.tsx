import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getRequests } from "@/lib/api/requests";
import { PageHeader } from "@/components/admin/PageHeader";
import { RequestsTable } from "@/components/admin/RequestsTable";

export const metadata: Metadata = { title: "Solicitudes" };

async function RequestsPageContent() {
  await connection();
  const requests = await getRequests();

  return (
    <>
      <PageHeader
        title="Solicitudes"
        subtitle="Revisa cada solicitud y responde dentro de 3 días laborables. La decisión siempre es de una persona."
      />
      <RequestsTable rows={requests} />
    </>
  );
}

export default function RequestsPage() {
  return (
    <Suspense fallback={<div className="py-10 text-cocoa">Cargando solicitudes…</div>}>
      <RequestsPageContent />
    </Suspense>
  );
}
