// Motor de coreografía sobre Web Animations API (WAAPI).
// Cada paso se crea en pausa con `fill: 'backwards'`: el elemento muestra su estado inicial hasta
// que la secuencia se reproduce, y al terminar vuelve a su estilo CSS natural (no queda nada pegado).
// Si algo falla o se cancela, el contenido queda visible tal como lo define el CSS.

export const EASE = {
  out: 'cubic-bezier(0.16, 1, 0.3, 1)',
  outSoft: 'cubic-bezier(0.22, 1, 0.36, 1)',
  inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  in: 'cubic-bezier(0.5, 0, 0.75, 0)',
  back: 'cubic-bezier(0.34, 1.3, 0.64, 1)',
} as const;

export interface StepOptions {
  duration: number;
  /** Momento de inicio dentro de la secuencia, en ms. */
  at?: number;
  /** Retraso adicional entre elementos, en ms. */
  stagger?: number;
  easing?: string;
}

type Targets = Element | null | undefined | Iterable<Element>;
type Frames = Keyframe[] | ((el: Element, i: number) => Keyframe[]);

function toList(targets: Targets): Element[] {
  if (!targets) return [];
  if (targets instanceof Element) return [targets];
  return Array.from(targets);
}

export class Sequence {
  private animations: Animation[] = [];

  add(targets: Targets, frames: Frames, options: StepOptions): this {
    toList(targets).forEach((el, i) => {
      if (typeof el.animate !== 'function') return;
      const keyframes = typeof frames === 'function' ? frames(el, i) : frames;
      const animation = el.animate(keyframes, {
        duration: options.duration,
        delay: (options.at ?? 0) + i * (options.stagger ?? 0),
        easing: options.easing ?? EASE.out,
        fill: 'backwards',
      });
      animation.pause();
      this.animations.push(animation);
    });
    return this;
  }

  get size(): number {
    return this.animations.length;
  }

  play(): void {
    for (const a of this.animations) a.play();
  }

  cancel(): void {
    for (const a of this.animations) a.cancel();
    this.animations = [];
  }
}

/** Atajos de keyframes reutilizables. */
export const frames = {
  fadeUp: (y = 24): Keyframe[] => [
    { opacity: 0, transform: `translateY(${y}px)` },
    { opacity: 1, transform: 'none' },
  ],
  slideX: (x = -32): Keyframe[] => [
    { opacity: 0, transform: `translateX(${x}px)` },
    { opacity: 1, transform: 'none' },
  ],
  /** Línea de titular saliendo de su máscara. */
  lineUp: (tilt = 0): Keyframe[] => [
    { transform: `translateY(108%) rotate(${tilt}deg)` },
    { transform: 'none' },
  ],
  scaleIn: (from = 0.92): Keyframe[] => [
    { opacity: 0, transform: `scale(${from})` },
    { opacity: 1, transform: 'none' },
  ],
  /** Revelado con máscara desde un borde (left | right | bottom | top). */
  wipe: (from: 'left' | 'right' | 'bottom' | 'top' = 'left'): Keyframe[] => {
    const start = { left: 'inset(0 100% 0 0)', right: 'inset(0 0 0 100%)', bottom: 'inset(100% 0 0 0)', top: 'inset(0 0 100% 0)' }[from];
    return [{ clipPath: start }, { clipPath: 'inset(0 0 0 0)' }];
  },
  /** Trazo SVG que se dibuja. Requiere `pathLength="1"` en el elemento. */
  draw: (): Keyframe[] => [
    { strokeDasharray: '1 2', strokeDashoffset: 1.02 },
    { strokeDasharray: '1 2', strokeDashoffset: 0 },
  ],
  fade: (): Keyframe[] => [{ opacity: 0 }, { opacity: 1 }],
};
