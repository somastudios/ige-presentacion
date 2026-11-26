import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { SCENES, SCENE_COUNT, clampIndex } from '../data/escenas';
import { useExperience } from '../state/experiencia';
import { isInteractive, usesArrowKeys, usesPageKeys } from '../lib/keyboard';
import { EASE } from '../motion/secuencia';
import { Icon } from '../components/iconos';
import { MotionSwitch, SceneIndex, useFullscreen } from '../components/marco';
import { SCENE_COMPONENTS } from '../scenes';

/** Modo exposición: una escena a la vez, sin avance automático. */
export function PresentView() {
  const { index, setIndex, setNavigator, setMode, reduced, replay } = useExperience();
  const [shown, setShown] = useState(index);
  const [indexOpen, setIndexOpen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const exitRef = useRef<Animation | null>(null);
  const pendingRef = useRef(index);
  const shownRef = useRef(shown);
  shownRef.current = shown;
  const fullscreen = useFullscreen();
  const last = SCENE_COUNT - 1;

  const goTo = useCallback(
    (target: number) => {
      const t = clampIndex(target);
      pendingRef.current = t;
      setIndex(t);
      if (t === shownRef.current && !exitRef.current) return;
      const stage = stageRef.current;
      if (reduced || !stage || typeof stage.animate !== 'function') {
        setShown(t);
        return;
      }
      if (exitRef.current) return; // ya está saliendo: al terminar muestra la última escena pedida
      const direction = t >= shownRef.current ? 1 : -1;
      const exit = stage.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: `translateX(${-28 * direction}px)` },
        ],
        { duration: 200, easing: EASE.in, fill: 'forwards' },
      );
      exitRef.current = exit;
      exit.onfinish = () => {
        if (pendingRef.current === shownRef.current) {
          // Se pidió volver a la misma escena durante la salida: solo restaurarla.
          exit.cancel();
          exitRef.current = null;
          return;
        }
        setShown(pendingRef.current);
      };
    },
    [reduced, setIndex],
  );

  useLayoutEffect(() => {
    setNavigator(goTo);
  }, [setNavigator, goTo]);

  // Nueva escena montada: limpiar la salida, volver arriba y cuidar el foco.
  useLayoutEffect(() => {
    exitRef.current?.cancel();
    exitRef.current = null;
    const stage = stageRef.current;
    if (!stage) return;
    stage.scrollTop = 0;
    const active = document.activeElement;
    if (!active || active === document.body || !active.isConnected || stage.contains(active)) {
      stage.querySelector<HTMLElement>('h1, h2')?.focus({ preventScroll: true });
    }
  }, [shown]);

  // Bloquear el desplazamiento de la página mientras se proyecta.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('is-presenting');
    window.scrollTo(0, 0);
    return () => root.classList.remove('is-presenting');
  }, []);

  // Al salir del modo, salir también de pantalla completa.
  const exitFullscreen = fullscreen.exit;
  useEffect(() => () => exitFullscreen(), [exitFullscreen]);

  // Atajos: nunca le quitan teclas a un control ni interceptan escritura o activación de botones.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (document.querySelector('dialog[open]')) return;
      const target = e.target instanceof Element ? e.target : null;
      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          if (e.key === 'PageDown' ? usesPageKeys(target) : usesArrowKeys(target)) return;
          e.preventDefault();
          goTo(pendingRef.current + 1);
          break;
        case 'ArrowLeft':
        case 'PageUp':
          if (e.key === 'PageUp' ? usesPageKeys(target) : usesArrowKeys(target)) return;
          e.preventDefault();
          goTo(pendingRef.current - 1);
          break;
        case 'Home':
          if (usesArrowKeys(target)) return;
          e.preventDefault();
          goTo(0);
          break;
        case 'End':
          if (usesArrowKeys(target)) return;
          e.preventDefault();
          goTo(last);
          break;
        case ' ':
          if (isInteractive(target) || e.repeat) return;
          e.preventDefault();
          goTo(pendingRef.current + 1);
          break;
        default:
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goTo, last]);

  const Scene = SCENE_COMPONENTS[shown] ?? SCENE_COMPONENTS[0]!;
  const meta = SCENES[index] ?? SCENES[0]!;

  return (
    <>
      <div ref={stageRef} className="stage" data-tone={SCENES[shown]?.tone}>
        <main id="contenido" className="present" key={shown}>
          <Scene />
        </main>
      </div>

      <nav className="presenter-bar" data-tone={meta.tone} aria-label="Controles de la exposición">
        <p className="presenter-bar__where">
          <span className="presenter-bar__count">
            {meta.number}
            <span className="presenter-bar__total"> / {SCENE_COUNT}</span>
          </span>
          <span className="presenter-bar__label">{meta.label}</span>
        </p>
        <div className="presenter-bar__nav">
          <button
            type="button"
            className="btn btn--round"
            aria-label="Escena anterior"
            aria-disabled={index === 0}
            onClick={() => index > 0 && goTo(index - 1)}
          >
            <Icon name="arrowLeft" />
          </button>
          <button
            type="button"
            className="btn btn--round"
            aria-label="Siguiente escena"
            aria-disabled={index === last}
            onClick={() => index < last && goTo(index + 1)}
          >
            <Icon name="arrowRight" />
          </button>
        </div>
        <div className="presenter-bar__tools">
          <button type="button" className="btn btn--sm btn--quiet" onClick={() => setIndexOpen(true)} aria-haspopup="dialog">
            <Icon name="list" />
            <span className="btn__text">Índice</span>
          </button>
          <button type="button" className="btn btn--sm btn--quiet" onClick={replay}>
            <Icon name="replay" />
            <span className="btn__text">Repetir animación</span>
          </button>
          <MotionSwitch />
          {fullscreen.enabled && (
            <button type="button" className="btn btn--sm btn--quiet" onClick={fullscreen.toggle} aria-pressed={fullscreen.active}>
              <Icon name={fullscreen.active ? 'minimize' : 'maximize'} />
              <span className="btn__text">Pantalla completa</span>
            </button>
          )}
          <button type="button" className="btn btn--sm btn--quiet" onClick={() => setMode('explore')}>
            <Icon name="close" />
            <span className="btn__text">Salir del modo exposición</span>
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          Escena {index + 1} de {SCENE_COUNT}: {meta.label}
        </p>
      </nav>

      <SceneIndex open={indexOpen} onClose={() => setIndexOpen(false)} onPick={goTo} />
    </>
  );
}
