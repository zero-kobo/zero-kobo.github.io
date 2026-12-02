import { compile } from 'tailwindcss';
import fs from 'node:fs';
import path from "node:path";
import { fileURLToPath } from "node:url";
const [,, inCss, html, out] = process.argv;
const src = fs.readFileSync(inCss, 'utf8');
const twDir = path.dirname(fileURLToPath(import.meta.resolve("tailwindcss/package.json")));
const compiler = await compile(src, {
  base: path.dirname(inCss),
  loadStylesheet: async (id, base) => {
    const p = id === 'tailwindcss' ? path.join(twDir, 'index.css') : path.resolve(base, id);
    return { content: fs.readFileSync(p, 'utf8'), base: path.dirname(p), path: p };
  },
  loadModule: async () => { throw new Error('no modules'); }
});
const text = fs.readFileSync(html, 'utf8');
const cands = new Set(text.split(/[\s"'`<>=]+|\$\{|\}/).map(s => s.trim()).filter(Boolean));
let css = compiler.build([...cands]);
fs.writeFileSync(out, css);
console.log('candidates', cands.size, 'bytes', css.length);
