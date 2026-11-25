"use client";

import { useEffect, useRef, useState } from "react";
import "./gato-asomado.css";

/** Centro de cada ojo y de la boca, en unidades del dibujo (viewBox 400 × 260). */
const OJOS = [
  { x: 138, y: 168 },
  { x: 262, y: 168 },
];
const BOCA = { x: 200, y: 225 };
/** Cuánto se mueven las pupilas dentro del ojo. */
const RECORRIDO = 13;
/** Distancias (en unidades del dibujo) para relamerse y para comerse la galletita. */
const CERCA_LAME = 125;
const CERCA_COME = 42;

type Boca = "cerrada" | "lame" | "come";

const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Un gato negro que se asoma desde el borde de la franja y sigue con los ojos una
 * galletita de pescado. Con mouse, la galletita sigue al cursor; en pantallas táctiles
 * vuela sola. Si la galletita llega a la boca (o lo tocas), se la come.
 * Debe ir dentro de un contenedor con `position: relative`; ocupa todo ese contenedor.
 */
export function GatoAsomado({ className }: { className?: string }) {
  const capaRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const cabezaRef = useRef<SVGGElement>(null);
  const pupilasRef = useRef<(SVGGElement | null)[]>([]);
  const pezRef = useRef<HTMLDivElement>(null);
  const comerRef = useRef<() => void>(() => {});
  const [boca, setBoca] = useState<Boca>("cerrada");

  useEffect(() => {
    const capa = capaRef.current;
    const svg = svgRef.current;
    const pez = pezRef.current;
    const zona = capa?.parentElement;
    if (!capa || !svg || !pez || !zona) return;

    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)");
    let x = 0;
    let y = 0;
    let direccion = 1;
    let iniciado = false;
    let cursor: { x: number; y: number } | null = null;
    let oculto = false;
    let armado = true;
    let ultimaComida = -Infinity;
    let estadoBoca: Boca = "cerrada";
    let visible = true;
    let raf = 0;
    let reaparecer: number | undefined;
    const inicio = performance.now();

    function cambiarBoca(nueva: Boca) {
      if (nueva === estadoBoca) return;
      estadoBoca = nueva;
      setBoca(nueva);
    }

    /** Del dibujo a la capa (px) y de la capa al dibujo. */
    function aCapa(px: number, py: number) {
      const m = svg!.getScreenCTM();
      const r = capa!.getBoundingClientRect();
      if (!m) return { x: 0, y: 0 };
      const p = new DOMPoint(px, py).matrixTransform(m);
      return { x: p.x - r.left, y: p.y - r.top };
    }
    function aDibujo(lx: number, ly: number) {
      const m = svg!.getScreenCTM();
      const r = capa!.getBoundingClientRect();
      if (!m) return { x: 200, y: 100 };
      return new DOMPoint(lx + r.left, ly + r.top).matrixTransform(m.inverse());
    }

    /** Recorrido automático: pasea sobre la cabeza y cada tanto baja a la boca. */
    function objetivoAuto(ms: number) {
      const s = ms / 1000;
      const escala = svg!.getBoundingClientRect().width / 400;
      if (s % 10 > 8.2) return aCapa(BOCA.x, BOCA.y);
      const centro = aCapa(200, 70);
      return {
        x: centro.x + Math.sin(s * 0.9) * 175 * escala,
        y: centro.y + Math.sin(s * 1.8) * 40 * escala,
      };
    }

    function comer() {
      if (oculto) return;
      oculto = true;
      armado = false;
      ultimaComida = performance.now();
      cambiarBoca("come");
      pez!.dataset.oculto = "true";
      reaparecer = window.setTimeout(() => {
        cambiarBoca("cerrada");
        const arriba = aCapa(200, -10);
        x = cursor?.x ?? arriba.x + 120;
        y = cursor?.y ?? Math.max(24, arriba.y);
        delete pez!.dataset.oculto;
        oculto = false;
      }, 1300);
    }
    comerRef.current = comer;

    function paso(ahora: number, suavidad: number) {
      const objetivo = cursor ?? objetivoAuto(ahora - inicio);
      if (!iniciado) {
        x = objetivo.x;
        y = objetivo.y;
        iniciado = true;
      }
      const nx = x + (objetivo.x - x) * suavidad;
      const ny = y + (objetivo.y - y) * suavidad;
      const vx = nx - x;
      const vy = ny - y;
      x = nx;
      y = ny;

      if (vx > 0.35) direccion = 1;
      else if (vx < -0.35) direccion = -1;
      const inclinacion = limitar((Math.atan2(vy, Math.abs(vx) + 0.001) * 180) / Math.PI, -28, 28);
      pez!.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${direccion * inclinacion}deg) scaleX(${direccion})`;

      const p = aDibujo(x, y);
      OJOS.forEach((ojo, i) => {
        const dx = p.x - ojo.x;
        const dy = p.y - ojo.y;
        const d = Math.hypot(dx, dy) || 1;
        const f = Math.min(RECORRIDO, d / 5) / d;
        pupilasRef.current[i]?.style.setProperty("transform", `translate(${dx * f}px, ${dy * f}px)`);
      });
      cabezaRef.current?.style.setProperty("transform", `rotate(${limitar((p.x - 200) / 45, -6, 6)}deg)`);

      if (oculto) return;
      const dBoca = Math.hypot(p.x - BOCA.x, p.y - BOCA.y);
      if (dBoca > CERCA_LAME) armado = true;
      if (armado && dBoca < CERCA_COME && ahora - ultimaComida > 2500) comer();
      else cambiarBoca(dBoca < CERCA_LAME ? "lame" : "cerrada");
    }

    function cuadro(ahora: number) {
      raf = requestAnimationFrame(cuadro);
      if (visible) paso(ahora, cursor ? 0.2 : 0.055);
    }

    // Solo el mouse (o lápiz) guía la galletita; con el dedo, vuela sola.
    function mover(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      const r = capa!.getBoundingClientRect();
      cursor = { x: e.clientX - r.left, y: e.clientY - r.top };
    }
    function salir() {
      cursor = null;
    }

    const observador = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting;
    });
    observador.observe(zona);

    if (reducir.matches) {
      // Sin animación: la galletita queda quieta sobre la cabeza y el gato la mira.
      paso(inicio, 1);
    } else {
      zona.addEventListener("pointermove", mover, { passive: true });
      zona.addEventListener("pointerleave", salir);
      raf = requestAnimationFrame(cuadro);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(reaparecer);
      observador.disconnect();
      zona.removeEventListener("pointermove", mover);
      zona.removeEventListener("pointerleave", salir);
    };
  }, []);

  return (
    <div ref={capaRef} className={`gato-capa ${className ?? ""}`}>
      <svg
        ref={svgRef}
        viewBox="0 0 400 260"
        data-boca={boca}
        className="gato-asomado"
        role="button"
        tabIndex={0}
        aria-label="Gato del refugio. Tócalo para darle la galletita."
        onPointerDown={() => comerRef.current()}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          comerRef.current();
        }}
      >
        <g ref={cabezaRef} className="gato-cabeza">
          {/* Orejas */}
          <g className="gato-oreja-i">
            <path fill="#0A0A0A" d="M58 170C52 110 66 56 92 30C104 22 116 26 126 36C146 58 164 82 176 104Z" />
            <path fill="#8A8A8A" d="M84 132C82 98 92 66 104 52C120 66 136 86 146 104Z" />
          </g>
          <g className="gato-oreja-d">
            <path fill="#0A0A0A" d="M342 170C348 110 334 56 308 30C296 22 284 26 274 36C254 58 236 82 224 104Z" />
            <path fill="#8A8A8A" d="M316 132C318 98 308 66 296 52C280 66 264 86 254 104Z" />
          </g>

          {/* Cabeza, con las rayitas de la frente */}
          <ellipse cx="200" cy="248" rx="182" ry="154" fill="#0A0A0A" />

          {/* Ojos abiertos: las pupilas siguen la galletita */}
          <g className="gato-ojos">
            {OJOS.map((ojo, i) => (
              <g key={ojo.x}>
                <ellipse cx={ojo.x} cy={ojo.y} rx="36" ry="40" fill="#FFFFFF" />
                <g
                  ref={(el) => {
                    pupilasRef.current[i] = el;
                  }}
                  className="gato-pupila"
                >
                  <circle cx={ojo.x} cy={ojo.y} r="21" fill="#000000" />
                  <circle cx={ojo.x + 7} cy={ojo.y - 8} r="7.5" fill="#FFFFFF" />
                  <circle cx={ojo.x - 6} cy={ojo.y + 8} r="3" fill="#FFFFFF" />
                </g>
              </g>
            ))}
          </g>
          {/* Ojos felices, cuando come */}
          <path
            className="gato-ojos-felices"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="9"
            strokeLinecap="round"
            d="M110 176Q138 146 166 176M234 176Q262 146 290 176"
          />

          {/* Bigotes */}
          <path
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="2.5"
            strokeLinecap="round"
            d="M112 204L40 194M112 214L42 224M288 204L360 194M288 214L358 224"
          />

          {/* Boca abierta (se relame o come) */}
          <g className="gato-boca-abierta">
            <path fill="#000000" d="M178 216Q200 210 222 216Q220 248 200 250Q180 248 178 216Z" />
            <path className="gato-lengua" fill="#E88080" d="M187 230Q200 222 213 230Q215 254 200 256Q185 254 187 230Z" />
            <ellipse className="gato-lengua" cx="200" cy="250" rx="11" ry="6" fill="#C9474A" />
          </g>
          {/* Nariz y boca cerrada */}
          <path fill="#8A8A8A" d="M187 197Q200 190 213 197Q206 210 200 212Q194 210 187 197Z" />
          <path
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            d="M200 212Q200 224 186 226Q176 226 172 218M200 212Q200 224 214 226Q224 226 228 218"
          />
        </g>
      </svg>

      {/* La galletita de pescado */}
      <div ref={pezRef} className="gato-pez" aria-hidden="true">
        <svg viewBox="0 0 72 40" className="block h-auto w-full">
          <path fill="#FDDE86" stroke="#7A3430" strokeWidth="2.4" strokeLinejoin="round" d="M12 20L2 8Q6 20 2 32Z" />
          <path
            fill="#FDDE86"
            stroke="#7A3430"
            strokeWidth="2.4"
            d="M10 20C10 10 26 5 44 6C57 7 67 13 69 20C67 27 57 33 44 34C26 35 10 30 10 20Z"
          />
          <path
            fill="none"
            stroke="#7A3430"
            strokeOpacity="0.7"
            strokeWidth="1.8"
            strokeLinecap="round"
            d="M26 12q5 8 0 16M34 10q6 10 0 20M42 10q6 10 0 20"
          />
          <circle cx="57" cy="17" r="2.8" fill="#530100" />
          <path fill="none" stroke="#530100" strokeWidth="1.8" strokeLinecap="round" d="M63 23q-3 2-6 1" />
        </svg>
      </div>
    </div>
  );
}
