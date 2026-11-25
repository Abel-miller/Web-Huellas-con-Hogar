import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { AdoptionJourney } from "@/components/adopcion/AdoptionJourney";
import { ReadinessCheck } from "@/components/adopcion/ReadinessCheck";
import { ButtonLink } from "@/components/ui/Button";
import { GatoAsomado } from "@/components/brand/GatoAsomado";

export const metadata: Metadata = {
  title: "Cómo se adopta",
  description: "Los pasos, una lista para saber si estás listo y las preguntas frecuentes de la adopción en el refugio.",
};

// TODO(PM + refugio): validar requisitos y respuestas con el refugio antes de publicar.
const faqs = [
  ["¿Tiene costo adoptar?", "Pendiente de confirmar con el refugio."],
  ["¿Cuánto tarda la respuesta?", "Nuestra meta es responder la mayoría de las solicitudes en máximo 3 días laborables."],
  ["¿Puedo conocer al animal antes de adoptar?", "Pendiente de confirmar con el refugio."],
  ["¿Quién decide la adopción?", "Siempre una persona del refugio. La plataforma solo registra tu solicitud, no decide por nadie."],
];

export default function ComoAdoptarPage() {
  return (
    <>
      <section className="relative border-b-2 border-ink bg-sky">
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-48 sm:pb-56 lg:py-16">
          <h1 className="max-w-2xl font-display text-5xl leading-none font-extrabold text-ink sm:text-6xl">Cómo se adopta</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink">
            Cuatro pasos, y en todos te acompaña una persona del refugio. Toca cada uno para ver qué pasa.
          </p>
        </div>
        <GatoAsomado />
      </section>

      <section aria-label="Los pasos de la adopción" className="mx-auto max-w-7xl px-5 py-14">
        <AdoptionJourney />
      </section>

      <section aria-labelledby="listo" className="mx-auto max-w-7xl px-5 pb-16">
        <h2 id="listo" className="font-display text-4xl font-extrabold text-ink">
          ¿Estás listo para adoptar?
        </h2>
        <p className="mt-2 max-w-2xl text-lg text-cocoa">
          Antes de enviar tu solicitud, revisa estos puntos con tu familia.
        </p>
        <div className="mt-6">
          <ReadinessCheck />
        </div>
      </section>

      <section id="preguntas" aria-labelledby="faq" className="scroll-mt-24 border-t-2 border-ink bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 id="faq" className="font-display text-4xl font-extrabold text-ink">
            Preguntas frecuentes
          </h2>
          <div className="mt-6 space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="group rounded-2xl border-2 border-ink bg-card">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-lg font-bold text-ink [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown
                    aria-hidden="true"
                    className="size-5 shrink-0 transition-transform duration-300 ease-expo group-open:rotate-180"
                  />
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-cocoa">{a}</p>
              </details>
            ))}
          </div>
          <div className="mt-12">
            <ButtonLink href="/animales" size="lg">
              Abrir el álbum
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
