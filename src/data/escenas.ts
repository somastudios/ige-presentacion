// Orden, número y tono de cada escena. Ambos modos (exploración y exposición) leen de aquí.
export type SceneId =
  | 'inicio'
  | 'proyectos'
  | 'que-hace'
  | 'decisiones'
  | 'habilidades'
  | 'reto'
  | 'donde'
  | 'tecnologia'
  | 'empezar'
  | 'cierre';

/** dark = carbón · deep = verde profundo · emerald = esmeralda · light = blanco cálido */
export type Tone = 'dark' | 'deep' | 'emerald' | 'light';

export interface SceneMeta {
  id: SceneId;
  number: string;
  label: string;
  tone: Tone;
}

export const SCENES: readonly SceneMeta[] = [
  { id: 'inicio', number: '01', label: 'La pregunta que atrapa', tone: 'dark' },
  { id: 'proyectos', number: '02', label: 'Todo empieza con algo que te importa', tone: 'light' },
  { id: 'que-hace', number: '03', label: 'Qué hace un IGE', tone: 'deep' },
  { id: 'decisiones', number: '04', label: 'Una idea necesita decisiones', tone: 'light' },
  { id: 'habilidades', number: '05', label: 'Habilidades que desarrollas', tone: 'dark' },
  { id: 'reto', number: '06', label: 'Reto: tú tomas la decisión', tone: 'light' },
  { id: 'donde', number: '07', label: 'Dónde puedes aportar', tone: 'emerald' },
  { id: 'tecnologia', number: '08', label: 'Tecnología con propósito', tone: 'light' },
  { id: 'empezar', number: '09', label: 'Podrías empezar por aquí', tone: 'dark' },
  { id: 'cierre', number: '10', label: 'Tu idea merece un siguiente paso', tone: 'deep' },
];

export const SCENE_COUNT = SCENES.length;

export function sceneIndex(id: SceneId): number {
  return SCENES.findIndex((s) => s.id === id);
}

export function clampIndex(value: unknown): number {
  const n = typeof value === 'number' && Number.isInteger(value) ? value : 0;
  return Math.min(SCENE_COUNT - 1, Math.max(0, n));
}
