const { chromium } = require('playwright');
const S = '/home/claude/shots';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8765/app/?test');
  await p.getByLabel('Email').fill('owner@test.mt');
  await p.getByLabel('Password').fill('test1234');
  await p.getByRole('button', { name: /sign in/i }).click();
  await p.waitForSelector('.app.shell');
  await p.waitForTimeout(800);
  const nav = await p.locator('.side a').allTextContents();
  console.log('menu:', nav.join(' | '));
  const pos = p.locator('.side a', { hasText: 'Take payment' });
  if (await pos.count()) {
    await pos.click();
    await p.waitForSelector('.card', { timeout: 15000 });
    await p.waitForTimeout(900);
    await p.screenshot({ path: `${S}/tp-1-pos.png`, fullPage: true });
  }
  console.log('errors:', errs.length ? errs.join(' | ') : 'none');
  await b.close();
})();
