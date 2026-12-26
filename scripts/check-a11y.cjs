// Usage: npm run build && npx astro preview & npm run check:a11y [baseUrl]
// axe (WCAG 2.2 AA + best practice) on every route at 360px and 1280px, plus horizontal-overflow check.
const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const base = process.argv[2] || 'http://localhost:4321';
const routes = ['/', '/opd/', '/doctors/', '/doctors/dr-avinash-singh/', '/contact/', '/symptoms/', '/orthopaedics/', '/emergency/', '/about/', '/editorial-policy/', '/medical-disclaimer/', '/privacy-policy/', '/corrections-policy/', '/design-system/', '/404.html', '/pharmacy/', '/faq/', '/services/', '/orthopaedics/knee-pain/', '/orthopaedics/slip-disc-sciatica/', '/orthopaedics/plaster-care/', '/orthopaedics/bow-legs-knock-knees/', '/orthopaedics/knee/', '/orthopaedics/foot-ankle/'];
(async () => {
  const b = await chromium.launch();
  let failed = 0;
  for (const route of routes) for (const w of [360, 1280]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 } });
    const p = await ctx.newPage();
    await p.goto(base + route, { waitUntil: 'networkidle' });
    const r = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    for (const v of r.violations) { failed++; console.log(`${route} @${w}px:`, v.impact, v.id, v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')); }
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 0) { failed++; console.log(`${route} @${w}px: horizontal overflow ${overflow}px`); }
    await ctx.close();
  }
  await b.close();
  console.log(failed ? `${failed} problem(s)` : `✓ ${routes.length} pages × 2 widths: 0 axe violations, no horizontal overflow`);
  process.exit(failed ? 1 : 0);
})();
