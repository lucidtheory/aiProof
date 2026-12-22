import { chromium } from 'playwright-core';
import fs from 'node:fs';

const observations = [];
const rec = (step, detail) => {
  observations.push({ ts: new Date().toISOString(), step, detail });
  console.log(step, '|', JSON.stringify(detail));
};

const browser = await chromium.launch({ headless: true, executablePath: '/Users/esdras/Library/Caches/ms-playwright/chromium-1169/chrome-mac/Chromium.app/Contents/MacOS/Chromium' });
const page = await browser.newPage();
await page.goto('http://localhost:5199/');

const focus = () => page.evaluate(() => {
  const el = document.activeElement;
  return el ? { tag: el.tagName, id: el.id || null, text: (el.textContent || '').trim().slice(0, 40), role: el.getAttribute('role') } : null;
});
const dialogOpen = () => page.evaluate(() => !!document.querySelector('[role="dialog"]'));
const log = () => page.evaluate(() => document.getElementById('log')?.textContent || '');

// 1. keyboard-only: tab to trigger
await page.keyboard.press('Tab');
rec('1. Tab from page load', { focus: await focus() });

// 2. Enter opens dialog
await page.keyboard.press('Enter');
await page.waitForTimeout(300);
rec('2. Enter on trigger', { dialogOpen: await dialogOpen(), focus: await focus() });

// 3. Tab cycling inside dialog — collect 4 successive tabs
for (let i = 0; i < 4; i++) {
  await page.keyboard.press('Tab');
  await page.waitForTimeout(120);
  rec(`3.${i + 1}. Tab inside open dialog`, { focus: await focus() });
}

// 4. Escape closes, focus returns to trigger
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
rec('4. Escape in idle state', { dialogOpen: await dialogOpen(), focus: await focus() });

// 5. reopen with keyboard, activate Delete via Tab+Enter -> busy state
await page.keyboard.press('Enter');
await page.waitForTimeout(300);
rec('5. Reopened dialog', { dialogOpen: await dialogOpen(), focus: await focus() });
await page.keyboard.press('Tab');
await page.waitForTimeout(120);
rec('5b. Tab to Delete', { focus: await focus() });
await page.keyboard.press('Enter');
await page.waitForTimeout(250); // inside the 1500ms busy window
rec('6. Enter on Delete (busy begins)', { focus: await focus(), log: await log() });

// 7. Escape during busy — must NOT close
await page.keyboard.press('Escape');
await page.waitForTimeout(250);
rec('7. Escape during busy (must stay open)', { dialogOpen: await dialogOpen() });

// 8. Tab during busy — focus must stay inside dialog
for (let i = 0; i < 3; i++) {
  await page.keyboard.press('Tab');
  await page.waitForTimeout(120);
  rec(`8.${i + 1}. Tab during busy`, { focus: await focus(), dialogOpen: await dialogOpen() });
}

// 9. wait for resolution -> dialog closes, focus returns to trigger
await page.waitForTimeout(1800);
rec('9. After confirm resolves', { dialogOpen: await dialogOpen(), focus: await focus(), log: await log() });

// 10. screen-reader-adjacent checks: roles, names, live regions present
rec('10. semantics snapshot', await page.evaluate(() => {
  const dlg = document.querySelector('[role="dialog"]');
  return { note: 'dialog closed at this point; reopening not needed — checked in step 11' };
}));

// 11. reopen once more and snapshot the accessible structure
await page.click('#trigger');
await page.waitForTimeout(300);
rec('11. a11y structure of open dialog', await page.evaluate(() => {
  const dlg = document.querySelector('[role="dialog"]');
  if (!dlg) return { error: 'no dialog' };
  const btns = [...dlg.querySelectorAll('button')].map(b => ({
    text: b.textContent.trim(),
    ariaDisabled: b.getAttribute('aria-disabled'),
    disabled: b.disabled,
  }));
  return {
    ariaModal: dlg.getAttribute('aria-modal'),
    labelledby: dlg.getAttribute('aria-labelledby'),
    describedby: dlg.getAttribute('aria-describedby'),
    labelText: document.getElementById(dlg.getAttribute('aria-labelledby') || '')?.textContent || null,
    descText: (document.getElementById(dlg.getAttribute('aria-describedby') || '')?.textContent || '').trim().slice(0, 80),
    buttons: btns,
  };
}));
await page.keyboard.press('Escape');
await page.waitForTimeout(200);

fs.writeFileSync('/tmp/kbtest-pw/transcript.json', JSON.stringify({ harness: 'vite + real Chromium (playwright-core, headless)', url: 'http://localhost:5199/', date: new Date().toISOString(), observations }, null, 2));
await browser.close();
console.log('DONE - transcript written');
