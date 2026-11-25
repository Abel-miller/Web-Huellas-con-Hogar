"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import "./mascota-viva.css";

/** Posición de cada mascota (sobre el suelo) y altura de sus ojos respecto a él. */
const PERRO = { x: 190, y: 280, ojos: -153 };
const GATO = { x: 370, y: 280, ojos: -116 };

/** Hasta qué distancia del cursor lo siguen y cuánto se mueven las pupilas. */
const CERCA = 320;
const RECORRIDO = 3.5;

/** Hace girar o escalar su contenido alrededor del punto (x, y). */
function Eje({ x, y, clase, children }: { x: number; y: number; clase: string; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={clase}>
        <g transform={`translate(${-x} ${-y})`}>{children}</g>
      </g>
    </g>
  );
}

function teclaDeActivar(accion: () => void) {
  return (evento: KeyboardEvent) => {
    if (evento.key !== "Enter" && evento.key !== " ") return;
    evento.preventDefault();
    accion();
  };
}

/**
 * Un corgi y un gato blanco sentados: respiran, mueven la cola, parpadean y se miran.
 * Siguen el cursor con la mirada; al tocarlos, el corgi salta y el gato estira la pata.
 * Si el sistema pide reducir el movimiento se quedan quietos.
 */
export function MascotaViva({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const miradaPerro = useRef<SVGGElement>(null);
  const miradaGato = useRef<SVGGElement>(null);
  const [salta, setSalta] = useState(false);
  const [saluda, setSaluda] = useState(false);

  useEffect(() => {
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)");

    function descansar() {
      miradaPerro.current?.style.removeProperty("transform");
      miradaGato.current?.style.removeProperty("transform");
    }

    function mirar(evento: PointerEvent) {
      const matriz = svgRef.current?.getScreenCTM();
      if (!matriz || reducir.matches) return descansar();
      const cursor = new DOMPoint(evento.clientX, evento.clientY).matrixTransform(matriz.inverse());

      for (const [mascota, ref] of [
        [PERRO, miradaPerro],
        [GATO, miradaGato],
      ] as const) {
        const dx = cursor.x - mascota.x;
        const dy = cursor.y - (mascota.y + mascota.ojos);
        const distancia = Math.hypot(dx, dy);
        const alcance =
          distancia > 0 && distancia < CERCA ? (RECORRIDO * Math.min(1, distancia / 50)) / distancia : 0;
        ref.current?.style.setProperty("transform", `translate(${dx * alcance}px, ${dy * alcance}px)`);
      }
    }

    window.addEventListener("pointermove", mirar, { passive: true });
    document.documentElement.addEventListener("pointerleave", descansar);
    return () => {
      window.removeEventListener("pointermove", mirar);
      document.documentElement.removeEventListener("pointerleave", descansar);
    };
  }, []);

  // Con movimiento reducido no hay animación que avise de su final: no se activa.
  function activar(cambiar: (valor: boolean) => void) {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) cambiar(true);
  }

  return (
    <svg
      ref={svgRef}
      viewBox="100 40 372 250"
      className={`viva ${className ?? ""}`}
      role="group"
      aria-label="Mascotas de Huellas con Hogar: un corgi y un gato blanco sentados juntos"
    >
      <defs>
        <linearGradient id="viva-cola" gradientUnits="userSpaceOnUse" x1="60" y1="-100" x2="80" y2="-10">
          <stop offset="0" stopColor="#E39A55" />
          <stop offset="1" stopColor="#B4682F" />
        </linearGradient>
        <linearGradient id="viva-torso" gradientUnits="userSpaceOnUse" x1="0" y1="-130" x2="0" y2="0">
          <stop offset="0" stopColor="#D98C47" />
          <stop offset="1" stopColor="#BE7236" />
        </linearGradient>
        <linearGradient id="viva-anca-i" gradientUnits="userSpaceOnUse" x1="-66" y1="-60" x2="-20" y2="0">
          <stop offset="0" stopColor="#CF8140" />
          <stop offset="1" stopColor="#A55E2B" />
        </linearGradient>
        <linearGradient id="viva-anca-d" gradientUnits="userSpaceOnUse" x1="66" y1="-60" x2="20" y2="0">
          <stop offset="0" stopColor="#CF8140" />
          <stop offset="1" stopColor="#A55E2B" />
        </linearGradient>
        <linearGradient id="viva-pecho" gradientUnits="userSpaceOnUse" x1="0" y1="-120" x2="0" y2="0">
          <stop offset="0" stopColor="#FFFDFB" />
          <stop offset="1" stopColor="#F1E4E4" />
        </linearGradient>
        <linearGradient id="viva-orejas" gradientUnits="userSpaceOnUse" x1="0" y1="-112" x2="0" y2="-50">
          <stop offset="0" stopColor="#C77A3B" />
          <stop offset="1" stopColor="#DD924C" />
        </linearGradient>
        <linearGradient id="viva-cara" gradientUnits="userSpaceOnUse" x1="0" y1="-84" x2="0" y2="14">
          <stop offset="0" stopColor="#E39A55" />
          <stop offset="1" stopColor="#CB7E3D" />
        </linearGradient>
        <linearGradient id="viva-gato" gradientUnits="userSpaceOnUse" x1="-20" y1="-100" x2="30" y2="0">
          <stop offset="0" stopColor="#FBF6F4" />
          <stop offset="1" stopColor="#DFD1D3" />
        </linearGradient>
        <linearGradient id="viva-gato-anca" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4ECEB" />
          <stop offset="1" stopColor="#D8C8CB" />
        </linearGradient>
        <linearGradient id="viva-gato-cara" gradientUnits="userSpaceOnUse" x1="0" y1="-68" x2="0" y2="10">
          <stop offset="0" stopColor="#FDF9F7" />
          <stop offset="1" stopColor="#E9DCDD" />
        </linearGradient>
      </defs>

      {/* Corgi */}
      <g transform={`translate(${PERRO.x} ${PERRO.y})`}>
        <ellipse cx="8" cy="0" rx="80" ry="7" fill="#200000" opacity="0.25" />
        <g
          className={`viva-boton ${salta ? "viva-salta" : ""}`}
          role="button"
          tabIndex={0}
          aria-label="Tocar al corgi para que salte"
          onPointerDown={() => activar(setSalta)}
          onKeyDown={teclaDeActivar(() => activar(setSalta))}
          onAnimationEnd={(e) => e.animationName === "viva-salto" && setSalta(false)}
        >
          <Eje x={44} y={-30} clase="viva-cola-perro">
            <path
              fill="url(#viva-cola)"
              d="M36-14C72-14 80-50 68-68C60-82 66-98 84-98C106-96 112-58 100-34C88-8 62 0 36-2Z"
            />
          </Eje>

          <Eje x={0} y={0} clase="viva-respira">
            <path fill="url(#viva-torso)" d="M-46-4C-58-60-42-130 0-132C42-130 58-60 46-4C24 2-24 2-46-4Z" />
            <path
              fill="url(#viva-anca-i)"
              d="M-34-74C-60-68-74-36-68-16C-62 2-32 2-22-8C-12-28-18-58-34-74Z"
            />
            <path fill="url(#viva-anca-d)" d="M34-74C60-68 74-36 68-16C62 2 32 2 22-8C12-28 18-58 34-74Z" />
            <path
              fill="url(#viva-pecho)"
              d="M-28-122C-20-104-42-96-33-80C-25-70-45-62-36-47C-28-28-18-18-14-4L14-4C18-18 28-28 36-47C45-62 25-70 33-80C42-96 20-104 28-122Z"
            />
            <ellipse cx="-22" cy="-5" rx="13.5" ry="7" fill="#FDF6F2" />
            <ellipse cx="22" cy="-5" rx="13.5" ry="7" fill="#FDF6F2" />
          </Eje>

          <Eje x={0} y={-112} clase="viva-cabeza-perro">
            <g transform="translate(0 -112)">
              <path
                fill="url(#viva-orejas)"
                d="M-48-48C-56-76-58-106-50-110C-38-108-18-90-10-72ZM48-48C56-76 58-106 50-110C38-108 18-90 10-72Z"
              />
              <path
                fill="#8F4F2A"
                d="M-44-62C-49-80-50-96-46-99C-38-96-28-86-22-74ZM44-62C49-80 50-96 46-99C38-96 28-86 22-74Z"
              />
              <path
                fill="url(#viva-cara)"
                d="M0-84C34-84 52-62 50-38C66-20 52 4 30 10C16 18-16 18-30 10C-52 4-66-20-50-38C-52-62-34-84 0-84Z"
              />
              <path
                fill="#FFFAF6"
                d="M-6-84L6-84C8-64 7-48 13-37C32-32 42-12 29 3C17 18-17 18-29 3C-42-12-32-32-13-37C-7-48-8-64-6-84Z"
              />
              <path className="viva-lengua" fill="#F8687A" d="M-9-8C-12 14 12 14 9-8Z" />
              <path
                fill="none"
                stroke="#2A1512"
                strokeWidth="2.4"
                strokeLinecap="round"
                d="M-16-11C-10-3-3-5 0-13C3-5 10-3 16-11"
              />
              <path fill="#1F1210" d="M-11-24C-11-31 11-31 11-24C10-17 4-13 0-13C-4-13-10-17-11-24Z" />
              <Eje x={0} y={-41} clase="viva-parpadeo">
                <g transform="translate(0 -41)">
                  <g ref={miradaPerro} className="viva-mirada">
                    {[-22, 22].map((x) => (
                      <g key={x}>
                        <ellipse cx={x} cy="0" rx="5.5" ry="6.5" fill="#1F1210" />
                        <circle cx={x + 2} cy="-3" r="2" fill="#FFF" />
                      </g>
                    ))}
                  </g>
                </g>
              </Eje>
            </g>
          </Eje>
        </g>
      </g>

      {/* Gato */}
      <g transform={`translate(${GATO.x} ${GATO.y})`}>
        <ellipse cx="4" cy="0" rx="56" ry="5.5" fill="#200000" opacity="0.25" />
        <g
          className={`viva-boton ${saluda ? "viva-saluda" : ""}`}
          role="button"
          tabIndex={0}
          aria-label="Tocar al gato para que estire la pata"
          onPointerDown={() => activar(setSaluda)}
          onKeyDown={teclaDeActivar(() => activar(setSaluda))}
          onAnimationEnd={(e) => e.animationName === "viva-corazon" && setSaluda(false)}
        >
          <Eje x={28} y={-16} clase="viva-cola-gato">
            <path
              fill="none"
              stroke="#E4D6D9"
              strokeWidth="20"
              strokeLinecap="round"
              d="M24-14C66-4 82-42 66-68C56-86 60-108 76-110"
            />
          </Eje>

          <Eje x={0} y={0} clase="viva-respira viva-tarde">
            <path fill="url(#viva-gato)" d="M-38-4C-48-44-32-98 0-100C32-98 48-44 38-4C20 2-20 2-38-4Z" />
            <ellipse cx="-28" cy="-24" rx="19" ry="24" fill="url(#viva-gato-anca)" />
            <ellipse cx="28" cy="-24" rx="19" ry="24" fill="url(#viva-gato-anca)" />
            <ellipse cx="0" cy="-66" rx="20" ry="24" fill="#FFFDFC" />
            <rect x="-20" y="-50" width="18" height="50" rx="9" fill="#F6EFEE" stroke="#D9C9CC" strokeWidth="1.2" />
          </Eje>

          <Eje x={11} y={-48} clase="viva-pata">
            <rect x="2" y="-50" width="18" height="50" rx="9" fill="#F6EFEE" stroke="#D9C9CC" strokeWidth="1.2" />
          </Eje>

          <Eje x={0} y={-86} clase="viva-cabeza-gato">
            <g transform="translate(0 -86)">
              <path
                fill="#EDE2E2"
                d="M-44-38C-46-56-44-80-38-82C-30-80-18-70-10-60ZM44-38C46-56 44-80 38-82C30-80 18-70 10-60Z"
              />
              <path fill="#EDB4BC" d="M-38-52L-36-73L-20-60ZM38-52L36-73L20-60Z" />
              <path
                fill="url(#viva-gato-cara)"
                d="M0-68C30-68 48-50 46-30C58-8 30 10 0 10C-30 10-58-8-46-30C-48-50-30-68 0-68Z"
              />
              <path stroke="#CDBBC0" strokeWidth="3.4" strokeLinecap="round" d="M-10-64l3 11M0-66v14M10-64l-3 11" />
              <path fill="#D96F7C" d="M-5-17H5L0-11Z" />
              <path
                fill="none"
                stroke="#7D555B"
                strokeWidth="1.8"
                strokeLinecap="round"
                d="M0-11C-2-4-8-3-11-7M0-11C2-4 8-3 11-7"
              />
              <path stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" d="M-24-13l-42-4M-24-8l-40 6M24-13l42-4M24-8l40 6" />
              <Eje x={0} y={-30} clase="viva-parpadeo viva-tarde">
                <g transform="translate(0 -30)">
                  <g ref={miradaGato} className="viva-mirada">
                    {[-18, 18].map((x) => (
                      <g key={x}>
                        <ellipse cx={x} cy="0" rx="7.5" ry="8" fill="#86A86B" stroke="#4C3538" strokeWidth="1.4" />
                        <ellipse cx={x} cy="0" rx="3.5" ry="6" fill="#1F1210" />
                        <circle cx={x + 2} cy="-3" r="1.8" fill="#FFF" />
                      </g>
                    ))}
                  </g>
                </g>
              </Eje>
            </g>
          </Eje>

          {saluda && (
            <g transform="translate(-24 -170)">
              <path
                className="viva-corazon"
                fill="#FF6B6B"
                stroke="#FFF"
                strokeWidth="2"
                d="M0 14C-9 7-14 3-14-3C-14-12-3-12 0-6C3-12 14-12 14-3C14 3 9 7 0 14Z"
              />
            </g>
          )}
        </g>
      </g>
    </svg>
  );
}
