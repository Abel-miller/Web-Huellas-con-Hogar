import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MascotaViva } from "@/components/brand/MascotaViva";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex flex-1 items-center justify-center px-5 py-16">
        <div className="max-w-xl text-center">
          <MascotaViva className="mx-auto w-full max-w-sm" />
          <h1 className="mt-6 font-display text-5xl leading-none font-extrabold text-ink">Esta lámina no existe</h1>
          <p className="mt-4 text-lg leading-relaxed text-cocoa">
            La página que buscas no está en el álbum o cambió de lugar. Puede que ese animal ya haya encontrado hogar.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/animales">Ver los cromos</ButtonLink>
            <ButtonLink href="/" variant="secondary">
              Ir al inicio
            </ButtonLink>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
