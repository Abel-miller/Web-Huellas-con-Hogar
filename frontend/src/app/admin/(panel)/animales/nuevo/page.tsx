import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { AnimalForm } from "@/components/admin/AnimalForm";

export const metadata: Metadata = { title: "Nuevo animal" };

export default function NewAnimalPage() {
  return (
    <>
      <Link href="/admin/animales" className="mb-4 inline-flex items-center gap-2 font-bold text-ink hover:underline">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Volver a animales
      </Link>
      <PageHeader title="Nuevo animal" description="Se guarda como borrador hasta que lo publiques." />
      <div className="max-w-3xl rounded-[22px] border-2 border-ink bg-card p-6 shadow-stuck sm:p-8">
        <AnimalForm />
      </div>
    </>
  );
}
