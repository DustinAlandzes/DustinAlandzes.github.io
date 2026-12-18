# Reference digest 2: round-1 winners, blog, 3D accents, command palette, mono, theme toggle

Compiled 2026-12-17. Continues `digest.md` (R01-R21). Same method: live HTML and CSS fetched with curl that day, values read from source or computed (no browser, so nothing is rendered-measured). Contrast ratios are my own WCAG 2.x calculations from the hex values quoted. Items marked **(unverified)** could not be confirmed from source. `ch` figures are approximate.

Dropped: emilwidlund.com (HTTP 402). Search-derived items (R33-R35) are verified only to the level of the search snippet or doc page named, and are flagged.

---

## Part 1. The seven picks: shared traits, conflicts, decisions

Token values below are read from `exploration/variants/<name>.html` `:root`.

| Pick | Bg / ink / dim | Type | Measure | Layout | Motion / JS | Accent |
|---|---|---|---|---|---|---|
| three-1 | `#FFFCF0` / `#282828` / `#6F6E69` | Newsreader 1.125rem, lh 1.6 | 36rem | one column, wireframe icosahedron (three@0.170 via importmap) | WebGL, reduced-motion rule, dark media query | none (ink only) |
| type-2 | `#fff` / `#111` / `#8a8a8a` | JetBrains Mono .875rem, lh 1.65 | 92ch, 23ch date column | text index, all mono | none | none |
| warm-3 | `#F3EBDD` / `#2F2A24` / `#85796A` | Fraunces head + Karla body, 1.0625rem | 38rem + 15rem sticky sidebar | sidebar + dotted timeline | reduced-motion, dark media query | terracotta `#C0693A`, dot `#E9B48F` |
| dark-3 | `#000` / `#f2f2f2` / `#9a9a9a` | JetBrains Mono 14px, lh 1.7 | 1100px max, 300px sidebar | black + sidebar | none | lime `#d1ff00`, radius 0 |
| dark-2 | `#261412` / `#f3ece0` / `#a9a098` | Newsreader 20px + Public Sans, lh 1.6 | 60ch | one column, warm dark | .2s transitions | sky `#7aceff` (same as R01-dark) |
| struct-1 | `#FFFCF0` / `#100F0F` / 50% ink | Newsreader 1.0625rem + Inter meta | 40rem | serif index list, right-aligned dates | reduced-motion, dark media query, `cubic-bezier(.2,.6,.2,1)` | none |
| struct-4 | `#161616` / `hsl(0 0% 93%)` / 60% and 40% grays | Inter .9375rem + JetBrains Mono | 44rem, radius 10px | command palette home (`/` key, keydown handler) | keydown JS | lime `rgb(209,255,0)` |

### What the picks share
- Flexoki-like warm paper `#FFFCF0` appears in three-1 and struct-1 (R01-palette, R02-palette). Warm dark `#261412` (dark-2) is also R01-dark. The set is already a wondering.app family.
- Left-aligned single text column or index, no hero image. Measures cluster at 36-44rem (576-704px), the same band as R03/R05/R07/R09.
- Dates and roles are right-aligned or column-aligned metadata (type-2, struct-1, struct-4, warm-3 timeline). All seven read as an "index", not as cards.
- Mono appears in 3 of 7 (type-2 and dark-3 as the main font, struct-4 as meta). JetBrains Mono is the only mono used.
- Lime `#d1ff00` shows up twice (dark-3, struct-4). It comes from R08-color (neon `rgb(209,255,0)`).

### Where they conflict
| Axis | Split | Why it matters |
|---|---|---|
| Light vs dark default | light: three-1, type-2, warm-3, struct-1. dark: dark-3, dark-2, struct-4 | One site cannot have both unless a toggle exists. 4 light, 3 dark. |
| Body voice | serif (three-1, dark-2, struct-1, warm-3 head) vs mono (type-2, dark-3) vs sans (struct-4) | Decides the font files, the code-block look and the blog prose. |
| Accent | none (three-1, type-2, struct-1) vs terracotta vs lime vs sky | Lime on paper is 1.13:1, so lime cannot cross themes. |
| Page shape | index/list vs sidebar vs palette home | Decides the blog index and post-page chrome. |
| JS weight | none vs three.js vs keydown palette | Decides the build budget and the no-JS fallback. |
| Measure | 36rem vs 92ch vs 1100px | Prose width for blog posts needs one answer. |
| Dim text contrast | type-2 dim 3.45:1, warm-3 3.59:1, struct-1 3.54:1 fail AA 4.5:1 | See Part 4. |

### Decisions to settle at the next gate
| # | Decision | Options | Recommendation |
|---|---|---|---|
| D1 | Theme model | (a) light only (b) dark only (c) `prefers-color-scheme` + manual 3-way toggle | (c). Default to system, store override in `localStorage`, set `data-theme` in a blocking inline script (R27-theme, R28-note, R25-dark). Pair one light and one dark from the picks: struct-1 paper + dark-2 warm dark share ink hues. |
| D2 | Reading voice | (a) serif prose, mono for meta (b) all mono (c) sans | (a). Newsreader appears in three of seven picks. Use JetBrains Mono for dates, tags, code and the palette only. type-2 and dark-3 stay as an optional "mono mode" later (R23-type, R25-type). |
| D3 | Home shape | (a) serif index list (struct-1) (b) command-palette home (struct-4) (c) sidebar (warm-3, dark-3) | (a) as the home, plus (b) as a global `/` or Cmd+K overlay. Palette adds search over posts later and does not need to be the landing view (R29-cmdk). Drop sidebar: it needs 15rem or 300px and fights mobile and the 3D object. |
| D4 | 3D accent | (a) none (b) wireframe icosahedron on home only (c) on every page | (b), lazy-loaded, with a static SVG fallback and no render when reduced motion is set (Part 4). Never on post pages. |
| D5 | Accent color | (a) none (b) one accent per theme | (b) with text kept neutral: use accent only for focus ring, selection and the active tag. Light `#0366d6`-class blue (5.42:1 on white, R23-color) or terracotta darkened; dark `#7aceff` (10.16:1 on `#261412`). Lime only if dark-only. |
| D6 | Prose measure | 60ch (R04) / 65ch (R22, R29) / 38-40rem | 65ch at 18px body, lh 1.65-1.75 for posts; index may stay 40rem. |
| D7 | Code theme | single dark / dual light+dark / custom | Dual themes through rehype-pretty-code, `github-light` + `github-dark-dimmed` as the starting pair (R31-theme). Judge at gate with one real post. |
| D8 | Tags | tag pages vs inline filter | Tag pages at `/tags/<tag>` with counts, plus the palette for search (R27-tags). |

---

## Part 2. New references (R22-R35)

### R22 antfu.me (Anthony Fu)
URL: https://antfu.me/ . Vue/Vite SSG; CSS `app-Dia59sJn.css` read.
- R22-prose: `.prose{max-width: var(--prose-max-width); font-size:1rem; line-height:1.75}` with `--prose-max-width: 65ch`. Links weight 500, no underline by default. Blockquote `border-left .25rem`, italic, weight 500. `hr` margin 3em.
- R22-dark: class-based `html.dark{--c-bg:#050505; color-scheme:dark}`; light bg `#fff`. Prose text `--fg:#555` light / `#bbb` dark, `--fg-light:#888`, headings `#000` / `#fff` (`--fg-deeper`). Contrast: `#555` on `#fff` 7.46:1; `#bbb` on `#050505` 10.62:1; `#888` on `#fff` 3.54:1 (fails for small text).
- R22-type: DM Mono for code and labels (`DM Mono, Input Mono, Fira Code, monospace`), Inter for body. Mono used as meta voice.
- R22-motion: stagger entrance `animation: 1s both slide-enter; delay = stage * 90ms`, applied to the first children of `.slide-enter-content`; a TOC child is excluded from the animation.
- R22-toggle: the theme switch uses View Transitions (`::view-transition-old(root){animation:none; mix-blend-mode:normal}`, new layer `z-index:9999`) so the swap can be animated with a clip path. Dark has its own `twoslash` code styling with `transition:none` under `prefers-reduced-motion: reduce`.
- R22-feed: `<link rel="alternate" type="application/rss+xml" title="Anthony Fu's Blog" href="/feed.xml">` in `<head>`.

### R23 rsms.me (Rasmus Andersson)
URL: https://rsms.me/ . `base.css` (46 KB) read.
- R23-type: Inter + InterDisplay for text, IBM Plex Mono for mono accents. `--fontSize:16px`, `--unit: 8px` (fontSize x .5), `--line-height: 24px` (1.5). All spacing is multiples of `--unit`.
- R23-layout: `--body-padding-x: 64px`, `--body-max-width: 1216px` (152 units), 12-col `r-grid` with named `--grid-cs`/`--grid-ce`. Wide, not a text column; useful for the grid only.
- R23-color: light fg `rgba(0,0,0,1)`, dimmed `0.4` alpha, `--accent-color:#0366d6` (5.42:1 on white), dark accent `#9ac9fe` on `#333` (7.32:1). Dark applies only to `.home` and `.allow-dark-mode` pages; background `#333`, letterbox `#111`.
- R23-rule: section rule is `border-bottom: .15rem solid var(--foreground-color)` (2.4px), a heavy ink rule instead of a hairline; `--hr-weight: 2px`.
- R23-hidpi: `--pixel` tokens shrink hairlines on dense screens (1px, .75px at 1.5x, .5px at 2x, .25px at 4x).
- R23-feed: `<link rel="alternate" type="application/atom+xml" title="Rasmus Andersson" href="/atom.xml">`.

### R24 lucumr.pocoo.org (Armin Ronacher)
URL: https://lucumr.pocoo.org/ . `style-2025.css`, `_pygments.css` read. Long-running developer blog.
- R24-type: Merriweather serif (body) and Lora, Ubuntu Mono for code. h1 `52px / 56px`, `text-wrap: balance`; at narrow widths `42px / 44px`.
- R24-header: post date sits under h1 as `h1 + p.date{margin-top:-25px; font-style:italic}`, so title and date read as a pair.
- R24-measure: `max-width: 940px` outer, with `800px` and `900px` breakpoints; text column is narrower than the page frame. Exact prose width **(unverified)**.
- R24-code: Pygments light theme in a separate `_pygments.css`: comments `#8F5902` italic, keywords `#204A87` bold, highlight line `#ffffcc`. The `pre` gets `margin-top:23px` and consecutive blocks collapse (`div.highlight + div.highlight > pre`).
- R24-feed: both `<link ... href="/feed.atom">` and `/feed.xml` (Atom and RSS) declared in `<head>`.

### R25 cassidoo.co (Cassidy Williams)
URL: https://cassidoo.co/ . Astro; `global.BgFAcKDG.css` (5 KB) read.
- R25-type: mono-led. `body{font-family: MonoLisaText, monospace; padding:20px; margin:auto}`; `code,pre,input{font-family: MonoLisaCode}`. A licensed mono; free substitute JetBrains Mono.
- R25-color: `--white:#faf5f6; --black:#252525; --gray:#6b6b6b` (4.94:1 on `#faf5f6`), dark gray `#a4a4a4` (6.15:1 on `#252525`). Dark text is `#faf5f6` on `#252525` (14.2:1). Code and blockquote bg in dark: `#efefef1a` (10% white), in light `#2525251a` (10% black). Accent palette (pink `#eb4888`, blue `#10a2f5`, green `#24d05a`, yellow `#e9bc3f`) is decoration only.
- R25-dark: dark is applied twice: a `prefers-color-scheme: dark` block AND a `body.dark-mode` class, so a manual toggle can override the system. `<meta name="theme-color" content="#ffffff">`.
- R25-measure: `max-width: 50ch` (prose) and `100ch` (wide blocks), mono so a 50ch column at 16px is about 400px.
- R25-ui: translucent sticky `nav` (`--transwhite: #faf5f6b3`), `scroll-behavior:smooth`, `.back-to-top`. `::selection` swapped per theme.
- R25-feed: `<link rel="alternate" href="/rss.xml" type="application/rss+xml" title="Cassidy Williams">`.

### R26 maxbittker.com (Max Bittker)
URL: https://maxbittker.com/ . Astro; `_slug_.C1Se-e14.css` read. Post template of a personal blog.
- R26-prose: `.post` max-width `40rem` (640px at 16px, about 66 chars of Arvo). Images `max-width: min(650px, 100%)`. Figure margin `0 0 1.45rem`, caption image margin `.4rem`. Mobile (below 660px): `.post{padding:1rem .75rem 2rem}`.
- R26-type: Arvo slab (body), Montserrat 700 (headings). Body color `#000c` (black at 80%, about 12.6:1 on white). Kerning and ligatures forced on (`font-kerning:normal; font-feature-settings:"kern","liga","clig","calt"`).
- R26-code: `pre{font-size:.85rem; line-height:1.42; background:#0000000a; border-radius:3px; padding:1.65rem; margin-bottom:1.65rem; overflow:auto}`. A 4% black wash, no border, 3px radius, no theme colors in the block. The restrained end of code styling.
- R26-rhythm: all vertical spacing is multiples of `1.45rem` or `1.65rem` (Gatsby-typography-style baseline).

### R27 simonwillison.net (Simon Willison)
URL: https://simonwillison.net/ . HTML read.
- R27-tags: tag index `/tags/` is a flat inline list of `tag count` pairs (for example `24-ways 13`, `3d 18`), alphabetical. Tag page `/tags/sqlite/` has `<h2 class="archive-h2">891 posts tagged "sqlite"</h2>` then entries, each with a `date-and-tags` line.
- R27-theme: inline script in `<head>` before first paint: reads `localStorage.getItem('theme')`; if `light` or `dark`, sets `document.documentElement.setAttribute('data-theme', theme)`. Absent value means follow system. A button with id `theme-toggle` is wired later. This avoids the flash of wrong theme.
- R27-feed: `<link rel="alternate" type="application/atom+xml" title="Atom" href="/atom/everything/">`; feeds per tag and per type.
- R27-row: each entry shows date and tag chips on one line under the title (`p.date-and-tags`).

### R28 paco.me command palette (Paco Coursey; cmdk author)
URL: https://paco.me/ . Next.js; CSS chunk read for `[cmdk-*]` rules. Page shows a `⌘K` hint.
- R28-cmdk: root `min-width: 640px; border: 1px solid var(--mono5); border-radius: var(--radius); overflow:hidden`. Input `height: 48px`, padding `0 var(--gap-2x)`, bottom border `1px`, no outline on the input itself.
- R28-item: items `height: 36px`, margin `0 var(--gap)`, `+ item` margin-top `4px`, first/last 8px; selected `[aria-selected=true]{background: var(--mono3); color: var(--mono12)}`; disabled `var(--mono8)`; `content-visibility:auto`.
- R28-list: list `height: min(300px, calc(var(--cmdk-list-height) + 16px))`, `max-height: 400px`, `overscroll-behavior: contain`, `scroll-padding-block: 32px 8px`, height transitions (`--transition-fast`).
- R28-group: group heading `24px` tall, `font-size: var(--text-s)`, sticky `top:0`, background `var(--mono4)`.
- R28-note: overlay is `position:fixed; inset:0; background:#0006` (40% black) with an opacity fade. `min-width:640px` has no mobile rule in the extracted block **(unverified for small screens)**; plan `width:min(640px, 100vw - 2rem)`.
- Contrast to the repo: struct-4 already has `--surface`, `--sel hsla(0,0%,100%,.07)` and a 10px radius; the gaps vs R28 are the sticky group heading and `aria-selected` styling.

### R29 mxstbr.com (Max Stoiber)
URL: https://mxstbr.com/ . Next.js + Tailwind v4; CSS chunks read.
- R29-prose: Tailwind typography `.prose{max-width:65ch; color: var(--tw-prose-body)}`; paragraph margin `1.25em`; links weight 500 underlined; strong 600.
- R29-plain: non-post pages use `.plain-page{max-width:640px}`, links `color:inherit`, and `margin-inline:auto` only from `min-width:800px` (left-aligned below).
- R29-stack: `--font-sans` and `--font-mono` tokens, container tokens `--container-md|lg|4xl`. The tokenised Tailwind v4 setup the project plans to use.

### R30 ibelick.com (Ibelick)
URL: https://ibelick.com/ . Next.js; 3 CSS chunks read.
- R30-type: Inter + JetBrains Mono (mono forced with `!important` in places), a `--font-serif` token declared.
- R30-color: `--background:#fff` light and `#0a0a0a` dark; text `#ededed` on `#0a0a0a` is 16.91:1 **(text color computed from my guess of token, unverified)**. Background uses `color-mix(in srgb, var(--background) 80%, transparent)` for a translucent header.
- R30-canvas: HTML contains `<canvas>` twice; purpose (decorative effect or preview) **(unverified)**. Listed as a design-engineer site that stays text-first.

### R31 rehype-pretty-code docs
URL: https://rehype-pretty.pages.dev/ . Official docs, read in full for options.
- R31-unstyled: the plugin ships no CSS; it exposes data attributes (`data-line`, `data-highlighted-line`, `data-highlighted-chars`, `data-line-numbers`, `data-line-numbers-max-digits`). Suggested base CSS: `pre{overflow-x:auto; padding:1rem 0} pre [data-line]{padding:0 1rem}`.
- R31-theme: default theme `github-dark-dimmed`. Dual mode: `theme: { dark: "github-dark-dimmed", light: "github-light" }`, then CSS `code[data-theme*=" "], code[data-theme*=" "] span {color: var(--shiki-light); background-color: var(--shiki-light-bg)}` and the same with `--shiki-dark` inside `@media (prefers-color-scheme: dark)`. For a manual toggle, swap that media query for a `[data-theme="dark"]` selector on `html` **(my adaptation, unverified)**.
- R31-options: `keepBackground:false` lets site CSS own the block background; `defaultLang` gives inline code a theme; `bypassInlineCode:true` skips inline; `grid:true` default lets line highlights span the scroll width; `transformers` accepts `@shikijs/transformers` (e.g. `transformerNotationDiff`).
- R31-meta: fence meta strings: `showLineNumbers`, `showLineNumbers{3}`, `{1,3-5}` line highlight, `/word/` char highlight, `title="file.ts"`.

### R32 sindresorhus.com and zachleat.com (feed + color-scheme practice)
URLs: https://sindresorhus.com/ , https://zachleat.com/ . HTML head read.
- R32-feed: Sindre declares two feeds with distinct titles (`Sindre Sorhus — Blog` at `/rss.xml`, `New Apps` at `/rss-apps.xml`). Zach declares `/web/feed/` (posts, Atom) and `/follow/` (activity, RSS).
- R32-scheme: both set `<meta name="color-scheme" content="light dark">` so form controls and scrollbars follow the theme before CSS loads (also R12-dark).
- R32-measure: zachleat `max-width:45em`; list width via `--z-width-list` plus `2 * --z-page-gutter` token **(rest unverified)**.

### R33 WCAG 2.2 contrast criteria (W3C)
URLs: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum , https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast . Search snippets + SC pages.
- R33-text: SC 1.4.3 (AA): at least 4.5:1 for normal text and 3:1 for large text (24px regular, or about 18.66px bold).
- R33-nontext: SC 1.4.11 (AA): at least 3:1 for UI component boundaries and meaningful graphics. The computed value is not rounded (2.999:1 fails).
- R33-scope: decorative lines and disabled controls are exempt; focus indicators count as UI parts.

### R34 three.js portfolio guidance (secondary; search snippets only)
URLs: https://threejsresources.com/blog/3d-portfolio-websites-three-js , https://dev.to/justas_arbatauskis_e220d6/how-i-kept-a-pinned-threejs-scroll-scene-at-lighthouse-100-on-mobile-2j64 , https://dev.to/beautiful_boy_3e89c7fca6a/why-ai-generated-threejs-webgl-landing-pages-drop-frames-and-the-5-line-60fps-budget-prompt-5gb6 . Verified only to snippet level; full pages not read.
- R34-fallback: the guide says a 3D portfolio needs a WebGL fallback and name, projects and contact as real HTML. One write-up falls back to a static layout with the same text when WebGL 2 is missing or reduced motion is set; it loads three.js via an import map (as three-1 does).
- R34-budget: common failures listed: uncapped `devicePixelRatio`, `requestAnimationFrame` running off-screen, no reduced-motion fallback.

### R35 3D hero implementations on GitHub (secondary; search snippets only)
URLs: https://github.com/NikhilHolagunda/nikhil-portfolio , https://github.com/sloweyyy/3d-portfolio . Snippet level only.
- R35-lazy: one site lazy-loads its 3D hero with `next/dynamic` and `ssr:false` on first interaction so first paint is not blocked; mobile, reduced-motion and no-WebGL visitors get a static gradient orb.
- R35-caps: another caps rendering at 30 fps and `devicePixelRatio` at 1.75, pauses when the canvas is offscreen or the tab is hidden, and honors reduced motion.
- Note: both are template-style 3D portfolios, not minimal text-first sites. Use them for performance rules only.

Verified count for this digest: R22-R32 are source-read (11 references); R33 is spec; R34-R35 are snippet-level. Total new: 14.

---

## Part 3. Blog design patterns

### Index row anatomy
Row = date + title + optional one-line summary + tags. Evidence:
- Date column left, fixed width: R12-structure (`4em`), type-2 (`--col-date: 23ch`). Date right-aligned: R16-home, struct-1.
- Title is the link, same size as body or slightly larger, weight carries hierarchy: R09-list (28px/900), R07-type, R16-type.
- Summary one line, dim: R09-list. Tags and date on one muted line under the title: R27-row.
- Spacing: row `py-4` + `gap-8` (R09-list), or `.9em` (R12-structure).
- Recommendation: `[date mono 13px dim] [title serif 1.0625rem] ... [tags mono 12px dim]`, one row on desktop, stacked on mobile. Hover: color shift in `.16-.2s` (R05-link, R09-motion), no scale on a text index.

### Post header
- Order: back link (13px dim, R05-type) / h1 / date + reading time + tags in one mono line / lead paragraph optional.
- h1 size 42-52px desktop, `text-wrap: balance`, line-height about 1.05-1.1 (R24-header: 52/56, 42/44).
- Date directly under the title, italic or mono (R24-header, R14-meta).
- Gap header to body: 56-128px (R09-layout 56, R15-layout 128).

### Prose
- Width 65ch (R22-prose, R29-prose) or 40rem (R26-prose). Body 17-18px, line-height 1.65-1.75 (R22-prose 1.75, R05-type 1.6).
- Paragraph margin `1.25em` (R29-prose) to `1.45rem` (R26-rhythm). Links weight 500 (R22-prose, R29-prose).
- Blockquote: left border `.25rem`, italic (R22-prose).
- Images: `max-width: min(650px, 100%)` (R26-prose); allow wider than text only for code and figures.

### Table of contents
- Skip for posts under about 1500 words; the minimal sites read (R09, R24, R26, R29) show none.
- If used, put it inline at the top as a plain list, or sticky on the right at 1280px+ only (R22-motion excludes TOC from the entrance animation, so it does not flicker).
- Anchor links via `rehype-slug` + `rehype-autolink-headings` **(plugins named from general knowledge, unverified here)**. Add `scroll-margin-top` equal to header height and `scroll-behavior:smooth` only under `prefers-reduced-motion: no-preference`.

### Code blocks (rehype-pretty-code)
Options found, from restrained to loud:
| Style | Evidence | Fit |
|---|---|---|
| Neutral wash, no theme colors | R26-code (`#0000000a`, 3px radius, .85rem / 1.42, padding 1.65rem) | struct-1, three-1 |
| Dual theme `github-light` / `github-dark-dimmed` | R31-theme | all light+dark pairs; default dark is `github-dark-dimmed` |
| Pygments classic light | R24-code (`#8F5902` comments, `#204A87` keywords) | serif sites with a library feel |
| Translucent block on the page bg | R25-color (10% white or black) | mono sites, type-2, dark-3 |
- Use `keepBackground:false` and own the block bg in CSS so it matches the page (R31-options). Block: `font: .875rem/1.6 var(--mono)`, `overflow-x:auto`, `padding: 1rem 0`, line padding `0 1rem` (R31-unstyled).
- Line highlight: `[data-highlighted-line]` bg at 8-10% of ink. Highlight must not be the only signal for a diff (add `+`/`-` markers via `transformerNotationDiff`).
- Inline code: `.9em`, bg same wash, no border (R05-type uses `.9em`).
- Add a copy button only if wanted **(unverified, not evidenced in the reference set)**.

### Tag page layout
- `/tags/` index: flat inline list `tag count`, alphabetical (R27-tags).
- `/tags/<tag>/`: h1 or h2 "N posts tagged X" (R27-tags) then the same index rows as the blog index; no second layout.
- Active tag chip: mono 12px, dim, underline on hover; accent only for the current tag.

### RSS discoverability
- `<link rel="alternate" type="application/rss+xml" title="..." href="/rss.xml">` in every page `<head>`: R22-feed, R23-feed, R24-feed (both Atom and RSS), R25-feed, R27-feed, R32-feed.
- Distinct titles when more than one feed (R32-feed).
- Add a visible plain-text "RSS" link in the footer or nav; none of R22-R27 are confirmed to show one in the header **(unverified)**.
- Full-content versus summary feed **(unverified)**.

---

## Part 4. Accessibility and performance guardrails for the seven picks

### Contrast (computed WCAG ratios; AA text 4.5:1, large 3:1, UI 3:1, R33)
| Token | Pair | Ratio | Verdict | Fix |
|---|---|---|---|---|
| three-1 `--dim` | `#6F6E69` on `#FFFCF0` | 4.97 | pass | keep |
| three-1 ink | `#282828` on `#FFFCF0` | 14.35 | pass | |
| type-2 `--dim` | `#8a8a8a` on `#fff` | 3.45 | FAIL for 14px text | use `#6b6b6b` (5.33) |
| warm-3 `--dim` | `#85796A` on `#F3EBDD` | 3.59 | FAIL | use `#6B6054` (5.18) |
| warm-3 accent as text | `#C0693A` on `#F3EBDD` | 3.33 | large text only | darken or use only for dots and rules |
| struct-1 dim at 50% ink | on `#FFFCF0` | 3.54 | FAIL | raise alpha to .6 (4.96) |
| dark-3 dim | `#9a9a9a` on `#000` | 7.46 | pass | |
| dark-3 lime | `#d1ff00` on `#000` | 18.02 | pass | never on paper (1.13) |
| dark-2 `--dim` | `#a9a098` on `#261412` | 6.86 | pass | |
| dark-2 `--mute` | `#81706a` on `#261412` | 3.74 | FAIL for text | use for non-text only |
| dark-2 accent | `#7aceff` on `#261412` | 10.16 | pass | |
| struct-4 dim (60%) | `#999` on `#161616` | 6.35 | pass | |
| struct-4 faint (40%) | `#666` on `#161616` | 3.15 | FAIL for text | placeholder and `/` hint only if non-essential, else lift to `#808080` (4.58) |
| hairlines 14% | about `#242424` on `#000`, `#dedbd0` on paper | 1.35 | decorative lines are exempt; any input or palette border that marks a control needs 3:1 (R33-nontext) | use a stronger border on inputs, focus ring 3:1 |
Reference points: R22-dark `#888` on `#fff` 3.54 (fails), on `#050505` 5.75 (passes); R16-color `.42` alpha gives 3.02; R03-color `.4` alpha on yellow gives 2.74. Opacity-based grays are the common cause: compute the result, not the alpha.

### WebGL accent (three-1 and any 3D)
1. The object is decorative: `aria-hidden="true"`, no text inside the canvas, name/role/contact are real HTML (R34-fallback).
2. Fallback: render the same wireframe as inline SVG or a PNG in the same box. Show it when `WebGL` context creation fails, or `prefers-reduced-motion: reduce` matches, or the viewport is small (R35-lazy, R34-fallback).
3. Reduced motion: still frame or no rotation; gate with `matchMedia('(prefers-reduced-motion: reduce)')` and re-check on its `change` event (three-1 already has a reduced-motion rule).
4. Budget: cap `devicePixelRatio` (about 1.75 to 2), pause the loop when offscreen via `IntersectionObserver` or when `document.hidden`, optionally cap fps (R34-budget, R35-caps).
5. Load: three.js through importmap (as three-1) or dynamic import after first paint; the home must be readable with JS off (R35-lazy). Page weight for the library is **unmeasured** here.
6. Contrast: the wireframe lines are a graphic only if they carry meaning; they do not, so no 3:1 requirement, but keep them at least `rgba(ink, .5)` so they read in both themes.
7. Do not put the canvas under text. Keep it in its own box.

### Reduced motion
- Wrap all entrance and hover transforms: `@media (prefers-reduced-motion: no-preference){...}` or reset with `animation:none; transition:none` (R07-motion, R09-motion, R22-motion's `transition:none`).
- Entrance stagger 38-120ms per item (R16-motion, R22-motion 90ms, R07-motion .12s); skip on repeat visits (R16-motion `.calm-seen`).
- View-transition theme swap (R22-toggle) and animated color swap (R11-theme) must be disabled under reduce.
- Palette overlay: fade only (R28-note, `opacityIn`); no list-height animation when reduced.

### Theme toggle
- Blocking inline script in `<head>` to avoid flash (R27-theme); `<meta name="color-scheme" content="light dark">` (R32-scheme); `theme-color` meta per theme (R25-ui, R01-palette).
- Three states: system / light / dark (R20-color); store only explicit choices (R27-theme).
- The toggle is a `<button>` with a text or `aria-label` naming the current state, not an icon alone; focus ring visible at 3:1.

### Command palette (struct-4)
- Use a real dialog: `role="dialog"` + `aria-modal`, the input `role="combobox"` with `aria-controls` to the list and `aria-activedescendant`; list `role="listbox"`; items `aria-selected` (R28-item uses `aria-selected`). cmdk already implements this pattern **(ARIA roles per cmdk behaviour, not re-read from source here, unverified)**.
- Keys: `/` and Cmd/Ctrl+K open, Esc closes and returns focus to the trigger, arrows move, Enter opens. `/` must not fire inside inputs.
- The home page must list the same content as plain links without JS (struct-4 renders all sections already).
- Touch targets: rows at least 36px (R28-item) and a visible tap target for opening the palette on mobile; keyboard-only open is not enough.
- Minimum widths: avoid a fixed 640px (R28-note); use `width: min(640px, calc(100vw - 2rem))`.

### Performance
- Fonts: one serif (Newsreader, 1-2 weights, variable if possible) plus JetBrains Mono; `font-display: swap`; preload only the body face. Fonts loaded from Google Fonts in round-1 variants should be self-hosted at build **(recommendation, not measured)**.
- Dark/light swap by CSS variables only (R04-dark: whole CSS about 2.4 KB; R12-structure: about 230 bytes).
- Code highlighting at build time (rehype-pretty-code runs on the server, R31 intro), zero client JS for blocks.
- Targets to measure at the gate, none measured here: LCP, CLS from font swap, JS transferred on home with and without three.js.

---

## Open / unverified list
- Rendered measurements (no browser available): all `ch` widths and contrast with real fonts.
- R24 prose column width; R22 post-page header markup; R30 canvas purpose; R19-style items from digest.md remain open.
- R34, R35 read at snippet level only.
- Whether any reference shows a visible RSS link; whether feeds are full-content.
- ARIA details for the palette; plugin names for heading anchors.
