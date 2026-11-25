import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { MascotaViva } from "@/components/brand/MascotaViva";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Iniciar sesión" };

export default function LoginPage() {
  return (
    <main className="grid min-h-screen bg-paper lg:grid-cols-[1.05fr_1fr]">
      {/* Portada granate del álbum */}
      <section className="relative hidden flex-col justify-between overflow-hidden bg-ink p-10 text-paper lg:flex">
        <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute -right-32 -bottom-32 w-[30rem] text-cocoa">
          <path fill="currentColor" d="M90 70c60-40 170-50 230 10s60 170 0 220-170 70-240 20S30 110 90 70z" />
        </svg>
        <Logo className="relative text-3xl text-butter" />
        <div className="relative">
          <h2 className="max-w-[14ch] font-display text-5xl leading-[1.02] font-extrabold">
            Cada solicitud es una familia esperando
          </h2>
          <p className="mt-4 max-w-sm text-lg text-paper/80">
            Desde aquí el equipo del refugio cuida el álbum y responde a quienes quieren adoptar.
          </p>
        </div>
        <MascotaViva className="relative mx-auto w-full max-w-md" />
      </section>

      {/* Formulario */}
      <section className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-cocoa underline-offset-4 hover:text-ink hover:underline"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Volver al sitio
          </Link>
          <Logo variant="stacked" className="mt-8 text-5xl text-ink lg:hidden" />
          <h1 className="mt-6 font-display text-4xl leading-none font-extrabold text-ink">Panel del refugio</h1>
          <p className="mt-2 text-cocoa">Acceso solo para el personal autorizado.</p>
          <div className="mt-8 rounded-[26px] border-2 border-ink bg-card p-6 shadow-peel sm:p-8">
            <LoginForm />
          </div>
        </div>
      </section>
    </main>
  );
}
