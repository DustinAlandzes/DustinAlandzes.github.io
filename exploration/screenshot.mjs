// Usage: node screenshot.mjs [variant-glob-substring]   -> screenshots/<name>-{desktop,mobile}.png + gallery.html
import { chromium } from 'playwright';
import { readdirSync, mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { resolve, basename } from 'node:path';
const root = import.meta.dirname, vdir = resolve(root, 'variants'), sdir = resolve(root, 'screenshots');
const only = process.argv[2];
mkdirSync(sdir, { recursive: true });
const all = readdirSync(vdir).filter(f => f.endsWith('.html')).sort();
const names = all.filter(f => !only || f.includes(only));
const sizes = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
const browser = await chromium.launch();
for (const f of names) for (const [k, vp] of Object.entries(sizes)) {
  const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 1 });
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('file://' + resolve(vdir, f)); await page.waitForLoadState('networkidle').catch(()=>{}); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(600);
  await page.screenshot({ path: resolve(sdir, `${basename(f, '.html')}-${k}.png`) });   // above-the-fold
  await page.screenshot({ path: resolve(sdir, `${basename(f, '.html')}-${k}-full.png`), fullPage: true });
  if (errs.length) console.warn(f, k, 'PAGE ERRORS:', errs.join('; '));
  await page.close();
}
await browser.close();
const groups = {};
for (const f of all) { const n = basename(f, '.html'); const g = n.replace(/-\d+$/, ''); (groups[g] ??= []).push(n); }
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const html = `<!doctype html><meta charset=utf-8><title>Gallery</title><style>
body{font:14px system-ui;margin:24px;background:#eee;color:#111}h2{margin:32px 0 8px;text-transform:uppercase;letter-spacing:.08em;font-size:13px}
.row{display:flex;flex-wrap:wrap;gap:20px}.card{background:#fff;padding:10px;border-radius:6px;box-shadow:0 1px 3px #0003}
.card b{display:block;margin-bottom:6px}.pair{display:flex;gap:10px;align-items:flex-start}
.pair img{display:block;border:1px solid #ddd}.d{width:560px}.m{width:150px}a{color:inherit}</style><h1>Exploration gallery</h1>
${Object.entries(groups).map(([g, ns]) => `<h2>${esc(g)}</h2><div class=row>${ns.map(n => `<div class=card><b><a href="variants/${n}.html">${esc(n)}</a></b><div class=pair>
<a href="screenshots/${n}-desktop-full.png"><img class=d src="screenshots/${n}-desktop.png"></a>
<a href="screenshots/${n}-mobile-full.png"><img class=m src="screenshots/${n}-mobile.png"></a></div></div>`).join('')}</div>`).join('')}`;
writeFileSync(resolve(root, 'gallery.html'), html);
console.log(`${names.length} variants, gallery.html written`);
