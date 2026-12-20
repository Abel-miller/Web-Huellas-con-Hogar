import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft } from "lucide-react";
import type { Animal } from "@/types/animal";
import { apiFetch } from "@/lib/api/client";
import { getAnyAnimal } from "@/lib/api/animals";
import { getSessionToken } from "@/server/session";
import { PageHeader } from "@/components/admin/PageHeader";
import { AnimalForm } from "@/components/admin/AnimalForm";
import { AnimalMediaManager } from "@/components/admin/AnimalMediaManager";

export async function generateMetadata(props: PageProps<"/admin/animales/[id]">): Promise<Metadata> {
  const token = await getSessionToken();
  if (!token) return { title: "Editar animal" };
  const { id } = await props.params;
  const animal = await apiFetch<Animal>(`/admin/animals/${encodeURIComponent(id)}`, {
    token,
    cache: "no-store",
  }).catch(() => null);
  return { title: animal ? `Editar ${animal.name}` : "Animal no encontrado" };
}

async function EditAnimalPageContent(props: PageProps<"/admin/animales/[id]">) {
  await connection();
  const { id } = await props.params;
  const animal = await getAnyAnimal(id);
  if (!animal) notFound();

  return (
    <>
      <Link href="/admin/animales" className="mb-4 inline-flex items-center gap-2 font-bold text-ink hover:underline">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Volver a animales
      </Link>
      <PageHeader title={`Editar a ${animal.name}`} />
      <div className="max-w-3xl space-y-8">
        <div className="rounded-[22px] border-2 border-ink bg-card p-6 shadow-stuck sm:p-8">
          <AnimalForm animal={animal} />
        </div>
        <div className="rounded-[22px] border-2 border-ink bg-card p-6 shadow-stuck sm:p-8">
          <AnimalMediaManager animalId={animal.id} initialMedia={animal.media ?? []} />
        </div>
      </div>
    </>
  );
}

export default function EditAnimalPage(props: PageProps<"/admin/animales/[id]">) {
  return (
    <Suspense fallback={<div className="py-10 text-cocoa">Cargando perfil…</div>}>
      <EditAnimalPageContent {...props} />
    </Suspense>
  );
}
