import { useEffect, useId, useRef } from 'react';
import { MODULES } from '../data/contenido';
import { useExperience } from '../state/experiencia';
import { useInView } from '../motion/hooks';
import { EASE, frames } from '../motion/secuencia';
import type { Sequence } from '../motion/secuencia';
import type { Query } from '../motion/useEntrance';
import { Icon } from './iconos';

// Hexágonos de cara plana: radio exterior R, separación GAP, grosor (extrusión) DEPTH.
const R = 84;
const H = (R * Math.sqrt(3)) / 2;
const DEPTH = 12;
const GAP = 10;
const D = Math.sqrt(3) * R + GAP;

const FACE = `M${R} 0L${R / 2} ${H}L${-R / 2} ${H}L${-R} 0L${-R / 2} ${-H}L${R / 2} ${-H}Z`;
const SIDE = `M${R} 0L${R / 2} ${H}L${-R / 2} ${H}L${-R} 0L${-R} ${DEPTH}L${-R / 2} ${H + DEPTH}L${R / 2} ${H + DEPTH}L${R} ${DEPTH}Z`;
const SHEEN = `M${R} 0L${R / 2} ${-H}L${-R / 2} ${-H}L${-R} 0Z`;
const RIM = `M${-R / 2} ${-H}L${R / 2} ${-H}`;

// Posiciones en el sentido del reloj, empezando arriba (estrategia).
const SLOTS = [
  { x: 0, y: -D },
  { x: 0.866 * D, y: -0.5 * D },
  { x: 0.866 * D, y: 0.5 * D },
  { x: 0, y: D },
  { x: -0.866 * D, y: 0.5 * D },
  { x: -0.866 * D, y: -0.5 * D },
];

// De dónde llega cada módulo en la portada (separados → ensamblados). Valores fijos: igual en cada carga.
const SCATTER = [
  { x: -40, y: -190, r: -26 },
  { x: 210, y: -110, r: 30 },
  { x: 190, y: 140, r: -20 },
  { x: 24, y: 210, r: 24 },
  { x: -200, y: 120, r: -32 },
  { x: -190, y: -130, r: 18 },
];

const DEPTHS = [1, 0.8, 1.15, 0.9, 1.1, 0.85];
const ORBIT_R = 236;

interface HexAssemblyProps {
  variant: 'hero' | 'closing';
  coreLabel?: string;
}

export function HexAssembly({ variant, coreLabel = 'Tu idea' }: HexAssemblyProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const rootRef = useRef<SVGSVGElement>(null);
  const floatRefs = useRef<(SVGGElement | null)[]>([]);
  const coreFloatRef = useRef<SVGGElement>(null);
  const { reduced } = useExperience();
  const inView = useInView(rootRef);

  // Flotación discreta + profundidad con el puntero. Un solo bucle, pausado fuera de pantalla.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced || !inView) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    const host = root.closest('section') ?? root;
    const onMove = (e: Event) => {
      const ev = e as PointerEvent;
      if (ev.pointerType !== 'mouse') return;
      const r = root.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, (ev.clientX - (r.left + r.width / 2)) / (r.width / 1.4)));
      target.y = Math.max(-1, Math.min(1, (ev.clientY - (r.top + r.height / 2)) / (r.height / 1.4)));
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };
    if (finePointer) {
      host.addEventListener('pointermove', onMove);
      host.addEventListener('pointerleave', onLeave);
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = (now - t0) / 1000;
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;
      floatRefs.current.forEach((g, i) => {
        if (!g) return;
        const depth = DEPTHS[i] ?? 1;
        const bob = Math.sin(t * 0.9 + i * 1.1) * 3;
        g.style.transform = `translate(${(-current.x * 9 * depth).toFixed(2)}px, ${(-current.y * 9 * depth + bob).toFixed(2)}px)`;
      });
      if (coreFloatRef.current) {
        coreFloatRef.current.style.transform = `translate(${(-current.x * 3).toFixed(2)}px, ${(-current.y * 3 + Math.sin(t * 0.7) * 1.5).toFixed(2)}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, [reduced, inView]);

  const id = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;
  const label = `${coreLabel}, rodeada de seis piezas: ${MODULES.map((m) => m.name.toLowerCase()).join(', ')}.`;

  return (
    <svg
      ref={rootRef}
      className={`hex hex--${variant}`}
      viewBox="-250 -255 500 520"
      role="img"
      aria-label={label}
      focusable="false"
    >
      <defs>
        <linearGradient id={id('face')} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#24865f" />
          <stop offset="0.55" stopColor="#146346" />
          <stop offset="1" stopColor="#0c4832" />
        </linearGradient>
        <linearGradient id={id('side')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a3a29" />
          <stop offset="1" stopColor="#041b13" />
        </linearGradient>
        <linearGradient id={id('rim')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef2ef" />
          <stop offset="0.5" stopColor="#b7c0ba" />
          <stop offset="1" stopColor="#56625b" />
        </linearGradient>
        <linearGradient id={id('sheen')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.2" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id('lime')} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#e6f7bd" />
          <stop offset="0.5" stopColor="#cbea88" />
          <stop offset="1" stopColor="#a6c964" />
        </linearGradient>
        <linearGradient id={id('limeSide')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#87a54d" />
          <stop offset="1" stopColor="#566f2a" />
        </linearGradient>
        <radialGradient id={id('glow')}>
          <stop offset="0" stopColor="#cbea88" stopOpacity="0.42" />
          <stop offset="0.5" stopColor="#cbea88" stopOpacity="0.12" />
          <stop offset="1" stopColor="#cbea88" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id('floor')}>
          <stop offset="0" stopColor="#000" stopOpacity="0.5" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse className="hex__floor" cx="0" cy="246" rx="230" ry="18" fill={url('floor')} />
      <circle className="hex__glow" cx="0" cy="0" r="190" fill={url('glow')} />

      {variant === 'closing' && (
        <g className="hex__orbit-group" aria-hidden="true">
          <path
            className="hex__orbit"
            d={`M0 ${-ORBIT_R}A${ORBIT_R} ${ORBIT_R} 0 1 1 0 ${ORBIT_R}A${ORBIT_R} ${ORBIT_R} 0 1 1 0 ${-ORBIT_R}`}
            pathLength={1}
          />
          {SLOTS.map((s, i) => {
            const len = Math.hypot(s.x, s.y);
            return <circle key={i} className="hex__orbit-dot" cx={(s.x / len) * ORBIT_R} cy={(s.y / len) * ORBIT_R} r="5" />;
          })}
        </g>
      )}

      <g aria-hidden="true">
        {MODULES.map((m, i) => {
          const slot = SLOTS[i]!;
          return (
            <g key={m.id} transform={`translate(${slot.x.toFixed(2)} ${slot.y.toFixed(2)})`}>
              <g className="hex__mod" data-module={m.id}>
                <g
                  className="hex__float"
                  ref={(el: SVGGElement | null) => {
                    floatRefs.current[i] = el;
                  }}
                >
                  <path d={SIDE} fill={url('side')} />
                  <path d={FACE} fill={url('face')} stroke={url('rim')} strokeWidth="1.6" strokeLinejoin="round" />
                  <path d={SHEEN} fill={url('sheen')} />
                  <path d={RIM} stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
                  <g className="hex__icon" transform="translate(-15 -40)">
                    <Icon name={m.icon} size={30} />
                  </g>
                  <text className="hex__label" x="0" y="24" textAnchor="middle">
                    {m.name}
                  </text>
                </g>
              </g>
            </g>
          );
        })}

        <g className="hex__core">
          <g className="hex__float" ref={coreFloatRef}>
            <path d={SIDE} fill={url('limeSide')} />
            <path d={FACE} fill={url('lime')} stroke="#f1fbd7" strokeWidth="1.6" strokeLinejoin="round" />
            <path d={SHEEN} fill={url('sheen')} />
            <text className="hex__core-label" x="0" y="7" textAnchor="middle">
              {coreLabel}
            </text>
          </g>
        </g>
      </g>
    </svg>
  );
}

/** Portada: los módulos llegan separados y se ensamblan alrededor de la idea. */
export function hexHeroEntrance(seq: Sequence, q: Query, at = 0): void {
  seq.add(q('.hex__core'), frames.scaleIn(0.45), { duration: 700, at, easing: EASE.back });
  seq.add(
    q('.hex__mod'),
    (_, i) => {
      const s = SCATTER[i] ?? { x: 0, y: 0, r: 0 };
      return [
        { opacity: 0, transform: `translate(${s.x}px, ${s.y}px) rotate(${s.r}deg) scale(0.6)` },
        { opacity: 1, transform: 'none' },
      ];
    },
    { duration: 1150, at: at + 120, stagger: 70, easing: EASE.back },
  );
  seq.add(q('.hex__glow'), frames.scaleIn(0.5), { duration: 1100, at: at + 650, easing: EASE.outSoft });
  seq.add(q('.hex__floor'), frames.fade(), { duration: 900, at: at + 300, easing: 'linear' });
}

/** Cierre: el objeto vuelve ya organizado y una órbita lo conecta. */
export function hexClosingEntrance(seq: Sequence, q: Query, at = 0): void {
  seq.add(q('.hex__core'), frames.scaleIn(0.7), { duration: 600, at, easing: EASE.back });
  seq.add(
    q('.hex__mod'),
    [
      { opacity: 0, transform: 'translateY(46px) scale(0.9)' },
      { opacity: 1, transform: 'none' },
    ],
    { duration: 720, at: at + 140, stagger: 90, easing: EASE.out },
  );
  seq.add(q('.hex__orbit'), frames.draw(), { duration: 1300, at: at + 520, easing: EASE.inOut });
  seq.add(q('.hex__orbit-dot'), frames.scaleIn(0), { duration: 420, at: at + 900, stagger: 90, easing: EASE.back });
  seq.add(q('.hex__glow'), frames.fade(), { duration: 900, at: at + 400, easing: 'linear' });
}
