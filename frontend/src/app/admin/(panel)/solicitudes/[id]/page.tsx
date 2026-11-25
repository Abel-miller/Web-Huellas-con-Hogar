import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAllAnimals } from "@/lib/api/animals";
import { getNow, getRequest, getRequests } from "@/lib/api/requests";
import { businessDaysBetween, isOverdue } from "@/lib/metrics";
import { formatDateTime } from "@/lib/format";
import { PageHeader } from "@/components/admin/PageHeader";
import { RequestDetail } from "@/components/admin/RequestDetail";

export async function generateStaticParams() {
  const requests = await getRequests();
  return requests.map((r) => ({ id: r.id }));
}

export async function generateMetadata(props: PageProps<"/admin/solicitudes/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const request = await getRequest(id);
  return { title: request ? `Solicitud de ${request.applicantName}` : "Solicitud no encontrada" };
}

export default async function RequestPage(props: PageProps<"/admin/solicitudes/[id]">) {
  const { id } = await props.params;
  const [request, animals] = await Promise.all([getRequest(id), getAllAnimals()]);
  if (!request) notFound();

  const now = getNow();
  const animal = animals.find((a) => a.id === request.animalId);

  return (
    <>
      <Link href="/admin/solicitudes" className="mb-4 inline-flex items-center gap-2 font-bold text-ink hover:underline">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Volver a solicitudes
      </Link>
      <PageHeader
        title={request.applicantName}
        description={`Código ${request.trackingCode} · recibida el ${formatDateTime(request.createdAt)}`}
      />
      <RequestDetail
        request={request}
        animalName={animal?.name ?? "—"}
        animalId={request.animalId}
        overdueDays={isOverdue(request, now) ? businessDaysBetween(new Date(request.createdAt), now) : null}
      />
    </>
  );
}
