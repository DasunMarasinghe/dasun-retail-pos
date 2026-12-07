// Builds single-file-pos/index.html: compiles Tailwind and embeds it into the page.
//   node tools/single-file-pos/build.mjs      (needs internet once to fetch tailwindcss via npx)
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const here = import.meta.dirname;
const src = path.join(here, 'index.src.html');
const out = path.resolve(here, '../../single-file-pos/index.html');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tw-'));
const input = path.join(tmp, 'in.css');
const css = path.join(tmp, 'out.css');

fs.writeFileSync(input, '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
execSync(`npx -y tailwindcss@3.4.17 -c "${path.join(here, 'tailwind.config.cjs')}" -i "${input}" -o "${css}" --minify`, { stdio: 'inherit', cwd: tmp });

const compiled = fs.readFileSync(css, 'utf8');
if (compiled.includes('</style')) throw new Error('compiled CSS contains </style');
const html = fs.readFileSync(src, 'utf8').replace('/*__TAILWIND__*/', () => compiled);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Built ${out} (${(html.length / 1024).toFixed(0)} KB)`);
