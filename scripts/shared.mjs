// Configuración común de esbuild para desarrollo y producción.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const baseOptions = {
  entryPoints: [path.join(root, 'src/main.tsx')],
  bundle: true,
  format: 'esm',
  // Navegadores de aula razonablemente recientes (Chrome/Edge, Firefox y Safari).
  target: ['es2022', 'chrome111', 'edge111', 'firefox115', 'safari16.4'],
  jsx: 'automatic',
  logLevel: 'info',
};

export const fileLoaders = { '.woff': 'file', '.woff2': 'file', '.webp': 'file', '.jpg': 'file', '.png': 'file' };
export const inlineLoaders = { '.woff': 'dataurl', '.woff2': 'dataurl', '.webp': 'dataurl', '.jpg': 'dataurl', '.png': 'dataurl' };

/** Inserta CSS y JS en la plantilla sin que los patrones `$` del código minificado alteren el reemplazo. */
export function fillTemplate(template, { css, js, favicon }) {
  let html = template.replace('<!-- app:css -->', () => css).replace('<!-- app:js -->', () => js);
  if (favicon) html = html.replace('href="./favicon.svg"', () => `href="${favicon}"`);
  return html;
}
