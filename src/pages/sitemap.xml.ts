import type { APIRoute } from 'astro';

// Hand-kept list of public pages (no 404). Add a line here when a page is added.
const pages: { path: string; priority: string; changefreq: string }[] = [
  { path: '/', priority: '1.0', changefreq: 'monthly' },
  { path: '/consulting/', priority: '0.9', changefreq: 'monthly' },
  { path: '/academics/', priority: '0.9', changefreq: 'monthly' },
  { path: '/executive-coaching/', priority: '0.8', changefreq: 'monthly' },
  { path: '/strategic-resourcing/', priority: '0.8', changefreq: 'monthly' },
  { path: '/about/', priority: '0.8', changefreq: 'monthly' },
  { path: '/engagements/', priority: '0.7', changefreq: 'monthly' },
  { path: '/research/', priority: '0.6', changefreq: 'monthly' },
  { path: '/contact/', priority: '0.7', changefreq: 'yearly' },
  { path: '/privacy/', priority: '0.2', changefreq: 'yearly' },
  { path: '/terms/', priority: '0.2', changefreq: 'yearly' },
];

export const GET: APIRoute = ({ site }) => {
  const base = (site?.href || 'https://ryanandstan.com/').replace(/\/$/, '');
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = pages
    .map(
      (p) =>
        `  <url>\n    <loc>${base}${p.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
