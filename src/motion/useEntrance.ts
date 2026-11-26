import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';
import { useExperience } from '../state/experiencia';
import { Sequence } from './secuencia';

export type Query = (selector: string) => Element[];

/**
 * Entrada coreografiada de una escena.
 * · Exploración: se arma en pausa y se reproduce una vez cuando la escena entra en pantalla.
 * · Exposición: se reproduce al montar la escena y otra vez con «Repetir animación».
 * · Movimiento reducido: sin coreografía (en exposición, solo un fundido mínimo).
 */
export function useEntrance(
  scopeRef: RefObject<HTMLElement | null>,
  build: (q: Query, seq: Sequence) => void,
  deps: readonly unknown[] = [],
): void {
  const { mode, reduced, replayToken } = useExperience();
  const replayKey = mode === 'present' ? replayToken : 0;

  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    if (reduced) {
      if (mode !== 'present' || typeof scope.animate !== 'function') return;
      const fade = scope.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: 'linear', fill: 'backwards' });
      return () => fade.cancel();
    }

    const seq = new Sequence();
    const q: Query = (selector) => Array.from(scope.querySelectorAll(selector));
    try {
      build(q, seq);
    } catch (error) {
      // Si la coreografía falla, el contenido se queda visible.
      seq.cancel();
      console.error('[IGE] Animación de entrada omitida:', error);
      return;
    }

    if (mode === 'present') {
      seq.play();
      return () => seq.cancel();
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          seq.play();
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -18% 0px', threshold: 0 },
    );
    io.observe(scope);
    return () => {
      io.disconnect();
      seq.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, reduced, replayKey, ...deps]);
}
