import type { Metadata } from "next";
import { Figtree, Grandstander } from "next/font/google";
import "./globals.css";

// Rotulación del álbum: redondeada y hecha a mano, como el logotipo de la referencia.
const grandstander = Grandstander({
  variable: "--font-grandstander",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

// Texto: legible y cálido en pantallas de celular.
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Huellas con Hogar · Adopción responsable en Loja",
    template: "%s · Huellas con Hogar",
  },
  description:
    "Conoce a los perros y gatos del Refugio Animal Patitas Seguras en Loja y envía tu solicitud de adopción.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${grandstander.variable} ${figtree.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
