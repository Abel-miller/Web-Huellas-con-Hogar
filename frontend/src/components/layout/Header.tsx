import { Suspense } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { navLinks } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-ink/10 bg-paper">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="rounded-lg text-ink" aria-label="Huellas con Hogar, ir al inicio">
          <Logo className="text-[1.5rem] whitespace-nowrap sm:text-[1.8rem]" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 font-display font-bold whitespace-nowrap text-ink transition-colors hover:bg-sky/60"
            >
              {l.label}
            </Link>
          ))}
          <ButtonLink href="/solicitud" className="ml-2 whitespace-nowrap">
            Quiero adoptar
          </ButtonLink>
        </nav>

        <Suspense fallback={<div className="h-11 w-11 rounded-full border-2 border-ink/20 lg:hidden" aria-hidden="true" />}>
          <MobileMenu />
        </Suspense>
      </div>
    </header>
  );
}