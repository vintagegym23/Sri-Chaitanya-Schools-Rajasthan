/**
 * Production build: client bundle, server bundle, then every route is
 * prerendered to static HTML so pages arrive as real HTML.
 *
 *   npm run build                 placeholders hidden (production)
 *   npm run build:placeholders    placeholders shown (for design comparison)
 */
import { build } from 'vite';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');
const ssrOut = join(root, 'node_modules/.ssr-build');

process.env.SHOW_PLACEHOLDERS = process.argv.includes('--placeholders') ? '1' : '0';

await rm(dist, { recursive: true, force: true });
await build({ root, logLevel: 'warn' });
await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: ssrOut, emptyOutDir: true },
});

const template = await readFile(join(dist, 'index.html'), 'utf8');
const { render, prerenderPaths } = (await import(pathToFileURL(join(ssrOut, 'entry-server.js')).href)) as {
  render: (url: string) => { html: string; head: string };
  prerenderPaths: string[];
};

const page = (url: string) => {
  const { html, head } = render(url);
  return template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);
};

for (const url of prerenderPaths) {
  const file = url === '/' ? join(dist, 'index.html') : join(dist, url, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(url));
  console.log('prerendered', url);
}
await writeFile(join(dist, '404.html'), page('/__not-found__'));
console.log('prerendered 404.html', process.env.SHOW_PLACEHOLDERS === '1' ? '(placeholders shown)' : '');
