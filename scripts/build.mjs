// Compila dos versiones:
//  1. dist/            → sitio estático (index.html + assets) para servir con `npm run preview` o cualquier servidor.
//  2. dist/IGE-presentacion.html → un solo archivo con todo incluido; se abre con doble clic, sin servidor ni internet.
import * as esbuild from 'esbuild';
import { readFile, writeFile, rm, mkdir, cp } from 'node:fs/promises';
import path from 'node:path';
import { root, baseOptions, fileLoaders, inlineLoaders, fillTemplate } from './shared.mjs';

const dist = path.join(root, 'dist');
const production = {
  ...baseOptions,
  minify: true,
  legalComments: 'eof',
  define: { 'process.env.NODE_ENV': '"production"' },
};

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

const template = await readFile(path.join(root, 'index.html'), 'utf8');

// 1. Sitio estático con archivos separados y nombres con hash.
const result = await esbuild.build({
  ...production,
  outdir: path.join(dist, 'assets'),
  entryNames: 'app-[hash]',
  assetNames: '[name]-[hash]',
  loader: fileLoaders,
  metafile: true,
});
const outputs = Object.keys(result.metafile.outputs);
const jsFile = outputs.find((f) => f.endsWith('.js'));
const cssFile = outputs.find((f) => f.endsWith('.css'));
if (!jsFile || !cssFile) throw new Error('No se generaron los archivos JS o CSS.');

await cp(path.join(root, 'public'), dist, { recursive: true });
await writeFile(
  path.join(dist, 'index.html'),
  fillTemplate(template, {
    css: `<link rel="stylesheet" href="./assets/${path.basename(cssFile)}">`,
    js: `<script type="module" src="./assets/${path.basename(jsFile)}"></script>`,
  }),
);

// 2. Archivo único para abrir sin servidor (file://).
const single = await esbuild.build({
  ...production,
  outdir: path.join(dist, '.single'),
  loader: inlineLoaders,
  write: false,
});
const js = single.outputFiles.find((f) => f.path.endsWith('.js'))?.text ?? '';
const css = single.outputFiles.find((f) => f.path.endsWith('.css'))?.text ?? '';
const faviconSvg = await readFile(path.join(root, 'public/favicon.svg'), 'utf8');
const favicon = `data:image/svg+xml,${encodeURIComponent(faviconSvg)}`;
await writeFile(
  path.join(dist, 'IGE-presentacion.html'),
  fillTemplate(template, {
    css: `<style>${css.replace(/<\/style/gi, '<\\/style')}</style>`,
    js: `<script type="module">${js.replace(/<\/script/gi, '<\\/script')}</script>`,
    favicon,
  }),
);

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
const jsSize = result.metafile.outputs[jsFile].bytes;
const cssSize = result.metafile.outputs[cssFile].bytes;
console.log(`\nListo: dist/index.html (JS ${kb(jsSize)}, CSS ${kb(cssSize)}) y dist/IGE-presentacion.html (${kb(js.length + css.length)}).`);
