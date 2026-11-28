import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getAllAnimals } from "@/lib/api/animals";
import { getNow, getRequests } from "@/lib/api/requests";
import { computeMetrics } from "@/lib/metrics";
import { requestStatusLabel } from "@/lib/labels";
import type { RequestStatus } from "@/types/request";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatCard } from "@/components/admin/StatCard";
import { Clock, HeartHandshake, PawPrint, Percent } from "lucide-react";

export const metadata: Metadata = { title: "Reportes" };

async function ReportesPageContent() {
  await connection();
  const [animals, requests] = await Promise.all([getAllAnimals(), getRequests()]);
  const m = computeMetrics(
    requests.map((r) => ({
      ...r,
      animalId: r.animalId,
      applicantName: r.applicantName,
      phone: "",
      email: "",
      housingType: "",
      hasOtherPets: false,
      petExperience: "",
      message: "",
      consentAcceptedAt: r.createdAt,
      notes: [],
      history: [],
    })),
    animals,
    getNow(),
  );
  const goalProfiles = m.goals?.profiles ?? 30;
  const goalResponsePct = m.goals?.responsePct ?? 80;
  const overdue = requests.filter((r) => r.overdue).length;

  return (
    <>
      <PageHeader title="Reportes" subtitle="Indicadores clave definidos en el acta del proyecto." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Perfiles vigentes" value={m.activeProfiles} hint={`Meta: ${goalProfiles} (acta)`} tone={m.activeProfiles >= goalProfiles ? "good" : "default"} icon={PawPrint} />
        <StatCard label="Solicitudes registradas" value={m.totalRequests} icon={PawPrint} />
        <StatCard label="Respondidas en tiempo" value={`${m.respondedInTimePct}%`} hint={`Meta: >= ${goalResponsePct}%`} tone={m.respondedInTimePct >= goalResponsePct ? "good" : "alert"} icon={Percent} />
        <StatCard label="Adopciones formalizadas" value={m.formalizedAdoptions} icon={HeartHandshake} />
      </div>

      <section className="mt-10 rounded-[26px] border-2 border-ink bg-card p-6 shadow-stuck" aria-labelledby="embudo">
        <h2 id="embudo" className="font-display text-2xl font-extrabold text-ink">Solicitudes por estado</h2>
        <ul className="mt-5 space-y-4">
          {(Object.keys(requestStatusLabel) as RequestStatus[]).map((s) => {
            const count = requests.filter((r) => r.status === s).length;
            const pct = requests.length ? Math.round((count / requests.length) * 100) : 0;
            return (
              <li key={s}>
                <div className="mb-1.5 flex justify-between text-sm font-bold">
                  <span>{requestStatusLabel[s]}</span>
                  <span className="tabular text-cocoa">{count} <span className="font-normal">({pct}%)</span></span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-ink/10" role="img" aria-label={`${requestStatusLabel[s]}: ${count}`}>
                  <div className="h-full rounded-full bg-butter" style={{ width: `${pct}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="mt-8 flex items-start gap-2 text-sm font-semibold text-cocoa">
        <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        Tiempo de respuesta: solicitudes cuya primera respuesta ocurrió en máximo 3 días laborables (lunes a viernes). Pendientes fuera de plazo ahora: {overdue}.
      </p>
    </>
  );
}


export default function ReportesPage(props: any) { return <Suspense fallback={<div className="py-10 text-cocoa">Cargando...</div>}><ReportesPageContent {...props} /></Suspense>; }
