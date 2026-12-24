// SPDX-License-Identifier: AGPL-3.0-only
// Generate a portable, standalone edition from the same source as the web demo.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');
const [html, css, core, demo] = await Promise.all(['index.html','demo.css','src/costing.mjs','demo.mjs'].map(read));
const script = `\n(() => {\n'use strict';\nconst { recipeCost, breakEvenPortions } = (() => {\n${core.replace(/^export function /gm,'function ')}\nreturn { recipeCost, breakEvenPortions };\n})();\n${demo.replace(/^import .* from '\.\/src\/costing\.mjs';\n/m,'')}\n})();\n`;
const style = `\n${css}\n`;
if (/<\/script/i.test(script) || /<\/style/i.test(style)) throw Error('Unsafe closing tag in bundle');
const hash = value => createHash('sha256').update(value).digest('base64');
const base = 'https://github.com/tastetalegames-code/neogastronomy-core/blob/main/';
const bundled = html.replace(/<meta http-equiv="Content-Security-Policy"[^>]+>/, `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${hash(script)}'; style-src 'sha256-${hash(style)}'; form-action 'none'; base-uri 'none'">`)
  .replace('<link rel="stylesheet" href="demo.css">', `<style>${style}</style>`)
  .replace('<script type="module" src="demo.mjs"></script>', `<script>${script}</script>`)
  .replace('href="neogastronomy-core.html"', `href="${base}neogastronomy-core.html"`)
  .replace('href="examples/Community_Recipe_Costing.xlsx"', `href="${base}examples/Community_Recipe_Costing.xlsx"`)
  .replace('href="LICENSE"', `href="${base}LICENSE"`);
if (bundled === html || !bundled.includes('<script>')) throw Error('Bundle generation failed');
const file = new URL('downloads/NeoGastronomy_Core_Offline.html', root);
if (process.argv.includes('--check')) {
  if (await readFile(file, 'utf8') !== bundled) throw Error('Offline demo out of date: run npm run build:offline');
  console.log('Offline demo matches its source.');
} else {
  await mkdir(new URL('downloads/',root), {recursive:true});
  await writeFile(file, bundled);
  console.log('Generated standalone offline demo.');
}
