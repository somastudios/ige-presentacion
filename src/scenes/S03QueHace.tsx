import { useEffect, useRef, useState } from 'react';
import { SCENES } from '../data/escenas';
import { MODULES, SOURCE_NOTE, WHAT_SCENE, getProject } from '../data/contenido';
import type { ModuleId } from '../data/contenido';
import { useExperience } from '../state/experiencia';
import { useEntrance } from '../motion/useEntrance';
import { EASE, frames } from '../motion/secuencia';
import { SplitHeading } from '../motion/SplitHeading';
import { useInView } from '../motion/hooks';
import { Eyebrow, SceneFrame } from '../components/marco';
import { Icon } from '../components/iconos';
import { cx } from '../lib/format';

const meta = SCENES[2]!;

// Mismo orden que el objeto de la portada: arriba y luego en el sentido del reloj.
const W = 760;
const HGT = 560;
const CX = W / 2;
const CY = HGT / 2;
const NODES = [-90, -30, 30, 90, 150, 210].map((deg) => {
  const a = (deg * Math.PI) / 180;
  return { x: CX + 290 * Math.cos(a), y: CY + 215 * Math.sin(a) };
});

export function SceneQueHace() {
  const ref = useRef<HTMLElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const { project, reduced } = useExperience();
  const [active, setActive] = useState<ModuleId | null>(null);
  const inView = useInView(diagramRef);
  const p = getProject(project);
  const current = MODULES.find((m) => m.id === active) ?? null;

  useEntrance(ref, (q, seq) => {
    seq.add(q('.eyebrow'), frames.slideX(-20), { duration: 500 });
    seq.add(q('.what__text .split__line'), frames.lineUp(), { duration: 760, at: 60, stagger: 90 });
    seq.add(q('.what__body'), frames.fadeUp(12), { duration: 560, at: 300 });
    seq.add(q('.hub'), frames.scaleIn(0.6), { duration: 600, at: 200, easing: EASE.back });
    seq.add(q('.spoke'), frames.draw(), { duration: 620, at: 380, stagger: 70, easing: EASE.inOut });
    seq.add(q('.ring'), frames.draw(), { duration: 1100, at: 700, easing: EASE.inOut });
    seq.add(q('.node'), frames.scaleIn(0.86), { duration: 460, at: 620, stagger: 60, easing: EASE.back });
    seq.add(q('.what__detail'), frames.fadeUp(12), { duration: 520, at: 820 });
  });

  // Al activar una pieza: su conexión se dibuja hacia el centro y queda un pulso discreto.
  useEffect(() => {
    if (!active || reduced) return;
    const root = diagramRef.current;
    const spoke = root?.querySelector(`.spoke[data-module="${active}"]`);
    const anims: Animation[] = [];
    if (spoke && typeof spoke.animate === 'function') {
      anims.push(
        spoke.animate([{ strokeDasharray: '1 2', strokeDashoffset: -1.02 }, { strokeDasharray: '1 2', strokeDashoffset: 0 }], {
          duration: 420,
          easing: EASE.out,
        }),
      );
    }
    const detail = ref.current?.querySelectorAll('.what__detail-body > *');
    detail?.forEach((el, i) => anims.push(el.animate(frames.fadeUp(10), { duration: 300, delay: i * 50, easing: EASE.out, fill: 'backwards' })));
    return () => anims.forEach((a) => a.cancel());
  }, [active, reduced]);

  // Pulso que viaja por la conexión activa: solo con la escena en pantalla.
  useEffect(() => {
    if (!active || reduced || !inView) return;
    const pulse = diagramRef.current?.querySelector('.pulse');
    if (!pulse || typeof pulse.animate !== 'function') return;
    const anim = pulse.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1600, iterations: Infinity, easing: 'linear' });
    return () => anim.cancel();
  }, [active, reduced, inView]);

  const activeIndex = MODULES.findIndex((m) => m.id === active);
  const activeNode = NODES[activeIndex];

  return (
    <SceneFrame meta={meta} sectionRef={ref}>
      <div className="what">
        <div className="what__text">
          <Eyebrow meta={meta} />
          <SplitHeading id="que-hace-titulo" lines={WHAT_SCENE.title} className="h2" />
          <p className="body what__body">{WHAT_SCENE.body}</p>

          <div className="what__detail">
            {current ? (
              <div className="what__detail-body" aria-live="polite">
                <p className="tag tag--accent">{current.name}</p>
                <p className="h3 what__question">{current.question}</p>
                <p className="body what__example">{current.examples[p.id]}</p>
                <p className="what__with">
                  {WHAT_SCENE.exampleWith}: <strong>{p.name.replace(/^Una? /, '').replace(/^./, (c) => c.toUpperCase())}</strong>
                </p>
              </div>
            ) : (
              <p className="what__hint small" aria-live="polite">
                <Icon name="arrowRight" /> {WHAT_SCENE.instruction}
              </p>
            )}
          </div>

          <details className="more">
            <summary>
              {WHAT_SCENE.officialTitle} <Icon name="chevron" />
            </summary>
            <div className="more__body">
              <p>{WHAT_SCENE.official}</p>
              <p className="source">{SOURCE_NOTE}</p>
            </div>
          </details>
        </div>

        <div className="diagram" ref={diagramRef}>
          <svg className="diagram__lines" viewBox={`0 0 ${W} ${HGT}`} aria-hidden="true" focusable="false">
            <path className="ring" d={`M${NODES.map((n) => `${n.x.toFixed(1)} ${n.y.toFixed(1)}`).join('L')}Z`} pathLength={1} />
            {MODULES.map((m, i) => {
              const n = NODES[i]!;
              return (
                <path
                  key={m.id}
                  className={cx('spoke', active === m.id && 'is-active', active && active !== m.id && 'is-dim')}
                  data-module={m.id}
                  d={`M${CX} ${CY}L${n.x.toFixed(1)} ${n.y.toFixed(1)}`}
                  pathLength={1}
                />
              );
            })}
            {activeNode && (
              <path className="pulse" d={`M${activeNode.x.toFixed(1)} ${activeNode.y.toFixed(1)}L${CX} ${CY}`} pathLength={1} />
            )}
          </svg>

          <div className="hub" style={{ left: '50%', top: '50%' }}>
            <span className="hub__label">{project ? p.hub : 'Tu proyecto'}</span>
          </div>

          {MODULES.map((m, i) => {
            const n = NODES[i]!;
            const on = active === m.id;
            return (
              <button
                key={m.id}
                type="button"
                className={cx('node', on && 'is-active')}
                style={{ left: `${(n.x / W) * 100}%`, top: `${(n.y / HGT) * 100}%` }}
                aria-pressed={on}
                onClick={() => setActive(on ? null : m.id)}
              >
                <span className="node__icon" aria-hidden="true">
                  <Icon name={m.icon} />
                </span>
                <span className="node__name">{m.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
}
