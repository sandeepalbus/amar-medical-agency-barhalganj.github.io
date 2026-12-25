// Critical patient journeys, run with JavaScript DISABLED on a 360px phone viewport.
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:4321';
const results = [];
const check = (name, ok, info = '') => results.push([ok, name, info]);
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, javaScriptEnabled: false });
  const p = await ctx.newPage();

  await p.goto(base + '/');
  const slip = p.locator('.slip').first();
  check('Home: OPD slip visible in first screen', (await slip.boundingBox()).y < 740);
  const slipText = (await slip.innerText()).replace(/\u00a0/g, ' ');
  check('Home: Sunday Barhalganj timing shown', slipText.includes('हर रविवार') && slipText.includes('10:30 AM') && slipText.includes('6:00 PM'));
  check('Home: Mon–Sat Gorakhpur timing shown', slipText.includes('सोम–शनि') && slipText.includes('2:00 PM') && slipText.includes('7:00 PM'));
  const tels = await p.$$eval('a[href^="tel:"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))]);
  check('All call links use +918887527372', tels.length === 1 && tels[0] === 'tel:+918887527372', tels.join(','));
  const was = await p.$$eval('a[href*="wa.me"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))]);
  check('WhatsApp links use 918887527372', was.length === 1 && was[0] === 'https://wa.me/918887527372', was.join(','));
  const bar = await p.locator('.mab').boundingBox();
  check('Mobile action bar pinned to bottom', bar && Math.round(bar.y + bar.height) === 740);

  // Menu works without JS (<details>)
  await p.click('.nav-mob summary');
  check('Menu opens without JavaScript', await p.locator('.nav-mob nav a[href="/opd/"]').isVisible());

  // Symptom tile → region section
  await p.goto(base + '/');
  await p.click('a[href="/symptoms/#knee"]');
  check('Symptom tile leads to knee section', p.url().endsWith('/symptoms/#knee') && await p.locator('#knee h2').isVisible());

  // Directions from action bar → venues on contact page, both venues with map links
  await p.goto(base + '/');
  await p.click('.mab a[href="/contact/#venues"]');
  const maps = await p.$$eval('.vc a[href*="google.com/maps"]', (as) => as.length);
  check('Contact: both venues have directions links', maps === 2, `found ${maps}`);

  // Content end of page not hidden behind action bar
  await p.goto(base + '/');
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const lastLink = await p.locator('footer .ft-disc').boundingBox();
  check('Footer not covered by action bar', lastLink.y + lastLink.height <= 740 - 64 + 1);

  // Draft profile is noindex
  await p.goto(base + '/doctors/dr-avinash-singh/');
  check('Draft doctor profile is noindex', (await p.locator('meta[name="robots"]').getAttribute('content'))?.startsWith('noindex'));
  // Articles: unreviewed drafts are noindex, carry red flags, and name no reviewer.
  await p.goto(base + '/orthopaedics/slip-disc-sciatica/');
  check('Draft article is noindex', (await p.locator('meta[name="robots"]').getAttribute('content') || '').includes('noindex'));
  check('Article shows red flags incl. 108', (await p.locator('.rf').innerText()).includes('108'));
  check('Article shows review pending, no reviewer name', await p.locator('.mrn .pending').isVisible());
  check('Article links to OPD call', await p.locator('.cta a[href="tel:+918887527372"]').count() > 0);
  await p.goto(base + '/pharmacy/');
  check('Pharmacy page lists home delivery', (await p.locator('main').innerText()).includes('होम डिलीवरी'));

  await b.close();
  for (const [ok, n, i] of results) console.log(`${ok ? '✓' : '✗'} ${n}${!ok && i ? ` (${i})` : ''}`);
  process.exit(results.every((r) => r[0]) ? 0 : 1);
})();
