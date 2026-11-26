// FLIP (First, Last, Invert, Play) con WAAPI: anima elementos entre dos acomodos del DOM.
// Se mide el centro visual (no cambia al rotar) y la rotación actual, así funciona aunque
// se interrumpa una transición a medias.
import { EASE } from './secuencia';

export interface FlipSnapshot {
  el: HTMLElement;
  cx: number;
  cy: number;
  rotation: number;
}

function rotationOf(el: Element): number {
  const t = getComputedStyle(el).transform;
  if (!t || t === 'none') return 0;
  const m = new DOMMatrixReadOnly(t);
  return (Math.atan2(m.b, m.a) * 180) / Math.PI;
}

export function captureFlip(elements: Iterable<HTMLElement>): FlipSnapshot[] {
  return Array.from(elements, (el) => {
    const r = el.getBoundingClientRect();
    return { el, cx: r.left + r.width / 2, cy: r.top + r.height / 2, rotation: rotationOf(el) };
  });
}

export interface FlipOptions {
  duration?: number;
  stagger?: number;
  easing?: string;
  /** Orden de salida de cada elemento (por defecto, el orden capturado). */
  order?: (el: HTMLElement, i: number) => number;
}

/** Llamar después de que el DOM ya tiene el acomodo final. */
export function playFlip(first: readonly FlipSnapshot[], options: FlipOptions = {}): Animation[] {
  const { duration = 820, stagger = 45, easing = EASE.inOut, order } = options;
  const animations: Animation[] = [];
  first.forEach((snap, i) => {
    const { el } = snap;
    if (typeof el.animate !== 'function') return;
    for (const a of el.getAnimations()) a.cancel();
    const r = el.getBoundingClientRect();
    const rotation = rotationOf(el);
    const dx = snap.cx - (r.left + r.width / 2);
    const dy = snap.cy - (r.top + r.height / 2);
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(snap.rotation - rotation) < 0.5) return;
    const slot = order ? order(el, i) : i;
    animations.push(
      el.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) rotate(${snap.rotation}deg)` },
          { transform: `translate(0px, 0px) rotate(${rotation}deg)` },
        ],
        { duration, delay: slot * stagger, easing, fill: 'backwards' },
      ),
    );
  });
  return animations;
}
