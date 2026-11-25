interface MascotProps {
  className?: string;
  /** Dibuja la mancha azul detrás: necesaria sobre fondos oscuros para que se lean. */
  backdrop?: boolean;
  /** Color del corazón que flota entre los dos. */
  heart?: "ink" | "paper";
}

const C = {
  ink: "#530100",
  cocoa: "#7A3430",
  butter: "#FDDE86",
  sky: "#AFCFFD",
  paper: "#F5F2EC",
};

/**
 * Mascota de Huellas con Hogar: un perro y un gato del refugio, sentados juntos.
 * Ilustración plana en las tintas de la marca. Saluda una vez cuando terminan de pegarse
 * los cromos y vuelve a moverse al pasar el cursor (nunca si el sistema pide reducir el
 * movimiento): así no compite con la acción principal.
 */
export function Mascot({ className, backdrop = false, heart = "ink" }: MascotProps) {
  return (
    <svg
      viewBox="0 0 360 262"
      className={`mascot ${className ?? ""}`}
      role="img"
      aria-label="Mascota de Huellas con Hogar: un perro y un gato sentados juntos"
    >
      {backdrop && (
        <path
          d="M52 168C32 96 104 30 188 38c96 10 150 66 132 146-14 58-82 70-150 70-70 0-104-30-118-86z"
          fill={C.sky}
        />
      )}
      <ellipse cx="180" cy="248" rx="128" ry="8" fill={C.ink} opacity="0.14" />

      {/* Perro */}
      <path
        className="mascot-tail-dog"
        d="M150 214c26-8 36-28 32-48"
        stroke={C.cocoa}
        strokeWidth="13"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="146" cy="214" rx="26" ry="24" fill={C.cocoa} />
      <path d="M84 238c-6-46 2-86 28-96 28-8 48 20 48 60 0 22-6 36-12 36z" fill={C.cocoa} />
      <path d="M100 162c-6 26-2 54 8 76h28c0-30-4-60-16-80-6-6-16-4-20 4z" fill={C.butter} />
      <rect x="99" y="202" width="17" height="38" rx="8.5" fill={C.cocoa} />
      <rect x="124" y="202" width="17" height="38" rx="8.5" fill={C.cocoa} />
      <ellipse cx="107.5" cy="238" rx="11" ry="5.5" fill={C.paper} />
      <ellipse cx="132.5" cy="238" rx="11" ry="5.5" fill={C.paper} />
      <path className="mascot-ear" d="M86 82c-18 6-24 40-10 52 10-10 16-30 22-46z" fill={C.ink} />
      <circle cx="118" cy="104" r="40" fill={C.cocoa} />
      <path d="M150 82c18 6 24 40 10 52-10-10-16-30-22-46z" fill={C.ink} />
      <ellipse cx="134" cy="96" rx="12" ry="11" fill={C.butter} />
      <ellipse cx="118" cy="123" rx="22" ry="16" fill={C.paper} />
      <path d="M109 113q9-7 18 0-4 9-9 9t-9-9z" fill={C.ink} />
      <path
        d="M118 122v6m0 0q-6 6-11 1m11-1q6 6 11 1"
        stroke={C.ink}
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <g className="mascot-blink">
        <circle cx="104" cy="97" r="5.2" fill={C.ink} />
        <circle cx="132" cy="97" r="5.2" fill={C.ink} />
        <circle cx="105.8" cy="95.2" r="1.6" fill={C.paper} />
        <circle cx="133.8" cy="95.2" r="1.6" fill={C.paper} />
      </g>

      {/* Gato */}
      <g className="mascot-tail-cat">
        <path
          d="M268 228c36-6 48-38 34-68-6-12-4-24 6-32"
          stroke={C.butter}
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="309" cy="127" r="7.5" fill={C.cocoa} />
      </g>
      <path d="M206 238c-6-40 0-72 24-80 26-6 44 20 42 54-1 14-4 26-8 26z" fill={C.butter} />
      <path d="M222 182c-4 20-2 42 4 56h24c2-22 0-44-10-60-6-6-14-4-18 4z" fill={C.paper} />
      <rect x="221" y="206" width="15" height="33" rx="7.5" fill={C.butter} />
      <rect x="243" y="206" width="15" height="33" rx="7.5" fill={C.butter} />
      <path d="M224 238h10M246 238h10" stroke={C.cocoa} strokeWidth="3" strokeLinecap="round" />
      <g className="mascot-ear">
        <path d="M209 106l2-36 26 20z" fill={C.butter} />
        <path d="M214 99l1-19 14 11z" fill={C.cocoa} />
      </g>
      <path d="M240 90l26-20 1 36z" fill={C.butter} />
      <path d="M247 91l14-11 0 18z" fill={C.cocoa} />
      <circle cx="238" cy="120" r="34" fill={C.butter} />
      <path
        d="M229 92l3 9M238 90v10M247 92l-3 9M205 121h10M206 129h9M261 121h10M261 129h9"
        stroke={C.cocoa}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <g className="mascot-blink mascot-blink-late">
        <ellipse cx="226" cy="117" rx="4.6" ry="6.6" fill={C.ink} />
        <ellipse cx="250" cy="117" rx="4.6" ry="6.6" fill={C.ink} />
        <circle cx="227.6" cy="114.4" r="1.5" fill={C.paper} />
        <circle cx="251.6" cy="114.4" r="1.5" fill={C.paper} />
      </g>
      <path d="M234 127h8l-4 5z" fill={C.ink} />
      <path
        d="M238 132q-4 5-8 2m8-2q4 5 8 2M216 128l-15-3m15 7l-15 2m45-6l15-3m-15 7l15 2"
        stroke={C.ink}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      <path
        className="mascot-heart"
        d="M180 76c-9-7-14-11-14-17a7 7 0 0 1 14-3 7 7 0 0 1 14 3c0 6-5 10-14 17z"
        fill={heart === "paper" ? C.paper : C.ink}
      />
    </svg>
  );
}
