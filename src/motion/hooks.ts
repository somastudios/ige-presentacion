import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

/** Indica si el elemento está en pantalla (para pausar bucles ambientales). */
export function useInView<T extends Element>(ref: RefObject<T | null>, rootMargin = '0px'): boolean {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

/**
 * Cifra que cambia con un conteo breve. El estado real ya cambió: esto solo es la pintura del número.
 * El elemento debe renderizarse vacío; este hook es dueño de su texto.
 */
export function useCountUp(
  ref: RefObject<HTMLElement | null>,
  value: number,
  format: (n: number) => string,
  { duration = 380, enabled = true }: { duration?: number; enabled?: boolean } = {},
): void {
  const shown = useRef<number | null>(null);
  const formatRef = useRef(format);
  formatRef.current = format;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const start = shown.current;
    if (!enabled || start === null || start === value) {
      el.textContent = formatRef.current(value);
      shown.current = value;
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = start + (value - start) * eased;
      shown.current = v;
      el.textContent = formatRef.current(p < 1 ? Math.round(v) : value);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      // Si se interrumpe, el número no se queda a medias.
      if (shown.current !== null && el.isConnected) el.textContent = formatRef.current(Math.round(shown.current));
    };
  }, [ref, value, enabled, duration]);
}

