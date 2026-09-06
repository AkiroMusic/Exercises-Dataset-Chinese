const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'exercises.json'), 'utf8'));
const slim = data.map(({ id, name, name_zh, category, body_part, equipment,
                        target, muscle_group, secondary_muscles, image, gif_url, instructions }) => ({
  id, name, name_zh, category, body_part, equipment,
  target, muscle_group, secondary_muscles, image, gif_url,
  instructions: { en: instructions.en, zh: instructions.zh }
}));
if (slim.length !== 1324) throw new Error('count mismatch: ' + slim.length);
for (const e of slim)
  if (!e.name_zh || !e.instructions.en || !e.instructions.zh)
    throw new Error('missing field for ' + e.id);
let json = JSON.stringify(slim);
json = json.replace(/<\//g, '<\\/'); // HTML-safe: never break out of <script>
const p = path.join(ROOT, 'index.html');
let html = fs.readFileSync(p, 'utf8');
// Splice ONLY the single line holding `const EXERCISES = [...]`.
// The array is one giant line ending at its own `\n`; a greedy regex would
// overrun into later `];` in the document, so find the anchor and the end of
// its line and replace exactly that line's array portion.
const marker = '  const EXERCISES = ';
const anchor = html.indexOf(marker);
if (anchor === -1) throw new Error('EXERCISES anchor not found');
const lineEnd = html.indexOf('\n', anchor);
if (lineEnd === -1) throw new Error('EXERCISES line has no terminator');
html = html.slice(0, anchor) + marker + json + ';' + html.slice(lineEnd);
fs.writeFileSync(p, html);
console.log('OK: ' + slim.length + ' records written');
