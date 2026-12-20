"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Phone } from "lucide-react";
import type { AdoptionRequest, RequestNote, RequestStatus, StatusChange } from "@/types/request";
import { requestStatusLabel, requestTransitions } from "@/lib/labels";
import { formatDateTime } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { Field, inputClass } from "@/components/ui/Field";
import { RequestStatusBadge } from "./RequestStatusBadge";

interface RequestDetailProps {
  request: AdoptionRequest;
  animalName: string;
  animalId: string;
}

export function RequestDetail({ request, animalName, animalId }: RequestDetailProps) {
  const router = useRouter();
  const [status, setStatus] = useState<RequestStatus>(request.status);
  const [firstResponse, setFirstResponse] = useState(request.firstResponseAt);
  const [history, setHistory] = useState<StatusChange[]>(request.history);
  const [notes, setNotes] = useState<RequestNote[]>(request.notes);
  const [target, setTarget] = useState<RequestStatus | "">("");
  const [noteError, setNoteError] = useState("");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const options = requestTransitions[status];

  async function changeStatus() {
    if (!target) return;
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/solicitudes/${request.id}/estado`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: target }),
      });
      if (res.status === 401) {
        router.push("/admin/login");
        router.refresh();
        return;
      }
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        setFeedback(body?.message || "No se pudo cambiar el estado.");
        return;
      }
      setStatus(body.status);
      setFirstResponse(body.firstResponseAt ?? firstResponse);
      setHistory(body.history ?? history);
      setTarget("");
      setFeedback("Estado actualizado.");
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  async function addNote(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const bodyText = String(new FormData(form).get("note") ?? "").trim();
    if (bodyText.length < 3) {
      setNoteError("Escribe la nota antes de guardarla.");
      return;
    }
    setNoteError("");
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/solicitudes/${request.id}/notas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: bodyText }),
      });
      if (res.status === 401) {
        router.push("/admin/login");
        router.refresh();
        return;
      }
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        setNoteError(body?.message || "No se pudo guardar la nota.");
        return;
      }
      setNotes(body.notes ?? notes);
      form.reset();
      setFeedback("Nota guardada.");
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  const row = (label: string, value: React.ReactNode) => (
    <div className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr]">
      <dt className="text-sm font-bold text-cocoa">{label}</dt>
      <dd>{value}</dd>
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-8">
        <section className="rounded-[22px] border-2 border-ink bg-card p-6 shadow-stuck" aria-labelledby="datos">
          <h2 id="datos" className="font-display text-2xl font-extrabold text-ink">Datos del solicitante</h2>
          <dl className="mt-3 divide-y divide-ink/10">
            {row("Nombre", <span className="font-bold">{request.applicantName}</span>)}
            {row("Teléfono", <a href={`tel:${request.phone}`} className="inline-flex items-center gap-2 font-bold text-ink hover:underline"><Phone aria-hidden="true" className="h-4 w-4" />{request.phone}</a>)}
            {row("Correo", <a href={`mailto:${request.email}`} className="inline-flex items-center gap-2 font-bold text-ink hover:underline"><Mail aria-hidden="true" className="h-4 w-4" />{request.email}</a>)}
            {row("Vivienda", request.housingType)}
            {row("Otras mascotas", request.hasOtherPets ? "Sí" : "No")}
            {row("Experiencia", request.petExperience || <span className="text-cocoa">No indicó</span>)}
            {row("Mensaje", request.message || <span className="text-cocoa">Sin mensaje</span>)}
            {row("Consentimiento", `Aceptado el ${formatDateTime(request.consentAcceptedAt)}`)}
          </dl>
        </section>

        <section className="rounded-[22px] border-2 border-ink bg-card p-6 shadow-stuck" aria-labelledby="notas">
          <h2 id="notas" className="font-display text-2xl font-extrabold text-ink">Notas internas</h2>
          <p className="mt-1 text-sm text-cocoa">Solo las ve el personal. El solicitante no.</p>
          {notes.length === 0 ? <p className="mt-4 text-cocoa">Todavía no hay notas.</p> : (
            <ul className="mt-4 space-y-3">
              {notes.map((n) => (
                <li key={n.id} className="rounded-2xl border-2 border-dashed border-ink/20 bg-paper p-4">
                  <p>{n.body}</p>
                  <p className="mt-2 text-xs font-bold text-cocoa">{n.author} · {formatDateTime(n.createdAt)}</p>
                </li>
              ))}
            </ul>
          )}
          <form onSubmit={addNote} noValidate className="mt-5">
            <Field id="note" label="Agregar nota" error={noteError}>
              <textarea id="note" name="note" rows={3} className={inputClass} aria-invalid={noteError ? true : undefined} aria-describedby={noteError ? "note-error" : undefined} />
            </Field>
            <Button type="submit" variant="secondary" className="mt-3" disabled={busy}>Guardar nota</Button>
          </form>
        </section>
      </div>

      <div className="space-y-8">
        <section className="rounded-[22px] border-2 border-ink bg-card p-6 shadow-stuck" aria-labelledby="estado">
          <h2 id="estado" className="font-display text-2xl font-extrabold text-ink">Estado</h2>
          <p className="mt-3 flex items-center gap-3">
            <RequestStatusBadge status={status} />
            <span className="text-sm text-cocoa">Animal: <Link href={`/admin/animales/${animalId}`} className="font-bold text-ink hover:underline">{animalName}</Link></span>
          </p>
          {!firstResponse && <p className="mt-4 rounded-xl bg-paper p-3 text-sm font-semibold">Aún sin primera respuesta. Meta: máximo 3 días laborables.</p>}
          {feedback && <p className="mt-4 text-sm font-semibold text-cocoa" aria-live="polite">{feedback}</p>}
          {options.length > 0 ? (
            <div className="mt-5">
              <Field id="nextStatus" label="Cambiar a">
                <select id="nextStatus" value={target} onChange={(e) => setTarget(e.target.value as RequestStatus | "")} className={inputClass}>
                  <option value="">Elige un estado</option>
                  {options.map((s) => <option key={s} value={s}>{requestStatusLabel[s]}</option>)}
                </select>
              </Field>
              <Button onClick={changeStatus} disabled={!target || busy} className="mt-3 w-full">Actualizar estado</Button>
            </div>
          ) : <p className="mt-5 text-sm text-cocoa">Este es un estado final. No admite más cambios.</p>}
        </section>

        <section className="rounded-[22px] border-2 border-ink bg-card p-6 shadow-stuck" aria-labelledby="historial">
          <h2 id="historial" className="font-display text-2xl font-extrabold text-ink">Historial</h2>
          <ol className="mt-4 space-y-4 border-l-2 border-ink/20 pl-5">
            {history.map((h, i) => (
              <li key={i} className="relative">
                <span aria-hidden="true" className="absolute top-1.5 -left-[1.62rem] h-3 w-3 rounded-full bg-ink" />
                <p className="font-bold">{h.from ? `${requestStatusLabel[h.from]} → ` : ""}{requestStatusLabel[h.to]}</p>
                <p className="text-sm text-cocoa">{h.by} · {formatDateTime(h.at)}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
