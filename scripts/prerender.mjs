import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distHtmlPath = path.join(rootDir, 'dist', 'index.html');
const ssrEntryPath = path.join(rootDir, 'dist-ssr', 'entry-server.js');

const { render } = await import(pathToFileURL(ssrEntryPath).href);
const appHtml = render();

const template = fs.readFileSync(distHtmlPath, 'utf-8');
const rendered = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

if (rendered === template) {
  throw new Error('Prerender failed: <div id="root"></div> placeholder not found in dist/index.html');
}

fs.writeFileSync(distHtmlPath, rendered, 'utf-8');
fs.rmSync(path.join(rootDir, 'dist-ssr'), { recursive: true, force: true });
console.log('Prerendered full SEO HTML into dist/index.html (' + rendered.length + ' bytes)');
