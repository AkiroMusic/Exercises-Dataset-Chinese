#!/usr/bin/env node
/**
 * TDD verification harness for the index.html refactor.
 *
 * Dev-only gate. Asserts the invariants the refactor must preserve.
 * Do NOT modify index.html or data/exercises.json — this script only reads.
 *
 * Exit code: 0 if all groups PASS, 1 if any group FAILS.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const HTML_PATH = path.join(ROOT, 'index.html');
const JSON_PATH = path.join(ROOT, 'data', 'exercises.json');
const SETUP_PATH = path.join(ROOT, 'setup.html');

// The 16MB payload is never stringified/logged; only length and field shape are inspected.
const html = fs.readFileSync(HTML_PATH, 'utf8');
const dataJsonRaw = fs.readFileSync(JSON_PATH, 'utf8');

const groups = [];
let passedCount = 0;

function run(name, fn) {
  let ok = false;
  let detail = '';
  try {
    ok = fn();
  } catch (err) {
    detail = ` (threw: ${err.message})`;
  }
  if (ok) passedCount++;
  else groups.push(name);
  console.log(`[${groups.length + passedCount}] ${name}: ${ok ? 'PASS' : 'FAIL'}${detail}`);
}

// The EXERCISES array is a single line: `  const EXERCISES = [...];`.
// Parse only that line; a `lastIndexOf('];')` would overrun into later `];`
// in the document (e.g. DB_SQL code) and corrupt the payload.
function parseExercises() {
  const marker = '  const EXERCISES = ';
  const start = html.indexOf(marker);
  if (start === -1) throw new Error('EXERCISES anchor not found');
  const lineEnd = html.indexOf('\n', start);
  if (lineEnd === -1) throw new Error('EXERCISES line has no terminator');
  const line = html.slice(start, lineEnd);
  const body = line.slice(marker.length, -1); // strip trailing ';'
  return JSON.parse(body);
}

// --- 1. DATA_PARSE ---------------------------------------------------------
run('DATA_PARSE', () => {
  const parsed = parseExercises();
  return Array.isArray(parsed);
});

// --- 2. COUNT --------------------------------------------------------------
run('COUNT', () => {
  const parsed = parseExercises();
  return parsed.length === 1324;
});

// --- 3. REQUIRED_FIELDS ----------------------------------------------------
run('REQUIRED_FIELDS', () => {
  const parsed = parseExercises();
  return parsed.every((ex) =>
    typeof ex.name_zh === 'string' && ex.name_zh.length > 0 &&
    typeof ex.instructions?.en === 'string' && ex.instructions.en.length > 0 &&
    typeof ex.instructions?.zh === 'string' && ex.instructions.zh.length > 0
  );
});

// --- 4. SLIM_ONLY ----------------------------------------------------------
const SLIM_FORBIDDEN = ['instruction_steps', 'created_at', 'media_id', 'attribution'];

run('SLIM_ONLY', () => {
  const parsed = parseExercises();
  return parsed.every((ex) => {
    const keys = Object.keys(ex);
    if (SLIM_FORBIDDEN.some((k) => keys.includes(k))) return false;
    const instrKeys = Object.keys(ex.instructions || {}).sort();
    return instrKeys.length === 2 && instrKeys[0] === 'en' && instrKeys[1] === 'zh';
  });
});

// --- 5. NO_DB_RESIDUE ------------------------------------------------------
const DB_RESIDUE = [
  'db-overlay', 'db-setup', 'db-panel', 'db-tab', 'DB_SQL',
  'buildInserts', 'generateInsertSql', 'escStr', 'instruction_steps',
  'setup.html', 'db-setup-open',
];

run('NO_DB_RESIDUE', () => DB_RESIDUE.every((s) => !html.includes(s)));

// --- 6. MODAL_BILINGUAL ----------------------------------------------------
run('MODAL_BILINGUAL', () => {
  const hasModalRef = /ex\.instructions/.test(html);
  const m = html.match(/LANG_LABELS\s*=\s*\{([^}]*)\}/);
  if (!hasModalRef || !m) return false;
  const labels = m[1];
  const forbidden = ['Español', 'Français', '한국어', 'हिन्दी', 'Русский', 'Türkçe', 'Italiano', 'Polski'];
  return labels.includes('English') &&
    labels.includes('简体中文') &&
    forbidden.every((f) => !labels.includes(f));
});

// --- 7. DARK_MODE ----------------------------------------------------------
run('DARK_MODE', () => {
  const hasToggle = html.includes('id="theme-toggle"');
  const hasStorage = /localStorage\.setItem\(['"]exercise-library-theme/.test(html);
  const themeIdx = html.indexOf('data-theme');
  const styleIdx = html.indexOf('<style>');
  return hasToggle && hasStorage && themeIdx !== -1 && styleIdx !== -1 && themeIdx < styleIdx;
});

// --- 8. PRESERVED ----------------------------------------------------------
run('PRESERVED', () =>
  html.includes('function displayName(') &&
  html.includes('state.exercises = EXERCISES') &&
  /ex\.name_zh/.test(html)
);

// --- 9. SETUP_ABSENT -------------------------------------------------------
run('SETUP_ABSENT', () => !fs.existsSync(SETUP_PATH));

// --- 10. DATA_JSON_INTACT --------------------------------------------------
run('DATA_JSON_INTACT', () => {
  const parsed = JSON.parse(dataJsonRaw);
  return Array.isArray(parsed) && parsed.length === 1324;
});

// --- Summary ----------------------------------------------------------------
const total = groups.length + passedCount;
console.log('');
console.log(`Result: ${passedCount}/${total} passed`);
if (groups.length > 0) {
  console.log(`Failed groups: ${groups.join(', ')}`);
  process.exit(1);
}
process.exit(0);
