import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { navLinks, site } from "@/lib/site";

/** La contraportada del álbum. */
export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Logo variant="stacked" className="text-5xl text-butter" />
          <p className="mt-5 max-w-sm leading-relaxed text-paper/85">
            El álbum de adopción de {site.shelter}, en Loja. Cada solicitud la lee y la responde una persona del refugio.
          </p>
        </div>

        <nav aria-label="Pie de página">
          <h2 className="font-display text-lg font-bold text-butter">El álbum</h2>
          <ul className="mt-3 space-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-paper/85 underline-offset-4 hover:text-paper hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-lg font-bold text-butter">Legal</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/privacidad" className="text-paper/85 underline-offset-4 hover:text-paper hover:underline">
                Política de privacidad
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t-2 border-paper/15 px-5 py-4 text-center text-sm text-paper/75">
        © 2026 {site.shelter} · Loja, Ecuador
      </div>
    </footer>
  );
}
