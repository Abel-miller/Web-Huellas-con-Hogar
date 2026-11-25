import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleCheck, Clock, HeartHandshake, Inbox, PawPrint } from "lucide-react";
import { getAllAnimals } from "@/lib/api/animals";
import { getNow, getRequests } from "@/lib/api/requests";
import { computeMetrics, businessDaysBetween } from "@/lib/metrics";
import { formatDate } from "@/lib/format";
import { MascotaViva } from "@/components/brand/MascotaViva";
import { StatCard } from "@/components/admin/StatCard";
import { RequestStatusBadge } from "@/components/admin/RequestStatusBadge";

export const metadata: Metadata = { title: "Resumen" };

export default async function DashboardPage() {
  const [animals, requests] = await Promise.all([getAllAnimals(), getRequests()]);
  const now = getNow();
  const m = computeMetrics(requests, animals, now);
  const nameOf = (id: string) => animals.find((a) => a.id === id)?.name ?? "—";

  return (
    <>
      {/* Saludo: el único momento con mascota del panel */}
      <section className="relative mb-8 grid items-end overflow-hidden rounded-[26px] border-2 border-ink bg-sky sm:grid-cols-[1fr_15rem]">
        <div className="p-6 sm:p-8">
          <p className="font-display text-sm font-bold text-cocoa">Resumen del día</p>
          <h1 className="mt-1 font-display text-4xl leading-none font-extrabold text-ink sm:text-5xl">Hola, equipo</h1>
          <p className="mt-3 max-w-md text-ink">
            {m.newRequests === 1 ? "Hay 1 solicitud nueva" : `Hay ${m.newRequests} solicitudes nuevas`}
            {m.overdue.length > 0 ? ` y ${m.overdue.length} fuera de plazo.` : " y todo está al día."} Detrás de
            cada una hay una familia esperando.
          </p>
        </div>
        <MascotaViva className="mx-auto -mb-1 hidden w-full max-w-[15rem] sm:block" />
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Solicitudes nuevas" value={m.newRequests} hint="Esperan una primera respuesta" icon={Inbox} />
        <StatCard label="Animales vigentes" value={m.vigentes} hint="Disponibles o en proceso" icon={PawPrint} />
        <StatCard
          label="Sin responder (+3 días laborables)"
          value={m.overdue.length}
          tone={m.overdue.length > 0 ? "alert" : "good"}
          hint={m.overdue.length > 0 ? "Requieren atención hoy" : "Todo al día"}
          icon={Clock}
        />
        <StatCard label="Adopciones formalizadas" value={m.formalized} icon={HeartHandshake} />
      </div>

      <section className="mt-10" aria-labelledby="atencion">
        <h2 id="atencion" className="font-display text-2xl font-extrabold text-ink">
          Requieren atención
        </h2>
        {m.overdue.length === 0 ? (
          <p className="mt-4 flex items-center gap-2 rounded-[22px] border-2 border-success/50 bg-success/10 p-5 font-semibold">
            <CircleCheck aria-hidden="true" className="h-5 w-5 text-success" />
            No hay solicitudes pendientes fuera de plazo.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {m.overdue.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/admin/solicitudes/${r.id}`}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border-2 border-danger/60 bg-card p-4 transition-colors hover:bg-danger/5"
                >
                  <span>
                    <span className="font-bold">{r.applicantName}</span> quiere adoptar a{" "}
                    <span className="font-bold">{nameOf(r.animalId)}</span>
                  </span>
                  <span className="text-sm font-bold text-danger">
                    {businessDaysBetween(new Date(r.createdAt), now)} días laborables sin respuesta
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
        <div className="mt-4 relative overflow-x-auto rounded-[22px] border-2 border-ink bg-card shadow-stuck">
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
              {requests.slice(0, 5).map((r) => (
                <tr key={r.id} className="transition-colors hover:bg-paper">
                  <td className="px-4 py-3">
                    <Link href={`/admin/solicitudes/${r.id}`} className="font-bold text-ink hover:underline">
                      {r.applicantName}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{nameOf(r.animalId)}</td>
                  <td className="px-4 py-3 text-cocoa">{formatDate(r.createdAt)}</td>
                  <td className="px-4 py-3">
                    <RequestStatusBadge status={r.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
