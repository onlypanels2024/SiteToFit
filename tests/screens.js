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
  for (const [route, name, openRow] of [['calls','mc',1], ['voice','vc',0]]) {
    await p.locator(`.side a[href="#/${route}"]`).click();
    await p.waitForSelector('.card', { timeout: 15000 });
    await p.waitForTimeout(900);
    await p.screenshot({ path: `${S}/${name}-1-list.png`, fullPage: true });
    await p.locator('.list .item').nth(openRow).click();
    await p.waitForSelector('.ask-thread', { timeout: 15000 });
    await p.waitForTimeout(600);
    await p.screenshot({ path: `${S}/${name}-2-thread.png`, fullPage: true });
    await p.locator(`a[href="#/${route}"]`).first().click();
    await p.waitForTimeout(700);
    await p.locator(`[data-act="${route === 'calls' ? 'call' : 'vc'}-settings"]`).click();
    await p.waitForSelector('form', { timeout: 15000 });
    await p.waitForTimeout(800);
    await p.screenshot({ path: `${S}/${name}-3-settings.png` });
    await p.locator('.modal [data-act="close"], button:has-text("Close")').first().click();
    await p.waitForTimeout(500);
  }
  console.log('errors:', errs.length ? errs.join(' | ') : 'none');
  await b.close();
})();
