import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { SCENE_COUNT, clampIndex } from '../data/escenas';
import { isInterestId, isProjectId } from '../data/contenido';
import type { InterestId, ProjectId } from '../data/contenido';
import { SIM, clampPrice } from '../lib/simulador';
import { readStored, removeStored, writeStored } from '../lib/storage';

export type Mode = 'explore' | 'present';
type MotionPref = 'full' | 'reduced';
type Navigator = (index: number) => void;

interface ExperienceValue {
  mode: Mode;
  setMode: (mode: Mode) => void;
  /** Escena activa: la visible al desplazarse (exploración) o la proyectada (exposición). */
  index: number;
  setIndex: (index: number) => void;
  goTo: (index: number) => void;
  next: () => void;
  prev: () => void;
  setNavigator: (navigator: Navigator) => void;
  reduced: boolean;
  setReduced: (reduced: boolean) => void;
  project: ProjectId | null;
  setProject: (project: ProjectId) => void;
  interests: readonly InterestId[];
  toggleInterest: (id: InterestId) => void;
  price: number;
  setPrice: (price: number) => void;
  answerShown: boolean;
  setAnswerShown: (shown: boolean) => void;
  resetChallenge: () => void;
  resetJourney: () => void;
  replayToken: number;
  replay: () => void;
}

const ExperienceContext = createContext<ExperienceValue | null>(null);

const isMode = (v: unknown): v is Mode => v === 'explore' || v === 'present';
const isMotionPref = (v: unknown): v is MotionPref | null => v === 'full' || v === 'reduced' || v === null;
const isIndex = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < SCENE_COUNT;
const isProjectOrNull = (v: unknown): v is ProjectId | null => v === null || isProjectId(v);
const isInterestList = (v: unknown): v is InterestId[] => Array.isArray(v) && v.every(isInterestId);
const isNumber = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

function systemPrefersReduced(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<Mode>(() => readStored('session', 'mode', 'explore', isMode));
  const [index, setIndexState] = useState<number>(() => readStored('session', 'scene', 0, isIndex));
  const [systemReduced, setSystemReduced] = useState<boolean>(systemPrefersReduced);
  const [motionPref, setMotionPref] = useState<MotionPref | null>(() => readStored('local', 'motion', null, isMotionPref));
  const [project, setProjectState] = useState<ProjectId | null>(() => readStored('local', 'project', null, isProjectOrNull));
  const [interests, setInterests] = useState<readonly InterestId[]>(() => readStored('local', 'interests', [], isInterestList));
  const [price, setPriceState] = useState<number>(() => clampPrice(readStored('local', 'price', SIM.initialPrice, isNumber)));
  const [answerShown, setAnswerShown] = useState(false);
  const [replayToken, setReplayToken] = useState(0);
  const navigatorRef = useRef<Navigator>(() => undefined);
  const indexRef = useRef(index);
  indexRef.current = index;

  const reduced = motionPref ? motionPref === 'reduced' : systemReduced;

  // Seguir la preferencia del sistema mientras la persona no elija otra cosa.
  useEffect(() => {
    let media: MediaQueryList;
    try {
      media = window.matchMedia('(prefers-reduced-motion: reduce)');
    } catch {
      return;
    }
    const onChange = () => setSystemReduced(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? 'reduced' : 'full';
  }, [reduced]);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    writeStored('session', 'mode', mode);
  }, [mode]);

  useEffect(() => writeStored('session', 'scene', index), [index]);
  useEffect(() => writeStored('local', 'project', project), [project]);
  useEffect(() => writeStored('local', 'interests', interests), [interests]);
  useEffect(() => writeStored('local', 'price', price), [price]);

  const setIndex = useCallback((i: number) => setIndexState(clampIndex(i)), []);
  const goTo = useCallback((i: number) => navigatorRef.current(clampIndex(i)), []);
  const next = useCallback(() => navigatorRef.current(clampIndex(indexRef.current + 1)), []);
  const prev = useCallback(() => navigatorRef.current(clampIndex(indexRef.current - 1)), []);
  const setNavigator = useCallback((nav: Navigator) => {
    navigatorRef.current = nav;
  }, []);

  const setReduced = useCallback((value: boolean) => {
    const pref: MotionPref = value ? 'reduced' : 'full';
    setMotionPref(pref);
    writeStored('local', 'motion', pref);
  }, []);

  const setProject = useCallback((p: ProjectId) => setProjectState(p), []);
  const toggleInterest = useCallback((id: InterestId) => {
    setInterests((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  }, []);
  const setPrice = useCallback((p: number) => setPriceState(clampPrice(p)), []);

  const resetChallenge = useCallback(() => {
    setPriceState(SIM.initialPrice);
    setAnswerShown(false);
  }, []);

  /** Deja todo listo para el siguiente grupo: borra elecciones del público, no las preferencias. */
  const resetJourney = useCallback(() => {
    setProjectState(null);
    setInterests([]);
    setPriceState(SIM.initialPrice);
    setAnswerShown(false);
    removeStored('local', 'project');
    removeStored('local', 'interests');
    removeStored('local', 'price');
  }, []);

  const replay = useCallback(() => setReplayToken((t) => t + 1), []);

  const value = useMemo<ExperienceValue>(
    () => ({
      mode,
      setMode: setModeState,
      index,
      setIndex,
      goTo,
      next,
      prev,
      setNavigator,
      reduced,
      setReduced,
      project,
      setProject,
      interests,
      toggleInterest,
      price,
      setPrice,
      answerShown,
      setAnswerShown,
      resetChallenge,
      resetJourney,
      replayToken,
      replay,
    }),
    [mode, index, setIndex, goTo, next, prev, setNavigator, reduced, setReduced, project, setProject, interests, toggleInterest, price, setPrice, answerShown, resetChallenge, resetJourney, replayToken, replay],
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

export function useExperience(): ExperienceValue {
  const value = useContext(ExperienceContext);
  if (!value) throw new Error('useExperience debe usarse dentro de <ExperienceProvider>.');
  return value;
}
