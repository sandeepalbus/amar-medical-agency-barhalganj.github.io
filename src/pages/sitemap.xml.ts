import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Only canonical, indexable, published pages. Draft/noindex pages are never listed.
// Add a path here only after its content is verified (and its page drops `noindex`).
const staticIndexable = ['/', '/opd/', '/doctors/', '/contact/', '/about/', '/editorial-policy/', '/medical-disclaimer/', '/privacy-policy/', '/corrections-policy/', '/pharmacy/', '/faq/', '/services/'];

export const GET: APIRoute = async ({ site }) => {
  const doctors = await getCollection('doctors', (d) => d.data.status === 'verified');
  // Articles only once clinically reviewed (status verified). Production builds contain no draft articles,
  // so the hub and category pages are listed as soon as they hold at least one reviewed article.
  const articles = await getCollection('articles', (a) => a.data.status === 'verified');
  const cats = [...new Set(articles.flatMap((a) => [a.data.category, ...a.data.alsoIn]))];
  const hub = articles.length > 0 ? ['/orthopaedics/'] : [];
  const paths = [...staticIndexable, ...doctors.map((d) => `/doctors/${d.id}/`), ...hub, ...articles.map((a) => `/orthopaedics/${a.id}/`), ...cats.map((c) => `/orthopaedics/${c}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
