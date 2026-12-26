// Bundles every built page (dist/) into ONE self-contained, offline HTML file for review.
// No JavaScript: CSS :target switches pages. Usage: npm run build && node scripts/build-preview.cjs
const fs = require('fs'); const path = require('path');
const dist = path.resolve(__dirname, '..', 'dist');
const outFile = path.resolve(__dirname, '..', 'docs', 'review', 'site-preview.html');

const pages = [
  ['/', 'होम'], ['/opd/', 'OPD समय'], ['/doctors/', 'डॉक्टर सूची'], ['/doctors/dr-avinash-singh/', 'डॉ. अविनाश सिंह (प्रोफ़ाइल)'],
  ['/symptoms/', 'कहाँ तकलीफ़ है?'], ['/orthopaedics/', 'हड्डी रोग जानकारी'], ['/emergency/', 'इमरजेंसी'], ['/contact/', 'संपर्क व रास्ता'],
  ['/about/', 'हमारे बारे में'], ['/editorial-policy/', 'संपादकीय नीति'], ['/medical-disclaimer/', 'चिकित्सा अस्वीकरण'],
  ['/privacy-policy/', 'गोपनीयता नीति'], ['/corrections-policy/', 'सुधार नीति'], ['/404.html', '404 पेज'],
];
// v2 pages, then every built article/category page (label from its <h1>).
pages.splice(1, 0, ['/services/', 'सेवाएँ व विशेषज्ञता']); pages.splice(9, 0, ['/pharmacy/', 'दवा दुकान'], ['/faq/', 'आम सवाल']);
const orthoDir = path.join(dist, 'orthopaedics');
const h1 = (r) => (fs.readFileSync(path.join(dist, r, 'index.html'), 'utf8').match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, r])[1].replace(/<[^>]+>/g, '').trim();
const orthoPages = fs.readdirSync(orthoDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => `/orthopaedics/${d.name}/`);
const isCat = (r) => /class="band band-mist cat-hero"/.test(fs.readFileSync(path.join(dist, r, 'index.html'), 'utf8'));
for (const r of orthoPages.filter(isCat)) pages.push([r, 'विषय: ' + h1(r)]);
for (const r of orthoPages.filter((r) => !isCat(r))) pages.push([r, 'लेख: ' + h1(r)]);
const pid = (r) => 'p-' + (r === '/' ? 'home' : r.replace(/\.html$/, '').replace(/^\/|\/$/g, '').replace(/\//g, '-'));
const read = (r) => fs.readFileSync(path.join(dist, r.endsWith('.html') ? r : path.join(r, 'index.html')), 'utf8');
const known = new Set(pages.map(([r]) => r));

// 1. CSS: linked files + inline <style> from every page, deduped; fonts inlined as base64.
const css = new Set();
for (const [r] of pages) {
  const html = read(r);
  for (const [, href] of html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)) css.add(fs.readFileSync(path.join(dist, href), 'utf8'));
  for (const [, s] of html.matchAll(/<style>([\s\S]*?)<\/style>/g)) css.add(s);
}
let allCss = [...css].join('\n').replace(/url\((\/_astro\/[^)]+\.woff2)\)/g, (_, f) =>
  `url(data:font/woff2;base64,${fs.readFileSync(path.join(dist, f)).toString('base64')})`);

// 2. Link rewriting: site routes -> in-file anchors.
const rewrite = (html) => html.replace(/href="(\/[^"]*)"/g, (m, href) => {
  const [p, hash] = href.split('#');
  if (hash) return `href="#${hash}"`;
  return known.has(p) ? `href="#${pid(p)}"` : m;
});

// 3. Chrome (header, footer, action bar) from the home page; <main> content from each page.
const home = read('/');
const pick = (html, re) => (html.match(re) || [, ''])[1];
const header = rewrite(pick(home, /(<header class="hd"[\s\S]*?<\/header>)/));
const footer = rewrite(pick(home, /(<footer class="ft"[\s\S]*?<\/footer>)/));
const actionbar = rewrite(pick(home, /(<nav class="mab"[\s\S]*?<\/nav>)/));
const mains = pages.map(([r]) => rewrite(pick(read(r), /<main id="main" tabindex="-1">([\s\S]*?)<\/main>/)).replace(/<script[^>]*\ssrc="[^"]*"[^>]*><\/script>/g, ''));
// ids used on more than one page get a per-page suffix (aria-labelledby updated too)
const seen = new Map();
mains.forEach((m) => new Set([...m.matchAll(/\sid="([^"]+)"/g)].map((x) => x[1])).forEach((id) => seen.set(id, (seen.get(id) || 0) + 1)));
const shared = [...seen].filter(([, n]) => n > 1).map(([id]) => id);
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const sections = pages.map(([r, label], i) => {
  let main = mains[i];
  for (const id of shared) main = main.replace(new RegExp(`(id|aria-labelledby)="${esc(id)}"`, 'g'), `$1="${id}--${pid(r)}"`).replace(new RegExp(`href="#${esc(id)}"`, 'g'), `href="#${id}--${pid(r)}"`);
  const noindex = /<meta name="robots" content="noindex/.test(read(r));
  return `<section class="pg" id="${pid(r)}" aria-label="${label}">
  <p class="pv-url"><span>पेज: <code>${r}</code></span>${noindex ? '<span class="pv-ni">Google में नहीं दिखेगा (समीक्षा बाकी)</span>' : '<span class="pv-ok">Google में दिखेगा</span>'}</p>
  ${main}
</section>`;
}).join('\n');

const index = `<details class="pv-index" open>
  <summary>पूर्वावलोकन फ़ाइल: सभी ${pages.length} पेज (यहाँ से चुनें)</summary>
  <ol>${pages.map(([r, l]) => `<li><a href="#${pid(r)}">${l}</a></li>`).join('')}</ol>
  <p>यह समीक्षा के लिए बनी एक फ़ाइल है, असली वेबसाइट नहीं। कॉल, WhatsApp और रास्ता बटन असली नंबर/मैप खोलते हैं। Claude के अंदर देखने पर कॉल बटन शायद न चले; नंबर 88875 27372 हर पेज पर लिखा है।</p>
</details>`;

const previewCss = `
.pg{display:none}
.pg:target,.pg:has(:target){display:block}
body:not(:has(.pg:target)):not(:has(.pg :target)) .pg:first-of-type{display:block}
.pv-index{max-width:var(--page-max);margin:var(--s3) auto 0;padding:var(--s3) var(--s4);background:#fff6e8;color:#5c3300;border:1px solid #f0d3a6;border-radius:var(--radius-control);font-size:var(--fs-small);line-height:1.6}
.pv-index summary{font-weight:700;cursor:pointer;min-height:44px;display:flex;align-items:center}
.pv-index ol{columns:2;column-gap:var(--s5);margin:var(--s2) 0;padding-left:1.4em}
.pv-index li{break-inside:avoid}.pv-index a{display:inline-block;padding-block:6px;color:var(--blue)}
.pv-index p{margin:var(--s2) 0 0}
.pv-url{max-width:var(--page-max);margin:var(--s4) auto 0;padding:0 var(--gutter);display:flex;flex-wrap:wrap;gap:var(--s2) var(--s4);font-size:.8125rem;color:var(--muted)}
.pv-ok{color:var(--green);font-weight:600}.pv-ni{color:var(--amber);font-weight:600}
@media (min-width:960px){.pv-index{margin-inline:auto}}
@media (max-width:959px){.pv-index{margin-inline:var(--s3)}}
`;

const out = `<!doctype html>
<html lang="hi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>पूर्वावलोकन: डॉ. अविनाश सिंह वेबसाइट (सभी पेज)</title>
<meta name="claude:search" content="Review preview of a Hindi-first, mobile-first website for a pharmacy and an orthopaedic doctor's OPD. Pick any page from an index: home, OPD timings, doctor profile, pharmacy, FAQ, symptom finder, 14 Hindi orthopaedic articles with illustrations, topic pages, emergency guidance, contact and policies. Teal-and-orange doctor-first design with clinic cards.">
<style>${allCss}\n${previewCss}</style>
</head>
<body>
<a class="skip" href="#main">मुख्य सामग्री पर जाएँ</a>
${header}
${index}
<main id="main" tabindex="-1">
${sections}
</main>
${footer}
${actionbar}
</body>
</html>
`;
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, out);
const ids = [...out.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const dups = [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))];
const dead = [...out.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]).filter((h) => !ids.includes(h));
console.log(`${outFile}: ${(out.length / 1024).toFixed(0)} KB, ${pages.length} pages`);
console.log(dups.length ? `duplicate ids: ${dups.join(', ')}` : 'no duplicate ids');
console.log(dead.length ? `dead anchors: ${[...new Set(dead)].join(', ')}` : 'all in-file links resolve');
