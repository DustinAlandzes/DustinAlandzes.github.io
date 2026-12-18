import { chromium } from 'playwright'; import { resolve } from 'node:path'; import { writeFileSync } from 'node:fs';
const D = import.meta.dirname;
const f = { a: (p,t)=>`sysa-${p}-1-desktop${t?'-dark':''}.png`, b: (p,t)=>`sysb-${p}-1-${t?'dark-':''}desktop.png` };
const pages = ['home','blog','post'];
for (const t of [0,1]) {
  const html = `<style>body{margin:0;background:#888;font:600 22px system-ui;color:#fff}.g{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:12px;width:1900px}img{width:100%;display:block}h3{margin:6px 0}</style><div class=g>${pages.map(p=>['a','b'].map(s=>`<div><h3>System ${s.toUpperCase()} · ${p} · ${t?'dark':'light'}</h3><img src="screenshots/${f[s](p,t)}"></div>`).join('')).join('')}</div>`;
  writeFileSync(resolve(D,'cmp.html'), html);
  const b = await chromium.launch(); const pg = await b.newPage({viewport:{width:1924,height:900}});
  await pg.goto('file://'+resolve(D,'cmp.html')); await pg.waitForTimeout(500);
  await pg.screenshot({path: resolve(D,`sheets/systems-${t?'dark':'light'}.png`), fullPage:true}); await b.close();
}
