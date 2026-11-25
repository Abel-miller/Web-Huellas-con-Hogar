import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleHelp, Clock, Dog, Mail, MapPin, PawPrint, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { MascotaViva } from "@/components/brand/MascotaViva";
import { Stamp } from "@/components/ui/Stamp";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Cómo comunicarte con el Refugio Animal Patitas Seguras en Loja y qué hacer según lo que necesites.",
};

const paths = [
  { href: "/animales", icon: PawPrint, title: "Quiero adoptar", text: "Mira el álbum, elige un cromo y envía tu solicitud." },
  { href: "/como-adoptar#preguntas", icon: CircleHelp, title: "Tengo una duda sobre la adopción", text: "Revisa los pasos y las preguntas frecuentes." },
  { href: "#tarjeta", icon: Dog, title: "Encontré un animal en la calle", text: "Por ahora, comunícate con el refugio por teléfono o correo." },
  { href: "#como-llegar", icon: MapPin, title: "Quiero visitar el refugio", text: "Mira el horario y cómo llegar." },
];

const contact = [
  { icon: MapPin, label: "Dirección", value: site.address },
  { icon: Phone, label: "Teléfono", value: site.phone },
  { icon: Mail, label: "Correo", value: site.email },
  { icon: Clock, label: "Horario de atención", value: site.hours },
];

export default function ContactoPage() {
  return (
    <>
      <section className="border-b-2 border-ink bg-sky">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 md:grid-cols-[1.3fr_1fr] lg:py-16">
          <div>
            <h1 className="font-display text-5xl leading-none font-extrabold text-ink sm:text-6xl">Hablemos</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink">
              Detrás de cada respuesta hay una persona de {site.shelter}, en Loja. Cuéntanos qué necesitas y te
              llevamos al lugar correcto.
            </p>
          </div>
          <MascotaViva className="mx-auto w-full max-w-sm" />
        </div>
      </section>

      <section aria-labelledby="necesitas" className="mx-auto max-w-7xl px-5 py-14">
        <h2 id="necesitas" className="font-display text-4xl font-extrabold text-ink">
          ¿Qué necesitas?
        </h2>
        <ul className="mt-6 divide-y-2 divide-dashed divide-ink/15 rounded-[24px] border-2 border-ink bg-card">
          {paths.map((p) => (
            <li key={p.title}>
              <Link
                href={p.href}
                className="group flex items-center gap-4 px-5 py-5 transition-colors duration-200 first:rounded-t-[22px] hover:bg-paper sm:px-7"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-butter text-ink">
                  <p.icon aria-hidden="true" className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-bold text-ink">{p.title}</span>
                  <span className="block text-cocoa">{p.text}</span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-6 shrink-0 text-ink transition-[translate] duration-300 ease-expo group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-16 lg:grid-cols-[1fr_1.1fr]">
        {/* La tarjeta del refugio, como un cromo especial del álbum */}
        <div id="tarjeta" className="scroll-mt-24">
          <h2 className="font-display text-3xl font-extrabold text-ink">La tarjeta del refugio</h2>
          <div className="relative mt-5 -rotate-1 rounded-[26px] bg-card p-3 shadow-peel">
            <div className="rounded-[18px] bg-ink px-6 py-5 text-paper">
              <p className="font-display text-2xl font-extrabold text-butter">{site.shelter}</p>
              <p className="mt-1 text-paper/85">Loja, Ecuador</p>
            </div>
            <dl className="divide-y-2 divide-dashed divide-ink/15 px-3 py-2">
              {contact.map((c) => (
                <div key={c.label} className="flex items-center gap-4 py-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-sky text-ink">
                    <c.icon aria-hidden="true" className="size-[18px]" />
                  </span>
                  <div>
                    <dt className="font-display text-sm font-bold text-cocoa">{c.label}</dt>
                    <dd className="font-semibold text-ink">{c.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <span className="absolute right-6 bottom-6">
              <Stamp>Por confirmar</Stamp>
            </span>
          </div>
        </div>

        {/* Cómo llegar: mapa ilustrado sin ubicación inventada */}
        <div id="como-llegar" className="scroll-mt-24">
          <h2 className="font-display text-3xl font-extrabold text-ink">Cómo llegar</h2>
          <div className="relative mt-5 overflow-hidden rounded-[26px] border-2 border-ink bg-paper">
            <svg viewBox="0 0 560 360" role="img" aria-label="Mapa ilustrado; la ubicación exacta del refugio está por confirmar" className="block h-auto w-full">
              <rect width="560" height="360" fill="#F5F2EC" />
              <path d="M-20 250C80 220 140 300 260 270s210-90 340-60" fill="none" stroke="#AFCFFD" strokeWidth="26" strokeLinecap="round" />
              <g stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round">
                <path d="M40 60H520M40 160H520M120 20V340M300 20V340M440 20V340" />
              </g>
              <g stroke="#530100" strokeOpacity="0.12" strokeWidth="2">
                <path d="M40 60H520M40 160H520M120 20V340M300 20V340M440 20V340" />
              </g>
              <rect x="150" y="80" width="120" height="60" rx="10" fill="#FDDE86" opacity="0.6" />
              <rect x="330" y="180" width="90" height="60" rx="10" fill="#7A3430" opacity="0.18" />
              <g transform="translate(300 150)">
                <path d="M0 0c-18-22-30-36-30-52a30 30 0 0 1 60 0c0 16-12 30-30 52z" fill="#530100" />
                <circle cx="0" cy="-52" r="13" fill="#FDDE86" />
              </g>
            </svg>
            <p className="border-t-2 border-ink bg-card px-5 py-4 text-cocoa">
              <span className="font-display font-bold text-ink">Ubicación por confirmar.</span> Cuando el refugio confirme su
              dirección, aquí estará el mapa con la ruta para llegar.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
