import type { Metadata } from "next";
import { Suspense } from "react";
import { getAnimals } from "@/lib/api/animals";
import { AdoptionForm } from "@/components/solicitudes/AdoptionForm";
import { Logo } from "@/components/brand/Logo";

export const metadata: Metadata = {
  title: "Solicitud de adopción",
  description: "Completa el cupón para pedir conocer a un animal del refugio.",
};

async function SolicitudFormLoader() {
  const animals = await getAnimals();
  return <AdoptionForm animals={animals} />;
}

export default function SolicitudPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-5 lg:py-14">
      <h1 className="font-display text-5xl leading-none font-extrabold text-ink">Cupón de solicitud</h1>
      <p className="mt-4 text-lg leading-relaxed text-cocoa">
        Cuéntanos de ti y de tu hogar. Una persona del refugio lee cada cupón y te escribe. Enviarlo no es una
        adopción automática.
      </p>
      {/* El cupón del álbum: talón arriba y línea de corte perforada con muescas en los bordes */}
      <div className="mt-8 rounded-[28px] border-2 border-ink bg-card shadow-stuck">
        <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 sm:px-8">
          <Logo className="text-xl text-ink" />
          <p className="text-sm font-semibold text-cocoa">Para pedir conocer a un animal del refugio</p>
        </div>
        <div aria-hidden="true" className="relative">
          <div className="mx-5 border-t-[3px] border-dashed border-ink/30" />
          <span className="absolute top-1/2 -left-[15px] size-7 -translate-y-1/2 rounded-full border-2 border-ink bg-paper [clip-path:inset(0_0_0_50%)]" />
          <span className="absolute top-1/2 -right-[15px] size-7 -translate-y-1/2 rounded-full border-2 border-ink bg-paper [clip-path:inset(0_50%_0_0)]" />
        </div>
        <div className="p-6 sm:p-8">
          <Suspense fallback={<p className="text-cocoa">Preparando el cupón…</p>}>
            <SolicitudFormLoader />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
