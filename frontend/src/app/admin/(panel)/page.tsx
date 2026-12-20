import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { ArrowRight, CircleCheck, Clock, HeartHandshake, Inbox, PawPrint } from "lucide-react";
import { getReportsSummary } from "@/lib/api/reports";
import { getRequests } from "@/lib/api/requests";
import { formatDate } from "@/lib/format";
import { MascotaViva } from "@/components/brand/MascotaViva";
import { StatCard } from "@/components/admin/StatCard";
import { RequestStatusBadge } from "@/components/admin/RequestStatusBadge";

export const metadata: Metadata = { title: "Resumen" };

async function DashboardPageContent() {
  await connection();
  const [summary, requests] = await Promise.all([getReportsSummary(), getRequests()]);
  const overdue = requests.filter((r) => r.overdue);

  return (
    <>
      <section className="relative mb-8 grid items-end overflow-hidden rounded-[26px] border-2 border-ink bg-sky sm:grid-cols-[1fr_15rem]">
        <div className="p-6 sm:p-8">
          <p className="font-display text-sm font-bold text-cocoa">Resumen del día</p>
          <h1 className="mt-1 font-display text-4xl leading-none font-extrabold text-ink sm:text-5xl">Hola, equipo</h1>
          <p className="mt-3 max-w-md text-ink">
            {summary.newRequests === 1 ? "Hay 1 solicitud nueva" : `Hay ${summary.newRequests} solicitudes nuevas`}
            {summary.overdueRequests > 0
              ? ` y ${summary.overdueRequests} fuera de plazo.`
              : " y todo está al día."}{" "}
            Detrás de cada una hay una familia esperando.
          </p>
        </div>
        <MascotaViva className="mx-auto -mb-1 hidden w-full max-w-[15rem] sm:block" />
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Solicitudes nuevas"
          value={summary.newRequests}
          hint="Esperan una primera respuesta"
          icon={Inbox}
        />
        <StatCard
          label="Animales vigentes"
          value={summary.activeProfiles}
          hint={`Meta: ${summary.goals.profiles} perfiles`}
          tone={summary.activeProfiles >= summary.goals.profiles ? "good" : "default"}
          icon={PawPrint}
        />
        <StatCard
          label="Sin responder (+3 días laborables)"
          value={summary.overdueRequests}
          tone={summary.overdueRequests > 0 ? "alert" : "good"}
          hint={summary.overdueRequests > 0 ? "Requieren atención hoy" : "Todo al día"}
          icon={Clock}
        />
        <StatCard label="Adopciones formalizadas" value={summary.formalizedAdoptions} icon={HeartHandshake} />
      </div>

      <section className="mt-10" aria-labelledby="atencion">
        <h2 id="atencion" className="font-display text-2xl font-extrabold text-ink">
          Requieren atención
        </h2>
        {overdue.length === 0 ? (
          <p className="mt-4 flex items-center gap-2 rounded-[22px] border-2 border-success/50 bg-success/10 p-5 font-semibold">
            <CircleCheck aria-hidden="true" className="h-5 w-5 text-success" />
            No hay solicitudes pendientes fuera de plazo.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {overdue.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/admin/solicitudes/${r.id}`}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border-2 border-danger/60 bg-card p-4 transition-colors hover:bg-danger/5"
                >
                  <span>
                    <span className="font-bold">{r.applicantName}</span> quiere adoptar a{" "}
                    <span className="font-bold">{r.animalName}</span>
                  </span>
                  <span className="text-sm font-bold text-danger">
                    {r.waitingBusinessDays} días laborables sin respuesta
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-10" aria-labelledby="ultimas">
        <div className="flex items-end justify-between gap-4">
          <h2 id="ultimas" className="font-display text-2xl font-extrabold text-ink">
            Últimas solicitudes
          </h2>
          <Link href="/admin/solicitudes" className="inline-flex items-center gap-1.5 font-bold text-ink hover:underline">
            Ver todas
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <div className="relative mt-4 overflow-x-auto rounded-[22px] border-2 border-ink bg-card shadow-stuck">
          <table className="w-full min-w-[34rem] text-left">
            <caption className="sr-only">Últimas solicitudes de adopción</caption>
            <thead className="border-b-2 border-ink bg-sky/45 font-display text-sm text-ink">
              <tr>
                <th scope="col" className="px-4 py-3 font-bold">Solicitante</th>
                <th scope="col" className="px-4 py-3 font-bold">Animal</th>
                <th scope="col" className="px-4 py-3 font-bold">Recibida</th>
                <th scope="col" className="px-4 py-3 font-bold">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-dashed divide-ink/10 bg-card">
              {requests.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-cocoa">
                    Todavía no hay solicitudes registradas.
                  </td>
                </tr>
              ) : (
                requests.slice(0, 5).map((r) => (
                  <tr key={r.id} className="transition-colors hover:bg-paper">
                    <td className="px-4 py-3">
                      <Link href={`/admin/solicitudes/${r.id}`} className="font-bold text-ink hover:underline">
                        {r.applicantName}
                      </Link>
                    </td>
                    <td className="px-4 py-3">{r.animalName}</td>
                    <td className="px-4 py-3 text-cocoa">{formatDate(r.createdAt)}</td>
                    <td className="px-4 py-3">
                      <RequestStatusBadge status={r.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="py-10 text-cocoa">Cargando resumen…</div>}>
      <DashboardPageContent />
    </Suspense>
  );
}
