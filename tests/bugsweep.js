// Full bug sweep: walks every screen the owner can reach, records console errors,
// page errors and failed network requests, and screenshots each screen.
const { chromium } = require('playwright');
const fs = require('fs');
const S = process.env.SHOTS || '/tmp/claude-0/sweep';
fs.mkdirSync(S, { recursive: true });

const log = [];
const note = (where, kind, msg) => log.push({ where, kind, msg: String(msg).slice(0, 400) });

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 950 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  let where = 'start';
  p.on('pageerror', (e) => note(where, 'CRASH', e.message));
  p.on('console', (m) => { if (m.type() === 'error') note(where, 'console', m.text()); });
  p.on('requestfailed', (r) => note(where, 'request failed', r.url() + ' — ' + (r.failure() || {}).errorText));
  p.on('response', (r) => { if (r.status() >= 400) note(where, 'HTTP ' + r.status(), r.url()); });

  await p.goto('http://localhost:8765/app/?test', { waitUntil: 'networkidle' });
  await p.getByLabel('Email').fill('owner@test.mt');
  await p.getByLabel('Password').fill('test1234');
  await p.getByRole('button', { name: /sign in/i }).click();
  await p.waitForSelector('.app.shell', { timeout: 20000 });
  await p.waitForTimeout(1200);

  // Every nav link in the sidebar.
  const links = await p.$$eval('.side a[href^="#/"]', (as) => as.map((a) => [a.getAttribute('href').slice(2), a.textContent.trim()]));
  console.log('NAV:', links.map((l) => l[0]).join(', '));
  for (const [route, label] of links) {
    where = route;
    try {
      await p.locator(`.side a[href="#/${route}"]`).first().click();
      await p.waitForTimeout(1400);
      const empty = await p.$eval('.main, .app.shell', (el) => el.innerText.trim().length).catch(() => 0);
      if (empty < 40) note(route, 'EMPTY SCREEN', `"${label}" rendered almost nothing (${empty} chars)`);
      await p.screenshot({ path: `${S}/nav-${route}.png`, fullPage: true });
    } catch (e) { note(route, 'NAV FAILED', e.message); }
  }

  // Open every button that opens a settings form or modal, on each screen that has one.
  for (const [route] of links) {
    where = route + ' (buttons)';
    await p.locator(`.side a[href="#/${route}"]`).first().click();
    await p.waitForTimeout(900);
    const acts = await p.$$eval('[data-act]', (els) => [...new Set(els.map((e) => e.dataset.act))]
      .filter((a) => /settings|new|add|link|share|setup/i.test(a)));
    for (const act of acts.slice(0, 6)) {
      where = `${route} → ${act}`;
      try {
        const el = p.locator(`[data-act="${act}"]`).first();
        if (!(await el.isVisible().catch(() => false))) continue;
        await el.click({ timeout: 4000 });
        await p.waitForTimeout(1100);
        const modal = await p.$('.modal');
        if (modal) {
          const txt = await modal.innerText();
          if (txt.trim().length < 20) note(where, 'EMPTY MODAL', 'opened but showed nothing');
          await p.screenshot({ path: `${S}/modal-${route}-${act}.png` });
          const close = p.locator('.modal [data-act="close"], .modal button:has-text("Close"), .modal .x').first();
          if (await close.isVisible().catch(() => false)) await close.click();
          else await p.keyboard.press('Escape');
          await p.waitForTimeout(500);
        }
      } catch (e) { note(where, 'BUTTON FAILED', e.message); }
    }
  }

  // Phone width — the app is used on phones.
  where = 'phone width';
  await p.setViewportSize({ width: 390, height: 844 });
  for (const route of ['dashboard', 'leads', 'quotes', 'pos', 'calls', 'voice', 'jobs']) {
    if (!links.some((l) => l[0] === route)) continue;
    where = 'phone ' + route;
    await p.goto(`http://localhost:8765/app/?test#/${route}`);
    await p.waitForTimeout(1200);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 4) note(where, 'SIDEWAYS SCROLL', `page is ${over}px wider than the phone screen`);
    await p.screenshot({ path: `${S}/phone-${route}.png`, fullPage: true });
  }

  fs.writeFileSync(`${S}/findings.json`, JSON.stringify(log, null, 1));
  const byKind = {};
  for (const f of log) byKind[f.kind] = (byKind[f.kind] || 0) + 1;
  console.log('\n--- SUMMARY ---');
  console.log(JSON.stringify(byKind, null, 1));
  console.log('\n--- FINDINGS (deduped) ---');
  const seen = new Set();
  for (const f of log) {
    const k = f.kind + '|' + f.msg.slice(0, 120);
    if (seen.has(k)) continue;
    seen.add(k);
    console.log(`[${f.kind}] ${f.where}: ${f.msg}`);
  }
  await b.close();
})().catch((e) => { console.error('SWEEP DIED:', e.message); process.exit(1); });
