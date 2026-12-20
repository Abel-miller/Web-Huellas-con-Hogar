import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { getAnimals } from "@/lib/api/animals";
import { CromoDeck } from "@/components/animales/CromoDeck";
import { AdoptionSteps } from "@/components/animales/AdoptionSteps";
import { MascotaViva } from "@/components/brand/MascotaViva";
import { ButtonLink } from "@/components/ui/Button";

async function LaminaCromos() {
  const animals = await getAnimals();
  // El número del cromo es su lugar en el álbum completo; la pila muestra solo los disponibles.
  const numbers = Object.fromEntries(animals.map((a, i) => [a.id, i + 1]));
  const lamina = animals.filter((a) => a.status === "available");
  return <CromoDeck animals={lamina} numbers={numbers} showTabs />;
}

export default function HomePage() {
  return (
    <>
      {/* El álbum abierto: portada a la izquierda, Lámina 1 a la derecha, un solo lomo. */}
      <section aria-labelledby="titular" className="mx-auto max-w-7xl px-3 pt-4 pb-14 sm:px-5 lg:pt-5">
        <div className="grid overflow-hidden rounded-[28px] shadow-peel lg:grid-cols-[1fr_16px_1.12fr]">
          {/* Portada */}
          <div className="relative flex flex-col overflow-hidden bg-ink px-6 pt-7 pb-6 text-paper sm:px-10 lg:pt-10 lg:pb-6">
            <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute -right-28 -bottom-28 w-80 text-cocoa lg:w-[26rem]">
              <path fill="currentColor" d="M90 70c60-40 170-50 230 10s60 170 0 220-170 70-240 20S30 110 90 70z" />
            </svg>
            <h1 id="titular" className="relative max-w-[13ch] font-display text-[2.5rem] leading-[1] font-extrabold sm:text-6xl">
              Un hogar para cada patita
            </h1>
            <p className="relative mt-4 max-w-md text-[1.05rem] leading-relaxed text-paper/85 sm:text-lg">
              El álbum de los perros y gatos del Refugio Patitas Seguras, en Loja. Abre un cromo y pide conocerlo: una
              persona del refugio te responde.
            </p>
            <div className="relative mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <ButtonLink id="accion-principal" href="#lamina" size="lg" className="max-sm:px-5 max-sm:py-2.5 max-sm:text-base">
                Ver los cromos
                <ArrowRight aria-hidden="true" className="size-5" />
              </ButtonLink>
              <ButtonLink href="/como-adoptar" variant="inverse" size="lg" className="max-sm:px-5 max-sm:py-2.5 max-sm:text-base">
                Cómo adoptar
              </ButtonLink>
            </div>
            <MascotaViva className="relative mt-5 w-full max-w-[19rem] self-center sm:max-w-sm lg:mt-auto lg:max-w-[28rem] lg:pt-2" />
          </div>

          {/* Lomo del álbum */}
          <div aria-hidden="true" className="hidden bg-ink lg:block">
            <div className="mx-auto h-full w-px bg-paper/20" />
          </div>

          {/* Lámina 1: la pila de cromos para hojear uno por uno */}
          <div id="lamina" className="scroll-mt-24 bg-paper px-4 pt-6 pb-5 sm:px-8 lg:pt-7">
            <h2 className="font-display text-[1.75rem] leading-tight font-extrabold text-ink sm:text-3xl">
              Lámina 1 <span className="whitespace-nowrap text-cocoa">· Buscan hogar</span>
            </h2>
            <div className="mt-4">
              <Suspense fallback={<p className="py-10 text-cocoa">Abriendo la lámina…</p>}>
                <LaminaCromos />
              </Suspense>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
              <Link href="/animales" className="inline-flex items-center gap-1.5 font-display text-lg font-bold text-ink hover:underline">
                Ver todo el álbum
                <ArrowRight aria-hidden="true" className="size-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Instrucciones del álbum */}
      <section aria-labelledby="como" className="border-y-2 border-ink bg-sky">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:py-20">
          <h2 id="como" className="max-w-xl font-display text-4xl font-extrabold text-ink sm:text-5xl">
            Así se completa una adopción
          </h2>
          <div className="mt-12">
            <AdoptionSteps />
          </div>
        </div>
      </section>

      {/* La promesa humana: un pasaje tranquilo */}
      <section aria-labelledby="persona" className="mx-auto max-w-5xl px-5 py-20 lg:py-28">
        <h2 id="persona" className="font-display text-4xl leading-[1.1] font-extrabold text-ink sm:text-5xl lg:text-6xl">
          Aquí nadie adopta con un clic. Detrás de cada solicitud hay una persona del refugio.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cocoa">
          La plataforma ordena el proceso, pero no decide por nadie. Leemos cada solicitud, te escribimos y buscamos
          juntos el mejor encuentro. Nuestra meta es responderte en máximo 3 días laborables.
        </p>
      </section>

      {/* Cierre */}
      <section aria-labelledby="cierre" className="px-3 pb-16 sm:px-5">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 rounded-[28px] border-2 border-ink bg-card px-6 py-10 sm:px-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="cierre" className="font-display text-4xl font-extrabold text-ink sm:text-5xl">
              Hay un cromo esperándote
            </h2>
            <p className="mt-2 max-w-lg text-lg text-cocoa">Recorre el álbum completo y encuentra a quien encaje con tu casa.</p>
          </div>
          <ButtonLink href="/animales" size="lg" className="shrink-0">
            Abrir el álbum
            <ArrowRight aria-hidden="true" className="size-5" />
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
