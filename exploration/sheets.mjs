import { chromium } from 'playwright';
import { resolve } from 'node:path';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1500, height: 900 } });
await p.goto('file://' + resolve(import.meta.dirname, 'gallery.html')); await p.waitForTimeout(800);
const rows = await p.$$('.row'); const names = ['dark','struct','swiss','three','type','warm'];
const heads = await p.$$eval('h2', hs => hs.map(h => h.textContent));
for (let i = 0; i < rows.length; i++) await rows[i].screenshot({ path: resolve(import.meta.dirname, `sheets/${heads[i]}.png`) });
await b.close(); console.log(heads);
