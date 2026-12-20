import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { Clock, HeartHandshake, Inbox, PawPrint, Percent } from "lucide-react";
import { getReportsSummary } from "@/lib/api/reports";
import { requestStatusLabel } from "@/lib/labels";
import type { RequestStatus } from "@/types/request";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatCard } from "@/components/admin/StatCard";

export const metadata: Metadata = { title: "Reportes" };

async function ReportesPageContent() {
  await connection();
  const summary = await getReportsSummary();
  const { goals } = summary;
  const responseTone =
    summary.totalRequests === 0 ? "default" : summary.respondedInTimePct >= goals.responsePct ? "good" : "alert";

  return (
    <>
      <PageHeader title="Reportes" subtitle="Indicadores clave definidos en el acta del proyecto." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Perfiles vigentes"
          value={summary.activeProfiles}
          hint={`Meta: ${goals.profiles} (acta)`}
          tone={summary.activeProfiles >= goals.profiles ? "good" : "default"}
          icon={PawPrint}
        />
        <StatCard label="Solicitudes registradas" value={summary.totalRequests} icon={Inbox} />
        <StatCard
          label="Respondidas en tiempo"
          value={`${summary.respondedInTimePct}%`}
          hint={`Meta: >= ${goals.responsePct}%`}
          tone={responseTone}
          icon={Percent}
        />
        <StatCard label="Adopciones formalizadas" value={summary.formalizedAdoptions} icon={HeartHandshake} />
      </div>

      <section className="mt-10 rounded-[26px] border-2 border-ink bg-card p-6 shadow-stuck" aria-labelledby="embudo">
        <h2 id="embudo" className="font-display text-2xl font-extrabold text-ink">
          Solicitudes por estado
        </h2>
        <ul className="mt-5 space-y-4">
          {(Object.keys(requestStatusLabel) as RequestStatus[]).map((s) => {
            const count = summary.byStatus[s] ?? 0;
            const pct = summary.totalRequests ? Math.round((count / summary.totalRequests) * 100) : 0;
            return (
              <li key={s}>
                <div className="mb-1.5 flex justify-between text-sm font-bold">
                  <span>{requestStatusLabel[s]}</span>
                  <span className="tabular text-cocoa">
                    {count} <span className="font-normal">({pct}%)</span>
                  </span>
                </div>
                <div
                  className="h-3 overflow-hidden rounded-full bg-ink/10"
                  role="img"
                  aria-label={`${requestStatusLabel[s]}: ${count}`}
                >
                  <div className="h-full rounded-full bg-butter" style={{ width: `${pct}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="mt-8 flex items-start gap-2 text-sm font-semibold text-cocoa">
        <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        Tiempo de respuesta: solicitudes cuya primera respuesta ocurrió en máximo 3 días laborables (lunes a viernes).
        Pendientes fuera de plazo ahora: {summary.overdueRequests}.
      </p>
    </>
  );
}

export default function ReportesPage() {
  return (
    <Suspense fallback={<div className="py-10 text-cocoa">Cargando reportes…</div>}>
      <ReportesPageContent />
    </Suspense>
  );
}
