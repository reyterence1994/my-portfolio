// Writes one plain HTML file per page into the build folder.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { stories, visibleStories, renderPages } from '../.ssr/render.js';
import { siteAddress } from './site-address.mjs';

const out = process.env.OUT_DIR ?? 'dist';
const template = readFileSync(join(out, 'index.html'), 'utf8');
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const site = siteAddress(process.env);
const showAll = process.env.SHOW_ALL_STORIES === '1';

for (const page of renderPages({ showAll, now: new Date().toISOString().slice(0, 7) })) {
  const title = escape(page.title);
  const description = escape(page.description);
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${site}${page.path}">`,
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${site}${page.path}">`,
    `<meta property="og:image" content="${site}/share.png">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
  ].join('\n    ');
  const file = join(out, page.path === '/' ? 'index.html' : `${page.path}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, template.replace('<!--head-->', () => head).replace('<!--app-->', () => page.html));
}

// Screenshots of a hidden story must not be reachable either.
const visible = new Set(visibleStories(showAll).map((story) => story.slug));
for (const { slug } of stories) {
  if (!visible.has(slug)) rmSync(join(out, 'shots', slug), { recursive: true, force: true });
}
rmSync('.ssr', { recursive: true });
