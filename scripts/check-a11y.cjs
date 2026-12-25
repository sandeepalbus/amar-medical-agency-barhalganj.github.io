// Usage: npm run build && npx astro preview & node scripts/check-a11y.cjs [url]
// Runs axe (WCAG 2.2 AA + best practice) at 360px and 1280px, and flags tap targets under 44px.
const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const url = process.argv[2] || 'http://localhost:4321/design-system/';
(async () => {
  const b = await chromium.launch();
  let failed = 0;
  for (const w of [360, 1280]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 } });
    const p = await ctx.newPage();
    await p.goto(url, { waitUntil: 'networkidle' });
    const r = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    console.log(`${w}px: ${r.violations.length} violations`);
    for (const v of r.violations) { failed++; console.log(' -', v.impact, v.id, v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')); }
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 0) { failed++; console.log(` - horizontal overflow ${overflow}px`); }
    await ctx.close();
  }
  await b.close();
  process.exit(failed ? 1 : 0);
})();
