// Fotografías opcionales. Hoy la experiencia usa ilustraciones SVG propias (src/components/art).
// Para usar una foto con licencia: guárdala en src/assets/fotos/, impórtala y asígnala aquí. Ejemplo:
//   import ropa from '../assets/fotos/marca-de-ropa.webp';
//   export const PHOTOS: Photos = { ropa };
// La tarjeta mostrará la foto en lugar de la ilustración. Registra la fuente y la licencia en docs/RECURSOS-Y-LICENCIAS.md.
import type { ProjectId } from './contenido';

type Photos = Partial<Record<ProjectId | 'equipo', string>>;

export const PHOTOS: Photos = {};
