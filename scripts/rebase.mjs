// GitHub Pages preview only: the site is served from /<repo>/ instead of the domain root.
// Astro already prefixes its own bundles with BASE_PATH; this adds the prefix to the
// root-relative links and images written by hand in the pages (href="/about/", src="/brand/...").
// Also makes the preview invisible to search engines. Not used for the Hostinger build.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
if (!base) {
  console.log('rebase: BASE_PATH not set, nothing to do');
  process.exit(0);
}

const dist = 'dist';
const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(html|css|webmanifest)$/.test(f)) files.push(p);
  }
})(dist);

const prefix = (url) => (url.startsWith('/') && !url.startsWith('//') && !url.startsWith(base + '/') ? base + url : url);

for (const file of files) {
  let s = readFileSync(file, 'utf8');
  // single-URL attributes
  s = s.replace(/\b(href|src|action|poster|data-lightbox)="([^"]*)"/g, (m, attr, url) => `${attr}="${prefix(url)}"`);
  // srcset: comma-separated "url width" pairs
  s = s.replace(/\bsrcset="([^"]*)"/g, (m, list) =>
    `srcset="${list.split(',').map((part) => part.trim().replace(/^(\S+)/, (u) => prefix(u))).join(', ')}"`
  );
  // CSS url(/...) in inline styles and stylesheets
  s = s.replace(/url\((['"]?)(\/[^'")]+)\1\)/g, (m, q, url) => `url(${q}${prefix(url)}${q})`);
  // meta refresh redirects (content="0;url=/path/")
  s = s.replace(/(content="\d+;\s*url=)(\/[^"]*)"/g, (m, head, url) => `${head}${prefix(url)}"`);
  // web manifest icon paths
  if (file.endsWith('.webmanifest')) s = s.replace(/"src":\s*"(\/[^"]+)"/g, (m, url) => `"src": "${prefix(url)}"`);
  writeFileSync(file, s);
}

writeFileSync(join(dist, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
writeFileSync(join(dist, '.nojekyll'), '');
console.log(`rebase: prefixed ${files.length} files with ${base}`);
