/**
 * Social share images and brand icons. Run locally, not in the deploy build
 * (it needs a browser):
 *
 *   npm run build            # so dist/ exists
 *   npx vite preview --port 4791 &   (or any static server on dist/)
 *   node scripts/og.mjs http://localhost:4791
 *
 * Writes public/og/default.png, public/og/apps/<slug>.png,
 * public/og/blog/<slug>.png and the favicon / app icon PNGs. Commit them.
 * Re-run after adding an app or a post.
 */
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import matter from 'gray-matter';
import puppeteer from 'puppeteer';

const BASE = process.argv[2] || 'http://localhost:4791';
const only = process.argv[3]; // optional: "apps", "blog", "brand"

await build({ entryPoints: ['src/data/catalog.ts'], bundle: true, format: 'esm', platform: 'node', outfile: '/tmp/pg-catalog.mjs', logLevel: 'error' });
const cat = await import('/tmp/pg-catalog.mjs?' + Date.now());

const font = (p) => 'data:font/woff2;base64,' + fs.readFileSync(p).toString('base64');
const TEXT = font('node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2');
const DISPLAY = font('node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2');
const MARK = 'data:image/png;base64,' + fs.readFileSync('scripts/assets/brand-mark.png').toString('base64');

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const shell = (body, glow = '255 160 84') => `<!doctype html><html><head><style>
@font-face{font-family:G;src:url(${TEXT}) format('woff2');font-weight:100 900}
@font-face{font-family:D;src:url(${DISPLAY}) format('woff2');font-weight:200 800}
*{box-sizing:border-box;margin:0}
html,body{width:1200px;height:630px;background:#06101A;color:#FBF7EF;font-family:G;overflow:hidden;-webkit-font-smoothing:antialiased}
.bg{position:absolute;inset:0;background:
 radial-gradient(60% 80% at 85% 10%, rgb(${glow} / .38), transparent 60%),
 radial-gradient(50% 60% at 0% 100%, rgb(${glow} / .14), transparent 60%), linear-gradient(180deg,#12355A,#0A1826 70%,#06101A)}
.grid{display:none}
.mono{font-size:21px;font-weight:600;color:#C9D2DA}
.serif{font-family:D}
.grad{color:#FFB454}
.brand{position:absolute;left:64px;bottom:52px;display:flex;align-items:center;gap:14px;font-size:22px;font-weight:600;letter-spacing:-.02em}
.mark{width:48px;height:48px;border-radius:30%;box-shadow:0 0 0 1px rgba(255,255,255,.14),0 8px 24px -8px rgba(255,170,84,.4)}
.icon{border-radius:22.5%;box-shadow:0 0 0 1px rgba(255,255,255,.1),0 20px 50px -12px rgba(0,0,0,.8)}
.shot{position:absolute;width:250px;border-radius:24px;box-shadow:0 0 0 1px rgba(255,255,255,.1),0 40px 80px -20px rgba(0,0,0,.9)}
</style></head><body><div class="bg"></div><div class="grid"></div>${body}</body></html>`;

// The home page sky, painted by the same shader (src/lib/sky.ts).
const SKIES = [6.2, 6.8, 8.6, 11, 17.5, 19.6, 20.6, 22.2];
const skies = {};
const scene = (h) => `<img src="${skies[h]}" style="position:absolute;inset:0;width:1200px;height:630px"><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,18,34,.5),rgba(4,18,34,.22) 55%,rgba(4,18,34,.72))"></div>`;

const brandRow = `<div class="brand"><img class="mark" src="${MARK}">PG App Studios<span class="mono" style="margin-left:10px">pgappstudios.com</span></div>`;

const triplet = (hex) => [0, 2, 4].map((i) => parseInt(hex.replace('#', '').slice(i, i + 2), 16)).join(' ');

function appCard(app) {
  const shots = cat.screensFor(app).slice(0, 3);
  const glow = triplet(cat.accentFor(app));
  const name = esc(cat.shortName(app));
  const shotsHtml = shots.length
    ? `<img class="shot" src="${BASE}${shots[0]}" style="right:300px;top:120px;transform:rotate(-7deg);opacity:.85">
       <img class="shot" src="${BASE}${shots[2] || shots[1]}" style="right:20px;top:110px;transform:rotate(7deg);opacity:.85">
       <img class="shot" src="${BASE}${shots[1] || shots[0]}" style="right:150px;top:70px;width:280px;z-index:2">`
    : `<img src="${BASE}${app.image.startsWith('/') ? app.image : '/' + app.image}" style="position:absolute;right:56px;top:120px;width:520px;border-radius:24px;box-shadow:0 0 0 1px rgba(255,255,255,.1)">`;
  return shell(
    `${shotsHtml}
     <div style="position:absolute;left:64px;top:64px;width:600px">
       <img class="icon" src="${BASE}${cat.iconFor(app)}" width="112" height="112">
       <div class="mono" style="margin-top:36px">${esc(cat.groupById(cat.groupOf(app)).label)}</div>
       <div style="margin-top:14px;font-family:D;font-size:${name.length > 16 ? 62 : 76}px;font-weight:800;letter-spacing:-.03em;line-height:1">${name}</div>
       <div class="serif" style="margin-top:18px;font-size:34px;line-height:1.2;font-weight:600;color:#E6ECF1;max-width:540px">${esc(app.tagline || '')}</div>
     </div>${brandRow}`,
    glow
  );
}

function relatedApp(meta, content) {
  const ids = [...content.matchAll(/apps\.apple\.com\/(?:[a-z]{2}\/)?app\/(?:[^/\s)]+\/)?id(\d+)/g)].map((m) => m[1]);
  for (const id of ids) {
    const a = cat.iosApps.find((x) => cat.storeId(x) === id);
    if (a) return a;
  }
  const hay = `${meta.slug} ${meta.title} ${(meta.tags || []).join(' ')}`.toLowerCase();
  return cat.iosApps.find((a) => hay.includes((a.slug || '').split('-')[0]) && (a.slug || '').length > 4);
}

// Blog previews never show an app screenshot: the Algarve scene from the home
// page, at an hour that depends on the post, with the title and date.
function postCard(meta, app) {
  const t = esc(meta.title);
  const size = t.length > 70 ? 58 : t.length > 48 ? 66 : 76;
  const hour = SKIES[[...meta.slug].reduce((n, c) => n + c.charCodeAt(0), 0) % SKIES.length];
  const d = String(meta.updatedDate || meta.date).slice(0, 10);
  const date = new Date(`${d}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return shell(
    `${scene(hour)}
     <div style="position:absolute;left:64px;top:60px;width:1000px">
       <div style="display:flex;align-items:center;gap:16px">
         ${app ? `<img class="icon" src="${BASE}${cat.iconFor(app)}" width="60" height="60">` : ''}
         <span class="mono" style="color:#FBF7EF">${esc(meta.category)} · ${date}</span>
       </div>
       <div class="serif" style="margin-top:30px;font-size:${size}px;font-weight:800;letter-spacing:-.025em;line-height:1.02;text-wrap:balance">${t}</div>
     </div>${brandRow}`
  );
}

const defaultCard = () =>
  shell(
    `${scene(6.2)}
     <div style="position:absolute;left:64px;top:64px;width:900px">
       <div class="serif" style="font-size:112px;font-weight:800;letter-spacing:-.035em;line-height:.93">An app for every hour of your day</div>
       <div style="margin-top:26px;font-size:28px;font-weight:500">${cat.iosApps.length} iPhone apps, made in the Algarve</div>
     </div>${brandRow}`
  );

const iconHtml = (size) => `<!doctype html><html><head><style>
html,body{margin:0;width:${size}px;height:${size}px;background:#06101A}
img{display:block;width:${size}px;height:${size}px}
</style></head><body><img src="${MARK}"></body></html>`;

const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage();
{
  const js = await build({ entryPoints: ['src/lib/sky.ts'], bundle: true, format: 'iife', globalName: 'S', write: false, logLevel: 'error' });
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
  for (const h of SKIES) {
    await page.setContent('<style>body{margin:0}canvas{display:block;width:1200px;height:630px}</style><canvas></canvas>');
    await page.addScriptTag({ content: js.outputFiles[0].text });
    await page.evaluate((h) => new Promise((ok) => { S.startSky(document.querySelector('canvas'), h, () => setTimeout(ok, 150)); }), h);
    skies[h] = 'data:image/jpeg;base64,' + (await page.screenshot({ type: 'jpeg', quality: 92, encoding: 'base64' }));
  }
}
const shoot = async (html, out, w = 1200, h = 630, transparent = false) => {
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load', timeout: 60000 });
  await page.evaluate(() => Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))));
  await page.evaluate(() => document.fonts.ready);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await page.screenshot({ path: out, omitBackground: transparent });
};

let n = 0;
if (!only || only === 'brand') {
  await shoot(defaultCard(), 'public/og/default.png'); n++;
  for (const [size, out] of [[512, 'public/icon-512.png'], [180, 'public/apple-touch-icon.png'], [32, 'public/favicon-32.png'], [64, '/tmp/pg-fav64.png']]) {
    await shoot(iconHtml(size), out, size, size, size !== 180); n++;
  }
}
if (!only || only === 'apps') {
  for (const app of cat.products) {
    await shoot(appCard(app), `public/og/apps/${app.slug}.png`);
    n++;
  }
}
if (!only || only === 'blog') {
  for (const f of fs.readdirSync('src/content/blog').filter((f) => f.endsWith('.md'))) {
    const { data, content } = matter(fs.readFileSync(path.join('src/content/blog', f), 'utf8'));
    await shoot(postCard(data, relatedApp(data, content)), `public/og/blog/${data.slug}.png`);
    n++;
  }
}
await browser.close();
console.log(`wrote ${n} images`);
