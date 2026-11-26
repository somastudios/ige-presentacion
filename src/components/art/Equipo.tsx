// Brief D (colaboración), resuelto como vista cenital de una mesa de trabajo en equipo:
// cuatro lugares, notas, un plan compartido. Sin rostros ni texto. Decorativa.
export function ArtEquipo() {
  return (
    <svg className="art art--equipo" viewBox="0 0 480 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="eq-table" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ead9bd" />
          <stop offset="1" stopColor="#d9c29d" />
        </linearGradient>
        <linearGradient id="eq-lid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e4e9e6" />
          <stop offset="1" stopColor="#a9b3ad" />
        </linearGradient>
        <linearGradient id="eq-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f2a24" />
          <stop offset="1" stopColor="#101512" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill="url(#eq-table)" />
      <path d="M0 60c120 10 260-6 480 6M0 150c140-8 300 10 480-2M0 250c160 8 300-8 480 4" stroke="#c7ac80" strokeOpacity="0.5" strokeWidth="2" fill="none" />

      {/* Plan compartido al centro: el mismo diagrama de seis piezas */}
      <g transform="rotate(-4 240 160)">
        <rect x="170" y="98" width="140" height="124" rx="8" fill="#fbfbf6" />
        <g fill="none" stroke="#146346" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M228 128h24l12 20-12 20h-24l-12-20z" fill="#cbea88" stroke="#0f5239" />
          <path d="M228 106h24l8 13M264 132l14 6M268 168l12 10M252 190l-6 12M220 190l-8 10M206 164l-14 8M210 132l-14-8" />
        </g>
        <path d="M184 206h40M184 214h26" stroke="#b7c0ba" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Cuatro lugares de trabajo */}
      <g transform="translate(44 24) rotate(-8)">
        <rect width="120" height="74" rx="8" fill="url(#eq-lid)" />
        <rect x="8" y="8" width="104" height="44" rx="4" fill="url(#eq-screen)" />
        <path d="M18 22h40M18 32h60M18 42h28" stroke="#cbea88" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      </g>
      <g transform="translate(330 14) rotate(9)">
        <rect width="112" height="86" rx="6" fill="#f4f5ef" />
        <path d="M14 18h70M14 32h84M14 46h56M14 60h76" stroke="#b7c0ba" strokeWidth="3" strokeLinecap="round" />
        <rect x="100" y="0" width="12" height="86" fill="#146346" />
      </g>
      <g transform="translate(40 214) rotate(6)">
        <rect width="128" height="78" rx="8" fill="url(#eq-lid)" />
        <rect x="8" y="8" width="112" height="46" rx="4" fill="url(#eq-screen)" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={18 + i * 20} y={44 - [14, 24, 18, 30, 22][i]!} width="12" height={[14, 24, 18, 30, 22][i]} rx="3" fill="#cbea88" opacity={i === 3 ? 1 : 0.6} />
        ))}
      </g>
      <g transform="translate(318 206) rotate(-7)">
        <rect width="120" height="76" rx="8" fill="url(#eq-lid)" />
        <rect x="8" y="8" width="104" height="44" rx="4" fill="url(#eq-screen)" />
        <circle cx="40" cy="30" r="14" fill="none" stroke="#cbea88" strokeWidth="5" strokeDasharray="60 30" />
        <path d="M66 22h34M66 32h24" stroke="#b7c0ba" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Notas, tazas y plumas */}
      <rect x="178" y="22" width="46" height="46" rx="5" fill="#cbea88" transform="rotate(-10 201 45)" />
      <rect x="234" y="30" width="44" height="44" rx="5" fill="#f4f5ef" transform="rotate(7 256 52)" />
      <rect x="318" y="124" width="44" height="44" rx="5" fill="#cbea88" transform="rotate(12 340 146)" />
      <rect x="118" y="128" width="44" height="44" rx="5" fill="#b7c0ba" transform="rotate(-6 140 150)" />
      <circle cx="218" cy="268" r="22" fill="#fbfbf6" />
      <circle cx="218" cy="268" r="15" fill="#6b4326" />
      <circle cx="292" cy="96" r="18" fill="#fbfbf6" />
      <circle cx="292" cy="96" r="12" fill="#6b4326" />
      <rect x="262" y="250" width="70" height="6" rx="3" fill="#101512" transform="rotate(-22 297 253)" />
      <rect x="378" y="132" width="62" height="6" rx="3" fill="#146346" transform="rotate(30 409 135)" />
    </svg>
  );
}
