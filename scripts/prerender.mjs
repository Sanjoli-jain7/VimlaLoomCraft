// Runs after `vite build`. Writes a real HTML file for every page, with
// its own title, description and full text, so Google can read each page
// without running JavaScript.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const { render, pageMeta, siteUrl } = await import(pathToFileURL(path.resolve('.ssr/entry-server.js')).href);
const template = fs.readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`);
  return html.replace(pattern, () => value);
};

for (const [route, meta] of Object.entries(pageMeta)) {
  const url = siteUrl + route;
  let html = template;
  html = swap(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>\n    <link rel="canonical" href="${url}" />`);
  html = swap(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(meta.description)}" />`);
  html = swap(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(meta.title)}" />`);
  html = swap(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(meta.description)}" />`);
  html = swap(html, /<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${siteUrl + meta.image}" />\n    <meta property="og:url" content="${url}" />`);
  html = swap(html, /<div id="root"><\/div>/, `<div id="root" data-route="${route}">${render(route)}</div>`);

  const file = path.join('dist', route, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log('prerendered', route);
}
fs.rmSync('.ssr', { recursive: true, force: true });
