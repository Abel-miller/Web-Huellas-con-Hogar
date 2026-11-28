import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAnyAnimal } from "@/lib/api/animals";
import { PageHeader } from "@/components/admin/PageHeader";
import { AnimalForm } from "@/components/admin/AnimalForm";

import { connection } from "next/server";

export async function generateMetadata(props: PageProps<"/admin/animales/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const animal = await getAnyAnimal(id);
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
      <div className="max-w-3xl rounded-[22px] border-2 border-ink bg-card p-6 shadow-stuck sm:p-8">
        <AnimalForm animal={animal} />
      </div>
    </>
  );
}


export default function EditAnimalPage(props: PageProps<"/admin/animales/[id]">) { return <Suspense fallback={<div className="py-10 text-cocoa">Cargando...</div>}><EditAnimalPageContent {...props} /></Suspense>; }
