import { useLayoutEffect, useRef, useState } from 'react';
import { SCENES } from '../data/escenas';
import { DECISIONS, DECISIONS_SCENE, PHASES, getProject } from '../data/contenido';
import { useExperience } from '../state/experiencia';
import { useEntrance } from '../motion/useEntrance';
import { EASE, frames } from '../motion/secuencia';
import { SplitHeading } from '../motion/SplitHeading';
import { captureFlip, playFlip } from '../motion/flip';
import type { FlipSnapshot } from '../motion/flip';
import { Eyebrow, SceneFrame } from '../components/marco';
import { Icon } from '../components/iconos';
import { cx } from '../lib/format';

const meta = SCENES[3]!;

interface Arrow {
  d: string;
}

export function SceneDecisiones() {
  const ref = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const flipState = useRef<FlipSnapshot[] | null>(null);
  const drawPending = useRef(false);
  const { project, reduced } = useExperience();
  const [organized, setOrganized] = useState(false);
  const [arrows, setArrows] = useState<{ w: number; h: number; links: Arrow[]; loop: string } | null>(null);
  const p = getProject(project);
  const decisions = DECISIONS[p.id];

  useEntrance(ref, (q, seq) => {
    seq.add(q('.eyebrow'), frames.slideX(-20), { duration: 500 });
    seq.add(q('.decisions__head .split__line'), frames.lineUp(), { duration: 760, at: 60, stagger: 90 });
    seq.add(q('.decisions__head .body'), frames.fadeUp(12), { duration: 560, at: 300 });
    // Las decisiones caen sobre la mesa, cada una con su propio giro.
    seq.add(
      q('.chip'),
      (_, i) => [
        { opacity: 0, transform: `translateY(-38px) rotate(${i % 2 ? 14 : -12}deg)` },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 640, at: 380, stagger: 70, easing: EASE.back },
    );
    seq.add(q('.decisions__toggle'), frames.fadeUp(10), { duration: 460, at: 760 });
  });

  const toggle = () => {
    const chips = boardRef.current?.querySelectorAll<HTMLElement>('.chip');
    flipState.current = chips && !reduced ? captureFlip(chips) : null;
    drawPending.current = !organized;
    setOrganized((v) => !v);
  };

  // Flechas entre fases, medidas sobre el acomodo final (sin transformaciones).
  const measureArrows = () => {
    const board = boardRef.current;
    if (!board || !board.classList.contains('is-organized')) {
      setArrows(null);
      return;
    }
    if (getComputedStyle(board).getPropertyValue('--flow').trim() === 'vertical') {
      setArrows(null);
      return;
    }
    const firstOfPhase = PHASES.map((ph) => board.querySelector<HTMLElement>(`.chip[data-phase="${ph.id}"]`));
    const links: Arrow[] = [];
    for (let i = 0; i < firstOfPhase.length - 1; i++) {
      const a = firstOfPhase[i];
      const c = firstOfPhase[i + 1];
      if (!a || !c) continue;
      const y = a.offsetTop + Math.min(a.offsetHeight, c.offsetHeight) / 2;
      links.push({ d: `M${a.offsetLeft + a.offsetWidth + 6} ${y}H${c.offsetLeft - 10}` });
    }
    const firstChip = firstOfPhase[0];
    const lastChip = firstOfPhase[firstOfPhase.length - 1];
    let loop = '';
    if (firstChip && lastChip) {
      const bottom = Math.max(...Array.from(board.querySelectorAll<HTMLElement>('.chip'), (c) => c.offsetTop + c.offsetHeight));
      const y = bottom + 30;
      const x1 = lastChip.offsetLeft + lastChip.offsetWidth / 2;
      const x0 = firstChip.offsetLeft + firstChip.offsetWidth / 2;
      loop = `M${x1} ${lastChip.offsetTop + lastChip.offsetHeight + 6}V${y - 14}Q${x1} ${y} ${x1 - 14} ${y}H${x0 + 14}Q${x0} ${y} ${x0} ${y - 14}V${firstChip.offsetTop + firstChip.offsetHeight + 12}`;
    }
    const next = { w: board.offsetWidth, h: board.offsetHeight, links, loop };
    setArrows((prev) => (prev && JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
  };
  const measureRef = useRef(measureArrows);
  measureRef.current = measureArrows;

  // Después de cambiar el acomodo: FLIP de las decisiones y luego las flechas del proceso.
  useLayoutEffect(() => {
    const first = flipState.current;
    flipState.current = null;
    let anims: Animation[] = [];
    if (first) {
      anims = playFlip(first, {
        duration: 900,
        stagger: 55,
        easing: EASE.inOut,
        order: (el) => Number(el.dataset.order ?? 0),
      });
    }
    measureRef.current();
    return () => anims.forEach((a) => a.cancel());
  }, [organized, p.id, reduced]);

  useLayoutEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const ro = new ResizeObserver(() => measureRef.current());
    ro.observe(board);
    return () => ro.disconnect();
  }, []);

  // Dibujar las flechas cuando terminan de acomodarse las decisiones (no en cada cambio de tamaño).
  useLayoutEffect(() => {
    if (!arrows || reduced || !drawPending.current) return;
    drawPending.current = false;
    const svg = boardRef.current?.querySelector('.decisions__arrows');
    if (!svg) return;
    const anims: Animation[] = [];
    svg.querySelectorAll('.arrow').forEach((el, i) => {
      anims.push(el.animate(frames.draw(), { duration: 420, delay: 760 + i * 120, easing: EASE.inOut, fill: 'backwards' }));
    });
    const loop = svg.querySelector('.loop');
    if (loop) anims.push(loop.animate(frames.draw(), { duration: 900, delay: 1300, easing: EASE.inOut, fill: 'backwards' }));
    boardRef.current?.querySelectorAll('.loop-label').forEach((el) => anims.push(el.animate(frames.fade(), { duration: 400, delay: 1900, fill: 'backwards' })));
    return () => anims.forEach((a) => a.cancel());
  }, [arrows, reduced]);

  // Las decisiones de una misma fase se apilan en orden.
  const slotOf = (i: number) => decisions.slice(0, i).filter((d) => d.phase === decisions[i]!.phase).length;
  const phaseIndex = (phase: string) => PHASES.findIndex((ph) => ph.id === phase);

  return (
    <SceneFrame meta={meta} sectionRef={ref}>
      <div className="decisions">
        <header className="decisions__head">
          <div>
            <Eyebrow meta={meta} />
            <SplitHeading id="decisiones-titulo" lines={DECISIONS_SCENE.title} className="h2" />
          </div>
          <div className="decisions__aside">
            <p className="body">{DECISIONS_SCENE.body}</p>
            <button type="button" className="btn btn--pri decisions__toggle" aria-pressed={organized} onClick={toggle}>
              <Icon name={organized ? 'replay' : 'list'} />
              {organized ? DECISIONS_SCENE.scatter : DECISIONS_SCENE.organize}
            </button>
          </div>
        </header>

        <div
          ref={boardRef}
          className={cx('board', organized ? 'is-organized' : 'is-scattered')}
          data-project={p.id}
        >
          {PHASES.map((ph, i) => (
            <p key={ph.id} className="phase" style={{ gridColumn: i + 1 }} aria-hidden={!organized}>
              <span className="phase__num">{ph.number}</span>
              <span className="phase__name">{ph.name}</span>
              <span className="phase__detail">{ph.detail}</span>
            </p>
          ))}

          <ol className="board__chips" aria-label={`Decisiones para ${p.mine}`}>
            {decisions.map((d, i) => {
              const ph = phaseIndex(d.phase);
              return (
                <li
                  key={`${p.id}-${i}`}
                  className="chip"
                  data-phase={d.phase}
                  data-order={ph * 2 + slotOf(i)}
                  style={{ ['--col' as string]: ph + 1, ['--row' as string]: slotOf(i) + 1, ['--order' as string]: ph * 2 + slotOf(i), ['--i' as string]: i }}
                >
                  <span className="chip__phase">
                    {PHASES[ph]!.number} · {PHASES[ph]!.name}
                  </span>
                  <span className="chip__text">{d.text}</span>
                </li>
              );
            })}
          </ol>

          {arrows && (
            <svg className="decisions__arrows" viewBox={`0 0 ${arrows.w} ${arrows.h}`} aria-hidden="true" focusable="false">
              <defs>
                <marker id="flecha" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0 0L10 5L0 10z" fill="currentColor" />
                </marker>
              </defs>
              {arrows.links.map((a, i) => (
                <path key={i} className="arrow" d={a.d} pathLength={1} markerEnd="url(#flecha)" />
              ))}
              {arrows.loop && <path className="loop" d={arrows.loop} pathLength={1} markerEnd="url(#flecha)" />}
            </svg>
          )}
          {arrows?.loop && <p className="loop-label" aria-hidden="true">{DECISIONS_SCENE.loop}</p>}
        </div>

        <p className="small decisions__caption" aria-live="polite">
          {organized ? DECISIONS_SCENE.organizedCaption : DECISIONS_SCENE.scatteredCaption}
        </p>
      </div>
    </SceneFrame>
  );
}
