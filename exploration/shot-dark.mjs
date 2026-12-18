// Usage: node shot-dark.mjs sysa  -> screenshots/<name>-{desktop,mobile}-dark(.png|-full.png), emulates prefers-color-scheme: dark
import { chromium } from 'playwright';
import { readdirSync } from 'node:fs';
import { resolve, basename } from 'node:path';
const root = import.meta.dirname, vdir = resolve(root, 'variants'), sdir = resolve(root, 'screenshots');
const only = process.argv[2] || '';
const sizes = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
const browser = await chromium.launch();
for (const f of readdirSync(vdir).filter(f => f.endsWith('.html') && f.includes(only))) for (const [k, vp] of Object.entries(sizes)) {
  const ctx = await browser.newContext({ viewport: vp, colorScheme: 'dark' });
  const page = await ctx.newPage();
  await page.goto('file://' + resolve(vdir, f)); await page.waitForLoadState('networkidle').catch(() => {});
  await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(1500);
  const n = basename(f, '.html');
  await page.screenshot({ path: resolve(sdir, `${n}-${k}-dark.png`) });
  await page.screenshot({ path: resolve(sdir, `${n}-${k}-dark-full.png`), fullPage: true });
  await ctx.close();
}
await browser.close();
