// Static QA over dist/: internal links resolve, one <h1> per page, unique titles/descriptions,
// canonical present, sitemap lists only indexable pages and every indexable page is listed (except design-system/404).
const fs = require('fs'); const path = require('path');
const dist = path.resolve(__dirname, '..', 'dist');
const pages = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && pages.push(p); } })(dist);
const route = (f) => '/' + path.relative(dist, f).replace(/index\.html$/, '').replace(/\\/g, '/');
const exists = (href) => { const clean = href.split('#')[0].split('?')[0]; if (!clean) return true; const p = path.join(dist, clean); return fs.existsSync(path.join(p, 'index.html')) || (fs.existsSync(p) && fs.statSync(p).isFile()); };
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const inSitemap = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));
const errors = []; const titles = new Map(); const descs = new Map(); const missingTargets = new Map();
for (const f of pages) {
  const r = route(f); const html = fs.readFileSync(f, 'utf8');
  const h1 = (html.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) errors.push(`${r}: ${h1} <h1>`);
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1]; titles.set(title, [...(titles.get(title) || []), r]);
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1]; descs.set(desc, [...(descs.get(desc) || []), r]);
  if (!/<link rel="canonical"/.test(html)) errors.push(`${r}: no canonical`);
  const noindex = /<meta name="robots" content="noindex/.test(html);
  if (noindex && inSitemap.has(r)) errors.push(`${r}: noindex but in sitemap`);
  if (!noindex && !inSitemap.has(r) && !['/404.html', '/design-system/'].includes(r)) errors.push(`${r}: indexable but missing from sitemap`);
  for (const [, href] of html.matchAll(/href="(\/[^"]*)"/g)) {
    if (href.startsWith('//')) continue;
    if (!exists(href)) missingTargets.set(href, [...new Set([...(missingTargets.get(href) || []), r])]);
  }
}
for (const [t, rs] of titles) if (rs.length > 1) errors.push(`duplicate title on ${rs.join(', ')}`);
for (const [d, rs] of descs) if (rs.length > 1) errors.push(`duplicate description on ${rs.join(', ')}`);
for (const [h, rs] of missingTargets) errors.push(`broken link ${h} (from ${rs.join(', ')})`);
console.log(`${pages.length} pages, ${inSitemap.size} in sitemap: ${[...inSitemap].join(' ')}`);
console.log(errors.length ? errors.map((e) => ' ✗ ' + e).join('\n') : ' ✓ all checks passed');
process.exit(errors.length ? 1 : 0);
