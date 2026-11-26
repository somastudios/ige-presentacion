import type { SkillId } from '../../data/contenido';

// Diagramas propios, uno por habilidad. Los trazos con pathLength=1 se dibujan al cambiar de protagonista.
export function SkillDiagram({ id }: { id: SkillId }) {
  return (
    <svg className="skill-art" viewBox="0 0 360 220" aria-hidden="true" focusable="false">
      {id === 'analisis' && (
        <g>
          <path className="skill-art__axis" d="M24 190H340" />
          {[70, 110, 92, 150, 58, 124].map((h, i) => (
            <rect key={i} className={i === 4 ? 'skill-art__bar is-key' : 'skill-art__bar'} x={44 + i * 48} y={190 - h} width="30" height={h} rx="8" />
          ))}
          <path className="skill-art__line is-faint" d="M24 96H340" strokeDasharray="6 8" />
          <circle className="skill-art__ring draw" cx="251" cy="118" r="34" pathLength={1} />
          <path className="skill-art__line draw" d="M275 142l30 30" pathLength={1} />
        </g>
      )}
      {id === 'finanzas' && (
        <g>
          <text className="skill-art__text" x="24" y="40">Ingresos</text>
          <rect className="skill-art__bar" x="24" y="52" width="312" height="34" rx="12" />
          <text className="skill-art__text" x="24" y="122">Costos + utilidad</text>
          <rect className="skill-art__bar is-muted" x="24" y="134" width="120" height="34" rx="12" />
          <rect className="skill-art__bar is-soft" x="148" y="134" width="96" height="34" rx="12" />
          <rect className="skill-art__bar is-key" x="248" y="134" width="88" height="34" rx="12" />
          <path className="skill-art__line draw" d="M248 182v14h88v-14" pathLength={1} />
        </g>
      )}
      {id === 'mercadotecnia' && (
        <g>
          <circle className="skill-art__ring draw" cx="120" cy="112" r="84" pathLength={1} />
          <circle className="skill-art__ring draw" cx="120" cy="112" r="54" pathLength={1} />
          <circle className="skill-art__dot is-key" cx="120" cy="112" r="22" />
          <path className="skill-art__line draw" d="M226 70h96a14 14 0 0 1 14 14v40a14 14 0 0 1-14 14h-60l-24 20v-20h-12a14 14 0 0 1-14-14V84a14 14 0 0 1 14-14z" pathLength={1} />
          <path className="skill-art__line draw" d="M246 98h70M246 116h44" pathLength={1} />
        </g>
      )}
      {id === 'liderazgo' && (
        <g>
          {[
            [60, 60],
            [300, 56],
            [52, 170],
            [306, 172],
            [180, 196],
          ].map(([x, y], i) => (
            <g key={i}>
              <path className="skill-art__line draw" d={`M180 110L${x} ${y}`} pathLength={1} />
              <circle className="skill-art__dot" cx={x} cy={y} r="16" />
            </g>
          ))}
          <circle className="skill-art__dot is-key" cx="180" cy="110" r="28" />
        </g>
      )}
      {id === 'operaciones' && (
        <g>
          <path className="skill-art__line draw" d="M30 150C90 150 90 70 150 70S210 150 270 150H330" pathLength={1} />
          {[
            [30, 150],
            [150, 70],
            [270, 150],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle className="skill-art__dot is-key" cx={x} cy={y} r="18" />
              <path className="skill-art__check draw" d={`M${x! - 7} ${y}l5 5l9-10`} pathLength={1} />
            </g>
          ))}
          <rect className="skill-art__bar" x="300" y="128" width="44" height="44" rx="10" />
        </g>
      )}
      {id === 'proyectos' && (
        <g>
          <path className="skill-art__line draw" d="M180 34a76 76 0 1 1-74 94" pathLength={1} />
          <path className="skill-art__line draw" d="M96 110l10 18 18-10" pathLength={1} />
          <circle className="skill-art__dot is-key" cx="180" cy="34" r="14" />
          <circle className="skill-art__dot" cx="252" cy="140" r="14" />
          <circle className="skill-art__dot" cx="128" cy="168" r="14" />
          <text className="skill-art__text" x="200" y="30">Probar</text>
          <text className="skill-art__text" x="272" y="146">Medir</text>
          <text className="skill-art__text" x="40" y="196">Ajustar</text>
        </g>
      )}
    </svg>
  );
}
