// Servidor de desarrollo con recarga automática (esbuild watch + serve).
import * as esbuild from 'esbuild';
import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import path from 'node:path';
import { root, baseOptions, fileLoaders, fillTemplate } from './shared.mjs';

const devDir = path.join(root, '.dev');
const port = Number(process.env.PORT ?? 5173);

await mkdir(devDir, { recursive: true });
await cp(path.join(root, 'public'), devDir, { recursive: true });
const template = await readFile(path.join(root, 'index.html'), 'utf8');
await writeFile(
  path.join(devDir, 'index.html'),
  fillTemplate(template, {
    css: '<link rel="stylesheet" href="./assets/app.css">',
    js: '<script type="module" src="./assets/app.js"></script>',
  }),
);

const ctx = await esbuild.context({
  ...baseOptions,
  outdir: path.join(devDir, 'assets'),
  entryNames: 'app',
  assetNames: '[name]',
  loader: fileLoaders,
  sourcemap: true,
  define: { 'process.env.NODE_ENV': '"development"' },
  banner: { js: "new EventSource('/esbuild').addEventListener('change', () => location.reload());" },
});

await ctx.watch();
const { hosts } = await ctx.serve({ servedir: devDir, port });
console.log(`\nIGE en desarrollo: http://localhost:${port}  (también en ${hosts.join(', ')})`);
