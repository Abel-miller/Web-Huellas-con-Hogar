"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChartColumn, Inbox, LayoutDashboard, PawPrint } from "lucide-react";

const items = [
  { href: "/admin", label: "Resumen", icon: LayoutDashboard, exact: true },
  { href: "/admin/animales", label: "Animales", icon: PawPrint, exact: false },
  { href: "/admin/solicitudes", label: "Solicitudes", icon: Inbox, exact: false },
  { href: "/admin/reportes", label: "Reportes", icon: ChartColumn, exact: false },
];

/** Vertical en el menú lateral; en pantallas chicas, cuatro columnas iguales que siempre caben. */
export function AdminNav({ orientation }: { orientation: "vertical" | "horizontal" }) {
  const pathname = usePathname();
  const vertical = orientation === "vertical";

  return (
    <nav aria-label="Panel" className={vertical ? "flex flex-col gap-1.5" : "grid grid-cols-4 gap-1.5 px-3 pb-3"}>
      {items.map((it) => {
        const active = it.exact ? pathname === it.href : pathname.startsWith(it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            aria-current={active ? "page" : undefined}
            className={`group flex items-center border-2 font-display font-bold transition-colors duration-200 ${
              vertical
                ? "gap-3 rounded-full px-4 py-2.5"
                : "min-w-0 flex-col justify-center gap-1 rounded-2xl px-1 py-2 text-xs sm:flex-row sm:gap-2 sm:text-sm"
            } ${
              active
                ? "border-ink bg-butter text-ink"
                : "border-transparent text-paper/90 hover:border-paper/20 hover:bg-paper/10 hover:text-paper"
            }`}
          >
            <it.icon
              aria-hidden="true"
              className={`size-5 shrink-0 transition-transform duration-300 ease-expo ${active ? "" : "group-hover:-rotate-6"}`}
            />
            <span className="truncate">{it.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
