import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getAllAnimals } from "@/lib/api/animals";
import { ageLabel, sizeLabel, speciesLabel } from "@/lib/labels";
import { PageHeader } from "@/components/admin/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";

export const metadata: Metadata = { title: "Animales" };

async function AdminAnimalsPageContent() {
  await connection();
  const animals = await getAllAnimals();

  return (
    <>
      <PageHeader
        title="Animales"
        description="Crea y actualiza los perfiles. Solo los disponibles y en proceso se muestran al público."
        action={
          <ButtonLink href="/admin/animales/nuevo">
            <Plus aria-hidden="true" className="h-5 w-5" />
            Nuevo animal
          </ButtonLink>
        }
      />

      <div className="relative overflow-x-auto rounded-[22px] border-2 border-ink bg-card shadow-stuck">
        <table className="w-full min-w-[40rem] text-left">
          <caption className="sr-only">Lista de animales del refugio</caption>
          <thead className="border-b-2 border-ink bg-sky/45 font-display text-sm text-ink">
            <tr>
              <th scope="col" className="px-4 py-3 font-bold">Nombre</th>
              <th scope="col" className="px-4 py-3 font-bold">Especie</th>
              <th scope="col" className="px-4 py-3 font-bold">Edad</th>
              <th scope="col" className="px-4 py-3 font-bold">Tamaño</th>
              <th scope="col" className="px-4 py-3 font-bold">Estado</th>
              <th scope="col" className="px-4 py-3 font-bold">
                <span className="sr-only">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-dashed divide-ink/10 bg-card">
            {animals.map((a) => (
              <tr key={a.id} className="transition-colors hover:bg-paper">
                <td className="px-4 py-3 font-bold">{a.name}</td>
                <td className="px-4 py-3">{speciesLabel[a.species]}</td>
                <td className="px-4 py-3 text-cocoa">{ageLabel(a.ageMonths)}</td>
                <td className="px-4 py-3">{sizeLabel[a.size]}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={a.status} />
                </td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/animales/${a.id}`} className="font-bold text-ink hover:underline">
                    Editar<span className="sr-only"> a {a.name}</span>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}


export default function AdminAnimalsPage() {
  return (
    <Suspense fallback={<div className="py-10 text-cocoa">Cargando animales…</div>}>
      <AdminAnimalsPageContent />
    </Suspense>
  );
}
