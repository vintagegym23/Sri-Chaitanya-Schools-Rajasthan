/**
 * Visual check of built pages against the approved design.
 *
 *   npm run build:placeholders && npm run shots -- home
 *   npm run shots -- home --prod      (screenshots of the production build only)
 *
 * For each width (1280, 820, 390) it writes to screenshots-out/<page>/:
 *   <w>-ours.png     the build, full page
 *   <w>-ref.png      design/html/<page>.html rendered in the same browser
 *   <w>-diff.png     pixel differences between the two (red)
 *   <w>-side.png     the design screenshot (left) next to ours (right)
 * and checks 320 px for sideways scrolling.
 */
import { chromium, type Browser, type Page } from '@playwright/test';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { serve } from './serve';

const root = resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const name = args.find((a) => !a.startsWith('--')) ?? 'home';
const prodOnly = args.includes('--prod');
const routeFor: Record<string, string> = { home: '/' };
const route = routeFor[name] ?? `/${name.replace(/^branch-/, 'branches/')}`;
const widths: [number, string][] = [
  [1280, 'desktop'],
  [820, 'tablet'],
  [390, 'phone'],
];
const out = join(root, 'screenshots-out', prodOnly ? `${name}-prod` : name);
const slug = name.startsWith('branch-') ? name.slice('branch-'.length) : null;

/**
 * Approved changes to the reference, applied before comparing:
 * News & Events left out of the navbar, and the branch News link and section
 * removed (client decision, 2026-12-24).
 */
const refCss = `.navl.top a[href="news.html"], .mob a[href="news.html"],
  .navl.top a[href="#news"], .mob a[href="#news"], .bp #news { display: none !important; }`;
/** Ours: hide the live Google map so the drawn map underneath is compared. */
const oursCss = `.mapframe, .map > iframe { visibility: hidden !important; }`;

async function settle(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  // Walk down the page so lazy images load, then return to the top.
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 600) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(30);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(150);
}

async function shoot(browser: Browser, url: string, width: number, file: string, css: string) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  // Keep the branch admissions popup closed for page screenshots.
  if (slug) await page.addInitScript((s) => sessionStorage.setItem(`admissions-popup:${s}`, '1'), slug);
  // The live map is hidden in comparisons; block it so the page can settle.
  await page.route(/maps\.google\.com|google\.com\/maps|maps\.googleapis\.com|maps\.gstatic\.com/, (r) => r.abort());
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: css });
  await settle(page);
  await page.screenshot({ path: file, fullPage: true });
  const size = await page.evaluate(() => ({
    h: document.documentElement.scrollHeight,
    w: document.documentElement.scrollWidth,
  }));
  await page.close();
  return size;
}

/** Diffs two PNGs in a canvas. Returns the share of differing pixels. */
async function diff(browser: Browser, a: string, b: string, file: string) {
  const page = await browser.newPage();
  // tsx wraps named functions in __name(); define it inside the page.
  await page.evaluate('window.__name = (f) => f');
  const toData = async (f: string) => `data:image/png;base64,${(await readFile(f)).toString('base64')}`;
  const result = await page.evaluate(
    async ([srcA, srcB]) => {
      const load = (src: string) =>
        new Promise<HTMLImageElement>((r) => {
          const i = new Image();
          i.onload = () => r(i);
          i.src = src;
        });
      const [ia, ib] = await Promise.all([load(srcA), load(srcB)]);
      const w = Math.max(ia.width, ib.width);
      const h = Math.max(ia.height, ib.height);
      const read = (img: HTMLImageElement) => {
        const c = new OffscreenCanvas(w, h);
        const x = c.getContext('2d')!;
        x.fillStyle = '#fff';
        x.fillRect(0, 0, w, h);
        x.drawImage(img, 0, 0);
        return x.getImageData(0, 0, w, h).data;
      };
      const da = read(ia);
      const db = read(ib);
      const out = new OffscreenCanvas(w, h);
      const ox = out.getContext('2d')!;
      const od = ox.createImageData(w, h);
      let bad = 0;
      const rows: number[] = [];
      for (let p = 0; p < da.length; p += 4) {
        const d = Math.abs(da[p] - db[p]) + Math.abs(da[p + 1] - db[p + 1]) + Math.abs(da[p + 2] - db[p + 2]);
        const g = (da[p] + da[p + 1] + da[p + 2]) / 3;
        if (d > 48) {
          bad++;
          od.data.set([255, 0, 0, 255], p);
          const row = Math.floor(p / 4 / w);
          if (rows[rows.length - 1] !== row) rows.push(row);
        } else od.data.set([g, g, g, 60], p);
      }
      ox.putImageData(od, 0, 0);
      const blob = await out.convertToBlob();
      const buf = new Uint8Array(await blob.arrayBuffer());
      let s = '';
      for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000));
      // Group differing rows into bands for the report.
      const bands: [number, number][] = [];
      for (const r of rows) {
        const last = bands[bands.length - 1];
        if (last && r - last[1] <= 12) last[1] = r;
        else bands.push([r, r]);
      }
      return {
        share: bad / (w * h),
        png: btoa(s),
        bands: bands.filter(([a, b]) => b - a >= 2).slice(0, 25),
        sizes: [ia.width, ia.height, ib.width, ib.height],
      };
    },
    [await toData(a), await toData(b)] as const,
  );
  await writeFile(file, Buffer.from(result.png, 'base64'));
  await page.close();
  return result;
}

/** The design's JPG on the left, our screenshot on the right. */
async function sideBySide(browser: Browser, refJpg: string, ours: string, file: string, width: number) {
  const page = await browser.newPage({ viewport: { width: width * 2 + 60, height: 800 } });
  const src = async (f: string, type: string) => `data:${type};base64,${(await readFile(f)).toString('base64')}`;
  await page.setContent(`<body style="margin:0;background:#888;font:600 20px sans-serif">
    <div style="display:flex;gap:20px;padding:20px;align-items:flex-start">
      <figure style="margin:0"><figcaption style="color:#fff;padding-bottom:8px">Design (${width}px)</figcaption>
        <img src="${await src(refJpg, 'image/jpeg')}" style="display:block;width:${width}px"></figure>
      <figure style="margin:0"><figcaption style="color:#fff;padding-bottom:8px">Build (${width}px)</figcaption>
        <img src="${await src(ours, 'image/png')}" style="display:block;width:${width}px"></figure>
    </div></body>`);
  await page.waitForLoadState('load');
  await page.screenshot({ path: file, fullPage: true, type: 'png' });
  await page.close();
}

const server = serve();
const browser = await chromium.launch();
await mkdir(out, { recursive: true });
const base = `http://localhost:${process.env.PORT ?? 4173}`;
const refHtml = join(root, 'design/html', `${name}.html`);

try {
  for (const [w, label] of widths) {
    const ours = join(out, `${w}-ours.png`);
    const s = await shoot(browser, base + route, w, ours, oursCss);
    let line = `${w}px  ours ${s.w}x${s.h}`;
    if (!prodOnly && existsSync(refHtml)) {
      const ref = join(out, `${w}-ref.png`);
      const r = await shoot(browser, pathToFileURL(refHtml).href, w, ref, refCss);
      const d = await diff(browser, ref, ours, join(out, `${w}-diff.png`));
      line += `  ref ${r.w}x${r.h}  differing pixels ${(d.share * 100).toFixed(2)}%`;
      if (d.bands.length) line += `\n        rows: ${d.bands.map(([a, b]) => `${a}-${b}`).join(' ')}`;
      const jpg = join(root, 'design/screenshots', `${name}-${label}.jpg`);
      if (existsSync(jpg)) await sideBySide(browser, jpg, ours, join(out, `${w}-side.png`), w);
    }
    console.log(line);
  }
  const page = await browser.newPage({ viewport: { width: 320, height: 800 } });
  if (slug) await page.addInitScript((s) => sessionStorage.setItem(`admissions-popup:${s}`, '1'), slug);
  // The live map is hidden in comparisons; block it so the page can settle.
  await page.route(/maps\.google\.com|google\.com\/maps|maps\.googleapis\.com|maps\.gstatic\.com/, (r) => r.abort());
  await page.goto(base + route, { waitUntil: 'networkidle' });
  await settle(page);
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  console.log(`320px  scrollWidth ${sw} ${sw > 320 ? 'SIDEWAYS SCROLL' : 'ok'}`);
  await page.screenshot({ path: join(out, '320-ours.png'), fullPage: true });
} finally {
  await browser.close();
  server.close();
}
console.log('written to', out);
