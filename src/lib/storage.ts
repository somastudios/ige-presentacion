// Guardado local tolerante a fallos: algunos navegadores o modos privados bloquean el almacenamiento.
const PREFIX = 'ige.v1.';

type Area = 'local' | 'session';

function store(area: Area): Storage | null {
  try {
    return area === 'local' ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

export function readStored<T>(area: Area, key: string, fallback: T, validate: (value: unknown) => value is T): T {
  try {
    const raw = store(area)?.getItem(PREFIX + key);
    if (raw == null) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return validate(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function writeStored(area: Area, key: string, value: unknown): void {
  try {
    if (value === undefined) store(area)?.removeItem(PREFIX + key);
    else store(area)?.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* sin almacenamiento: la experiencia sigue funcionando */
  }
}

export function removeStored(area: Area, key: string): void {
  try {
    store(area)?.removeItem(PREFIX + key);
  } catch {
    /* nada que hacer */
  }
}
