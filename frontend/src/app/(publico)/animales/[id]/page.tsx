import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, X } from "lucide-react";
import { getAnimal, getAnimals } from "@/lib/api/animals";
import { ageLabel, sexLabel, sizeLabel, speciesLabel } from "@/lib/labels";
import { AnimalPhoto } from "@/components/animales/AnimalPhoto";
import { cromoNumber } from "@/components/animales/AnimalCard";
import { Stamp } from "@/components/ui/Stamp";
import { ButtonLink } from "@/components/ui/Button";
import { SampleNotice } from "@/components/ui/SampleNotice";

export async function generateStaticParams() {
  const animals = await getAnimals();
  return animals.map((a) => ({ id: a.id }));
}

export async function generateMetadata(props: PageProps<"/animales/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const animal = await getAnimal(id);
  return animal ? { title: `${animal.name}, en adopción` } : { title: "Cromo no encontrado" };
}

function Fact({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  const Icon = ok ? Check : X;
  return (
    <li className="flex items-center gap-2.5">
      <span
        className={`flex size-7 items-center justify-center rounded-full border-2 border-ink ${ok ? "bg-butter text-ink" : "bg-card text-cocoa"}`}
      >
        <Icon aria-hidden="true" className="size-4" strokeWidth={3} />
      </span>
      <span className="font-semibold">{children}</span>
    </li>
  );
}

/** El cromo vacío mientras llega la ficha: misma silueta, sin contenido. */
function FichaFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-5 lg:py-12" aria-busy="true">
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.05fr]">
        <div className="aspect-[4/3.4] rounded-[30px] bg-card shadow-stuck" />
        <div className="h-96 rounded-[28px] border-2 border-ink/20 bg-card" />
      </div>
    </div>
  );
}

export default function AnimalPage(props: PageProps<"/animales/[id]">) {
  return (
    <Suspense fallback={<FichaFallback />}>
      <AnimalDetail params={props.params} />
    </Suspense>
  );
}

async function AnimalDetail({ params }: { params: PageProps<"/animales/[id]">["params"] }) {
  const { id } = await params;
  const [animal, all] = await Promise.all([getAnimal(id), getAnimals()]);
  if (!animal) notFound();
  const number = all.findIndex((a) => a.id === animal.id) + 1;
  const available = animal.status === "available";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-5 lg:py-12">
      <Link href="/animales" className="inline-flex items-center gap-2 font-display font-bold text-ink hover:underline">
        <ArrowLeft aria-hidden="true" className="size-4" />
        Volver al álbum
      </Link>

      <div className="mt-6 grid items-start gap-10 lg:grid-cols-[1fr_1.05fr]">
        {/* El cromo, grande */}
        <div className="cromo-stick mx-auto w-full max-w-xl -rotate-1 rounded-[30px] bg-card p-3.5 shadow-peel">
          <div className="relative overflow-hidden rounded-[20px]">
            <AnimalPhoto animal={animal} className="aspect-[4/3.4] w-full" />
            <span
              className={`tabular absolute top-4 left-4 rounded-full border-2 border-ink px-3.5 py-1 font-display text-lg font-bold text-ink ${
                available ? "bg-butter" : "bg-card"
              }`}
            >
              {cromoNumber(number)}
            </span>
            {animal.status === "in_process" && (
              <span className="absolute top-5 right-5">
                <Stamp className="text-lg" onDark={animal.tone === "brown"}>
                  En proceso
                </Stamp>
              </span>
            )}
          </div>
          <p className="px-2 pt-3 pb-1 text-center font-display text-4xl font-extrabold text-ink">{animal.name}</p>
        </div>

        {/* El reverso del cromo */}
        <div className="rounded-[28px] border-2 border-ink bg-card p-6 sm:p-8">
          <h1 className="font-display text-5xl leading-none font-extrabold text-ink">{animal.name}</h1>
          <p className="mt-2 text-lg text-cocoa">Reverso del cromo {cromoNumber(number)}</p>
          <SampleNotice className="mt-2" />

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-y-2 border-dashed border-ink/20 py-5 sm:grid-cols-3">
            {[
              ["Especie", speciesLabel[animal.species]],
              ["Raza", animal.breed],
              ["Sexo", sexLabel(animal.sex, animal.species)],
              ["Edad", ageLabel(animal.ageMonths)],
              ["Tamaño", sizeLabel[animal.size]],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-display text-sm font-bold text-cocoa">{k}</dt>
                <dd className="text-lg font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-6 font-display text-xl font-bold text-ink">Su carácter</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {animal.temperament.map((t) => (
              <li key={t} className="rounded-full border-2 border-ink bg-sky px-3.5 py-1 font-display text-sm font-bold text-ink">
                {t}
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink">{animal.description}</p>

          <h2 className="mt-7 font-display text-xl font-bold text-ink">Salud básica</h2>
          <ul className="mt-3 space-y-2.5 text-ink">
            <Fact ok={animal.vaccinated}>{animal.vaccinated ? "Vacunado" : "Vacunación pendiente"}</Fact>
            <Fact ok={animal.sterilized}>{animal.sterilized ? "Esterilizado" : "Esterilización pendiente"}</Fact>
          </ul>

          <div className="mt-8 rounded-2xl bg-paper p-5">
            {available ? (
              <>
                <ButtonLink href={`/solicitud?animal=${animal.id}`} size="lg" className="w-full">
                  Quiero conocer a {animal.name}
                </ButtonLink>
                <p className="mt-3 text-cocoa">
                  Enviar la solicitud no es una adopción automática: una persona del refugio la lee y te escribe.
                </p>
              </>
            ) : (
              <p className="font-semibold text-ink">
                {animal.name} ya tiene una solicitud en proceso. Mira los otros cromos del álbum.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
