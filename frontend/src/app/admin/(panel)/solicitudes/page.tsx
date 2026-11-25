import type { Metadata } from "next";
import { getAllAnimals } from "@/lib/api/animals";
import { getNow, getRequests } from "@/lib/api/requests";
import { businessDaysBetween, isOverdue } from "@/lib/metrics";
import { PageHeader } from "@/components/admin/PageHeader";
import { RequestsTable, type RequestRow } from "@/components/admin/RequestsTable";

export const metadata: Metadata = { title: "Solicitudes" };

export default async function RequestsPage() {
  const [animals, requests] = await Promise.all([getAllAnimals(), getRequests()]);
  const now = getNow();

  const rows: RequestRow[] = requests.map((r) => ({
    id: r.id,
    applicantName: r.applicantName,
    animalName: animals.find((a) => a.id === r.animalId)?.name ?? "—",
    createdAt: r.createdAt,
    status: r.status,
    overdue: isOverdue(r, now),
    waitingDays: businessDaysBetween(new Date(r.createdAt), now),
  }));

  return (
    <>
      <PageHeader
        title="Solicitudes"
        description="Revisa cada solicitud y responde dentro de 3 días laborables. La decisión siempre es de una persona."
      />
      <RequestsTable rows={rows} />
    </>
  );
}
