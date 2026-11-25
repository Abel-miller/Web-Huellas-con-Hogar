import type { Metadata } from "next";

export const metadata: Metadata = { title: "Política de privacidad" };

export default function PrivacidadPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <h1 className="font-display text-4xl font-semibold sm:text-5xl">Política de privacidad</h1>

      <p className="mt-6 rounded-card bg-warning/15 p-4 text-sm font-bold">
        Borrador. Este texto debe ser aprobado por la Dirección del refugio antes de publicar el sitio.
      </p>

      <div className="mt-8 space-y-8 text-lg leading-relaxed">
        <section>
          <h2 className="font-display text-2xl font-semibold">Qué datos pedimos</h2>
          <p className="mt-2 text-cocoa">
            En la solicitud de adopción pedimos tu nombre, teléfono, correo, tipo de vivienda y datos sobre tu
            experiencia con mascotas.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold">Para qué los usamos</h2>
          <p className="mt-2 text-cocoa">
            Solo para revisar tu solicitud y contactarte. Los datos no se usan para decidir la adopción de forma
            automática: siempre los revisa una persona del refugio.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold">Quién puede verlos</h2>
          <p className="mt-2 text-cocoa">
            Únicamente el personal autorizado del refugio. No se publican ni se comparten con terceros.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold">Tus derechos</h2>
          <p className="mt-2 text-cocoa">
            Puedes pedir al refugio que corrija o elimine tus datos. Medio de contacto: por confirmar.
          </p>
        </section>
      </div>
    </div>
  );
}
