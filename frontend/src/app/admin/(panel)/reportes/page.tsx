import type { Metadata } from "next";
import { HeartHandshake, Inbox, PawPrint, Timer } from "lucide-react";
import { getAllAnimals } from "@/lib/api/animals";
import { getNow, getRequests } from "@/lib/api/requests";
import { computeMetrics } from "@/lib/metrics";
import { requestStatusLabel } from "@/lib/labels";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatCard } from "@/components/admin/StatCard";
import { requestStatusStyles } from "@/components/admin/RequestStatusBadge";
import type { RequestStatus } from "@/types/request";

export const metadata: Metadata = { title: "Reportes" };

const GOAL_PROFILES = 30;
const GOAL_RESPONSE_PCT = 80;

export default async function ReportesPage() {
  const [animals, requests] = await Promise.all([getAllAnimals(), getRequests()]);
  const m = computeMetrics(requests, animals, getNow());
  const statuses = Object.keys(requestStatusLabel) as RequestStatus[];
  const max = Math.max(1, ...statuses.map((s) => m.byStatus[s]));

  return (
    <>
      <PageHeader
        title="Reportes"
        description="Indicadores del acta de constitución. Se usan en la revisión de resultados con el Sponsor."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Perfiles vigentes"
          value={m.vigentes}
          hint={`Meta de carga inicial: ${GOAL_PROFILES}`}
          tone={m.vigentes >= GOAL_PROFILES ? "good" : "default"}
          icon={PawPrint}
        />
        <StatCard label="Solicitudes registradas" value={m.totalRequests} icon={Inbox} />
        <StatCard
          label="Respondidas en ≤ 3 días laborables"
          value={`${m.respondedInTimePct}%`}
          hint={`Meta: ${GOAL_RESPONSE_PCT}%`}
          tone={m.respondedInTimePct >= GOAL_RESPONSE_PCT ? "good" : "alert"}
          icon={Timer}
        />
        <StatCard label="Adopciones formalizadas" value={m.formalized} icon={HeartHandshake} />
      </div>

      <section className="mt-10" aria-labelledby="por-estado">
        <h2 id="por-estado" className="font-display text-2xl font-extrabold text-ink">
          Solicitudes por estado
        </h2>
        <ul className="mt-4 space-y-3 rounded-[22px] border-2 border-ink bg-card p-5 shadow-stuck">
          {statuses.map((s) => (
            <li key={s} className="grid grid-cols-[7rem_1fr_2rem] items-center gap-3">
              <span className="font-display text-sm font-bold text-ink">{requestStatusLabel[s]}</span>
              <span className="h-5 overflow-hidden rounded-full border-2 border-ink bg-paper">
                <span
                  className={`block h-full rounded-full transition-[width] duration-700 ease-expo ${requestStatusStyles[s].split(" ")[0]}`}
                  style={{ width: `${(m.byStatus[s] / max) * 100}%` }}
                />
              </span>
              <span className="tabular text-right font-display text-lg font-extrabold text-ink">{m.byStatus[s]}</span>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-8 max-w-2xl text-sm text-cocoa">
        El porcentaje de respuesta cuenta los días laborables (lunes a viernes, sin feriados) entre que llega la
        solicitud y la primera respuesta del personal. La línea base de adopciones la aporta el refugio con sus
        registros anteriores.
      </p>
    </>
  );
}
