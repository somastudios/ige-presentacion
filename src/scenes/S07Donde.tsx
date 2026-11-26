import { useRef } from 'react';
import { SCENES } from '../data/escenas';
import { AREAS, AREAS_SCENE, SOURCE_NOTE } from '../data/contenido';
import { useEntrance } from '../motion/useEntrance';
import { EASE, frames } from '../motion/secuencia';
import { SplitHeading } from '../motion/SplitHeading';
import { Eyebrow, SceneFrame } from '../components/marco';
import { Icon } from '../components/iconos';

const meta = SCENES[6]!;
const ROWS = AREAS.length;

export function SceneDonde() {
  const ref = useRef<HTMLElement>(null);

  useEntrance(ref, (q, seq) => {
    seq.add(q('.eyebrow'), frames.slideX(-20), { duration: 500 });
    seq.add(q('.areas__head .split__line'), frames.lineUp(), { duration: 760, at: 60, stagger: 90 });
    seq.add(q('.areas__note'), frames.fadeUp(12), { duration: 540, at: 320 });
    seq.add(q('.fan__origin'), frames.scaleIn(0), { duration: 420, at: 300, easing: EASE.back });
    seq.add(q('.fan path'), frames.draw(), { duration: 720, at: 380, stagger: 80, easing: EASE.inOut });
    seq.add(q('.area'), frames.slideX(28), { duration: 560, at: 640, stagger: 80, easing: EASE.out });
  });

  return (
    <SceneFrame meta={meta} sectionRef={ref}>
      <div className="areas">
        <header className="areas__head">
          <Eyebrow meta={meta} />
          <SplitHeading id="donde-titulo" lines={AREAS_SCENE.title} className="h2" />
          <div className="areas__aside">
            <p className="body areas__note">{AREAS_SCENE.note}</p>
            <details className="more">
              <summary>
                {AREAS_SCENE.officialTitle} <Icon name="chevron" />
              </summary>
              <div className="more__body">
                <p>{AREAS_SCENE.official}</p>
                <p className="source">{SOURCE_NOTE}</p>
              </div>
            </details>
          </div>
        </header>

        <div className="areas__map">
          <svg className="fan" viewBox={`0 0 100 ${ROWS * 100}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
            {AREAS.map((a, i) => {
              const y = i * 100 + 50;
              const mid = (ROWS * 100) / 2;
              return <path key={a.name} d={`M0 ${mid}C55 ${mid} 45 ${y} 100 ${y}`} pathLength={1} />;
            })}
          </svg>
          <span className="fan__origin" aria-hidden="true" />
          <ul className="areas__list">
            {AREAS.map((a) => (
              <li key={a.name} className="area">
                <span className="area__icon" aria-hidden="true">
                  <Icon name={a.icon} />
                </span>
                <span className="area__text">
                  <span className="area__name">{a.name}</span>
                  <span className="area__task">{a.task}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SceneFrame>
  );
}
