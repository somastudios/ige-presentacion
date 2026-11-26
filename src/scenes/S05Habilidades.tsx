import { useEffect, useRef, useState } from 'react';
import { SCENES } from '../data/escenas';
import { SKILLS, SKILLS_SCENE, getProject } from '../data/contenido';
import type { SkillId } from '../data/contenido';
import { useExperience } from '../state/experiencia';
import { useEntrance } from '../motion/useEntrance';
import { EASE, frames } from '../motion/secuencia';
import { SplitHeading } from '../motion/SplitHeading';
import { Eyebrow, SceneFrame } from '../components/marco';
import { SkillDiagram } from '../components/art/Habilidades';

const meta = SCENES[4]!;

export function SceneHabilidades() {
  const ref = useRef<HTMLElement>(null);
  const featureRef = useRef<HTMLDivElement>(null);
  const { project, reduced } = useExperience();
  const [activeId, setActiveId] = useState<SkillId>('analisis');
  const changed = useRef(false);
  const p = getProject(project);
  const skill = SKILLS.find((s) => s.id === activeId) ?? SKILLS[0]!;

  useEntrance(ref, (q, seq) => {
    seq.add(q('.eyebrow'), frames.slideX(-20), { duration: 500 });
    seq.add(q('.skills__head .split__line'), frames.lineUp(), { duration: 760, at: 60, stagger: 90 });
    seq.add(q('.skills__note'), frames.fadeUp(10), { duration: 520, at: 300 });
    seq.add(q('.skill-tab'), frames.slideX(-18), { duration: 460, at: 360, stagger: 45 });
    seq.add(q('.feature__num'), [{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 800, at: 300, easing: EASE.out });
    seq.add(q('.feature__body > *'), frames.fadeUp(16), { duration: 560, at: 460, stagger: 70 });
    seq.add(q('.skill-art .draw'), frames.draw(), { duration: 700, at: 640, stagger: 80, easing: EASE.inOut });
    seq.add(q('.skill-art rect, .skill-art .skill-art__dot'), frames.scaleIn(0.4), { duration: 500, at: 620, stagger: 40, easing: EASE.back });
  });

  // Cambio de protagonista: transición breve (UI) sin repetir toda la escena.
  useEffect(() => {
    if (!changed.current) {
      changed.current = true;
      return;
    }
    if (reduced) return;
    const root = featureRef.current;
    if (!root) return;
    const anims: Animation[] = [];
    const add = (els: Iterable<Element>, kf: Keyframe[], duration: number, step = 0, delay = 0, easing: string = EASE.out) => {
      Array.from(els).forEach((el, i) => anims.push(el.animate(kf, { duration, delay: delay + i * step, easing, fill: 'backwards' })));
    };
    add(root.querySelectorAll('.feature__num'), [{ opacity: 0, transform: 'translateY(18%)' }, { opacity: 1, transform: 'none' }], 320);
    add(root.querySelectorAll('.feature__body > *'), frames.fadeUp(10), 260, 40, 40);
    add(root.querySelectorAll('.skill-art .draw'), frames.draw(), 520, 60, 120, EASE.inOut);
    add(root.querySelectorAll('.skill-art rect, .skill-art .skill-art__dot'), frames.scaleIn(0.5), 360, 30, 80, EASE.back);
    return () => anims.forEach((a) => a.cancel());
  }, [activeId, reduced]);

  return (
    <SceneFrame meta={meta} sectionRef={ref}>
      <div className="skills">
        <header className="skills__head">
          <Eyebrow meta={meta} />
          <SplitHeading id="habilidades-titulo" lines={SKILLS_SCENE.title} className="h2" />
          <p className="small skills__note">{SKILLS_SCENE.note}</p>
        </header>
        <div className="skills__body">
          <div className="skills__list" role="group" aria-label={SKILLS_SCENE.listLabel}>
            {SKILLS.map((s) => (
              <button
                key={s.id}
                type="button"
                className="skill-tab"
                aria-pressed={s.id === activeId}
                aria-controls="habilidad-protagonista"
                onClick={() => setActiveId(s.id)}
              >
                <span className="skill-tab__num">{s.number}</span>
                <span className="skill-tab__name">{s.name}</span>
              </button>
            ))}
          </div>

        <div className="feature" id="habilidad-protagonista" ref={featureRef} aria-live="polite">
          <p className="feature__num" aria-hidden="true">
            {skill.number}
          </p>
          <div className="feature__body">
            <h3 className="feature__name">{skill.name}</h3>
            <p className="feature__short">{skill.short}</p>
            <p className="body feature__example">
              <span className="feature__in">
                {SKILLS_SCENE.exampleIn} {p.mine}:
              </span>{' '}
              {skill.examples[p.id]}
            </p>
            <div className="feature__art">
              <SkillDiagram id={skill.id} />
            </div>
            <p className="feature__subjects">
              {SKILLS_SCENE.subjectsLabel} <strong>{skill.subjects.join(' y ')}</strong>.
            </p>
          </div>
        </div>
        </div>
      </div>
    </SceneFrame>
  );
}
