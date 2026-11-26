import type { ComponentType } from 'react';
import { SceneInicio } from './S01Inicio';
import { SceneProyectos } from './S02Proyectos';
import { SceneQueHace } from './S03QueHace';
import { SceneDecisiones } from './S04Decisiones';
import { SceneHabilidades } from './S05Habilidades';
import { SceneReto } from './S06Reto';
import { SceneDonde } from './S07Donde';
import { SceneTecnologia } from './S08Tecnologia';
import { SceneEmpezar } from './S09Empezar';
import { SceneCierre } from './S10Cierre';

/** Mismo orden que SCENES (src/data/escenas.ts). */
export const SCENE_COMPONENTS: readonly ComponentType<object>[] = [
  SceneInicio,
  SceneProyectos,
  SceneQueHace,
  SceneDecisiones,
  SceneHabilidades,
  SceneReto,
  SceneDonde,
  SceneTecnologia,
  SceneEmpezar,
  SceneCierre,
];
