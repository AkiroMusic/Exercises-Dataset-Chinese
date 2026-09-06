#!/usr/bin/env node
/**
 * Applies the classroom-demo refactor to index.html:
 *  T4a: remove all DB setup blocks (CSS / header link / overlay HTML / JS)
 *  T4b: bilingual instruction tabs (English + 简体中文 only, from ex.instructions)
 *  T4c: dark mode (boot script before first paint, [data-theme] token overrides,
 *       sidebar theme-toggle button, localStorage persistence)
 *
 * Every anchor must match EXACTLY ONCE; otherwise the script aborts before writing.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const HTML_PATH = path.resolve(__dirname, '..', 'index.html');
let html = fs.readFileSync(HTML_PATH, 'utf8');
const origLen = html.length;

function assertUnique(label, str) {
  const i = html.indexOf(str);
  const j = html.lastIndexOf(str);
  if (i === -1) throw new Error(`ANCHOR NOT FOUND: ${label}`);
  if (i !== j) throw new Error(`ANCHOR NOT UNIQUE (${i} vs ${j}): ${label}`);
  return i;
}

// ── T4c (a): boot script in <head> BEFORE <style> (avoids FOUC; also satisfies
//    verify.js DARK_MODE: first 'data-theme' occurrence must precede '<style>')
const BOOT_OLD = `  <title>Exercise Library</title>`;
assertUnique('title', BOOT_OLD);
const BOOT_NEW = `  <title>Exercise Library</title>
  <script>
    (function () {
      try {
        if (localStorage.getItem('exercise-library-theme') === 'dark') {
          document.documentElement.setAttribute('data-theme', 'dark');
        }
      } catch (e) {}
    })();
  </script>`;
html = html.replace(BOOT_OLD, BOOT_NEW);

// ── T4c (b): dark design-token overrides after :root
const ROOT_OLD = `      --sidebar-w:      260px;
    }`;
assertUnique(':root close', ROOT_OLD);
const ROOT_NEW = `      --sidebar-w:      260px;
    }

    /* ── Dark Theme ─────────────────────────────────── */
    [data-theme="dark"] {
      --bg-base:        #18181b;
      --bg-surface:     #1f1f23;
      --bg-elevated:    #27272a;
      --bg-input:       #27272a;
      --border:         #3f3f46;
      --border-hover:   #52525b;
      --accent:         #ff6a2b;
      --accent-muted:   rgba(255, 106, 43, 0.12);
      --text-primary:   #fafafa;
      --text-secondary: #a1a1aa;
      --text-tertiary:  #71717a;
    }`;
html = html.replace(ROOT_OLD, ROOT_NEW);

// ── T4a (a): replace entire DB CSS region (from the DB Setup Button comment up to
//    the closing </style>) with theme-toggle CSS (keeping .sidebar-header flex)
const cssStart = assertUnique('DB CSS comment', '    /* ── DB Setup Button ─');
const styleIdx = html.indexOf('  </style>', cssStart);
if (styleIdx === -1) throw new Error('</style> not found after DB CSS');
const NEW_CSS = `    /* ── Theme Toggle ───────────────────────────────── */
    .sidebar-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .theme-toggle {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border);
      color: var(--text-secondary);
      background: var(--bg-elevated);
      transition: border-color 0.15s, color 0.15s, background 0.15s;
      flex-shrink: 0;
    }

    .theme-toggle svg { width: 15px; height: 15px; flex-shrink: 0; }
    .theme-toggle:hover { border-color: var(--accent); color: var(--accent); background: var(--accent-muted); }

    .theme-toggle .icon-sun { display: none; }
    [data-theme="dark"] .theme-toggle .icon-moon { display: none; }
    [data-theme="dark"] .theme-toggle .icon-sun { display: block; }

    .instructions-text { white-space: pre-line; line-height: 1.7; }
`;
html = html.slice(0, cssStart) + NEW_CSS + '\n' + html.slice(styleIdx);

// ── T4a (b): sidebar header — drop "DB" branding + DB Setup link, add theme toggle
const HEADER_OLD = `    <div class="sidebar-header">
      <div class="sidebar-logo">Exercise<span>DB</span></div>
      <a class="db-setup-btn" href="setup.html" target="_blank" title="Database Setup">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <ellipse cx="8" cy="4" rx="6" ry="2.5"/>
          <path d="M2 4v3c0 1.38 2.69 2.5 6 2.5s6-1.12 6-2.5V4"/>
          <path d="M2 7v3c0 1.38 2.69 2.5 6 2.5s6-1.12 6-2.5V7"/>
          <path d="M2 10v2c0 1.38 2.69 2.5 6 2.5s6-1.12 6-2.5v-2"/>
        </svg>
        DB Setup
      </a>
    </div>`;
assertUnique('sidebar header', HEADER_OLD);
const HEADER_NEW = `    <div class="sidebar-header">
      <div class="sidebar-logo">Exercise<span>Library</span></div>
      <button class="theme-toggle" id="theme-toggle" aria-label="Toggle dark mode" title="Toggle dark mode">
        <svg class="icon-moon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7z"/>
        </svg>
        <svg class="icon-sun" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="8" cy="8" r="3.2"/>
          <path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1"/>
        </svg>
      </button>
    </div>`;
html = html.replace(HEADER_OLD, HEADER_NEW);

// ── T4a (c): remove the DB Setup Overlay HTML (keep blank line before Modal)
const overlayStart = assertUnique('DB overlay', '<!-- DB Setup Overlay -->');
const modalStart = html.indexOf('\n<!-- Modal -->', overlayStart);
if (modalStart === -1) throw new Error('<!-- Modal --> not found after overlay');
html = html.slice(0, overlayStart) + html.slice(modalStart + 1);

// ── T4b: bilingual instruction tabs (ex.instructions strings, not step arrays)
const INSTR_OLD = `    // Instructions — format is always keyed by language code
    modalInstr.innerHTML = '';
    const LANG_LABELS = { en: 'English', es: 'Español', it: 'Italiano', tr: 'Türkçe', ru: 'Русский', zh: '简体中文', hi: 'हिन्दी', pl: 'Polski', ko: '한국어', fr: 'Français' };
    const langs = ['en', 'es', 'it', 'tr', 'ru', 'zh', 'hi', 'pl', 'ko', 'fr']
      .map(code => ({ code, steps: ex.instruction_steps?.[code] ?? [] }))
      .filter(l => l.steps.length > 0);

    if (langs.length > 0) {
      const instrLabel = document.createElement('span');
      instrLabel.className = 'modal-instructions-label';
      instrLabel.textContent = 'Instructions';
      modalInstr.appendChild(instrLabel);

      const list = document.createElement('ol');
      list.className = 'instructions-list';

      function renderSteps(steps) {
        list.innerHTML = '';
        steps.forEach((step, i) => {
          const li = document.createElement('li');
          li.className = 'instruction-step';
          li.innerHTML = \`<span class="step-num">\${i + 1}</span><span class="step-text">\${step}</span>\`;
          list.appendChild(li);
        });
      }

      if (langs.length > 1) {
        const tabs = document.createElement('div');
        tabs.className = 'lang-tabs';
        const tabButtons = langs.map((l, i) => {
          const btn = document.createElement('button');
          btn.className = 'lang-tab' + (i === 0 ? ' active' : '');
          btn.textContent = LANG_LABELS[l.code] ?? l.code;
          tabs.appendChild(btn);
          return btn;
        });
        modalInstr.appendChild(tabs);

        tabButtons.forEach((btn, i) => {
          btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderSteps(langs[i].steps);
          });
        });
      }

      renderSteps(langs[0].steps);
      modalInstr.appendChild(list);
    }`;
assertUnique('instructions block', INSTR_OLD);
const INSTR_NEW = `    // Instructions — format is always keyed by language code
    modalInstr.innerHTML = '';
    const LANG_LABELS = { en: 'English', zh: '简体中文' };
    const langs = ['en', 'zh']
      .map(code => ({ code, text: ex.instructions?.[code] ?? '' }))
      .filter(l => l.text.trim().length > 0);

    if (langs.length > 0) {
      const instrLabel = document.createElement('span');
      instrLabel.className = 'modal-instructions-label';
      instrLabel.textContent = 'Instructions';
      modalInstr.appendChild(instrLabel);

      const para = document.createElement('p');
      para.className = 'instructions-text';

      function renderText(text) {
        para.textContent = text;
      }

      if (langs.length > 1) {
        const tabs = document.createElement('div');
        tabs.className = 'lang-tabs';
        const tabButtons = langs.map((l, i) => {
          const btn = document.createElement('button');
          btn.className = 'lang-tab' + (i === 0 ? ' active' : '');
          btn.textContent = LANG_LABELS[l.code] ?? l.code;
          tabs.appendChild(btn);
          return btn;
        });
        modalInstr.appendChild(tabs);

        tabButtons.forEach((btn, i) => {
          btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderText(langs[i].text);
          });
        });
      }

      renderText(langs[0].text);
      modalInstr.appendChild(para);
    }`;
html = html.replace(INSTR_OLD, INSTR_NEW);

// ── T4a (d): remove the whole DB Setup JS block (banner through event wiring)
const dbJsStart = assertUnique('DB JS banner', `  // ══════════════════════════════════════════════════
  // ── DB Setup ───────────────────────────────────────
  // ══════════════════════════════════════════════════`);
const dbJsEndMarker = "  generateBtn.addEventListener('click', generateInsertSql);";
const dbJsEnd = html.indexOf(dbJsEndMarker, dbJsStart);
if (dbJsEnd === -1) throw new Error('DB JS end marker not found');
html = html.slice(0, dbJsStart) + html.slice(dbJsEnd + dbJsEndMarker.length);

// ── T4c (c): theme toggle handler in wireEvents
const WIRE_OLD = `    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
    });

    // Infinite scroll`;
assertUnique('wireEvents anchor', WIRE_OLD);
const WIRE_NEW = `    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
    });

    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
      const root = document.documentElement;
      const next = root.getAttribute('data-theme') === 'dark' ? '' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('exercise-library-theme', next === 'dark' ? 'dark' : 'light');
    });

    // Infinite scroll`;
html = html.replace(WIRE_OLD, WIRE_NEW);

// ── write back
fs.writeFileSync(HTML_PATH, html, 'utf8');
console.log(`OK: ${origLen} bytes -> ${Buffer.byteLength(html)} bytes`);
