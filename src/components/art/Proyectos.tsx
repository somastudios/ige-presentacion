// Ilustraciones originales en SVG para los briefs B (marca de ropa), C (cafetería) y los otros dos proyectos.
// Sin texto, marcas ni logotipos. Decorativas: el nombre de cada proyecto está en HTML.

const svgProps = {
  viewBox: '0 0 400 500',
  preserveAspectRatio: 'xMidYMid slice',
  'aria-hidden': true,
  focusable: 'false',
} as const;

export function ArtRopa() {
  return (
    <svg {...svgProps} className="art art--ropa">
      <defs>
        <linearGradient id="ropa-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2f3ec" />
          <stop offset="1" stopColor="#dfe3d6" />
        </linearGradient>
        <linearGradient id="ropa-light" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ropa-box" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfae84" />
          <stop offset="1" stopColor="#b8935f" />
        </linearGradient>
        <linearGradient id="ropa-box-in" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8f6c43" />
          <stop offset="0.35" stopColor="#a9855a" />
          <stop offset="1" stopColor="#b48f63" />
        </linearGradient>
        <linearGradient id="ropa-cloth" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#23845e" />
          <stop offset="0.55" stopColor="#176b4b" />
          <stop offset="1" stopColor="#0f5239" />
        </linearGradient>
        <pattern id="ropa-weave" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path d="M0 0v6" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="2" />
        </pattern>
        <radialGradient id="ropa-shadow">
          <stop offset="0" stopColor="#0b3528" stopOpacity="0.28" />
          <stop offset="1" stopColor="#0b3528" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#ropa-bg)" />
      <path d="M0 0h250l150 250v90L0 60z" fill="url(#ropa-light)" />
      <ellipse cx="205" cy="436" rx="190" ry="34" fill="url(#ropa-shadow)" />

      {/* Caja de cartón con papel de seda */}
      <rect x="58" y="230" width="290" height="196" rx="14" fill="url(#ropa-box)" />
      <rect x="74" y="244" width="258" height="168" rx="8" fill="url(#ropa-box-in)" />
      <path d="M74 252l70 52-70 40z" fill="#fbfbf6" opacity="0.92" />
      <path d="M332 256l-62 46 62 30z" fill="#f2f3ec" opacity="0.95" />
      <path d="M96 412l58-70 70 70z" fill="#f7f8f2" opacity="0.9" />
      <path d="M232 412l60-62 40 62z" fill="#eceee5" />

      {/* Sudadera doblada */}
      <g transform="rotate(-4 205 312)">
        <ellipse cx="205" cy="398" rx="110" ry="14" fill="#0b3528" opacity="0.25" />
        <rect x="108" y="214" width="194" height="178" rx="20" fill="url(#ropa-cloth)" />
        <rect x="108" y="214" width="194" height="178" rx="20" fill="url(#ropa-weave)" />
        <path d="M108 236q-14 40-2 120M302 236q14 40 2 120" stroke="#0c4a34" strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="108" y="364" width="194" height="28" rx="10" fill="#0f5239" />
        <path d="M120 368v20M134 368v20M148 368v20M162 368v20M176 368v20M190 368v20M204 368v20M218 368v20M232 368v20M246 368v20M260 368v20M274 368v20M288 368v20" stroke="#0a4330" strokeWidth="2" />
        <path d="M146 214c4-34 26-52 59-52s55 18 59 52z" fill="#1b7a55" />
        <path d="M164 214c4-20 18-32 41-32s37 12 41 32z" fill="#0b3d2b" />
        <path d="M186 222q-6 34-4 70M224 222q6 34 4 70" stroke="#dfe5e0" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <rect x="177" y="290" width="9" height="16" rx="3" fill="#b7c0ba" />
        <rect x="224" y="290" width="9" height="16" rx="3" fill="#b7c0ba" />
        <path d="M142 306h126l12 50H130z" fill="#1a7451" stroke="#0e4c35" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M150 312l-8 36M260 312l8 36" stroke="#0e4c35" strokeWidth="2" opacity="0.6" />
      </g>

      {/* Etiqueta colgante sin marca */}
      <path d="M296 238c18-30 22-54 14-74" stroke="#7d6b4c" strokeWidth="2" fill="none" />
      <g transform="rotate(14 318 150)">
        <rect x="290" y="96" width="58" height="92" rx="12" fill="#fbfbf6" stroke="#d6d9cc" strokeWidth="1.5" />
        <circle cx="319" cy="112" r="5" fill="none" stroke="#b9bdb0" strokeWidth="2" />
        <rect x="302" y="136" width="34" height="5" rx="2.5" fill="#dfe2d6" />
        <rect x="302" y="148" width="24" height="5" rx="2.5" fill="#dfe2d6" />
        <circle cx="319" cy="170" r="7" fill="#cbea88" />
      </g>
      <circle cx="96" cy="404" r="13" fill="#cbea88" opacity="0.9" />
    </svg>
  );
}

export function ArtCafe() {
  return (
    <svg {...svgProps} className="art art--cafe">
      <defs>
        <linearGradient id="cafe-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0e3c2d" />
          <stop offset="1" stopColor="#0b3528" />
        </linearGradient>
        <linearGradient id="cafe-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe6b0" stopOpacity="0.34" />
          <stop offset="1" stopColor="#ffe6b0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cafe-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#94653f" />
          <stop offset="1" stopColor="#5f3b22" />
        </linearGradient>
        <linearGradient id="cafe-top" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b07c52" />
          <stop offset="0.5" stopColor="#c48f62" />
          <stop offset="1" stopColor="#a87449" />
        </linearGradient>
        <linearGradient id="cafe-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9aa59f" />
          <stop offset="0.35" stopColor="#e4e9e6" />
          <stop offset="1" stopColor="#8d9892" />
        </linearGradient>
        <radialGradient id="cafe-bulb">
          <stop offset="0" stopColor="#fff7dc" />
          <stop offset="0.4" stopColor="#ffe3a3" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffe3a3" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#cafe-wall)" />
      <path d="M40 0v330M80 0v330M120 0v330M160 0v330M240 0v330M280 0v330M320 0v330M360 0v330" stroke="#082a1f" strokeWidth="2" />

      {/* Lámpara y luz cálida */}
      <path d="M200 0v86" stroke="#0a0d0b" strokeWidth="3" />
      <path d="M150 324L178 128h44l28 196z" fill="url(#cafe-beam)" />
      <circle cx="200" cy="132" r="46" fill="url(#cafe-bulb)" />
      <path d="M168 86h64l22 38H146z" fill="#101512" />
      <path d="M146 124h108" stroke="#b7c0ba" strokeWidth="2" />
      <circle cx="200" cy="130" r="9" fill="#fff6d8" />

      {/* Repisa */}
      <rect x="36" y="196" width="128" height="8" rx="2" fill="#7b5032" />
      <rect x="248" y="196" width="118" height="8" rx="2" fill="#7b5032" />
      <rect x="50" y="160" width="26" height="36" rx="6" fill="#b7c0ba" opacity="0.85" />
      <rect x="54" y="176" width="18" height="16" rx="3" fill="#6b4326" />
      <rect x="84" y="166" width="24" height="30" rx="6" fill="#b7c0ba" opacity="0.85" />
      <rect x="88" y="178" width="16" height="14" rx="3" fill="#cbea88" opacity="0.9" />
      <path d="M128 196c-8-18 2-30 10-34 2 12 12 20 4 34z" fill="#3c9a6c" />
      <path d="M140 196c2-16 14-22 22-22-4 10-6 18-14 22z" fill="#cbea88" opacity="0.85" />
      <rect x="262" y="168" width="40" height="28" rx="5" fill="#f4f5ef" opacity="0.9" />
      <rect x="310" y="158" width="30" height="38" rx="6" fill="#b7c0ba" opacity="0.85" />
      <rect x="314" y="174" width="22" height="18" rx="3" fill="#6b4326" />

      {/* Barra de madera */}
      <rect x="0" y="334" width="400" height="166" fill="url(#cafe-wood)" />
      <path d="M0 372c60-6 120 8 200 2s150-10 200-2M0 414c70 8 140-6 210 0s130 10 190 4M0 456c50-6 110 6 190 0s160-8 210 2" stroke="#4e2f1a" strokeOpacity="0.4" strokeWidth="2" fill="none" />
      <rect x="0" y="318" width="400" height="18" fill="url(#cafe-top)" />
      <rect x="0" y="318" width="400" height="2" fill="#e2b48a" opacity="0.7" />

      {/* Cafetera */}
      <rect x="44" y="220" width="140" height="98" rx="12" fill="url(#cafe-steel)" />
      <rect x="52" y="212" width="124" height="10" rx="4" fill="#c7cfca" />
      <rect x="58" y="234" width="112" height="22" rx="6" fill="#1a221d" />
      <circle cx="74" cy="245" r="4" fill="#cbea88" />
      <rect x="92" y="272" width="44" height="14" rx="4" fill="#2b332e" />
      <path d="M136 279h30" stroke="#1a1f1c" strokeWidth="6" strokeLinecap="round" />
      <rect x="100" y="300" width="28" height="14" rx="3" fill="#f4f5ef" />

      {/* Tazas y vapor */}
      <path d="M256 268c-8-10 8-18 0-30M276 266c-8-10 8-18 0-30" stroke="#f4f5ef" strokeOpacity="0.55" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="266" cy="318" rx="34" ry="6" fill="#e6e8e0" />
      <rect x="242" y="280" width="48" height="36" rx="9" fill="#fbfbf6" />
      <path d="M290 290c14 0 14 18 0 18" stroke="#fbfbf6" strokeWidth="6" fill="none" />
      <ellipse cx="266" cy="282" rx="22" ry="4" fill="#6b4326" />
      <rect x="312" y="270" width="46" height="48" rx="10" fill="#d7dfdb" opacity="0.55" stroke="#eef2ef" strokeOpacity="0.6" strokeWidth="2" />
      <path d="M322 296h26M320 306h30M324 286h20" stroke="#6b4326" strokeWidth="6" strokeLinecap="round" strokeDasharray="5 6" />
    </svg>
  );
}

export function ArtEvento() {
  const teams = [44, 88, 132, 176, 224, 268, 312, 356];
  return (
    <svg {...svgProps} className="art art--evento">
      <defs>
        <radialGradient id="evento-spot" cx="0.5" cy="0.62" r="0.65">
          <stop offset="0" stopColor="#21302a" />
          <stop offset="1" stopColor="#101512" />
        </radialGradient>
        <linearGradient id="evento-cup" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8e9892" />
          <stop offset="0.4" stopColor="#f1f4f2" />
          <stop offset="1" stopColor="#87928c" />
        </linearGradient>
        <radialGradient id="evento-glow">
          <stop offset="0" stopColor="#cbea88" stopOpacity="0.35" />
          <stop offset="1" stopColor="#cbea88" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#evento-spot)" />

      {/* Llaves del torneo: 8 → 4 → 2 → final */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M44 92v32h44V92M66 124v28M132 92v32h44V92M154 124v28M224 92v32h44V92M246 124v28M312 92v32h44V92M334 124v28M66 152v24h88v-24M110 176v26M246 152v24h88v-24M290 176v26M110 202v22h180v-22M200 224v30"
          stroke="#6d7871"
          strokeWidth="3"
        />
        <path d="M132 92V124H154V176H110V224H200V254" stroke="#cbea88" strokeWidth="4" />
      </g>
      {teams.map((x, i) => (
        <circle key={x} cx={x} cy={80} r={12} fill={['#146346', '#b7c0ba', '#cbea88', '#f4f5ef', '#0b3528', '#b7c0ba', '#146346', '#f4f5ef'][i]} stroke="#101512" strokeWidth="3" />
      ))}

      {/* Trofeo */}
      <circle cx="200" cy="330" r="110" fill="url(#evento-glow)" />
      <path d="M150 268h100v26c0 40-22 66-50 66s-50-26-50-66z" fill="url(#evento-cup)" />
      <path d="M150 280c-30 0-30 44 6 48M250 280c30 0 30 44-6 48" stroke="#c3cbc6" strokeWidth="8" fill="none" />
      <rect x="188" y="358" width="24" height="26" fill="#a5afa9" />
      <rect x="164" y="384" width="72" height="16" rx="4" fill="#d9dfdb" />
      <rect x="150" y="400" width="100" height="22" rx="6" fill="#146346" />
      <path d="M170 280h18" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.75" />

      {/* Confeti y boleto */}
      <g opacity="0.9">
        <rect x="58" y="214" width="12" height="5" rx="2" fill="#cbea88" transform="rotate(-24 64 216)" />
        <rect x="320" y="226" width="12" height="5" rx="2" fill="#f4f5ef" transform="rotate(30 326 228)" />
        <rect x="86" y="262" width="10" height="5" rx="2" fill="#146346" transform="rotate(50 91 264)" />
        <rect x="300" y="290" width="12" height="5" rx="2" fill="#cbea88" transform="rotate(-40 306 292)" />
        <rect x="350" y="180" width="10" height="5" rx="2" fill="#b7c0ba" transform="rotate(14 355 182)" />
        <rect x="36" y="320" width="10" height="5" rx="2" fill="#f4f5ef" transform="rotate(-60 41 322)" />
      </g>
      <g transform="rotate(-10 96 452)">
        <path d="M44 428h104v48H44v-14a10 10 0 0 0 0-20z" fill="#f4f5ef" />
        <path d="M120 432v40" stroke="#b7c0ba" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="58" y="444" width="44" height="6" rx="3" fill="#cfd5cf" />
        <rect x="58" y="456" width="30" height="6" rx="3" fill="#cfd5cf" />
      </g>
    </svg>
  );
}

export function ArtFamiliar() {
  const stripes = Array.from({ length: 10 }, (_, i) => i);
  return (
    <svg {...svgProps} className="art art--familiar">
      <defs>
        <linearGradient id="fam-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b7552" />
          <stop offset="1" stopColor="#146346" />
        </linearGradient>
        <linearGradient id="fam-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff2d2" />
          <stop offset="1" stopColor="#f3d697" />
        </linearGradient>
        <linearGradient id="fam-street" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#97a29b" />
          <stop offset="1" stopColor="#6f7a73" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#fam-bg)" />
      <rect x="0" y="446" width="400" height="54" fill="url(#fam-street)" />
      <path d="M0 446h400" stroke="#c9d0cb" strokeWidth="3" />

      {/* Fachada */}
      <rect x="34" y="84" width="332" height="362" rx="6" fill="#f4f5ef" />
      <rect x="34" y="84" width="332" height="10" fill="#e3e6dc" />
      <rect x="108" y="102" width="184" height="40" rx="10" fill="#101512" />
      <path d="M128 122h24M164 122h72M248 122h24" stroke="#cbea88" strokeWidth="5" strokeLinecap="round" />

      {/* Toldo a rayas con orilla ondulada */}
      <g>
        {stripes.map((i) => (
          <rect key={i} x={24 + i * 35.2} y="156" width="35.2" height="44" fill={i % 2 ? '#f4f5ef' : '#0f5239'} />
        ))}
        <path
          d={`M24 200${stripes.map(() => 'a17.6 14 0 0 0 35.2 0').join('')}`}
          fill="#0f5239"
        />
        <rect x="24" y="150" width="352" height="8" rx="3" fill="#0b3528" />
      </g>
      <path d="M40 222h320" stroke="#0b3528" strokeOpacity="0.12" strokeWidth="10" />

      {/* Ventana con anaqueles */}
      <rect x="58" y="232" width="186" height="150" rx="8" fill="#101512" />
      <rect x="66" y="240" width="170" height="134" rx="4" fill="url(#fam-window)" />
      <path d="M66 284h170M66 330h170" stroke="#c9a46a" strokeWidth="4" />
      <g>
        <rect x="76" y="252" width="20" height="30" rx="5" fill="#146346" />
        <rect x="102" y="258" width="22" height="24" rx="5" fill="#cbea88" />
        <rect x="130" y="250" width="18" height="32" rx="5" fill="#b5462c" opacity="0.85" />
        <rect x="154" y="256" width="26" height="26" rx="4" fill="#b7c0ba" />
        <rect x="186" y="252" width="20" height="30" rx="5" fill="#0b3528" />
        <rect x="212" y="260" width="16" height="22" rx="4" fill="#cbea88" />
        <rect x="78" y="300" width="34" height="28" rx="4" fill="#d9b382" />
        <rect x="118" y="304" width="22" height="24" rx="5" fill="#146346" />
        <rect x="146" y="298" width="20" height="30" rx="5" fill="#b7c0ba" />
        <rect x="172" y="302" width="30" height="26" rx="4" fill="#cbea88" />
        <rect x="208" y="300" width="20" height="28" rx="5" fill="#b5462c" opacity="0.8" />
        <rect x="80" y="344" width="140" height="26" rx="6" fill="#efe2c4" />
      </g>
      <path d="M66 240l60 0-46 134H66z" fill="#ffffff" opacity="0.22" />

      {/* Puerta */}
      <rect x="264" y="232" width="80" height="214" rx="6" fill="#0b3528" />
      <circle cx="304" cy="276" r="22" fill="url(#fam-window)" />
      <circle cx="304" cy="276" r="22" fill="none" stroke="#101512" strokeWidth="4" />
      <circle cx="330" cy="352" r="5" fill="#b7c0ba" />
      <path d="M290 318l14-12 14 12" stroke="#b7c0ba" strokeWidth="2" fill="none" />
      <circle cx="304" cy="334" r="16" fill="#f4f5ef" />
      <circle cx="304" cy="334" r="10" fill="none" stroke="#146346" strokeWidth="3" />

      {/* Maceta */}
      <path d="M44 446l6-40h44l6 40z" fill="#c27b55" />
      <path d="M72 406c-24-14-26-40-14-54 6 18 18 30 14 54zM74 406c4-30 22-44 40-44-8 18-18 34-40 44zM70 404c-8-26-2-48 6-60 8 20 6 40-6 60z" fill="#cbea88" />
      <path d="M74 406c-14-18-30-22-40-18 10 10 22 18 40 18z" fill="#2c8a61" />
    </svg>
  );
}
