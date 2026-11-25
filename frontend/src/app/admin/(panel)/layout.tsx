import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { AdminNav } from "@/components/admin/AdminNav";
import { DemoNotice } from "@/components/admin/DemoNotice";

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="md:grid md:min-h-screen md:grid-cols-[16.5rem_1fr]">
      {/* Menú lateral: la portada granate del álbum */}
      <aside className="relative overflow-hidden bg-ink text-paper md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-between md:px-4 md:py-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="pointer-events-none absolute -bottom-40 -left-28 hidden w-80 text-cocoa md:block"
        >
          <path fill="currentColor" d="M90 70c60-40 170-50 230 10s60 170 0 220-170 70-240 20S30 110 90 70z" />
        </svg>

        <div className="relative">
          <div className="flex items-center justify-between px-4 py-4 md:block md:px-3 md:pt-0">
            <div>
              <Logo className="text-[1.45rem] text-butter" />
              <p className="mt-1 font-display text-xs font-bold tracking-wide text-paper/70">Panel del refugio</p>
            </div>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-paper/30 px-3 py-1.5 text-sm font-bold md:hidden"
            >
              <LogOut aria-hidden="true" className="size-4" />
              Salir
            </Link>
          </div>
          <div className="md:mt-7">
            <div className="md:hidden">
              <AdminNav orientation="horizontal" />
            </div>
            <div className="hidden md:block">
              <AdminNav orientation="vertical" />
            </div>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="flex items-center gap-3 rounded-2xl border-2 border-paper/15 bg-paper/5 p-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-paper bg-butter font-display text-sm font-extrabold text-ink">
              AD
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">Administrador</p>
              <p className="text-xs text-paper/65">Modo demostración</p>
            </div>
          </div>
          <div className="mt-3 flex flex-col gap-1 px-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-paper/80 transition-colors hover:bg-paper/10 hover:text-paper"
            >
              <ExternalLink aria-hidden="true" className="size-4" />
              Ver sitio público
            </Link>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-paper/80 transition-colors hover:bg-paper/10 hover:text-paper"
            >
              <LogOut aria-hidden="true" className="size-4" />
              Cerrar sesión
            </Link>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <DemoNotice />
        <main className="mx-auto max-w-6xl px-5 py-8 md:px-10 md:py-10">{children}</main>
      </div>
    </div>
  );
}
