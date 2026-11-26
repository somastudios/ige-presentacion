import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactElement } from 'react';
import { SCENES } from '../data/escenas';
import { PROJECTS, PROJECTS_SCENE } from '../data/contenido';
import type { ProjectId } from '../data/contenido';
import { useExperience } from '../state/experiencia';
import { useEntrance } from '../motion/useEntrance';
import { EASE, frames } from '../motion/secuencia';
import { SplitHeading } from '../motion/SplitHeading';
import { Eyebrow, SceneFrame } from '../components/marco';
import { Icon } from '../components/iconos';
import { ArtCafe, ArtEvento, ArtFamiliar, ArtRopa } from '../components/art/Proyectos';
import { PHOTOS } from '../data/media';

const meta = SCENES[1]!;
const ART: Record<ProjectId, () => ReactElement> = { ropa: ArtRopa, cafe: ArtCafe, evento: ArtEvento, familiar: ArtFamiliar };

function ProjectArt({ id }: { id: ProjectId }) {
  const photo = PHOTOS[id];
  if (photo) return <img className="art art--photo" src={photo} alt="" loading="lazy" decoding="async" />;
  const Art = ART[id];
  return <Art />;
}

export function SceneProyectos() {
  const ref = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const { project, setProject, reduced } = useExperience();
  // Una elección restaurada al cargar no se anima; una nueva sí.
  const animatedFor = useRef<ProjectId | null>(project);
  const [line, setLine] = useState<{ w: number; h: number; x: number } | null>(null);

  useEntrance(ref, (q, seq) => {
    seq.add(q('.eyebrow'), frames.slideX(-20), { duration: 500 });
    seq.add(q('.scene--proyectos .split__line'), frames.lineUp(), { duration: 760, at: 80, stagger: 90 });
    seq.add(q('.lead'), frames.fadeUp(12), { duration: 560, at: 320 });
    seq.add(q('.choice__card'), frames.wipe('bottom'), { duration: 760, at: 260, stagger: 90, easing: EASE.inOut });
    seq.add(q('.choice__caption'), frames.fadeUp(10), { duration: 500, at: 640, stagger: 90 });
  });

  // Conector: de la tarjeta elegida a la pregunta. Se mide para que caiga en el centro real.
  useLayoutEffect(() => {
    const el = strip.current;
    if (!el || !project) {
      setLine(null);
      return;
    }
    const measure = () => {
      const card = ref.current?.querySelector<HTMLElement>(`[data-project="${project}"]`);
      if (!card) return;
      const s = el.getBoundingClientRect();
      const c = card.getBoundingClientRect();
      const next = { w: Math.round(s.width), h: Math.round(s.height), x: Math.round(c.left + c.width / 2 - s.left) };
      setLine((prev) => (prev && prev.w === next.w && prev.h === next.h && prev.x === next.x ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [project]);

  // Al elegir: el trazo se dibuja y la pregunta sale de su máscara.
  useEffect(() => {
    if (!project || !line || animatedFor.current === project) return;
    animatedFor.current = project;
    if (reduced) return;
    const root = ref.current;
    const path = root?.querySelector('.connector path');
    const question = root?.querySelectorAll('.question > *');
    const anims: Animation[] = [];
    if (path && typeof path.animate === 'function') {
      anims.push(path.animate(frames.draw(), { duration: 650, easing: EASE.inOut, fill: 'backwards' }));
    }
    question?.forEach((el, i) => {
      anims.push(el.animate(frames.fadeUp(18), { duration: 520, delay: 380 + i * 90, easing: EASE.out, fill: 'backwards' }));
    });
    return () => anims.forEach((a) => a.cancel());
  }, [project, reduced, line]);

  return (
    <SceneFrame meta={meta} sectionRef={ref}>
      <div className="projects">
        <header className="projects__head">
          <Eyebrow meta={meta} />
          <SplitHeading id="proyectos-titulo" lines={PROJECTS_SCENE.title} className="h2" />
          <p className="lead">{PROJECTS_SCENE.lead}</p>
        </header>

        {/* Botones de elección (no radios): así las flechas y el control remoto siguen avanzando escenas. */}
        <div className="choices" role="group" aria-label={PROJECTS_SCENE.legend} data-has-choice={project ? 'true' : 'false'}>
          {PROJECTS.map((p) => {
            const selected = project === p.id;
            return (
              <button
                key={p.id}
                type="button"
                className="choice"
                data-project={p.id}
                data-selected={selected ? 'true' : 'false'}
                aria-pressed={selected}
                onClick={() => setProject(p.id)}
              >
                <span className="choice__card">
                  <span className="choice__art">
                    <ProjectArt id={p.id} />
                  </span>
                  <span className="choice__letter" aria-hidden="true">
                    {selected ? <Icon name="check" /> : p.letter}
                  </span>
                </span>
                <span className="choice__caption">
                  <span className="choice__name">{p.name}</span>
                  <span className="choice__hint">{selected ? PROJECTS_SCENE.chosen : p.hint}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="projects__after">
          <div ref={strip} className="connector" aria-hidden="true">
            {line && (
              <svg viewBox={`0 0 ${line.w} ${line.h}`} preserveAspectRatio="none">
                <path d={`M${line.x} 0V${line.h / 2}H${line.w / 2}V${line.h}`} pathLength={1} />
              </svg>
            )}
          </div>
          {project ? (
            <div className="question" aria-live="polite">
              <p className="h3">{PROJECTS_SCENE.question}</p>
              <p className="small">{PROJECTS_SCENE.questionHint}</p>
            </div>
          ) : (
            <p className="question question--empty small">{PROJECTS_SCENE.empty}</p>
          )}
        </div>
      </div>
    </SceneFrame>
  );
}
