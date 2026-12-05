/**
 * Build-time prerender (static site generation).
 *
 * `npm run build` first builds the client (dist/) and a Node-side bundle of the
 * app (dist-ssr/). This script renders the app to HTML and writes it into
 * dist/index.html, so crawlers and link previews receive real content without
 * executing JavaScript. In the browser React then "hydrates" that markup.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const htmlPath = path.join(root, 'dist', 'index.html');
const serverEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const { render } = await import(pathToFileURL(serverEntry).href);
const template = fs.readFileSync(htmlPath, 'utf8');

const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error(`Prerender: "${marker}" not found in dist/index.html`);

const appHtml = render();
if (!appHtml.includes('<h1')) throw new Error('Prerender: rendered HTML contains no <h1> — something is wrong.');

fs.writeFileSync(htmlPath, template.replace(marker, `<div id="root">${appHtml}</div>`));
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });

console.log(`Prerendered dist/index.html (${(appHtml.length / 1024).toFixed(1)} KB of HTML)`);
