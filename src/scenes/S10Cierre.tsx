import { useRef } from 'react';
import { SCENES, sceneIndex } from '../data/escenas';
import { CLOSING, INSTITUTION, OFFICIAL_URL, OFFICIAL_URL_LABEL } from '../data/contenido';
import { QR_PATH, QR_SIZE } from '../data/qr';
import { useExperience } from '../state/experiencia';
import { useEntrance } from '../motion/useEntrance';
import { EASE, frames } from '../motion/secuencia';
import { SplitHeading } from '../motion/SplitHeading';
import { SceneFrame } from '../components/marco';
import { HexAssembly, hexClosingEntrance } from '../components/HexAssembly';
import { Icon } from '../components/iconos';

const meta = SCENES[9]!;
const QUIET = 4;

export function SceneCierre() {
  const ref = useRef<HTMLElement>(null);
  const { goTo, resetJourney } = useExperience();

  useEntrance(ref, (q, seq) => {
    hexClosingEntrance(seq, q, 0);
    seq.add(q('.closing .split__line'), frames.lineUp(2), { duration: 820, at: 120, stagger: 100 });
    seq.add(q('.closing__word'), frames.fadeUp(20), { duration: 560, at: 560, stagger: 160, easing: EASE.back });
    seq.add(q('.closing__signature'), frames.wipe('left'), { duration: 700, at: 980, easing: EASE.inOut });
    seq.add(q('.closing__actions .btn'), frames.fadeUp(10), { duration: 420, at: 700, stagger: 60 });
    seq.add(q('.qr'), frames.scaleIn(0.92), { duration: 600, at: 1150, easing: EASE.outSoft });
  });

  return (
    <SceneFrame meta={meta} sectionRef={ref}>
      <div className="closing">
        <div className="closing__text">
          <SplitHeading id="cierre-titulo" lines={CLOSING.title} className="display" />
          <p className="closing__words">
            {CLOSING.words.map((w) => (
              <span key={w} className="closing__word">
                {w}
              </span>
            ))}
          </p>
          <p className="closing__signature">
            <span className="closing__career">{CLOSING.signature}</span>
            <span className="closing__institution">{INSTITUTION}</span>
          </p>
          <div className="closing__actions">
            <a className="btn btn--pri btn--aro" href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">
              <span className="btn__aro" aria-hidden="true">
                <Icon name="external" />
              </span>
              {CLOSING.learnMore}
              <span className="sr-only"> {CLOSING.newTab}</span>
            </a>
            <button type="button" className="btn" onClick={() => goTo(sceneIndex('reto'))}>
              {CLOSING.backToChallenge}
            </button>
            <button
              type="button"
              className="btn btn--quiet"
              onClick={() => {
                resetJourney();
                goTo(0);
              }}
            >
              <Icon name="replay" />
              {CLOSING.restart}
            </button>
          </div>
        </div>

        <div className="closing__visual">
          <HexAssembly variant="closing" />
          <figure className="qr">
            <svg
              className="qr__code"
              viewBox={`${-QUIET} ${-QUIET} ${QR_SIZE + QUIET * 2} ${QR_SIZE + QUIET * 2}`}
              role="img"
              aria-label={`Código QR de la página oficial: ${OFFICIAL_URL}`}
              shapeRendering="crispEdges"
            >
              <rect x={-QUIET} y={-QUIET} width={QR_SIZE + QUIET * 2} height={QR_SIZE + QUIET * 2} fill="#ffffff" />
              <path d={QR_PATH} fill="#101512" />
            </svg>
            <figcaption>
              <span className="qr__caption">{CLOSING.qrCaption}</span>
              <span className="qr__url">{OFFICIAL_URL_LABEL}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </SceneFrame>
  );
}
