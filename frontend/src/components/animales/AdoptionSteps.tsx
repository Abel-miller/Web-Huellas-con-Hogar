import { PawLogo } from "@/components/ui/PawLogo";

const steps = [
  { title: "Elige un cromo", text: "Recorre el álbum y abre la ficha del animal que te robó el corazón." },
  { title: "Envía tu solicitud", text: "Cuéntanos de ti y de tu hogar. Toma unos minutos desde el celular." },
  { title: "Conversamos", text: "Una persona del refugio lee tu solicitud y te escribe para conocerte." },
  { title: "Se va contigo", text: "Si es un buen encuentro para los dos, firmamos la adopción y vuelve a casa contigo." },
];

/**
 * Los cuatro pasos unidos por un rastro de huellas: la secuencia es real, por eso
 * lleva números. En celular el rastro baja; en escritorio, avanza a la derecha.
 */
export function AdoptionSteps() {
  return (
    <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
      {steps.map((s, i) => (
        <li key={s.title} className="relative pl-16 md:pl-0">
          <div className="absolute top-0 left-0 md:static">
            <span className="tabular flex size-12 items-center justify-center rounded-full border-[3px] border-ink bg-paper font-display text-2xl font-extrabold text-ink">
              {i + 1}
            </span>
          </div>
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="absolute top-14 left-[1.05rem] flex flex-col gap-2 text-ink/35 md:top-3 md:left-16 md:flex-row md:gap-3">
              {[0, 1, 2].map((p) => (
                <PawLogo
                  key={p}
                  className={`size-5 md:rotate-90 ${p % 2 ? "translate-x-2 md:translate-x-0 md:translate-y-2" : ""}`}
                  heartClassName="fill-transparent"
                />
              ))}
            </span>
          )}
          <h3 className="font-display text-2xl font-bold text-ink md:mt-4">{s.title}</h3>
          <p className="mt-1.5 max-w-[30ch] leading-relaxed text-cocoa">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
