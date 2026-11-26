// Todo el texto de la experiencia vive aquí para editarlo sin tocar componentes.
// Distinción importante:
//  · INSTITUCIONAL: resumido en palabras propias de la página oficial del TecNM Campus Ciudad Guzmán.
//  · EJEMPLO: situaciones inventadas para explicar.
//  · SIMULACIÓN: cifras didácticas con supuestos simplificados.

export const OFFICIAL_URL = 'https://www.cdguzman.tecnm.mx/ingenieria-en-gestion-empresarial/';
export const OFFICIAL_URL_LABEL = 'cdguzman.tecnm.mx/ingenieria-en-gestion-empresarial';
export const INSTITUTION = 'TecNM Campus Ciudad Guzmán';
export const CAREER = 'Ingeniería en Gestión Empresarial';
export const CONSULTED = '26 de noviembre de 2026';
export const SOURCE_NOTE = `Fuente: página oficial de IGE del ${INSTITUTION}, consultada el ${CONSULTED}.`;

/* ---------- Proyectos (escena 2) y personalización ---------- */

export type ProjectId = 'ropa' | 'cafe' | 'evento' | 'familiar';

export interface Project {
  id: ProjectId;
  letter: string;
  name: string;
  hint: string;
  /** Para frases: «para tu cafetería». */
  mine: string;
  /** Centro del diagrama de la escena 3. */
  hub: string;
}

export const PROJECTS: readonly Project[] = [
  { id: 'ropa', letter: 'A', name: 'Una marca de ropa', hint: 'Diseñas, produces y vendes', mine: 'tu marca de ropa', hub: 'Tu marca' },
  { id: 'cafe', letter: 'B', name: 'Una cafetería', hint: 'Preparas, atiendes y cobras', mine: 'tu cafetería', hub: 'Tu cafetería' },
  { id: 'evento', letter: 'C', name: 'Un torneo o evento', hint: 'Organizas, coordinas y comunicas', mine: 'tu torneo', hub: 'Tu torneo' },
  { id: 'familiar', letter: 'D', name: 'Un negocio familiar', hint: 'Lo ayudas a crecer', mine: 'el negocio de tu familia', hub: 'Tu negocio' },
];

/** Si nadie ha elegido, los ejemplos usan la marca de ropa (y se dice en pantalla). */
export const DEFAULT_PROJECT: ProjectId = 'ropa';

export function isProjectId(value: unknown): value is ProjectId {
  return PROJECTS.some((p) => p.id === value);
}

export function getProject(id: ProjectId | null): Project {
  return PROJECTS.find((p) => p.id === (id ?? DEFAULT_PROJECT)) ?? PROJECTS[0]!;
}

type PerProject = Record<ProjectId, string>;

/* ---------- Escena 1 ---------- */

export const HERO = {
  kicker: 'IGE — De una idea a una empresa',
  title: ['¿Y si tu próxima', 'gran idea', 'empieza aquí?'],
  subtitle: CAREER,
  support: 'Aprende a convertir ideas, personas y recursos en proyectos que funcionan.',
  idea: ['Las ideas empiezan contigo.', 'Hacerlas funcionar se aprende.'],
  start: 'Comenzar recorrido',
  present: 'Modo exposición',
  fullscreen: 'Pantalla completa',
};

/* ---------- Escena 2 ---------- */

export const PROJECTS_SCENE = {
  title: ['Si pudieras empezar uno,', '¿cuál elegirías?'],
  lead: 'Elige un proyecto. Lo usamos como ejemplo en el resto del recorrido.',
  legend: 'Elige un proyecto',
  chosen: 'Elegido',
  question: '¿Cómo lo harías funcionar?',
  questionHint: 'Vamos a verlo pieza por pieza.',
  empty: 'Toca una opción para elegir.',
};

/* ---------- Escena 3 ---------- */

export type ModuleId = 'estrategia' | 'finanzas' | 'clientes' | 'equipo' | 'operaciones' | 'innovacion';

export interface BusinessModule {
  id: ModuleId;
  name: string;
  question: string;
  icon: 'compass' | 'coins' | 'heart' | 'users' | 'package' | 'bulb';
  examples: PerProject;
}

// «Equipo» unifica «personas» (portada) y «Equipo» (escena 3): así no se confunde con «Clientes».
export const MODULES: readonly BusinessModule[] = [
  {
    id: 'estrategia',
    name: 'Estrategia',
    question: '¿Hacia dónde vamos?',
    icon: 'compass',
    examples: {
      ropa: 'Elegir si empiezas con sudaderas para tu prepa o para toda la ciudad.',
      cafe: 'Decidir si tu fuerte será el café para llevar o un lugar para quedarse.',
      evento: 'Definir qué tipo de torneo quieres hacer y para quién.',
      familiar: 'Decidir qué productos impulsar y cuáles dejar de surtir.',
    },
  },
  {
    id: 'finanzas',
    name: 'Finanzas',
    question: '¿Alcanzan los recursos?',
    icon: 'coins',
    examples: {
      ropa: 'Calcular cuánto cuesta cada sudadera antes de ponerle precio.',
      cafe: 'Saber cuánto te cuesta cada bebida y cuánto necesitas vender al día.',
      evento: 'Armar el presupuesto: sede, arbitraje, premios e inscripciones.',
      familiar: 'Separar el dinero del negocio del dinero de la casa.',
    },
  },
  {
    id: 'clientes',
    name: 'Clientes',
    question: '¿Qué necesitan las personas?',
    icon: 'heart',
    examples: {
      ropa: 'Preguntar qué tallas, colores y diseños sí comprarían.',
      cafe: 'Observar a qué hora llega más gente y qué pide.',
      evento: 'Preguntar a los equipos qué horario y formato les funciona.',
      familiar: 'Escuchar qué buscan los clientes y no encuentran.',
    },
  },
  {
    id: 'equipo',
    name: 'Equipo',
    question: '¿Cómo colaboramos?',
    icon: 'users',
    examples: {
      ropa: 'Repartir diseño, ventas y entregas sin que una sola persona cargue con todo.',
      cafe: 'Organizar turnos para que la barra nunca se quede sola.',
      evento: 'Asignar quién registra, quién arbitra y quién comunica.',
      familiar: 'Ponerse de acuerdo en la familia sobre quién hace qué.',
    },
  },
  {
    id: 'operaciones',
    name: 'Operaciones',
    question: '¿Cómo entregamos bien?',
    icon: 'package',
    examples: {
      ropa: 'Acordar tiempos con el taller para entregar cuando prometiste.',
      cafe: 'Acomodar la barra para preparar más rápido y sin errores.',
      evento: 'Planear el calendario para que los partidos no se encimen.',
      familiar: 'Llevar un control para no quedarse sin lo que más se vende.',
    },
  },
  {
    id: 'innovacion',
    name: 'Innovación',
    question: '¿Qué podemos mejorar?',
    icon: 'bulb',
    examples: {
      ropa: 'Probar un diseño nuevo con un lote pequeño antes de producir más.',
      cafe: 'Probar una bebida de temporada y medir si se vende.',
      evento: 'Cambiar las listas en papel por un registro en línea.',
      familiar: 'Empezar a recibir pedidos por mensaje o con pago digital.',
    },
  },
];

export const WHAT_SCENE = {
  title: ['Conecta las piezas', 'de una empresa'],
  body: 'Un IGE combina gestión, análisis y tecnología para organizar recursos, mejorar procesos y sacar adelante proyectos, pensando en las personas y el entorno.',
  instruction: 'Toca una pieza para ver qué pregunta responde.',
  exampleWith: 'Ejemplo con',
  officialTitle: 'Lo que plantea el TecNM',
  official:
    'El objetivo de la carrera es formar profesionales que gestionen empresas, innoven procesos y diseñen estrategias de negocio, aprovechando bien los recursos, con ética y responsabilidad social.',
};

/* ---------- Escena 4 ---------- */

export type PhaseId = 'entender' | 'proponer' | 'organizar' | 'probar' | 'mejorar';

export const PHASES: readonly { id: PhaseId; number: string; name: string; detail: string }[] = [
  { id: 'entender', number: '1', name: 'Entender', detail: 'una necesidad' },
  { id: 'proponer', number: '2', name: 'Proponer', detail: 'una solución' },
  { id: 'organizar', number: '3', name: 'Organizar', detail: 'los recursos' },
  { id: 'probar', number: '4', name: 'Probar', detail: 'en pequeño' },
  { id: 'mejorar', number: '5', name: 'Mejorar', detail: 'con lo que aprendes' },
];

export interface Decision {
  phase: PhaseId;
  text: string;
}

export const DECISIONS: Record<ProjectId, readonly Decision[]> = {
  ropa: [
    { phase: 'entender', text: 'Decidir a quién le vas a vender' },
    { phase: 'proponer', text: 'Elegir qué prendas lanzar primero' },
    { phase: 'organizar', text: 'Calcular cuánto cuesta cada prenda' },
    { phase: 'organizar', text: 'Elegir proveedores y taller' },
    { phase: 'probar', text: 'Coordinar las primeras entregas' },
    { phase: 'mejorar', text: 'Escuchar a tus clientes y ajustar' },
  ],
  cafe: [
    { phase: 'entender', text: 'Observar qué buscan tus clientes en la mañana' },
    { phase: 'proponer', text: 'Armar un menú corto' },
    { phase: 'organizar', text: 'Calcular el costo de cada bebida' },
    { phase: 'organizar', text: 'Acordar turnos con tu equipo' },
    { phase: 'probar', text: 'Abrir una semana de prueba' },
    { phase: 'mejorar', text: 'Revisar qué se vendió y ajustar el menú' },
  ],
  evento: [
    { phase: 'entender', text: 'Preguntar qué torneo quieren los equipos' },
    { phase: 'proponer', text: 'Definir formato, sede y fecha' },
    { phase: 'organizar', text: 'Hacer el presupuesto y buscar patrocinios' },
    { phase: 'organizar', text: 'Repartir registro, arbitraje y difusión' },
    { phase: 'probar', text: 'Probar el registro con pocos equipos' },
    { phase: 'mejorar', text: 'Pedir opiniones al terminar' },
  ],
  familiar: [
    { phase: 'entender', text: 'Revisar qué productos se venden más' },
    { phase: 'proponer', text: 'Proponer pedidos por mensaje' },
    { phase: 'organizar', text: 'Llevar un control del inventario' },
    { phase: 'organizar', text: 'Separar las cuentas del negocio y de la casa' },
    { phase: 'probar', text: 'Probar el cambio durante un mes' },
    { phase: 'mejorar', text: 'Comparar resultados y decidir en familia' },
  ],
};

export const DECISIONS_SCENE = {
  title: ['Tener una idea', 'es el comienzo'],
  body: 'Para que funcione, cada decisión tiene que encontrar su lugar: entender, proponer, organizar, probar y mejorar.',
  organize: 'Ordenar las decisiones',
  scatter: 'Ver el desorden otra vez',
  scatteredCaption: 'Así se ven las decisiones al principio: todas a la vez y sin orden.',
  organizedCaption: 'Una decisión lleva a la otra. Y lo que aprendes al final te regresa al inicio.',
  loop: 'Lo que aprendes te regresa al inicio',
};

/* ---------- Escena 5 ---------- */

export type SkillId = 'analisis' | 'finanzas' | 'mercadotecnia' | 'liderazgo' | 'operaciones' | 'proyectos';

export interface Skill {
  id: SkillId;
  number: string;
  name: string;
  short: string;
  examples: PerProject;
  /** Materias de la retícula 2026 publicada en la página oficial (verificadas). */
  subjects: readonly string[];
}

export const SKILLS: readonly Skill[] = [
  {
    id: 'analisis',
    number: '01',
    name: 'Análisis',
    short: 'Comparar datos y detectar problemas.',
    examples: {
      ropa: 'Comparar qué tallas se agotan y cuáles se quedan en la caja.',
      cafe: 'Ver qué bebidas se venden más en cada horario.',
      evento: 'Revisar en qué paso del registro se atoran los equipos.',
      familiar: 'Detectar qué productos casi no se mueven.',
    },
    subjects: ['Probabilidad y Estadística Descriptiva', 'Investigación de Operaciones'],
  },
  {
    id: 'finanzas',
    number: '02',
    name: 'Finanzas',
    short: 'Distinguir ingresos, costos y utilidad.',
    examples: {
      ropa: 'Saber cuánto te queda de verdad por cada sudadera vendida.',
      cafe: 'Distinguir cuánto entra en caja y cuánto es ganancia.',
      evento: 'Calcular si las inscripciones cubren premios y sede.',
      familiar: 'Saber si el negocio gana o solo mueve dinero.',
    },
    subjects: ['Costos Empresariales', 'Finanzas en las Organizaciones'],
  },
  {
    id: 'mercadotecnia',
    number: '03',
    name: 'Mercadotecnia',
    short: 'Entender al cliente y comunicar valor.',
    examples: {
      ropa: 'Explicar por qué tu diseño vale lo que cuesta.',
      cafe: 'Contar qué hace especial a tu café.',
      evento: 'Lograr que más equipos se inscriban.',
      familiar: 'Darle a la tienda una forma clara de presentarse.',
    },
    subjects: ['Mercadotecnia', 'Mercadotecnia Electrónica'],
  },
  {
    id: 'liderazgo',
    number: '04',
    name: 'Liderazgo',
    short: 'Coordinar acuerdos y responsabilidades.',
    examples: {
      ropa: 'Acordar quién diseña, quién vende y quién entrega.',
      cafe: 'Organizar al equipo para las horas pico.',
      evento: 'Coordinar a los voluntarios el día del torneo.',
      familiar: 'Llegar a acuerdos en familia, con tareas claras.',
    },
    subjects: ['Habilidades Directivas I y II', 'Gestión del Capital Humano'],
  },
  {
    id: 'operaciones',
    number: '05',
    name: 'Operaciones',
    short: 'Reducir errores y organizar entregas.',
    examples: {
      ropa: 'Que cada pedido llegue en la talla correcta.',
      cafe: 'Preparar más rápido sin equivocarte de orden.',
      evento: 'Que cada partido empiece a tiempo.',
      familiar: 'Surtir a tiempo lo que más se vende.',
    },
    subjects: ['Gestión de la Producción I y II', 'Cadena de Suministros'],
  },
  {
    id: 'proyectos',
    number: '06',
    name: 'Proyectos e innovación',
    short: 'Probar soluciones y evaluar resultados.',
    examples: {
      ropa: 'Lanzar un lote corto y medir la respuesta.',
      cafe: 'Probar un combo una semana y comparar.',
      evento: 'Probar un formato nuevo y pedir opiniones.',
      familiar: 'Probar las ventas por mensaje y ver si funcionan.',
    },
    subjects: ['El Emprendedor y la Innovación', 'Plan de Negocios'],
  },
];

export const SKILLS_SCENE = {
  title: ['Aprendes a decidir', 'con más herramientas'],
  note: 'Son habilidades que trabaja la carrera, explicadas con ejemplos. No es la lista de materias.',
  listLabel: 'Elige una habilidad',
  exampleIn: 'En',
  subjectsLabel: 'En la retícula 2026 del campus hay materias como',
};

/* ---------- Escena 6 ---------- */

export const CHALLENGE = {
  kicker: 'Reto · Tú tomas la decisión',
  title: ['Tu cafetería abre hoy. ¿Qué precio eliges?'],
  priceLabel: 'Precio por bebida',
  sliderLabel: 'Precio por bebida en pesos',
  less: 'Bajar $5',
  more: 'Subir $5',
  sales: 'Bebidas vendidas',
  salesOf: 'de 90 que puedes preparar',
  revenue: 'Ingresos',
  result: 'Resultado del día',
  profit: 'Utilidad',
  loss: 'Pérdida',
  even: 'Sin ganar ni perder',
  whereTitle: '¿A dónde va el dinero?',
  variable: 'Costo de las bebidas',
  fixed: 'Costos fijos',
  chartTitle: 'Cómo cambia el día según el precio',
  chartSales: 'Bebidas vendidas',
  chartResult: 'Resultado del día (MXN)',
  capacityTag: 'capacidad: 90',
  assumptions: 'Supuestos del ejercicio',
  disclaimer: 'Simulación educativa con supuestos simplificados.',
  disclaimerMore: 'La relación entre precio y demanda es inventada para el ejercicio; no es una predicción de un negocio real.',
  question: '¿Vender más significa ganar más?',
  reveal: 'Ver respuesta',
  hide: 'Ocultar',
  answer: 'También cuentan el precio, los costos y la capacidad.',
  reset: 'Reiniciar reto',
};

/* ---------- Escena 7 ---------- */

export const AREAS: readonly { name: string; task: string; icon: 'store' | 'rocket' | 'search' | 'chart' | 'factory' | 'landmark' }[] = [
  { name: 'Empresas y negocios familiares', task: 'Ordenar procesos para que un negocio que ya existe pueda crecer.', icon: 'store' },
  { name: 'Emprendimientos', task: 'Convertir una idea en un plan que se pueda probar.', icon: 'rocket' },
  { name: 'Consultoría y mejora de procesos', task: 'Encontrar por qué se retrasan las entregas.', icon: 'search' },
  { name: 'Finanzas, mercadotecnia y capital humano', task: 'Revisar costos, entender a los clientes o ayudar a que un equipo crezca.', icon: 'chart' },
  { name: 'Producción, operaciones y proyectos', task: 'Organizar el presupuesto y los tiempos de un proyecto.', icon: 'factory' },
  { name: 'Organizaciones públicas y sociales', task: 'Coordinar un programa que ayude a tu comunidad.', icon: 'landmark' },
];

export const AREAS_SCENE = {
  title: ['Tu trabajo puede tomar', 'muchas formas'],
  note: 'Son áreas donde puedes desarrollarte. Tu camino depende de tu experiencia, de tus intereses y de lo que sigas aprendiendo.',
  officialTitle: 'Campo de desarrollo según el TecNM',
  official:
    'La página oficial menciona áreas como producción, finanzas, recursos humanos, mercadotecnia y auditoría; asesoría y consultoría; administración de organizaciones públicas o privadas; investigación de mercados; organización de pequeñas y medianas empresas, e investigación y docencia.',
};

/* ---------- Escena 8 ---------- */

export const TECH_SCENE = {
  title: ['Usa la tecnología para resolver algo real'],
  lead: 'La herramienta importa menos que el problema que resuelve.',
  groupLabel: 'Comparar antes y después',
  before: 'Antes',
  after: 'Después',
  items: [
    { id: 'pedidos', name: 'Pedidos', before: 'Pedidos regados entre mensajes, notas y memoria.', after: 'Un registro con cliente, pedido, fecha y estado.' },
    { id: 'inventario', name: 'Inventario', before: 'Nadie sabe bien qué queda en la bodega.', after: 'Información a la mano para pedir a tiempo.' },
    { id: 'decisiones', name: 'Decisiones', before: 'Decidir por corazonada.', after: 'Comparar datos antes de decidir.' },
  ],
  note: 'La automatización y la IA ayudan a ordenar y comparar, pero alguien tiene que revisar los datos y decidir con criterio.',
  simulated: 'Datos simulados',
  subjects: 'En la retícula hay materias como Software de Aplicación Ejecutivo y Consultoría y Analítica de Negocios.',
} as const;

/* ---------- Escena 9 ---------- */

export type InterestId = 'negocios' | 'ideas' | 'personas' | 'comunidad';

export const INTERESTS: readonly { id: InterestId; text: string; line: string; skills: readonly string[] }[] = [
  {
    id: 'negocios',
    text: 'Te da curiosidad cómo funcionan los negocios',
    line: 'Esa curiosidad se vuelve análisis: entender por qué un negocio funciona y qué lo frena.',
    skills: ['Análisis', 'Estrategia'],
  },
  {
    id: 'ideas',
    text: 'Te gusta proponer ideas y hacer que avancen',
    line: 'Proponer y empujar ideas es el corazón de un proyecto: se prueban, se miden y se mejoran.',
    skills: ['Innovación', 'Proyectos'],
  },
  {
    id: 'personas',
    text: 'Quieres aprender a trabajar con personas y números',
    line: 'Personas y números van juntos: coordinar a un equipo y cuidar que las cuentas salgan.',
    skills: ['Liderazgo', 'Finanzas'],
  },
  {
    id: 'comunidad',
    text: 'Te interesa mejorar algo en tu comunidad',
    line: 'Mejorar tu comunidad también es gestión: organizar recursos y procesos para que algo funcione mejor.',
    skills: ['Operaciones', 'Organizaciones sociales'],
  },
];

export function isInterestId(value: unknown): value is InterestId {
  return INTERESTS.some((i) => i.id === value);
}

export const START_SCENE = {
  title: ['No necesitas tener', 'todas las respuestas'],
  note: 'Elige una o varias frases. No es un examen: es para explorar lo que te llama la atención.',
  groupLabel: 'Frases que te describen',
  empty: 'Cuando elijas, te contamos con qué parte de la carrera se conecta.',
  intros: ['Buen punto de partida.', 'Dos pistas que se conectan.', 'Tres pistas: ya se ve un camino.', 'Te llaman todas, y eso también cuenta.'],
  closing: 'No necesitas tenerlo claro hoy: estas habilidades se aprenden y se practican.',
  skillsLabel: 'Se conecta con',
};

/* ---------- Escena 10 ---------- */

export const CLOSING = {
  title: ['Tu idea merece', 'un siguiente paso'],
  words: ['Pregunta.', 'Explora.', 'Construye.'],
  signature: CAREER,
  learnMore: 'Conocer la carrera',
  backToChallenge: 'Volver al reto',
  restart: 'Repetir recorrido',
  qrCaption: 'Escanea para ver la página oficial de la carrera',
  newTab: '(se abre en otra pestaña)',
};
