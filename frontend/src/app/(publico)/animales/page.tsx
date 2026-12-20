import type { Metadata } from "next";
import { Suspense } from "react";
import { getAnimals } from "@/lib/api/animals";
import { AnimalCatalog } from "@/components/animales/AnimalCatalog";

export const metadata: Metadata = {
  title: "El álbum: animales en adopción",
  description: "Perros y gatos rescatados en Loja que buscan un hogar. Filtra por especie, tamaño y edad.",
};

async function AnimalesContent() {
  const animals = await getAnimals();
  const available = animals.filter((a) => a.status === "available").length;
  const inProcess = animals.filter((a) => a.status === "in_process").length;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="font-display text-5xl leading-none font-extrabold text-ink sm:text-6xl">El álbum</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cocoa">
            Cada cromo es un perro o un gato del refugio que espera familia. Míralos pegados en la lámina u hojéalos uno
            por uno.
          </p>
        </div>
        {/* El contador del álbum, como la página de control de un álbum de cromos */}
        <ul className="tabular flex flex-wrap gap-2 font-display text-sm font-bold text-ink" aria-label="Resumen del álbum">
          <li className="rounded-full border-2 border-ink bg-card px-3.5 py-1.5">{animals.length} cromos</li>
          <li className="rounded-full border-2 border-ink bg-butter px-3.5 py-1.5">{available} buscan hogar</li>
          <li className="rounded-full border-2 border-ink bg-sky px-3.5 py-1.5">{inProcess} en proceso</li>
        </ul>
      </div>
      <div className="mt-9">
        <AnimalCatalog animals={animals} />
      </div>
    </>
  );
}

export default function AnimalesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-5 lg:py-14">
      <Suspense fallback={<p className="text-cocoa">Abriendo el álbum…</p>}>
        <AnimalesContent />
      </Suspense>
    </div>
  );
}
