// Money check: read every quote, payment and balance off the screen and check the arithmetic.
const { chromium } = require('playwright');
const fs = require('fs');
const S = '/tmp/claude-0/money';
fs.mkdirSync(S, { recursive: true });
const out = [];
const say = (s) => { console.log(s); out.push(s); };
const eur = (t) => (String(t).match(/€\s?-?[\d,]+(?:\.\d\d)?/g) || []).map((x) => Number(x.replace(/[€,\s]/g, '')));

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1400, height: 1100 } })).newPage();
  p.on('pageerror', (e) => say('CRASH: ' + e.message));
  const go = async (r) => { await p.goto('http://localhost:8765/app/?test#/' + r, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1500); };

  await p.goto('http://localhost:8765/app/?test', { waitUntil: 'domcontentloaded' });
  await p.getByLabel('Email').fill('owner@test.mt');
  await p.getByLabel('Password').fill('test1234');
  await p.getByRole('button', { name: /sign in/i }).click();
  await p.waitForSelector('.app.shell', { timeout: 20000 });

  // ---- Every quote: do the lines add up to the total the app prints? ----
  await go('quotes');
  const n = await p.locator('.qtr').count();
  say(`QUOTES: ${n} in the list`);
  const listTotals = {};
  for (let i = 0; i < n; i++) {
    const row = await p.locator('.qtr').nth(i).innerText();
    const no = (row.match(/QT-\d+/) || ['?'])[0];
    listTotals[no] = eur(row).pop();
  }
  say('  list says: ' + Object.entries(listTotals).map(([k, v]) => `${k}=${v}`).join(', '));

  for (let i = 0; i < n; i++) {
    await go('quotes');
    await p.locator('.qtr').nth(i).click();
    await p.waitForTimeout(1500);
    const body = await p.locator('.mainwrap').innerText();
    const no = (body.match(/QT-\d+/) || ['?'])[0];
    await p.screenshot({ path: `${S}/quote-${no}.png`, fullPage: true });
    // the printed totals block
    const sub = (body.match(/Subtotal[^\n]*\n?[^\n]*/i) || [''])[0];
    const vat = (body.match(/VAT[^\n]*\n?[^\n]*/i) || [''])[0];
    const tot = (body.match(/Total[^\n]*\n?[^\n]*/i) || [''])[0];
    const dis = (body.match(/Discount[^\n]*\n?[^\n]*/i) || [''])[0];
    const sN = eur(sub)[0]; const vN = eur(vat)[0]; const tN = eur(tot)[0]; const dN = eur(dis)[0];
    say(`\n${no}`);
    say(`  subtotal ${sN}  discount ${dN ?? '-'}  vat ${vN}  total ${tN}`);
    if (sN != null && vN != null && tN != null) {
      const expect = Math.round(((sN - (dN || 0)) + vN) * 100) / 100;
      say(Math.abs(expect - tN) < 0.02
        ? `  adds up (${sN}${dN ? ' − ' + dN : ''} + ${vN} = ${tN})`
        : `  *** DOES NOT ADD UP: ${sN}${dN ? ' − ' + dN : ''} + ${vN} = ${expect}, but the app says ${tN} ***`);
    }
    if (listTotals[no] != null && tN != null && Math.abs(listTotals[no] - tN) > 0.02) {
      say(`  *** THE LIST AND THE QUOTE DISAGREE: list ${listTotals[no]}, quote ${tN} ***`);
    }
  }

  // ---- Money to collect: does the big number equal the rows under it? ----
  await go('money');
  const m = await p.locator('.mainwrap').innerText();
  await p.screenshot({ path: `${S}/money.png`, fullPage: true });
  const all = eur(m);
  const top = all[0]; const rows = all.slice(1);
  say(`\nMONEY TO COLLECT: headline ${top}, rows ${rows.join(' + ')} = ${rows.reduce((a, c) => a + c, 0)}`);
  say(Math.abs(top - rows.reduce((a, c) => a + c, 0)) < 0.02 ? '  adds up' : '  *** HEADLINE DOES NOT MATCH THE ROWS ***');

  // ---- Take payment: the till list and its takings ----
  await go('pos');
  const pos = await p.locator('.mainwrap').innerText();
  await p.screenshot({ path: `${S}/pos.png`, fullPage: true });
  say('\nTAKE PAYMENT screen:');
  say('  ' + pos.split('\n').filter((l) => l.trim()).slice(0, 18).join('\n  '));

  // ---- Targets & report ----
  await go('report');
  await p.screenshot({ path: `${S}/report.png`, fullPage: true });
  const rep = await p.locator('.mainwrap').innerText();
  say('\nTARGETS & REPORT:');
  say('  ' + rep.split('\n').filter((l) => l.trim()).slice(0, 20).join('\n  '));

  fs.writeFileSync(`${S}/money.txt`, out.join('\n'));
  await b.close();
})().catch((e) => { console.error('DIED:', e.message); process.exit(1); });
