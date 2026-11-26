import { useRef } from 'react';
import { SCENES } from '../data/escenas';
import { HERO, INSTITUTION } from '../data/contenido';
import { useExperience } from '../state/experiencia';
import { useEntrance } from '../motion/useEntrance';
import { EASE, frames } from '../motion/secuencia';
import { SplitHeading } from '../motion/SplitHeading';
import { SceneFrame, useFullscreen } from '../components/marco';
import { HexAssembly, hexHeroEntrance } from '../components/HexAssembly';
import { Icon } from '../components/iconos';

const meta = SCENES[0]!;

export function SceneInicio() {
  const ref = useRef<HTMLElement>(null);
  const { mode, goTo, setMode } = useExperience();
  const fullscreen = useFullscreen();

  // El texto aparece por líneas en menos de un segundo; los botones nunca se ocultan.
  useEntrance(ref, (q, seq) => {
    seq.add(q('.hero__kicker'), frames.fadeUp(12), { duration: 500 });
    seq.add(q('.hero__title .split__line'), frames.lineUp(3), { duration: 820, at: 60, stagger: 95 });
    seq.add(q('.hero__subtitle'), frames.wipe('left'), { duration: 650, at: 430, easing: EASE.inOut });
    seq.add(q('.hero__support'), frames.fadeUp(14), { duration: 600, at: 560 });
    hexHeroEntrance(seq, q, 120);
    seq.add(q('.hero__idea'), frames.fadeUp(10), { duration: 600, at: 1150 });
  });

  return (
    <SceneFrame meta={meta} sectionRef={ref}>
      <div className="hero">
        <div className="hero__text">
          <p className="hero__kicker">
            <span className="hero__kicker-mark" aria-hidden="true" />
            {HERO.kicker}
          </p>
          <SplitHeading as="h1" id="inicio-titulo" lines={HERO.title} className="display hero__title" />
          <p className="hero__subtitle">{HERO.subtitle}</p>
          <p className="lead hero__support">{HERO.support}</p>
          <div className="hero__actions">
            <button type="button" className="btn btn--pri btn--aro" onClick={() => goTo(1)}>
              <span className="btn__aro" aria-hidden="true">
                <Icon name="arrowRight" />
              </span>
              {HERO.start}
            </button>
            {mode === 'explore' ? (
              <button type="button" className="btn" onClick={() => setMode('present')}>
                <Icon name="present" />
                {HERO.present}
              </button>
            ) : (
              fullscreen.enabled && (
                <button type="button" className="btn" onClick={fullscreen.toggle} aria-pressed={fullscreen.active}>
                  <Icon name={fullscreen.active ? 'minimize' : 'maximize'} />
                  {HERO.fullscreen}
                </button>
              )
            )}
          </div>
          <p className="hero__institution">{INSTITUTION}</p>
        </div>
        <figure className="hero__object">
          <HexAssembly variant="hero" />
          <figcaption className="hero__idea">
            <span>{HERO.idea[0]}</span> <span>{HERO.idea[1]}</span>
          </figcaption>
        </figure>
      </div>
    </SceneFrame>
  );
}
