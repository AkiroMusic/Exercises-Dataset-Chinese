#!/usr/bin/env node
/**
 * Browser QA for the refactored index.html under file:// protocol.
 * Covers the 7 scenario contracts from the session plan:
 *   S1 page load (no JS errors, 1324 cards via infinite scroll)
 *   S2 Chinese display (card shows "English（中文）")
 *   S3 bilingual tabs (only 中文/English in modal)
 *   S4 search (Chinese + English keywords)
 *   S5 filters (category/equipment/target chips)
 *   S6 dark mode (toggle, data-theme, localStorage persistence)
 *   S7 no DB residue (no db-overlay/SQL elements, no setup.html refs)
 */
'use strict';

const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const FILE_URL = 'file:///' + path.join(ROOT, 'index.html').replace(/\\/g, '/');

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PW_EXEC_PATH || undefined,
  });
  const page = await browser.newPage();
  const consoleErrors = [];
  const pageErrors = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));

  const results = [];
  function check(name, ok, detail = '') {
    results.push({ name, ok, detail });
    console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}${detail ? ' — ' + detail : ''}`);
  }

  // ── S1: page load ────────────────────────────────────
  await page.goto(FILE_URL, { waitUntil: 'load' });
  await page.waitForTimeout(800);

  const cardCount = await page.locator('.exercise-card').count();
  check('S1a no page errors', pageErrors.length === 0, pageErrors.join('; ').slice(0, 200));
  check('S1b no console errors', consoleErrors.length === 0, consoleErrors.slice(0, 3).join('; '));
  check('S1c first page cards render', cardCount > 0, `${cardCount} cards`);

  // ── S2: Chinese display (Chinese first) ──────────────
  const firstCard = page.locator('.exercise-card .card-name').first();
  const firstCardText = await firstCard.textContent();
  check('S2a card shows Chinese first', /^[\u4e00-\u9fff]/.test(firstCardText.trim()), firstCardText.slice(0, 60));
  check('S2b card has English after', /[\u4e00-\u9fff].*[a-zA-Z]/.test(firstCardText), firstCardText.slice(0, 60));

  // open modal
  await page.locator('.exercise-card').first().click();
  await page.waitForTimeout(300);
  const modalTitle = await page.locator('#modal-title').textContent();
  check('S2c modal title Chinese first', /^[\u4e00-\u9fff]/.test(modalTitle.trim()), modalTitle.slice(0, 60));

  // ── S3: bilingual tabs only (zh first, default zh) ───
  const tabs = await page.locator('.lang-tab').allTextContents();
  const allowed = new Set(['English', '简体中文']);
  check('S3a exactly 2 tabs', tabs.length === 2, JSON.stringify(tabs));
  check('S3b only en/zh labels', tabs.every((t) => allowed.has(t.trim())), JSON.stringify(tabs));
  check('S3c zh tab is first', (tabs[0] || '').trim() === '简体中文', JSON.stringify(tabs));

  // default tab renders Chinese (zh is langs[0])
  const instrTextDefault = await page.locator('.instructions-text').textContent();
  check('S3d default instruction is Chinese', /[\u4e00-\u9fff]/.test(instrTextDefault), instrTextDefault.slice(0, 40));

  // switch to English
  await page.locator('.lang-tab', { hasText: 'English' }).click();
  await page.waitForTimeout(150);
  const instrTextEn = await page.locator('.instructions-text').textContent();
  check('S3e en tab renders English', /[a-zA-Z]{4,}/.test(instrTextEn), instrTextEn.slice(0, 40));

  // switch back to 简体中文
  await page.locator('.lang-tab', { hasText: '简体中文' }).click();
  await page.waitForTimeout(150);
  const instrTextZh = await page.locator('.instructions-text').textContent();
  check('S3f zh tab renders Chinese', /[\u4e00-\u9fff]/.test(instrTextZh), instrTextZh.slice(0, 40));

  // close modal
  await page.locator('#modal-close').click();
  await page.waitForTimeout(150);

  // ── S4: search (Chinese + English) ───────────────────
  await page.fill('#search', '深蹲');
  await page.waitForTimeout(400);
  const zhResults = await page.locator('.exercise-card').count();
  check('S4a Chinese search finds results', zhResults > 0, `${zhResults} for 深蹲`);

  await page.fill('#search', 'squat');
  await page.waitForTimeout(400);
  const enResults = await page.locator('.exercise-card').count();
  check('S4b English search finds results', enResults > 0, `${enResults} for squat`);

  await page.fill('#search', '');
  await page.waitForTimeout(400);

  // ── S5: filters ──────────────────────────────────────
  const chipCount = await page.locator('.filter-options .chip').count();
  check('S5a chips rendered', chipCount > 0, `${chipCount} chips`);

  // section titles bilingual
  const summaries = await page.locator('.filter-summary').allTextContents();
  check('S5c section titles bilingual', summaries.every((s) => /[\u4e00-\u9fff]/.test(s)), JSON.stringify(summaries));

  // chips show Chinese-first labels
  const chipTexts = await page.locator('.filter-options .chip').allTextContents();
  const zhChips = chipTexts.filter((t) => /^[\u4e00-\u9fff]/.test(t.trim()));
  check('S5d chips Chinese-first', zhChips.length === chipTexts.length, `${zhChips.length}/${chipTexts.length} Chinese-first: ${chipTexts.slice(0, 3).join(' | ')}`);

  const firstChip = page.locator('.filter-options .chip').first();
  await firstChip.click();
  await page.waitForTimeout(400);
  const filteredCards = await page.locator('.exercise-card').count();
  check('S5b filter reduces results', filteredCards > 0 && filteredCards < 1000, `${filteredCards} cards after first chip`);

  // active badge shows Chinese label
  const badgeText = await page.locator('.active-badge').first().textContent().catch(() => '');
  check('S5e active badge Chinese-first', /^[\u4e00-\u9fff]/.test((badgeText || '').trim()), (badgeText || '').slice(0, 40));

  await firstChip.click();
  await page.waitForTimeout(400);

  // ── S6: dark mode (default dark) ─────────────────────
  const themeInitial = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  check('S6a default is dark', themeInitial === 'dark', `initial=${themeInitial}`);

  // toggle to light
  await page.locator('#theme-toggle').click();
  await page.waitForTimeout(150);
  const themeLight = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  check('S6b toggles to light', themeLight === null || themeLight === '' || themeLight === 'light', `after=${themeLight}`);

  const storedLight = await page.evaluate(() => localStorage.getItem('exercise-library-theme'));
  check('S6c light persisted', storedLight === 'light', `stored=${storedLight}`);

  // dark token when toggling back to dark
  await page.locator('#theme-toggle').click();
  await page.waitForTimeout(150);
  const bodyBgDark = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    return root.getPropertyValue('--bg-base').trim();
  });
  check('S6d dark token applied', bodyBgDark.includes('24') || bodyBgDark.includes('18'), `--bg-base=${bodyBgDark}`);

  // persistence across reload (dark is now stored)
  await page.reload({ waitUntil: 'load' });
  await page.waitForTimeout(500);
  const themeReload = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  check('S6e theme survives reload', themeReload === 'dark', `after reload=${themeReload}`);

  // toggle to light and verify reload keeps light (explicit choice wins)
  await page.locator('#theme-toggle').click();
  await page.waitForTimeout(150);
  await page.reload({ waitUntil: 'load' });
  await page.waitForTimeout(500);
  const themeLightReload = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  check('S6f light choice survives reload', themeLightReload === null || themeLightReload === '' || themeLightReload === 'light', `after reload=${themeLightReload}`);

  // ── S7: no DB residue ────────────────────────────────
  const dbElements = await page.evaluate(() => {
    return document.querySelectorAll('.db-overlay, .db-panel, .db-tab, .db-setup-btn, #db-overlay, #db-setup-open').length;
  });
  check('S7a no DB elements in DOM', dbElements === 0, `${dbElements} db elements`);

  const htmlHasDb = await page.evaluate(() => document.documentElement.outerHTML);
  check('S7b no DB/SQL in HTML', !/db-overlay|db-setup-btn|DB_SQL|setup\.html|instruction_steps/.test(htmlHasDb));

  // ── Infinite scroll sanity (S1 extended) ─────────────
  // Scrolling happens inside .main-content (overflow-y: auto), not the window
  await page.evaluate(() => {
    const mc = document.querySelector('.main-content');
    mc.scrollTop = mc.scrollHeight;
  });
  await page.waitForTimeout(600);
  const cardsAfterScroll = await page.locator('.exercise-card').count();
  check('S1d infinite scroll loads more', cardsAfterScroll > cardCount, `${cardCount} -> ${cardsAfterScroll}`);

  await browser.close();

  const failed = results.filter((r) => !r.ok);
  console.log('');
  console.log(`QA RESULT: ${results.length - failed.length}/${results.length} passed`);
  if (failed.length) {
    console.log('Failed: ' + failed.map((f) => f.name).join(', '));
    process.exit(1);
  }
  process.exit(0);
})().catch((e) => {
  console.error('QA harness crashed:', e.message);
  process.exit(2);
});
