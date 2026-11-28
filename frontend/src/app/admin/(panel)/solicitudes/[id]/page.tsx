import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { getRequest } from "@/lib/api/requests";
import { PageHeader } from "@/components/admin/PageHeader";
import { RequestDetail } from "@/components/admin/RequestDetail";

interface Props {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = { title: "Detalle de solicitud" };

async function SolicitudDetalleContent({ params }: Props) {
  await connection();
  const { id } = await params;
  const request = await getRequest(id);
  if (!request) notFound();

  return (
    <>
      <PageHeader
        backHref="/admin/solicitudes"
        title={request.applicantName}
        subtitle={`Solicitud para ${request.animalName ?? "—"} · Código ${request.trackingCode}`}
      />
      <RequestDetail request={request} animalName={request.animalName ?? "—"} animalId={request.animalId} overdueDays={null} />
    </>
  );
}

export default function SolicitudDetallePage(props: PageProps<"/admin/solicitudes/[id]">) {
  return <Suspense fallback={<div className="py-10 text-cocoa">Cargando...</div>}><SolicitudDetalleContent {...props} /></Suspense>;
}