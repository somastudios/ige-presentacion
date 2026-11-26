# Verificación

Revisión hecha el 26 de noviembre de 2026 con Node 22, TypeScript 6.0.3, esbuild 0.28.2 y Chromium (Playwright 1.63).

## Lo que se comprobó

| Comprobación | Resultado |
|---|---|
| Tipos (`tsc`, modo estricto) | 0 errores. Ver la limitación 2. |
| Pruebas del simulador (`npm test`) | 8 de 8. Estado inicial de $40: 80 bebidas, $3,200 de ingresos y +$1,340 de resultado. También: fórmulas para los 13 precios, redondeo de la demanda (102.5 → 103), pérdida a $20 (−$180, punto de equilibrio 113 > capacidad 90), mejor resultado a $55 (+$1,594) y ajuste de precios inválidos. |
| Build (`npm run build`) | `dist/index.html` (JS ≈ 313 KB, CSS ≈ 55 KB, fuentes ≈ 155 KB) y `dist/IGE-presentacion.html` (≈ 570 KB, todo incluido). |
| Servidor de desarrollo (`npm run dev`) | Responde y recompila. |
| Modo exposición a 1280×720, 1366×768 y 1920×1080 | Las 10 escenas caben sin desplazamiento en su estado inicial. A 1366 y 1920 también caben con la respuesta del reto abierta y con las cuatro frases marcadas. |
| Modo exploración a 390×844 y 1366×768 | Sin desplazamiento horizontal en ninguna escena. |
| Consola | Sin errores ni advertencias en ambos modos, con movimiento reducido y en el archivo único. |
| Movimiento reducido | Ningún elemento queda oculto ni hay animaciones corriendo; `<html data-motion="reduced">`. |
| Archivo único con `file://` | Abre, carga las tipografías incluidas y no hace ninguna petición externa. |
| QR | Se decodifica a la URL oficial desde la imagen generada y desde una captura del navegador a 1366×768. |

### Pruebas de interacción (41 de 41)

- **Teclado y navegación**
  - Espacio avanza solo sin controles enfocados; sobre un botón lo activa y no avanza.
  - → y Av Pág avanzan aunque el foco esté en un botón.
  - En el deslizador del precio, →, Inicio y Re Pág cambian el precio y no la escena.
  - Inicio y Fin saltan a la primera y la última escena; varias flechas seguidas llegan a la escena correcta.
  - Con el índice abierto (diálogo modal), las flechas no navegan.
- **Escenas**
  - Proyecto: se elige y se marca, se dibuja el conector y aparece «¿Cómo lo harías funcionar?».
  - Personalización: el centro del diagrama y los ejemplos cambian según el proyecto (por ejemplo, «Tu torneo»).
  - Decisiones: el FLIP ordena las seis decisiones y dibuja cuatro flechas y el bucle de mejora.
  - Reto:
    - Valores correctos a $40, $45, $20 y $55, incluido el aviso de capacidad a $20.
    - «Reiniciar reto» vuelve a $40.
    - La respuesta de apoyo aparece y la gráfica marca los dos casos.
    - Al tocar una columna de la gráfica se prueba ese precio.
  - Antes y después: el estado oculto queda inerte (sin elementos enfocables).
  - Intereses: la respuesta menciona el proyecto elegido.
- **Cierre**
  - «Conocer la carrera» apunta a la página oficial en otra pestaña.
  - «Volver al reto» conserva el precio.
  - «Repetir recorrido» limpia las elecciones guardadas.
- **Modos y pantalla completa**
  - Pantalla completa entra y Esc sale.
  - Al salir del modo exposición, la página vuelve a desplazarse y queda en la misma escena.

## Limitaciones reales

1. **Sin GSAP, Vite ni lucide-react.** El entorno no tenía red para instalar paquetes. Las animaciones usan Web Animations API (`src/motion/`), el bundler es esbuild y los iconos Lucide vienen de `react-icons/lu`. Si quieres pasar a GSAP, revisa la API contra la versión que instales:
   - `Sequence` → `gsap.timeline({ paused: true })` con `.from()`.
   - `useEntrance` → `useGSAP` con `ScrollTrigger.create({ once: true, onEnter })`.
   - `SplitHeading` → `SplitText` con máscara por líneas.
   - `captureFlip` / `playFlip` → `Flip.getState` / `Flip.from`.
2. **Tipos con React reales pendientes.** El entorno no tenía `@types/react`. La verificación de tipos corrió con declaraciones mínimas locales: revisan la lógica y las props de los componentes propios, pero no las props de elementos HTML. En tu equipo, `npm install && npm run typecheck` usa los tipos oficiales.
3. **Sin fotografías.** No hubo forma de generar o descargar fotos al proyecto. Las imágenes son ilustraciones SVG propias; `src/data/media.ts` explica cómo cambiarlas por fotos con licencia.
4. **Tipografías sustitutas:** DM Sans e Inter en lugar de Space Grotesk y Manrope.
5. **Solo Chromium.** No se probó en Safari ni Firefox desde aquí. Lo que se usa (WAAPI, `inert`, `<dialog>`, `color-mix`, `:has`, unidades `cqw`) funciona en versiones actuales de los tres. Para proyectar se recomienda Chrome o Edge.
6. **1280×720 con las cuatro frases marcadas:** la escena 9 necesita unos 49 px de desplazamiento dentro del escenario. En el estado inicial cabe.
7. **Sin linter.** El proyecto es nuevo y no había `typescript-eslint` disponible para configurarlo.
8. **Pantalla completa en iPhone:** Safari para iPhone no la permite en páginas, así que el botón se oculta. En iPad y computadoras funciona.
9. **Sin secuencia fijada con scroll.** Era opcional y se dejó fuera para que la exploración sea un flujo vertical natural sin conflictos al cambiar de modo.
10. **Tamaño del QR.** Mide unos 150 px a 1366×768 y unos 250 px a 1920×1080. En un proyector conviene escanearlo a pocos metros de la pantalla.
