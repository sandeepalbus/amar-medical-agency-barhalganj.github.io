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
  const card = p.locator('.cc').first();
  check('Home: first clinic card starts in first screen', (await card.boundingBox()).y < 740);
  const cards = (await p.locator('.clinics').innerText()).replace(/\u00a0/g, ' ');
  check('Home: Sunday Barhalganj timing shown', cards.includes('प्रत्येक रविवार') && cards.includes('10:30 AM') && cards.includes('6:00 PM'));
  check('Home: Mon–Sat Gorakhpur timing shown', cards.includes('सोमवार – शनिवार') && cards.includes('2:00 PM') && cards.includes('7:00 PM'));
  check('Call button visible in first screen (clinic card)', await p.locator('.cc a[href^="tel:"]').first().isVisible());
  const tels = await p.$$eval('a[href^="tel:"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))]);
  check('All call links use +918887527372', tels.length === 1 && tels[0] === 'tel:+918887527372', tels.join(','));
  const was = await p.$$eval('a[href*="wa.me"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))]);
  check('WhatsApp links use 918887527372', was.length === 1 && was[0] === 'https://wa.me/918887527372', was.join(','));
  const bar = await p.locator('.mab').boundingBox();
  check('Bottom tab bar pinned to bottom', bar && Math.abs(740 - (bar.y + bar.height)) <= 8, bar && String(bar.y + bar.height));
  check('Home tab marked current', (await p.locator('.mab a[aria-current="page"]').getAttribute('href')) === '/');

  // Menu works without JS (<details>)
  await p.click('.nav-mob summary');
  check('Menu opens without JavaScript', await p.locator('.nav-mob nav a[href="/contact/"]').isVisible());
  check('Menu has a call button', await p.locator('.nav-mob .mob-call a[href^="tel:"]').isVisible());

  // Problem tile leads to a page about that problem
  await p.goto(base + '/');
  await p.locator('.pt-a').first().click();
  check('Problem tile opens knee page', /\/orthopaedics\/knee-pain\/$|\/symptoms\/#knee$/.test(p.url()), p.url());

  // Clinic tab → clinics page, both venues with map links
  await p.goto(base + '/');
  await p.click('.mab a[href="/contact/"]');
  const maps = await p.$$eval('.cc a[href*="google.com/maps"]', (as) => as.length);
  check('Clinics page: both venues have directions links', maps === 2, `found ${maps}`);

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
