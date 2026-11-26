import { useEffect, useRef } from 'react';
import { SCENES } from '../data/escenas';
import { INTERESTS, START_SCENE, getProject } from '../data/contenido';
import { useExperience } from '../state/experiencia';
import { useEntrance } from '../motion/useEntrance';
import { EASE, frames } from '../motion/secuencia';
import { SplitHeading } from '../motion/SplitHeading';
import { Eyebrow, SceneFrame } from '../components/marco';
import { Icon } from '../components/iconos';
import { ArtEquipo } from '../components/art/Equipo';

const meta = SCENES[8]!;

export function SceneEmpezar() {
  const ref = useRef<HTMLElement>(null);
  const responseRef = useRef<HTMLDivElement>(null);
  const { interests, toggleInterest, project, reduced } = useExperience();
  const chosen = INTERESTS.filter((i) => interests.includes(i.id));
  const skills = Array.from(new Set(chosen.flatMap((i) => i.skills)));
  const p = project ? getProject(project) : null;
  const mounted = useRef(false);

  useEntrance(ref, (q, seq) => {
    seq.add(q('.eyebrow'), frames.slideX(-20), { duration: 500 });
    seq.add(q('.start__head .split__line'), frames.lineUp(), { duration: 760, at: 60, stagger: 90 });
    seq.add(q('.start__note'), frames.fadeUp(10), { duration: 520, at: 300 });
    seq.add(q('.start__art'), frames.wipe('bottom'), { duration: 800, at: 260, easing: EASE.inOut });
    seq.add(q('.interest'), frames.scaleIn(0.94), { duration: 520, at: 420, stagger: 80, easing: EASE.back });
    seq.add(q('.response'), frames.fadeUp(12), { duration: 520, at: 760 });
    seq.add(q('.start__art-caption'), frames.fadeUp(10), { duration: 520, at: 900 });
  });

  // La respuesta cambia con una transición breve.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (reduced) return;
    const els = responseRef.current?.querySelectorAll('.response__body > *, .start__art');
    const anims: Animation[] = [];
    els?.forEach((el, i) => anims.push(el.animate(frames.fadeUp(8), { duration: 280, delay: i * 50, easing: EASE.out, fill: 'backwards' })));
    return () => anims.forEach((a) => a.cancel());
  }, [interests, reduced]);

  return (
    <SceneFrame meta={meta} sectionRef={ref}>
      <div className="start">
        <header className="start__head">
          <Eyebrow meta={meta} />
          <SplitHeading id="empezar-titulo" lines={START_SCENE.title} className="h2" />
          <p className="body start__note">{START_SCENE.note}</p>
        </header>
        <div className="interests" role="group" aria-label={START_SCENE.groupLabel}>
          {INTERESTS.map((it) => {
            const on = interests.includes(it.id);
            return (
              <button key={it.id} type="button" className="interest" aria-pressed={on} onClick={() => toggleInterest(it.id)}>
                <span className="interest__check" aria-hidden="true">
                  {on && <Icon name="check" />}
                </span>
                <span className="interest__text">{it.text}</span>
              </button>
            );
          })}
        </div>

        <div className="start__aside" ref={responseRef} aria-live="polite">
          {chosen.length === 0 ? (
            <figure className="start__art">
              <ArtEquipo />
              <figcaption className="start__art-caption">{START_SCENE.empty}</figcaption>
            </figure>
          ) : (
            <div className="response card">
              <div className="response__body">
                <p className="response__intro">{START_SCENE.intros[Math.min(chosen.length, 4) - 1]}</p>
                {chosen.map((c) => (
                  <p key={c.id} className="response__line">
                    {c.line}
                  </p>
                ))}
                <p className="response__skills">
                  <span className="response__skills-label">{START_SCENE.skillsLabel}</span>
                  {skills.map((sk) => (
                    <span key={sk} className="tag tag--accent">
                      {sk}
                    </span>
                  ))}
                </p>
                <p className="response__closing">
                  {START_SCENE.closing}
                  {p && ` Y sí: todo eso sirve para ${p.mine}.`}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </SceneFrame>
  );
}
