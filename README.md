# IGE — De una idea a una empresa

Experiencia interactiva para presentar **Ingeniería en Gestión Empresarial** del **TecNM Campus Ciudad Guzmán** a estudiantes de secundaria y preparatoria.

> Las ideas empiezan contigo. Hacerlas funcionar se aprende.

Son diez escenas para un recorrido de 8 a 10 minutos y se pueden usar de dos formas:

- **Exploración:** desplazamiento natural con índice de capítulos e indicador de avance. Funciona en computadora, tablet y celular.
- **Exposición:** una escena a la vez para proyectar, con flechas, Av Pág / Re Pág, espacio, índice, pantalla completa y botón para repetir la animación. No avanza sola.

## Presentar sin instalar nada

Dentro de `dist/` está **`IGE-presentacion.html`**: un solo archivo con todo incluido (código, estilos, tipografías e ilustraciones).

1. Cópialo a una USB o a la computadora del aula.
2. Ábrelo con doble clic en Chrome o Edge.
3. Pulsa **Modo exposición** y luego **Pantalla completa**.

No necesita internet. Solo «Conocer la carrera» y el QR llevan a la página oficial.

## Instalar, ejecutar y compilar

Se necesita Node.js 20 o más reciente.

```bash
npm install         # instala dependencias
npm run dev         # desarrollo con recarga: http://localhost:5173
npm run build       # genera dist/index.html y dist/IGE-presentacion.html
npm run preview     # sirve dist/ en http://localhost:4173
npm test            # pruebas del simulador (fórmulas y estado inicial)
npm run typecheck   # verificación de tipos con TypeScript
npm run check       # tipos + pruebas + build
```

`dist/` también se puede subir tal cual a cualquier hosting estático: las rutas son relativas.

## Atajos del modo exposición

| Tecla | Acción |
|---|---|
| → · Av Pág | Siguiente escena |
| ← · Re Pág | Escena anterior |
| Espacio | Siguiente escena, solo si el foco no está en un botón o control |
| Inicio · Fin | Primera · última escena |
| Esc | Sale de pantalla completa |

Los atajos respetan los controles: en el deslizador del precio, las flechas cambian el precio; un botón enfocado se activa con Espacio o Enter. Con el índice abierto, las flechas no cambian de escena.

## Antes de cada grupo

- En la última escena, **Repetir recorrido** borra las elecciones del público (proyecto, frases y precio del reto) y vuelve al inicio.
- **Reducir movimiento** (barra o cabecera) deja transiciones mínimas. También se activa solo si el sistema operativo lo pide.
- Si recargas, la experiencia vuelve a la misma escena y al mismo modo durante la sesión.
- Las notas para hablar están en [`docs/NOTAS-EXPOSITOR.md`](docs/NOTAS-EXPOSITOR.md).

## Editar contenido

| Qué | Dónde |
|---|---|
| Textos de todas las escenas, ejemplos por proyecto, habilidades, áreas e intereses | `src/data/contenido.ts` |
| Orden, número y tono (claro u oscuro) de las escenas | `src/data/escenas.ts` |
| Supuestos y fórmulas del simulador | `src/lib/simulador.ts` (con pruebas en `tests/`) |
| Cambiar una ilustración por una foto con licencia | `src/data/media.ts` |
| QR (si cambia la URL oficial) | `python3 scripts/generar-qr.py` |

## Estructura

```
src/
  data/        contenido, escenas, QR y fotos opcionales
  lib/         simulador, formato de moneda, teclado, almacenamiento local
  motion/      capa de animación (WAAPI): secuencias, entradas, titulares por líneas, FLIP, contadores
  state/       estado compartido de ambos modos (escena, proyecto, precio, intereses, movimiento)
  components/  objeto de seis módulos, marco de escena, índice, iconos e ilustraciones SVG
  scenes/      S01…S10
  views/       Explorar.tsx y Exponer.tsx
  styles/      tokens, piezas con volumen (adaptadas de ui-soma), marco y escenas
scripts/       build, dev, preview y generar-qr
docs/          notas del expositor, recursos y licencias, verificación
```

## Decisiones técnicas

El brief pedía Vite, GSAP (con @gsap/react, ScrollTrigger, SplitText y Flip) y lucide-react. El entorno donde se construyó no tenía internet para instalar paquetes, así que se resolvió con lo que había instalado:

- **esbuild** en lugar de Vite, con scripts propios en `scripts/` para desarrollo, build, preview y archivo único.
- **Web Animations API** en lugar de GSAP: `src/motion/` replica lo necesario.
  - Secuencias en pausa con «fill: backwards»: si una animación falla, el contenido queda visible.
  - Entradas ligadas al scroll con IntersectionObserver.
  - Titulares por líneas con máscara y texto accesible.
  - FLIP para las decisiones.
  - Conteo de cifras que no retrasa el cálculo.
  - Bucles que se pausan fuera de pantalla.
  Las escenas solo llaman a `useEntrance`, así que la capa se puede migrar a GSAP sin tocarlas.
- **Lucide** a través de `react-icons/lu`: son los mismos iconos.

Más detalle y los resultados de las pruebas en [`docs/VERIFICACION.md`](docs/VERIFICACION.md). Fuentes, licencias e información institucional en [`docs/RECURSOS-Y-LICENCIAS.md`](docs/RECURSOS-Y-LICENCIAS.md).
