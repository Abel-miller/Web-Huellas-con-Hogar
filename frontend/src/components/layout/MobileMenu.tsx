"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/site";
import { buttonClasses } from "@/components/ui/Button";

/**
 * Menú de pantallas pequeñas y tablets. Se cierra al tocar fuera, con Esc,
 * al elegir una opción o si la pantalla crece hasta mostrar el menú completo.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Cerrar al cambiar de página.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((v) => !v)}
        className="relative z-50 flex size-11 items-center justify-center rounded-full border-2 border-ink bg-card text-ink transition-colors hover:bg-sky"
      >
        {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
      </button>

      {open && (
        <>
          {/* Fondo: tocar en cualquier parte fuera del menú lo cierra */}
          <div aria-hidden="true" onClick={() => setOpen(false)} className="menu-fondo fixed inset-0 z-40 bg-ink/25" />
          <nav
            id={panelId}
            aria-label="Menú"
            className="menu-panel absolute top-full right-4 z-50 mt-2 flex w-[min(17rem,calc(100vw-2rem))] flex-col gap-1 rounded-[22px] border-2 border-ink bg-card p-3 shadow-peel"
          >
            {navLinks.map((l) => {
              const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl px-3 py-3 font-display font-bold text-ink transition-colors ${
                    active ? "bg-sky" : "hover:bg-sky/60"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
            <Link href="/solicitud" onClick={() => setOpen(false)} className={`${buttonClasses("primary", "md")} mt-1`}>
              Quiero adoptar
            </Link>
          </nav>
        </>
      )}
    </div>
  );
}
