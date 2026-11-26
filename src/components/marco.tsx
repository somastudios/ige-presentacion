import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent, ReactNode, RefObject } from 'react';
import { SCENES, SCENE_COUNT } from '../data/escenas';
import type { SceneMeta } from '../data/escenas';
import { cx } from '../lib/format';
import { useExperience } from '../state/experiencia';
import { Icon } from './iconos';

/* ---------- Envoltura de cada escena ---------- */

export function SceneFrame({
  meta,
  sectionRef,
  className,
  children,
}: {
  meta: SceneMeta;
  sectionRef: RefObject<HTMLElement | null>;
  className?: string;
  children: ReactNode;
}) {
  const index = SCENES.findIndex((s) => s.id === meta.id);
  return (
    <section
      ref={sectionRef}
      id={meta.id}
      data-index={index}
      data-tone={meta.tone}
      className={cx('scene', `scene--${meta.id}`, className)}
      aria-labelledby={`${meta.id}-titulo`}
    >
      <div className="scene__inner">{children}</div>
    </section>
  );
}

export function Eyebrow({ meta, text }: { meta: SceneMeta; text?: string }) {
  return (
    <p className="eyebrow">
      <span className="eyebrow__num">
        <span className="sr-only">Escena </span>
        {meta.number}
      </span>
      <span className="eyebrow__rule" aria-hidden="true" />
      <span>{text ?? meta.label}</span>
    </p>
  );
}

/* ---------- Interruptor de movimiento ---------- */

export function MotionSwitch() {
  const { reduced, setReduced } = useExperience();
  return (
    <button type="button" role="switch" aria-checked={reduced} className="switch" onClick={() => setReduced(!reduced)}>
      <span className="switch__track" aria-hidden="true">
        <span className="switch__knob" />
      </span>
      <span className="switch__label">Reducir movimiento</span>
    </button>
  );
}

/* ---------- Pantalla completa (Fullscreen API) ---------- */

type WebkitDocument = Document & {
  webkitFullscreenEnabled?: boolean;
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};
type WebkitElement = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };

function fullscreenElement(): Element | null {
  const doc = document as WebkitDocument;
  return doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
}

export interface FullscreenControl {
  enabled: boolean;
  active: boolean;
  toggle: () => void;
  exit: () => void;
}

export function useFullscreen(): FullscreenControl {
  const doc = document as WebkitDocument;
  const enabled = Boolean(doc.fullscreenEnabled || doc.webkitFullscreenEnabled);
  const [active, setActive] = useState(() => Boolean(fullscreenElement()));

  useEffect(() => {
    const onChange = () => setActive(Boolean(fullscreenElement()));
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('webkitfullscreenchange', onChange);
    };
  }, []);

  const exit = useCallback(() => {
    if (!fullscreenElement()) return;
    try {
      const result = doc.exitFullscreen ? doc.exitFullscreen() : doc.webkitExitFullscreen?.();
      if (result instanceof Promise) result.catch(() => undefined);
    } catch {
      /* el navegador ya salió */
    }
  }, [doc]);

  const toggle = useCallback(() => {
    if (fullscreenElement()) {
      exit();
      return;
    }
    const el = document.documentElement as WebkitElement;
    try {
      const result = el.requestFullscreen ? el.requestFullscreen({ navigationUI: 'hide' }) : el.webkitRequestFullscreen?.();
      if (result instanceof Promise) result.catch(() => undefined);
    } catch {
      /* rechazado por el navegador */
    }
  }, [exit]);

  return { enabled, active, toggle, exit };
}

/* ---------- Índice de escenas ---------- */

export function SceneIndex({ open, onClose, onPick }: { open: boolean; onClose: () => void; onPick: (index: number) => void }) {
  const { index } = useExperience();
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      opener.current = document.activeElement;
      dialog.showModal();
      dialog.querySelector<HTMLButtonElement>('[aria-current="step"]')?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleClose = () => {
    onClose();
    const target = opener.current;
    if (target instanceof HTMLElement && target.isConnected) target.focus({ preventScroll: true });
  };

  return (
    <dialog
      ref={ref}
      className="index"
      data-tone="light"
      aria-labelledby="indice-titulo"
      onClose={handleClose}
      onClick={(e: MouseEvent<HTMLDialogElement>) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div className="index__head">
        <h2 id="indice-titulo">Índice</h2>
        <button type="button" className="btn btn--sm btn--round" onClick={() => ref.current?.close()} aria-label="Cerrar índice">
          <Icon name="close" />
        </button>
      </div>
      <ol className="index__list">
        {SCENES.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              className="index__item"
              aria-current={i === index ? 'step' : undefined}
              onClick={() => {
                ref.current?.close();
                requestAnimationFrame(() => onPick(i));
              }}
            >
              <span className="index__num">{s.number}</span>
              <span className="index__label">{s.label}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="index__hint">
        {SCENE_COUNT} escenas · En modo exposición: flechas o Re Pág / Av Pág para avanzar, Inicio y Fin para saltar.
      </p>
    </dialog>
  );
}
