"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { RequestStatus } from "@/types/request";
import { requestStatusLabel } from "@/lib/labels";
import { formatDate } from "@/lib/format";
import { RequestStatusBadge } from "./RequestStatusBadge";

export interface RequestRow {
  id: string;
  applicantName: string;
  animalName: string;
  createdAt: string;
  status: RequestStatus;
  overdue: boolean;
  waitingDays: number;
}

export function RequestsTable({ rows }: { rows: RequestRow[] }) {
  const [status, setStatus] = useState<RequestStatus | null>(null);
  const [onlyOverdue, setOnlyOverdue] = useState(false);
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (!status || r.status === status) &&
        (!onlyOverdue || r.overdue) &&
        (!q || r.applicantName.toLowerCase().includes(q) || r.animalName.toLowerCase().includes(q)),
    );
  }, [rows, status, onlyOverdue, query]);

  const chip = (active: boolean) =>
    `rounded-full border-2 border-ink px-4 py-1.5 font-display text-sm font-bold transition-colors duration-200 ${
      active ? "bg-ink text-paper" : "bg-card text-ink hover:bg-sky"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-[22px] border-2 border-dashed border-ink/25 bg-card p-5">
        <div>
          <label htmlFor="buscar" className="font-display font-bold text-ink">
            Buscar
          </label>
          <input
            id="buscar"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nombre del solicitante o del animal"
            className="mt-1.5 w-full rounded-full border-2 border-ink/30 bg-paper px-5 py-2.5 transition-colors focus:border-ink focus:bg-card focus:outline-none"
          />
        </div>
        <fieldset className="flex flex-wrap items-center gap-2">
          <legend className="sr-only">Filtrar por estado</legend>
          <button type="button" aria-pressed={status === null && !onlyOverdue} className={chip(status === null && !onlyOverdue)} onClick={() => { setStatus(null); setOnlyOverdue(false); }}>
            Todas
          </button>
          {(Object.keys(requestStatusLabel) as RequestStatus[]).map((s) => (
            <button key={s} type="button" aria-pressed={status === s} className={chip(status === s)} onClick={() => setStatus(status === s ? null : s)}>
              {requestStatusLabel[s]}
            </button>
          ))}
          <button type="button" aria-pressed={onlyOverdue} className={chip(onlyOverdue)} onClick={() => setOnlyOverdue(!onlyOverdue)}>
            Fuera de plazo
          </button>
        </fieldset>
      </div>

      <p className="mt-5 text-sm font-semibold text-cocoa" aria-live="polite">
        {visible.length === 1 ? "1 solicitud" : `${visible.length} solicitudes`}
      </p>

      <div className="mt-2 relative overflow-x-auto rounded-[22px] border-2 border-ink bg-card shadow-stuck">
        <table className="w-full min-w-[40rem] text-left">
          <caption className="sr-only">Solicitudes de adopción</caption>
          <thead className="border-b-2 border-ink bg-sky/45 font-display text-sm text-ink">
            <tr>
              <th scope="col" className="px-4 py-3 font-bold">Solicitante</th>
              <th scope="col" className="px-4 py-3 font-bold">Animal</th>
              <th scope="col" className="px-4 py-3 font-bold">Recibida</th>
              <th scope="col" className="px-4 py-3 font-bold">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-dashed divide-ink/10 bg-card">
            {visible.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-cocoa">
                  Ninguna solicitud coincide con los filtros.
                </td>
              </tr>
            ) : (
              visible.map((r) => (
                <tr key={r.id} className="transition-colors hover:bg-paper">
                  <td className="px-4 py-3">
                    <Link href={`/admin/solicitudes/${r.id}`} className="font-bold text-ink hover:underline">
                      {r.applicantName}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{r.animalName}</td>
                  <td className="px-4 py-3 text-cocoa">
                    {formatDate(r.createdAt)}
                    {r.overdue && (
                      <span className="ml-2 rounded-full border-2 border-danger bg-danger/10 px-2 py-0.5 text-xs font-bold text-danger">
                        {r.waitingDays} días sin respuesta
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <RequestStatusBadge status={r.status} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
