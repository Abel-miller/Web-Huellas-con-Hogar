import Link from "next/link";
import { Suspense } from "react";
import { ExternalLink } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { AdminNav } from "@/components/admin/AdminNav";
import { DemoNotice } from "@/components/admin/DemoNotice";
import { LogoutButton } from "@/components/admin/LogoutButton";
import { getSessionToken } from "@/server/session";
import { apiFetch } from "@/lib/api/client";

interface MeResponse { user?: { name: string } }

async function SessionBarHeader() {
  const token = await getSessionToken();
  const me = token ? await apiFetch<MeResponse>("/auth/me", { token }).catch(() => null) : null;
  const user = me?.user;
  return (
    <div className="flex items-center gap-3">
      <p className="hidden text-sm text-cocoa sm:block">{user ? `Hola, ${user.name}` : "Modo demostración"}</p>
      {user ? <><div className="hidden md:block"><LogoutButton /></div><div className="md:hidden"><LogoutButton compact /></div></> : null}
    </div>
  );
}

async function SessionDemoNotice() {
  const token = await getSessionToken();
  const me = token ? await apiFetch<MeResponse>("/auth/me", { token }).catch(() => null) : null;
  if (me?.user) return null;
  return <div className="mb-6"><DemoNotice /></div>;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-paper md:flex">
      <aside className="shrink-0 border-b-2 border-ink bg-ink text-paper md:sticky md:top-0 md:flex md:h-dvh md:w-64 md:flex-col md:border-r-2 md:border-b-0">
        <div className="px-5 pt-5 pb-4 md:px-6 md:pt-7 md:pb-0">
          <Link href="/admin" className="inline-block rounded-lg text-paper" aria-label="Panel de Huellas con Hogar">
            <Logo className="text-[1.55rem]" />
          </Link>
          <p className="mt-1 font-display text-sm font-bold text-paper/75">Panel del refugio</p>
        </div>
        <div className="md:mt-7">
          <Suspense fallback={<div className="h-12" />}>
            <div className="md:hidden"><AdminNav orientation="horizontal" /></div>
            <div className="hidden md:block"><AdminNav orientation="vertical" /></div>
          </Suspense>
        </div>
        <div className="mt-auto hidden px-6 pb-7 md:block">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-paper/80 transition-colors hover:text-paper">
            <ExternalLink aria-hidden="true" className="size-4" />
            Ver el sitio público
          </Link>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-end gap-3 border-b-2 border-ink/15 bg-card px-5 py-3 sm:px-8">
          <Suspense fallback={<div className="h-5 w-32" />}>
            <SessionBarHeader />
          </Suspense>
        </header>
        <main className="px-5 py-8 sm:px-8">
          <Suspense fallback={null}>
            <SessionDemoNotice />
          </Suspense>
          {children}
        </main>
      </div>
    </div>
  );
}