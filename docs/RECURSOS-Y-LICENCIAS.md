# Recursos, licencias y fuentes

## Tipografías (incluidas en el proyecto)

| Familia | Uso | Licencia | Archivos |
|---|---|---|---|
| DM Sans (variable, ejes opsz y wght) | Titulares, cifras y etiquetas | SIL Open Font License 1.1 · Copyright 2014 The DM Sans Project Authors | `src/assets/fonts/dm-sans-var.woff` |
| Inter (400, 500 y 600) | Texto | SIL Open Font License 1.1 · Copyright 2016 The Inter Project Authors | `src/assets/fonts/inter-*.woff` |

- Space Grotesk y Manrope, sugeridas en el brief, no estaban disponibles en el entorno de trabajo, que no tenía acceso a internet. Se usaron DM Sans e Inter, que también tienen licencia OFL.
- Son subconjuntos latinos (español completo, signos y flechas) generados con fontTools/pyftsubset en formato WOFF.
- Los textos de licencia están en `public/licencias/` y se copian a `dist/`.
- Hay alternativas del sistema en el CSS: Bahnschrift, Avenir Next, Segoe UI y system-ui.

## Iconos

- **Lucide** (licencia ISC), por medio de **react-icons 5.7.0** (MIT), con el set `react-icons/lu`. Solo se importan los usados, en `src/components/iconos.tsx`: Compass, Coins, HeartHandshake, UsersRound, PackageCheck, Lightbulb, Store, Rocket, Search, ChartColumn, Factory, Landmark, ArrowLeft, ArrowRight, Check, ChevronDown, ExternalLink, ListOrdered, Maximize, Minimize, Minus, Plus, Presentation, RotateCcw y X.

## Bibliotecas

| Paquete | Versión | Licencia | Para qué |
|---|---|---|---|
| react, react-dom | 19.2.8 | MIT | Interfaz y estado compartido |
| react-icons | 5.7.0 | MIT (iconos Lucide: ISC) | Iconos SVG |
| esbuild | 0.28.2 | MIT | Compilación, servidor de desarrollo y archivo único |
| typescript | 6.0.3 | Apache-2.0 | Tipos |
| tsx | 4.23.12 | MIT | Pruebas del simulador |

Las animaciones usan la Web Animations API del navegador, sin dependencias. Ver `docs/VERIFICACION.md`.

## Imágenes e ilustraciones

Todas son **SVG originales hechos para este proyecto**, sin texto, marcas ni logotipos. No hay fotografías de terceros.

| Brief | Dónde está |
|---|---|
| A · Escultura de módulos esmeralda y plata | `src/components/HexAssembly.tsx` (portada y cierre) |
| B · Marca de ropa (sudadera, empaque, etiqueta sin marca) | `ArtRopa` en `src/components/art/Proyectos.tsx` |
| C · Cafetería (barra de madera, verde profundo, luz cálida) | `ArtCafe` en `src/components/art/Proyectos.tsx` |
| D · Colaboración | `ArtEquipo` en `src/components/art/Equipo.tsx`: vista cenital de una mesa de trabajo en equipo, sin rostros |
| Torneo o evento y negocio familiar | `ArtEvento` y `ArtFamiliar` |
| Diagramas de habilidades y antes/después | `src/components/art/Habilidades.tsx` y `src/scenes/S08Tecnologia.tsx` |

No se generaron fotografías: no había una herramienta de generación de imágenes que pudiera guardar archivos dentro del proyecto. Para cambiar una ilustración por una foto con licencia, sigue `src/data/media.ts` y registra aquí su fuente y licencia.

## Código QR

- Contenido: `https://www.cdguzman.tecnm.mx/ingenieria-en-gestion-empresarial/`
- Generado con OpenCV 5.0.0 `QRCodeEncoder` (Apache-2.0), con corrección de errores nivel M y 37 × 37 módulos. Script: `scripts/generar-qr.py`; resultado: `src/data/qr.ts`.
- Se dibuja como SVG nítido, con zona de silencio de 4 módulos sobre fondo blanco.
- Verificado con `cv2.QRCodeDetector` en la imagen generada (`docs/qr-verificacion.png`) y en una captura del navegador a 1366 × 768, donde mide unos 150 px.

## Fuente institucional

- Página oficial de Ingeniería en Gestión Empresarial del **TecNM Campus Ciudad Guzmán**: https://www.cdguzman.tecnm.mx/ingenieria-en-gestion-empresarial/ (consultada el 26 de noviembre de 2026).
- Se resumió en palabras propias:
  - El objetivo de la carrera (escena 3, desplegable).
  - El campo de desarrollo profesional (escena 7, desplegable).
  - Algunas materias de la retícula 2026 publicada en esa página (escenas 5 y 8), solo como ejemplos: Probabilidad y Estadística Descriptiva, Investigación de Operaciones, Costos Empresariales, Finanzas en las Organizaciones, Mercadotecnia, Mercadotecnia Electrónica, Habilidades Directivas I y II, Gestión del Capital Humano, Gestión de la Producción I y II, Cadena de Suministros, El Emprendedor y la Innovación, Plan de Negocios, Software de Aplicación Ejecutivo, y Consultoría y Analítica de Negocios.
- En la revisión no apareció contenido de otra carrera dentro de las secciones de IGE.
- **No se incluyen** a propósito: duración, acreditaciones, empleabilidad, salarios, requisitos o fechas de admisión, ni datos de contacto. Para eso está el enlace oficial.
- Se usa el nombre institucional «TecNM Campus Ciudad Guzmán». No se usa ningún logotipo oficial, solo una firma tipográfica.

## Datos de ejemplo

- **Reto de la cafetería:** los supuestos son didácticos e inventados. Están visibles en la escena 6 («Supuestos del ejercicio»).
- **Panel «Después» de la escena 8:** los datos son simulados y coherentes con el reto: $40 → +$1,340 y $55 → +$1,594.
- **Ejemplos por proyecto, decisiones y áreas:** son situaciones ilustrativas, no información institucional.
