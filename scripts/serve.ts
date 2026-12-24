/**
 * Serves dist/ the way a static host would: /about -> about/index.html,
 * unknown paths -> 404.html with status 404.
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const dist = resolve(import.meta.dirname, '../dist');
const port = Number(process.env.PORT ?? 4173);
const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.avif': 'image/avif', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain',
};

async function find(path: string): Promise<string | null> {
  const base = normalize(join(dist, decodeURIComponent(path)));
  if (!base.startsWith(dist)) return null;
  for (const p of [base, join(base, 'index.html')]) {
    try {
      if ((await stat(p)).isFile()) return p;
    } catch {}
  }
  return null;
}

export function serve() {
  return createServer(async (req, res) => {
    const path = new URL(req.url ?? '/', 'http://x').pathname;
    const file = await find(path);
    const target = file ?? join(dist, '404.html');
    res.writeHead(file ? 200 : 404, { 'Content-Type': types[extname(target)] ?? 'application/octet-stream' });
    res.end(await readFile(target));
  }).listen(port, () => console.log(`http://localhost:${port}`));
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/').replace(/^(?=[A-Za-z]:)/, '/')}`) serve();
