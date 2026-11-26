import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { SCENES, SCENE_COUNT } from '../data/escenas';
import { useExperience } from '../state/experiencia';
import { Icon } from '../components/iconos';
import { MotionSwitch, SceneIndex } from '../components/marco';
import { SCENE_COMPONENTS } from '../scenes';

function focusHeading(section: Element | null) {
  const heading = section?.querySelector<HTMLElement>('h1, h2');
  heading?.focus({ preventScroll: true });
}

export function ExploreView() {
  const { index, setIndex, setNavigator, setMode, reduced } = useExperience();
  const [indexOpen, setIndexOpen] = useState(false);
  const barRef = useRef<HTMLSpanElement>(null);
  const initialIndex = useRef(index);
  const meta = SCENES[index] ?? SCENES[0]!;

  // Navegación por capítulos: desplazar y llevar el foco al titular.
  useLayoutEffect(() => {
    setNavigator((i) => {
      const section = document.getElementById(SCENES[i]!.id);
      if (!section) return;
      section.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      focusHeading(section);
    });
  }, [setNavigator, reduced]);

  // Al volver del modo exposición, aparecer en la misma escena.
  useLayoutEffect(() => {
    const start = initialIndex.current;
    if (start > 0) document.getElementById(SCENES[start]!.id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
  }, []);

  // Escena activa: la que cruza una franja en el centro de la ventana.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main.explore > .scene'));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setIndex(Number((entry.target as HTMLElement).dataset.index ?? 0));
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [setIndex]);

  // Indicador de avance (solo transform).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const goToScene = (i: number) => {
    const section = document.getElementById(SCENES[i]!.id);
    section?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    focusHeading(section);
  };

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <header className="explore-header" data-tone={meta.tone}>
        <a
          className="brand"
          href="#inicio"
          onClick={(e: MouseEvent<HTMLAnchorElement>) => {
            e.preventDefault();
            goToScene(0);
          }}
        >
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__name">IGE</span>
          <span className="brand__tag">De una idea a una empresa</span>
        </a>
        <button type="button" className="chapter" onClick={() => setIndexOpen(true)} aria-haspopup="dialog">
          <span className="chapter__num">{meta.number}</span>
          <span className="sr-only">de {SCENE_COUNT}: </span>
          <span className="chapter__label">{meta.label}</span>
          <Icon name="chevron" className="chapter__chevron" />
          <span className="sr-only">. Abrir índice</span>
        </button>
        <div className="explore-header__actions">
          <MotionSwitch />
          <button type="button" className="btn btn--sm header-present" onClick={() => setMode('present')}>
            <Icon name="present" />
            <span className="btn__text">Modo exposición</span>
          </button>
        </div>
        <span className="progress" aria-hidden="true">
          <span ref={barRef} className="progress__bar" />
        </span>
      </header>

      <main id="contenido" className="explore" tabIndex={-1}>
        {SCENE_COMPONENTS.map((Scene, i) => (
          <Scene key={SCENES[i]!.id} />
        ))}
      </main>

      <SceneIndex open={indexOpen} onClose={() => setIndexOpen(false)} onPick={goToScene} />
    </>
  );
}
