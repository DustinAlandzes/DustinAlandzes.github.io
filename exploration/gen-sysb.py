# Disposable generator: emits the three sysb pages with byte-identical :root + shared CSS/header/footer/JS.
import os, re
HERE = os.path.dirname(os.path.abspath(__file__))
LIGHT = """--bg:#FFFCF0;--ink:#100F0F;--dim:#6F6E69;--rule:rgba(16,15,15,.14);--hover-bg:rgba(16,15,15,.045);--code-bg:rgba(16,15,15,.06);--accent:#0366d6;--on-accent:#FFFCF0;
--tok-k:#6F6E69;--tok-s:#7a5a2f;--tok-c:#75736d;--tok-f:#100F0F;--tok-t:#4b5f6b;"""
DARK = """--bg:#261412;--ink:#FFFCF0;--dim:#b0a79d;--rule:rgba(255,252,240,.16);--hover-bg:rgba(255,252,240,.07);--code-bg:rgba(255,252,240,.08);--accent:#7aceff;--on-accent:#261412;
--tok-k:#b0a79d;--tok-s:#d1a96b;--tok-c:#8f857b;--tok-f:#FFFCF0;--tok-t:#8fb0c2;"""
ROOT = f""":root{{color-scheme:light dark;
/* palette (light; dark overrides follow) */
{LIGHT}
/* font families: mono is the chrome, serif is long prose only */
--font-mono:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace;--font-serif:"Newsreader",Georgia,"Times New Roman",serif;
/* type scale */
--fs-xs:.75rem;--fs-s:.8125rem;--fs-m:.875rem;--fs-l:1rem;--fs-prose:1.125rem;--fs-xl:1.25rem;--fs-2xl:1.75rem;
--lh-tight:1.2;--lh-ui:1.6;--lh-prose:1.7;--lh-code:1.7;--w-reg:400;--w-bold:700;--ls-tight:-.01em;
/* spacing scale */
--sp-1:.25rem;--sp-2:.5rem;--sp-3:.75rem;--sp-4:1rem;--sp-5:1.5rem;--sp-6:2.5rem;--sp-7:4rem;--sp-8:6rem;
--pad-x:clamp(1.25rem,5vw,3rem);--pad-top:clamp(2rem,6vw,4rem);--pad-bottom:var(--sp-8);--col-date:11ch;--col-num:3ch;--dots-lift:-.4em;--shift:.75rem;--badge:2rem;--globe-size:4.5rem;
/* measure */
--measure-page:48rem;--measure-prose:65ch;
/* radii, hairline, focus */
--r-0:0;--r-s:.1875rem;--hairline:1px;--focus-w:2px;--focus-off:3px;--ul-off:.2em;--ul-w:1px;
/* motion */
--ease:cubic-bezier(.2,.6,.2,1);--dur-fast:.15s;--dur:.25s;--dur-slow:.6s;
/* home-only globe */
--globe-op:.85;--globe-dot:.045;--globe-spin:.12;
}}
@media(prefers-color-scheme:dark){{:root:not([data-theme=light]){{color-scheme:dark;
{DARK}}}}}
:root[data-theme=light]{{color-scheme:light}}
:root[data-theme=dark]{{color-scheme:dark;
{DARK}}}"""

SHARED = """/* ===== SHARED (identical in sysb-home-1, sysb-blog-1, sysb-post-1) ===== */
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:var(--w-reg) var(--fs-m)/var(--lh-ui) var(--font-mono);-webkit-font-smoothing:antialiased}
.page{max-width:calc(var(--measure-page) + 2*var(--pad-x));margin:0 auto;padding:var(--pad-top) var(--pad-x) var(--pad-bottom)}
p,ul,ol,h1,h2,h3,figure{margin:0}ul,ol{padding:0;list-style:none}
:focus-visible{outline:var(--focus-w) solid var(--accent);outline-offset:var(--focus-off)}
::selection{background:var(--accent);color:var(--on-accent)}
[hidden]{display:none!important}
.sr{position:absolute;width:var(--hairline);height:var(--hairline);overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
a{color:inherit;text-decoration:none}
.link{text-decoration:underline;text-decoration-thickness:var(--ul-w);text-decoration-color:var(--dim);text-underline-offset:var(--ul-off);transition:text-decoration-color var(--dur-fast)}
.link:hover{text-decoration-color:var(--ink)}
.dim{color:var(--dim)}
.when{color:var(--dim);white-space:nowrap;font-variant-numeric:tabular-nums}
/* headings: mono, markdown-style prefix */
h1{font:var(--w-bold) var(--fs-2xl)/var(--lh-tight) var(--font-mono);letter-spacing:var(--ls-tight);text-wrap:balance}h1::before{content:"# ";color:var(--dim)}
h2{font:var(--w-bold) var(--fs-xl)/var(--lh-tight) var(--font-mono)}h2::before{content:"## ";color:var(--dim)}
h3{font:var(--w-bold) var(--fs-l)/var(--lh-tight) var(--font-mono)}h3::before{content:"### ";color:var(--dim)}
/* long prose only: serif */
.prose,.desc{font-family:var(--font-serif)}
.desc{color:var(--dim);font-size:var(--fs-l);line-height:var(--lh-ui)}
.prose{font-size:var(--fs-prose);line-height:var(--lh-prose);max-width:var(--measure-prose)}
/* header / nav / theme toggle */
.site-head{display:grid;grid-template-columns:1fr auto;gap:var(--sp-4) var(--sp-4);align-items:start;margin-bottom:var(--sp-7)}
.site-id{display:flex;align-items:center;gap:var(--sp-4)}
.name{display:block;font-weight:var(--w-bold);font-size:var(--fs-l);line-height:var(--lh-tight)}.role{display:block;color:var(--dim);margin-top:var(--sp-1)}
.site-nav{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:var(--sp-1) var(--sp-5);font-size:var(--fs-s);color:var(--dim)}
.site-nav a{padding:var(--sp-1) 0;border-bottom:var(--ul-w) solid transparent;transition:color var(--dur-fast),border-color var(--dur-fast)}
.site-nav a:hover{color:var(--ink)}.site-nav a[aria-current]{color:var(--ink);border-bottom-color:var(--ink)}
.theme{font:inherit;font-size:var(--fs-s);color:var(--dim);background:none;border:var(--hairline) solid var(--rule);border-radius:var(--r-s);padding:var(--sp-1) var(--sp-2);cursor:pointer;transition:color var(--dur-fast),border-color var(--dur-fast)}
.theme:hover{color:var(--ink);border-color:var(--ink)}
/* footer */
.site-foot{display:flex;justify-content:space-between;flex-wrap:wrap;gap:var(--sp-2) var(--sp-5);margin-top:var(--sp-8);padding-top:var(--sp-4);border-top:var(--hairline) solid var(--rule);font-size:var(--fs-s);color:var(--dim)}
.site-foot nav{display:flex;flex-wrap:wrap;gap:var(--sp-1) var(--sp-4)}.site-foot a:hover{color:var(--ink)}
/* row list: hairline rules, tint + shift + underlined title on hover */
.rows{border-top:var(--hairline) solid var(--rule)}.rows>li{border-bottom:var(--hairline) solid var(--rule)}
.row{display:grid;position:relative;padding:var(--sp-3) 0;transition:padding var(--dur) var(--ease),background var(--dur)}
.row:hover{background:var(--hover-bg);padding-inline:var(--shift)}
.row:hover .ttl{text-decoration:underline;text-decoration-thickness:var(--ul-w);text-underline-offset:var(--ul-off)}
.row:active .ttl{color:var(--accent)}
.ttl{font-weight:var(--w-bold)}
/* tags and filter chips */
.tags{display:flex;flex-wrap:wrap;gap:0 var(--sp-3);color:var(--dim)}
.tag{color:var(--dim);transition:color var(--dur-fast)}.tag::before{content:"#"}.tag:hover{color:var(--ink);text-decoration:underline;text-underline-offset:var(--ul-off)}
.chips{display:flex;flex-wrap:wrap;gap:var(--sp-1) var(--sp-3)}
.chip{font:inherit;color:var(--dim);background:none;border:0;padding:0;cursor:pointer}.chip::before{content:"["}.chip::after{content:"]"}
.chip:hover{color:var(--ink)}.chip[aria-pressed=true]{color:var(--accent);text-decoration:underline;text-underline-offset:var(--ul-off)}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
/* breakpoint 40rem is the one literal: media queries cannot read custom properties */
@media(max-width:40rem){.site-head{margin-bottom:var(--sp-6)}}
/* ===== END SHARED ===== */"""

HEADHTML = """<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<link rel="alternate" type="application/rss+xml" title="Dustin Alandzes" href="rss.xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&display=swap" rel="stylesheet">
<script>try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}</script>"""

def header(active, globe=False):
    nav = [("Home","sysb-home-1.html","home"),("Work","sysb-home-1.html#work",""),("Certifications","sysb-home-1.html#certs",""),("Projects","sysb-home-1.html#projects",""),("Contact","sysb-home-1.html#contact",""),("Blog","sysb-blog-1.html","blog")]
    cur=' aria-current="page"'
    links = "".join(f'<a href="{h}"{cur if (k and k==active) else ""}>{n}</a>' for n,h,k in nav)
    g = '<span class="globe" aria-hidden="true"><svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linecap="round"><circle cx="50" cy="50" r="36" stroke-width="2.2" stroke-dasharray="0.1 3.4"/><ellipse cx="50" cy="50" rx="46" ry="14" stroke-width="0.8" transform="rotate(-18 50 50)"/></svg></span>' if globe else ""
    return f'<header class="site-head"><div class="site-id">{g}<div><a class="name" href="sysb-home-1.html">Dustin Alandzes</a><span class="role">Software Applications Engineer at HP</span></div></div><button class="theme" type="button" aria-label="Color theme">theme: auto</button><nav class="site-nav" aria-label="Primary">{links}</nav></header>'

FOOTER = '<footer class="site-foot"><span>&copy; 2026 Dustin Alandzes</span><nav aria-label="Elsewhere"><a class="link" href="mailto:dustin@alandzes.com">Email</a><a class="link" href="https://linkedin.com/in/dustinalandzes">LinkedIn</a><a class="link" href="https://github.com/DustinAlandzes">GitHub</a><a class="link" href="rss.xml">RSS</a></nav></footer>'

JS = """<script>
(function(){var b=document.querySelector('.theme'),r=document.documentElement,o=['auto','light','dark'];
function cur(){var t=r.dataset.theme;return t==='light'||t==='dark'?t:'auto'}
function show(){b.textContent='theme: '+cur()}
b.addEventListener('click',function(){var n=o[(o.indexOf(cur())+1)%3];
if(n==='auto'){delete r.dataset.theme;try{localStorage.removeItem('theme')}catch(e){}}else{r.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}}show()});show()})();
</script>"""

def page(fname, title, comment, css, body, extra_js="", active=""):
    html = f"""<!doctype html>
<html lang="en"><head><title>{title}</title>
<!-- {comment} -->
{HEADHTML}
<style>
{ROOT}
{SHARED}
/* ===== PAGE-SPECIFIC ===== */
{css}
</style></head><body>
<div class="page">
{body}
{FOOTER}
</div>
{JS}
{extra_js}
</body></html>
"""
    open(os.path.join(HERE,"variants",fname),"w").write(html)

# ---------------- HOME ----------------
import json
c = json.load(open(os.path.join(HERE,"content.json")))
home_css = """.globe{position:relative;flex:none;display:block;width:var(--globe-size);height:var(--globe-size);color:var(--ink);opacity:var(--globe-op)}
.globe svg,.globe canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.globe canvas{opacity:0;transition:opacity var(--dur-slow)}.globe.live canvas{opacity:1}.globe.live svg{opacity:0}
section{margin-top:var(--sp-7)}section:first-of-type{margin-top:0}section:target h2::before{color:var(--accent)}
h2{margin-bottom:var(--sp-4)}
.row-idx{grid-template-columns:auto 1fr auto;column-gap:var(--sp-3)}
.dots{border-bottom:var(--hairline) dotted var(--rule);transform:translateY(var(--dots-lift))}
.row-idx .when{font-size:var(--fs-s);line-height:var(--lh-ui)}
.row-idx .desc{grid-column:1/-1;margin-top:var(--sp-1);display:flex;gap:var(--sp-3);align-items:flex-start}
.badge{width:var(--badge);height:var(--badge);object-fit:contain;flex:none;margin-top:var(--sp-1)}
.contact{display:flex;flex-wrap:wrap;gap:var(--sp-2) var(--sp-5)}
@media(max-width:40rem){.row-idx{grid-template-columns:1fr auto}.dots{display:none}.row-idx .desc{display:block}.badge{display:none}}"""
src=open(os.path.join(HERE,"variants","final-home-3.html")).read()
def sec(id_):
    m=re.search(r'<section id="%s">.*?</section>'%id_,src,re.S).group(0)
    return m
def conv(m):
    m=m.replace('<ul>','<ul class="rows">').replace('class="row"','class="row row-idx"').replace('class="t"','class="ttl"')
    m=m.replace('<span class="dots"></span><span class="when"></span>','')
    return m
sections="\n".join(conv(sec(i)) for i in ("work","certs","projects"))
contact='<section id="contact"><h2>Contact</h2><div class="contact"><a class="link" href="mailto:dustin@alandzes.com">dustin@alandzes.com</a><a class="link" href="https://linkedin.com/in/dustinalandzes">LinkedIn</a><a class="link" href="https://github.com/DustinAlandzes">GitHub</a></div></section>'
globe_js=re.search(r'<script type="module">.*?</script>',src,re.S).group(0)
page("sysb-home-1.html","Dustin Alandzes",
 "system: B (mono chrome, serif only for prose). page: home. idea: index list with row-tint hover plus the home-only globe, from final-home-3; cites: R16-home, R23-type, R27-theme, R25-dark, digest2 D1-D5",
 home_css,
 header("home",globe=True)+'\n<main><h1 class="sr">Dustin Alandzes, Software Applications Engineer at HP</h1>\n'+sections+"\n"+contact+"</main>",
 globe_js)

# ---------------- BLOG ----------------
blog_css = """.lede{margin-top:var(--sp-3);max-width:var(--measure-prose)}
.chips{margin:var(--sp-5) 0 var(--sp-6)}
.row-post{grid-template-columns:var(--col-date) 1fr;column-gap:var(--sp-4)}
.row-post .when{padding-top:var(--sp-1)}
.row-post .desc{margin-top:var(--sp-1)}
.row-post .tags{margin-top:var(--sp-2);font-size:var(--fs-s)}
.row-post .tags a{position:relative}
#state{margin:0 0 var(--sp-4)}
@media(max-width:40rem){.row-post{grid-template-columns:1fr}}"""
posts=[("2026-11-02","Rebuilding this site on Tailwind v4 and shadcn","Why I threw out the old stylesheet and started from design tokens.",["tailwind","design"]),
("2026-10-19","Why the blog is MDX","Markdown for the words, React for the parts that need to move.",["mdx","tooling"]),
("2026-10-05","Syntax highlighting without a framework","A small theme with five colors does most of the job.",["tooling","design"]),
("2026-09-21","Shipping a static export to GitHub Pages","What breaks when a Next.js app has to live under a plain file host.",["meta","tooling"]),
("2026-09-08","A palette from a single paper tone","Pick one warm background and let everything else follow from it.",["design","meta"])]
def tg(x): return '<a class="tag" href="#tag=%s" data-t="%s">%s</a>'%(x,x,x)
def li(d,ti,de,t): return '<li class="row row-post" data-tags="%s"><time class="when" datetime="%s">%s</time><div><a class="ttl" href="sysb-post-1.html">%s</a><p class="desc">%s</p><div class="tags">%s</div></div></li>\n'%(" ".join(t),d,d,ti,de," ".join(tg(x) for x in t))
lis="".join(li(*q) for q in posts)
chips="".join(f'<button class="chip" type="button" data-t="{t}" aria-pressed="{"true" if t=="all" else "false"}">{t}</button>' for t in ["all","design","mdx","meta","tailwind","tooling"])
blog_js="""<script>
(function(){var chips=[].slice.call(document.querySelectorAll('.chip')),items=[].slice.call(document.querySelectorAll('.rows>li')),h=document.getElementById('state'),t1=document.querySelector('h1');
function apply(t){chips.forEach(function(c){c.setAttribute('aria-pressed',String(c.dataset.t===t))});var n=0;
items.forEach(function(li){var ok=t==='all'||li.dataset.tags.split(' ').indexOf(t)>-1;li.hidden=!ok;if(ok)n++});
h.hidden=t==='all';h.textContent=n+(n===1?' post':' posts')+' tagged '+t;t1.textContent=t==='all'?'Blog':'Tag: '+t;
if(history.replaceState)history.replaceState(null,'',t==='all'?location.pathname+location.search:'#tag='+t)}
function fromHash(){var m=/tag=([\\w-]+)/.exec(location.hash);apply(m?m[1]:'all')}
chips.forEach(function(c){c.addEventListener('click',function(){apply(c.dataset.t)})});
[].forEach.call(document.querySelectorAll('.tags a'),function(a){a.addEventListener('click',function(e){e.preventDefault();apply(a.dataset.t)})});
window.addEventListener('hashchange',fromHash);fromHash()})();
</script>"""
page("sysb-blog-1.html","Blog - Dustin Alandzes",
 "system: B (mono chrome, serif only for prose). page: blog index. idea: date-left rows with row-tint hover, serif excerpt, #tags and [chip] filter, from final-blog-3; cites: R12-structure, R09-list, R27-row, R27-tags, D8",
 blog_css,
 header("blog")+'\n<main><h1>Blog</h1><p class="desc lede">Notes on building this site and the tools around it.</p><div class="chips" role="group" aria-label="Filter by tag">'+chips+'</div><p id="state" class="dim" role="status" hidden></p><ul class="rows">\n'+lis+'</ul></main>',
 blog_js)

# ---------------- POST ----------------
postsrc=open(os.path.join(HERE,"variants","final-post-3.html")).read()
prose=re.search(r'<div class="prose">(.*?)</div><nav class="pn"',postsrc,re.S).group(1)
prose=prose.replace('<div class="lbl">','<div class="lbl dim">')
post_css = """.back{display:inline-block;color:var(--dim);font-size:var(--fs-s)}.back:hover{color:var(--ink)}
.hd h1{margin:var(--sp-5) 0 var(--sp-4)}
.hd .lead{font:var(--w-reg) var(--fs-xl)/1.45 var(--font-serif);color:var(--dim);max-width:var(--measure-prose);margin-bottom:var(--sp-5)}
.meta{display:flex;flex-wrap:wrap;gap:var(--sp-1) var(--sp-5);color:var(--dim);font-size:var(--fs-s);padding:var(--sp-3) 0;border-top:var(--hairline) solid var(--rule);border-bottom:var(--hairline) solid var(--rule);margin-bottom:var(--sp-5)}
.toc{margin-bottom:var(--sp-7);font-size:var(--fs-s)}.toc summary{cursor:pointer;color:var(--dim)}
.toc ol{margin-top:var(--sp-2);padding-left:var(--sp-5);list-style:decimal;color:var(--dim)}.toc li{margin:var(--sp-1) 0}.toc a:hover{color:var(--ink);text-decoration:underline;text-underline-offset:var(--ul-off)}
.prose h2,.prose h3{margin:var(--sp-6) 0 var(--sp-3);scroll-margin-top:var(--sp-5)}
@media(prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
.prose p{margin:0 0 var(--sp-4)}
.prose a:not(.tag){text-decoration:underline;text-decoration-thickness:var(--ul-w);text-decoration-color:var(--dim);text-underline-offset:var(--ul-off)}
blockquote{margin:var(--sp-5) 0;padding-left:var(--sp-5);border-left:var(--hairline) solid var(--ink);font-style:italic;color:var(--dim)}
code{font-family:var(--font-mono)}
:not(pre)>code{font-size:var(--fs-m);background:var(--code-bg);padding:0 var(--sp-1);border-radius:var(--r-s)}
pre{margin:var(--sp-5) 0;overflow-x:auto;font:var(--w-reg) var(--fs-s)/var(--lh-code) var(--font-mono);background:var(--code-bg);padding:var(--sp-4);border-radius:var(--r-s);max-width:100%}
pre code{font:inherit;background:none;padding:0}
.k{color:var(--tok-k)}.s{color:var(--tok-s)}.c{color:var(--tok-c);font-style:italic}.f{color:var(--tok-f)}.t{color:var(--tok-t)}
.tbl{overflow-x:auto;margin:var(--sp-5) 0;font-family:var(--font-mono);font-size:var(--fs-m)}
table{border-collapse:collapse;width:100%}th,td{text-align:left;padding:var(--sp-2) var(--sp-4) var(--sp-2) 0;border-bottom:var(--hairline) solid var(--rule)}
th{font-weight:var(--w-reg);color:var(--dim)}td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}
.demo{margin:var(--sp-5) 0;padding:var(--sp-4);border:var(--hairline) solid var(--rule);border-radius:var(--r-s);font:var(--w-reg) var(--fs-m)/var(--lh-ui) var(--font-mono)}
.demo .lbl{font-size:var(--fs-s);margin-bottom:var(--sp-2)}
.demo .row{display:flex;align-items:center;gap:var(--sp-4);flex-wrap:wrap;padding:0}.demo .row:hover{background:none;padding:0}
.demo button{font:inherit;color:inherit;background:none;border:var(--hairline) solid var(--ink);padding:var(--sp-1) var(--sp-3);cursor:pointer;border-radius:var(--r-s)}
.demo button:hover{background:var(--ink);color:var(--bg)}.demo output{min-width:var(--col-num);font-variant-numeric:tabular-nums}
.pn{display:flex;justify-content:space-between;gap:var(--sp-5);margin-top:var(--sp-7);padding-top:var(--sp-5);border-top:var(--hairline) solid var(--rule)}
.pn a{max-width:48%}.pn .nx{text-align:right;margin-left:auto}.pn small{display:block;color:var(--dim);font-size:var(--fs-s)}.pn a:hover span{text-decoration:underline;text-underline-offset:var(--ul-off)}"""
post_js="""<script>
document.querySelectorAll('.demo').forEach(function(d){var o=d.querySelector('output'),n=0;
d.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;n=b.dataset.demo==='0'?0:n+1;o.textContent=n})});
</script>"""
tagsp="".join(f'<a class="tag" href="sysb-blog-1.html#tag={x}">{x}</a>' for x in ("tailwind","design"))
page("sysb-post-1.html","Rebuilding this site on Tailwind v4 and shadcn - Dustin Alandzes",
 "system: B (mono chrome, serif only for prose). page: post. idea: back link, mono title, serif lead, hairline meta bar and inline TOC from final-post-3; github-light/dark-style code tokens; cites: R24-header, R14-meta, R05-measure, R31-theme, D6, D7",
 post_css,
 header("blog")+'\n<main><article><header class="hd"><a class="back" href="sysb-blog-1.html">&larr; All posts</a><h1>Rebuilding this site on Tailwind v4 and shadcn</h1><p class="lead">A short log of how the rebuild is going and what I would do differently.</p><div class="meta"><time datetime="2026-11-02">2026-11-02</time><span>6 min read</span><span class="tags">'+tagsp+'</span></div><details class="toc" open><summary>On this page</summary><ol><li><a href="#tokens">Start from tokens</a></li><li><a href="#wiring">Wiring posts to the page</a></li><li><a href="#cost">What it costs</a></li></ol></details></header><div class="prose">'+prose+'</div><nav class="pn" aria-label="Posts"><a href="sysb-post-1.html"><small>Previous</small><span>Why the blog is MDX</span></a><a class="nx" href="sysb-post-1.html"><small>Next</small><span>A palette from a single paper tone</span></a></nav></article></main>',
 post_js)
