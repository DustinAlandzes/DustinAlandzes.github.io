# Reference digest: minimal developer sites (target register: wondering.app)

Compiled 2026-12-17 from live HTML + CSS fetched that day (no browser was available in the sandbox, so values come from stylesheets and CSS arithmetic, not rendered measurement). Every pattern line has an ID of the form `Rxx-topic` for citation. Items marked **(unverified)** could not be confirmed from source. `ch` figures are approximate (width / (font-size x 0.5)).

Dropped as dead/blocked/unmeasurable: derekkedziora.com (403), nikitabier.com (no response), hundredrabbits.itch.io (429), tobiasvanschneider.com (no response), nelson.cloud (empty). Dropped as not minimal or not measured: jvns.ca, paulgraham.com, lukew.com, craigmod.com, samwho.dev.

---

## References

### R01 wondering.app (target register)
URL: https://wondering.app/ . A Vite SPA; the product UI is JS-rendered and was NOT measurable. Verified items come from its shipped CSS tokens and SEO shell.
- R01-palette: warm "paper" system (Flexoki-derived). Light bg `#FFFCF0` (hsl 48 100% 97%, also `theme-color` meta). Dark bg `#261412` (hsl 4 35% 11%; manifest tile `#261312`). Warm neutral ramp: base-50 `#F4F1E6`, base-100 `#E7E3DA`, base-400 `#A9A098`, base-600 `#81706A`, base-900 `#3E2A28`, base-950 `#33201F`.
- R01-dark: text `#FFFCF0` on `#261412`; muted text = base-400 `#A9A098`; borders/inputs = base-600 `#81706A`; link and brand in dark = sky blue `#7ACEFF` (hsl 202 100% 74%); destructive `#FF7361`. One accent hue, everything else warm neutral.
- R01-type: Public Sans (fallback -apple-system, Segoe UI, sans-serif), root line-height 1.5, `color-scheme: light dark`.
- R01-layout: SEO shell is `main px-4 py-16` containing `article mx-auto max-w-2xl` (672px), plain h1/p/h2/ul with no chrome. Product UI layout **(unverified)**.
- R01-theme: dark mode is class-based (`.dark` tokens) plus a `theme-v2-light` override class; image assets swap per theme (`star.svg` -> `star-dark.svg`).

### R02 stephango.com (Steph Ango; Flexoki author)
URL: https://stephango.com/
- R02-palette: Flexoki: paper `#FFFCF0`, black `#100F0F`, ramp 50 `#F2F0E5`, 100 `#E6E4D9`, 150 `#DAD8CE`, 200 `#CECDC3`, 300 `#B7B5AC`, 400 `#9F9D96`, 500 `#878580`, 600 `#6F6E69`, 700 `#575653`, 800 `#403E3C`, 850 `#343331`, 900 `#282726`, 950 `#1C1B1A`. Same paper as R01.
- R02-type: `html{font-size:62.5%}`, body `font-size: calc(1.5rem + .25vw)` = 15px + 0.25vw (about 18.2px at 1280px). Stack: -apple-system, Inter, IBM Plex Sans. Heading weight 500 (600 on mobile). Small text `.875em`, smaller `.8em`.
- R02-measure: `p{max-width: 37em}` (`--wrap-normal`), wide blocks `54em`; mobile switches to 88vw / 100vw. Body padding `2rem 0 24rem` (240px bottom runway).
- R02-dark: `color-scheme: light dark`; radius tokens 4px (UI), 6px (images).

### R03 tonsky.me (Nikita Prokopov)
URL: https://tonsky.me/
- R03-color: one flat saturated field: bg `#FDDB29`, text `#000`, gray text `rgba(0,0,0,.4)`, lines `rgba(0,0,0,.2)`, code bg `rgba(0,0,0,.06)`. Opacity-based grays instead of hex grays.
- R03-type: IBM Plex Sans; size derived from cap-height: `--cap-height: 12.5/16 rem`, `--font-size = cap-height / 0.698` = about 17.9px desktop, line-height 1.5; smaller = 11/12, small = 10/12 of that. h1 `1.7em`, h2 `1.4em`.
- R03-measure: `--width: 575px` (about 55-60ch). `body` margin-top `gap*4`, bottom `gap*6` where `gap` = cap-height (about 12.5px) = 50px / 75px.
- R03-link: `border-bottom: 1.5px solid rgba(0,0,0,.2)`, hover turns border to full text color. No color change on links.
- R03-dark: manual toggle (26x26px icon, `opacity .3` -> 1 on hover, 100ms background-position transition); dark mode is a "flashlight" effect (fixed element with `box-shadow: 0 0 0 9999px #000`). Distinctive, not restrained.

### R04 sive.rs (Derek Sivers)
URL: https://sive.rs/
- R04-type: Georgia serif, `font-size: 1.25rem` (20px), `line-height: 1.6`, `text-rendering: optimizeLegibility`.
- R04-measure: `body{max-width: 60ch; margin-inline: auto; padding: 0 20px 20px}`. The measure is the column; no wrapper elements.
- R04-color: bg `#fff1e5` (warm cream), text `#000`, links `#009` with `text-decoration-thickness: 1px; text-underline-offset: 3px`.
- R04-dark: `html{color-scheme: light dark}` + one `prefers-color-scheme: dark` block: bg `#111`, text `#eee`, links `#ccf`. Total CSS about 2.4 KB.
- R04-rhythm: `h2{margin-top: 4em}` (80px at 20px): sections separated by space only, no rules.

### R05 leerob.com (Lee Robinson)
URL: https://leerob.com/
- R05-type: body `17px / 1.6`, reading font `"Iowan Old Style", Palatino Linotype, Palatino, Georgia, serif`; UI/meta in system sans at 13px. Code 13px / 1.75, inline code `.9em`.
- R05-measure: `.content-frame{--content-width: 600px}` (about 70ch at 17px). Page padding `clamp(1.25rem, 3.4vw, 3.25rem)`. Paragraph margin `0 0 1.45rem`, `text-wrap: pretty`.
- R05-home: h1 is just `@leerob` (clamp 2.2rem-2.65rem, line-height 1.15), then bio paragraphs, then "Notes" and "Blogs" as plain `ul` lists; a "Bio: Default | Long" toggle swaps bio length. Notes list: `columns: 2; column-gap: 2.5rem; list-style: square`.
- R05-color: light text `#282828` on `#fff`, secondary `#504945`, nav/meta `#676767`, divider `#e2e2df`, inline code `#ad2111`, focus `#6657c8`. Dark: bg `#1b1a19`, text `#e8e5df`, headings `#f4f1eb`, nav `#aaa59e`, divider `#3b3936`, code `#e06c5f` (warm dark, not pure black).
- R05-link: links underlined in the muted nav color, not accent colored; hover opacity .72 (title) or color to secondary; transitions `.16s`-`.2s`.

### R06 brianlovin.com (Brian Lovin)
URL: https://brianlovin.com/
- R06-home: homepage is one sentence ("I'm a software designer living in New York, currently making AI products at Notion.") anchored bottom-left: `main min-h-svh flex items-end px-6 pb-8 sm:px-10 sm:pb-10`.
- R06-type: that sentence is `15px`, `leading-snug` (1.375), `font-medium` (500), `tracking-[-0.011em]`, `text-pretty`, `max-w-[22rem]` (352px), system sans, `text-secondary` color.
- R06-prose: stylesheet carries Tailwind typography `prose-lg`: `1.125rem / 1.7778` (18px/32px), p margin `1.333em`, h1 `2.667em/1`, h2 `1.667em/1.333` margin-top `1.867em`, h3 `1.333em`. Which route uses it **(unverified)**.
- R06-color: tokenised (Tailwind v4 + CSS vars); dark selection color `#ff6b01`. Exact greys **(unverified)**.

### R07 paco.me (Paco Coursey)
URL: https://paco.me/
- R07-type: Inter. Body `16px / 28px` (ratio 1.75). Headings are the SAME size: `font: 500 16px/28px Inter` (only weight differentiates). Small text `14px / 20px`.
- R07-measure: `--content-width: 640px`, `--page-width: 1072px`, `--page-top: 128px` (64px mobile), `--header-height: 48px`, side margin `max(24px, safe-area)`. Desktop 3-col grid `192px 640px 192px`, `column-gap: 24px`; content always in column 2.
- R07-home: h1 "Paco Coursey", two short paragraphs, then column stacks ("Building / Projects / ...") with dim 14px `h2` over rows (min-height 84px) of link + dim description.
- R07-motion: staggered enter: `animation: .6s both enter`, `@keyframes enter {from {opacity:0; transform: translateY(10px)} to {opacity:1; transform:none}}`, delay `calc(var(--stagger) * .12s)`; guarded by an `animation:none` rule (reduced motion).
- R07-color: Radix-style 12-step gray: light fg `#000` / bg `#fff`, gray-11 `#646464`, gray-12 `#202020`; dark bg `#1a1a1a`, text `#f2f2f2`, gray-11 `#a0a0a0`, gray-12 `#ededed`. No accent hue on the home page.

### R08 rauno.me (Rauno Freiberg)
URL: https://rauno.me/
- R08-home: a fixed 1200x720 "frame" scaled to the viewport; h1 is a sentence broken into 6 lines with a clip-reveal (`translateY(100px)` -> 0 inside overflow-hidden spans). Navigation is spatial (sibling frames at `left: 1240px`).
- R08-spacing: 8px grid tokens `--space-1: 8px` ... `--space-11: 88px`; line heights 12/16/20/24 (text 16px on 20px or 28px).
- R08-color: Radix gray ramp; dark bg `hsl(0 0% 8.5%)` (about `#161616`), step 2 `hsl(0 0% 11%)`, text `hsl(0 0% 93%)`. Notes-dark route uses `#000`. Accents only as named tokens (orange `#FF6100`, yellow `#FFFF02`, blue `rgb(5,111,247)`, neon `rgb(209,255,0)`), P3 overrides under `color-gamut: p3`.
- R08-font: custom body font "X" over system stack; mono JetBrains Mono; serif Georgia.
- R08-dark: class-based (`.dark`); cards use `inset 0 0 0 1px hsla(0,0%,100%,.1)` hairline instead of shadow.

### R09 overreacted.io (Dan Abramov)
URL: https://overreacted.io/
- R09-layout: `body.mx-auto.max-w-2xl.px-5.py-12` = 672px column, 20px side padding, 48px vertical. Header `mb-14` (56px): site name left (24px, weight 900), "by [avatar 32px]" right.
- R09-list: home is the post list: item `py-4`, title `28px / line-height 1 / weight 900` in link color, date `13px` gray, one-line summary `mt-1`; items separated by `gap-8` (32px).
- R09-color: light text `#222` on white, link `#d23669`; dark bg `rgb(40,44,53)` (`#282C35`), text `rgba(255,255,255,.88)`, link `#ffa7c4`, code bg `#232936` / `#191d27`. Dark via `prefers-color-scheme`; palette is 3 variables (`--text`, `--bg`, `--link`).
- R09-motion: row hover `scale(1.005)` with `0.2s ease-in-out`; link gradient color transition `0.2s`; `*{transition:none!important}` in the reduced-motion rule.
- R09-type: `ui-sans-serif, system-ui`, line-height 1.5; contrast comes from weight 900 headings vs regular body.

### R10 maggieappleton.com (Maggie Appleton)
URL: https://maggieappleton.com/
- R10-type: fluid scale interpolated 320px -> 1200px viewport, min->max px: `14.5->15`, `16->16.5`, base `20->22`, `25->28.6`, `30->36`, `39.06->44`, `46.87->56`, `57.6->81.8`. Min-side ratio 1.25. Body line-height 1.5. Fonts: Canela Text (body), Canela Deck (display), Lato (sans UI).
- R10-color: light bg `#f6f5f1` (cream), cards `#fcfbf7`, text `#353534`, grays `#4a4a46 #73706d #8e8f94 #afb0b6 #d3d3d1 #e3e3e0`, accent crimson `#960462` / `#5f023e`, secondary sea blue `#04a5bb`.
- R10-dark: `prefers-color-scheme` swaps ramp: bg `#1c1b18`, surface `#252420`, text `#c2bfba`, borders `#3a3835`, accent brightens to `#e85aab` / `#ff7ac4`, blue `#2bc4da`. Accent lightness raised, not inverted.
- R10-motion: only `scroll-behavior: smooth`.

### R11 joshwcomeau.com (Josh Comeau)
URL: https://www.joshwcomeau.com/
- R11-layout: `--max-width: 68.75rem` (1100px) wrapper; home is a named-area grid of article cards (title + abstract + thumbnail); `scrollbar-gutter: stable`. Content-rich, not minimal; useful for header and theming only.
- R11-color: light bg `hsl(0 0% 100%)`, text `hsl(222 22% 5%)` (near-black, blue-tinted).
- R11-theme: color swap animated via registered custom properties: `html{transition: --color-background var(--color-swap-duration) var(--color-swap-timing-function), --color-text ...}` (theme toggle cross-fades).
- R11-brand: wordmark "Josh Comeau" with a hand-drawn SVG squiggle (stroke 2px, round caps) between the words. Body font size **(unverified)** (line-height 1.5).

### R12 danluu.com (Dan Luu)
URL: https://danluu.com/
- R12-structure: no stylesheet; one inline `<style>` (~230 bytes): `li{display:flex; margin:0 0 .9em} ul{margin:0;padding:0} d{width:4em}`. Home = bare list of `[MM/YY] [title]` rows.
- R12-dark: `<meta name="color-scheme" content="light dark">` gives automatic dark mode with browser defaults; zero CSS.
- R12-type: browser default serif, 16px. No max-width on home.
- R12-lesson: the floor of minimalism; a `4em` date column in a custom `<d>` element aligns titles.

### R13 patrickcollison.com (Patrick Collison)
URL: https://patrickcollison.com/
- R13-layout: `#content{width:500px; margin-top:15px}`, `#left{width:200px}` spacer, `#menu{float:right; width:150px; margin-top:30px; margin-right:20px}`. Menu is a vertical text list (15 items, no bullets) top-right.
- R13-type: Helvetica `13px`; paragraphs `line-height: 18px`; headings Myriad Pro / Helvetica Neue; byline 10px `#aaa`; footnote `smaller #777`.
- R13-color: text `#333`, links `#0864c7`, hairlines `#eee`. One hue.
- R13-rhythm: `h2{margin-top: 2em}`, list items `margin-bottom: .7em`, posts spaced `50px`.

### R14 bearblog.dev default theme (Bear Blog)
URL: https://bearblog.dev/ (theme CSS inline on every Bear blog)
- R14-tokens: `--width: 800px; --font-main/secondary: Verdana, sans-serif; --font-scale: 1em`; body `padding: 20px; margin: auto; line-height: 1.5` (`main` 1.6).
- R14-color: light bg `#fff`, text `#444`, headings `#222`, link `#3273dc`, visited `#8b6fcb`, code bg `#f2f2f2`. Dark (`prefers-color-scheme`): bg `#01242e`, headings `#eee`, text `#ddd`, link `#8cc2dd`, visited `#a58fe0`.
- R14-link: no underline until hover; then `underline` with `text-underline-offset: 2px`.
- R14-meta: `time` monospace 15px; footer `padding: 25px 0; text-align: center`. Theme about 9 KB.

### R15 emilkowal.ski (Emil Kowalski)
URL: https://emilkowal.ski/
- R15-layout: `max-w-[692px] px-6 pt-24 pb-12` (sm `py-32`, md `pb-32 pt-28`), header `mb-32` (128px). Header = name (font-medium) over job title (gray), stacked, left-aligned.
- R15-home: one intro paragraph, then section labels in `font-medium` ("Today", "Projects") at `mb-5` (20px) followed by link lists (`gap-1`/`gap-5`); sections separated by `mt-16 sm:mt-32` (64/128px). Labels are plain medium-weight text, not caps.
- R15-color: Radix-like 12-step gray (gray-100 bg, gray-1200 text, gray-1100 secondary); dark via `prefers-color-scheme`.
- R15-banner: fixed 40px promo bar (`h-10`, border-b) above the page; an example to avoid.

### R16 benji.org (Benji Taylor)
URL: https://benji.org/
- R16-home: "calm-home": h1 name, then groups ("Work", ...). Each row `Name, note ........ 2023 – 2025` with the date right-aligned (`.st-when`), tabular numerals, dim color; a 1px rule and a tiny drawn figure "walking" along the date line.
- R16-type: all text one style: `font-size: var(--size); line-height: var(--lead); weight: var(--weight); letter-spacing: var(--track)`; h1 `1.1875rem` (19px), weight 500, tracking `-.01875rem`; h1, h2, a, li share size (hierarchy by weight/dim). Inter, Newsreader secondary.
- R16-color: bg `#fdfdfc`, ink `#111`, dim `rgba(0,0,0,.42)`, secondary `rgba(0,0,0,.72)`. `color-scheme: only light`.
- R16-motion: load-in only: `@keyframes calm-in {from{opacity:0} to{opacity:1}}`, `1.1s cubic-bezier(.2,.6,.2,1)`, per-item delay `calc(var(--i) * 38ms + 60ms)`; skipped on repeat visits (`.calm-seen`). Duration tokens: 220ms / 300ms / 800ms.
- R16-spacing: tokens `.5rem` to `3.5rem` in `.5rem` steps.

### R17 jakelazaroff.com (Jake Lazaroff)
URL: https://jakelazaroff.com/
- R17-grid: baseline `--line-size: .75rem` (12px). Body `1.125rem` (18px) on 30px (ratio 1.67); small `.875rem` on 24px; subheading `2rem` on 36px; heading `2.25rem` on 36px; title `4.5rem`. `p{margin: 24px 0}`. All rhythm in multiples of 12px.
- R17-color: dark purple theme: bg `#1c1828`, text `#dcd7f2`, supporting `#a9a4c8`, tertiary `#645e8e`, primary `#9775fa`, border `#dcd7f222`. Four-step text hierarchy from one hue.
- R17-link: accent color, `text-decoration-color: var(--color-border)`, `thickness: .1rem`; transitions `.25s ease` on color and underline color.
- R17-nav: one row: wordmark left, text menu (Blog / Projects / About), social icons (Bluesky, Mastodon, GitHub). Body `letter-spacing: -.025ch`; `transition: color .25s, background-color .25s`. Fonts Rumiko, Peachi, Cartograph.

### R18 ciechanow.ski (Bartosz Ciechanowski)
URL: https://ciechanow.ski/
- R18-color: bg `#F8F8F8`, text `#444`, IBM Plex Sans (fallback Helvetica Neue, Arial).
- R18-type: `p{font-size:1.1em; line-height:1.6em; padding:.7em 0}` desktop, `1.0em` small screens; h1 `1.8em`, h2 `1.5em`. Article column width **(unverified)**.
- R18-rhythm: paragraph spacing via symmetric `padding .7em 0`; no nav inside articles; interactive diagrams are the visual content.

### R19 daringfireball.net (John Gruber)
URL: https://daringfireball.net/
- R19-layout: `#Box{width: 720px; margin: 0 auto}`; body `line-height: 1.8em`; `p{margin: 0 0 1.6em}`.
- R19-type: Verdana body; h1 Gill Sans MT / Georgia `1.55em`, weight normal, `line-height 1.3em`; h2 `1.05em`, uppercase, `letter-spacing: .2em`, `margin: 4em 0 1em`. Base size **(unverified)**.
- R19-color: stylesheet has a dark slate `#4a525a` bg with `#fff` text variant; print rule is white/black. Variant served **(unverified)**.

### R20 gwern.net (Gwern Branwen)
URL: https://gwern.net/
- R20-measure: `max-width: 649px` is the most common width rule (46 uses); element **(unverified)**.
- R20-type: serif stack `"Source Serif 4", "Apple Garamond", Baskerville, "Libre Baskerville", "Droid Serif", Times`. Body size **(unverified)**.
- R20-color: light bg `#fff`, text `#000`, links `#333` (hover `#888`, visited `#666`): gray links. Dark `#161616` bg / `#f1f1f1` text, plus a "black" variant (`#000`/`#fff`, links `#dcdcdc`). Three-way light/dark/auto toggle.
- R20-ui: hover popups with dotted-pattern title bars; dense. Reference only for text-first sites; do not copy chrome.

### R21 linus.zone (Linus Lee)
URL: https://linus.zone/
- R21-layout: whole page is 3.3 KB: `main{margin: 24px auto; width: 60%; max-width: 700px}` (96% width, no max on mobile).
- R21-type: `system-ui, Helvetica, 'Segoe UI', sans-serif`, no webfont.
- R21-color: bg `#f8f8f8`, links `#333`. No dark mode.

---

## Pattern catalog

Cite as `[R07-type]`. Recommended defaults for a wondering-like register are marked **USE**.

### Type scales
- **USE** Body 17-18px / line-height 1.6-1.67 at 60-70ch: R05-type (17/1.6, 600px), R17-grid (18/30), R04-type (20/1.6), R02-type (15px + .25vw), R03-type (17.9/1.5).
- One-size hierarchy (weight and tone, not size): R07-type (16/28 everywhere, headings weight 500), R16-type (19px h1, same-size rows), R15-home (font-medium labels).
- Fluid body: R10-type (20->22px over 320->1200px), R02-type (`calc(1.5rem + .25vw)` with `html{62.5%}`).
- Display ratio about 1.25: R10-type (20, 25, 31, 39, 49, 61), R17-grid (18, 32, 36, 72), R03-type (h1 1.7em / h2 1.4em), R18-type (1.8em / 1.5em).
- Small/meta text 13-14px: R05-type (13px UI), R09-list (13px dates), R07-type (14/20), R13-type (10px byline).
- Heavy rather than big headings: R09-list (28px, weight 900, line-height 1); tracked small caps h2: R19-type (`.2em`).
- Tight tracking on short UI-size text: R06-type (-0.011em at 15px), R16-type (-.01875rem at 19px), R17-nav (-.025ch).
- Font families: warm sans (R01-type Public Sans, R03-type IBM Plex Sans, R07-type Inter, R16-type Inter + Newsreader); serif reading (R05-type Iowan/Palatino, R04-type Georgia, R10-type Canela); system-only (R09-type, R21-type, R12-type).

### Spacing
- **USE** Single column 560-700px: R03-measure 575, R05-measure 600, R07-measure 640, R09-layout 672, R15-layout 692, R21-layout 700, R04-measure 60ch, R02-measure 37em, R14-tokens 800 (upper bound).
- Side padding 20-24px on mobile: R09-layout 20, R15-layout 24, R14-tokens 20, R04-measure 20, R07-measure `max(24px, safe-area)`; fluid: R05-measure `clamp(1.25rem, 3.4vw, 3.25rem)`.
- Header-to-content gap 56-128px: R09-layout 56, R15-layout 128, R07-measure 128 (64 mobile).
- Large space-only section gaps: R04-rhythm (4em = 80px), R15-home (64/128px), R13-rhythm (2em), R19-type (4em before h2). No rules between sections: R04, R15, R16.
- Paragraph spacing 1.33-1.45em: R05-measure (1.45rem), R06-prose (1.333em), R17-grid (24px).
- Baseline grid: R17-grid (12px), R08-spacing (8px steps to 88px), R16-spacing (.5rem steps to 3.5rem).
- List rows: R12-structure (`.9em`), R09-list (`py-4` + `gap-8`), R15-home (`gap-1` / `gap-5`).
- Bottom runway: R02-measure (240px), R03-measure (75px).

### Nav patterns
- **USE** No nav on home; the page is the nav (inline links in a paragraph + short lists): R06-home, R15-home, R05-home, R07-home.
- Name left, 2-4 text links, optional icons right, one row: R17-nav, R09-layout (name left, byline right).
- Vertical text menu in margin: R13-layout (right-floated, 150px, no bullets).
- Back link as 13px muted text above the title on article pages: R05-type.
- Spatial / canvas navigation: R08-home.
- Date + title index as the home: R12-structure (`MM/YY`, `4em`), R09-list, R16-home (right-aligned years).
- Avoid: promo bar (R15-banner), hover popups on every link (R20-ui).

### Color restraint
- **USE** Warm paper + warm ink, at most one accent: R01-palette (`#FFFCF0` / `#261412`), R02-palette (Flexoki), R04-color (`#fff1e5`), R10-color (`#f6f5f1` / `#353534`), R05-color (`#fff` / `#282828`).
- Zero accent, links by underline or opacity only: R21-color, R05-link (muted gray underline), R07-color, R16-color, R20-color (gray links).
- One accent hue: R09-color (pink `#d23669`), R13-color (blue `#0864c7`), R14-color (blue `#3273dc`), R10-color (crimson `#960462`), R17-color (violet `#9775fa`), R01-dark (sky `#7ACEFF`).
- Secondary text via opacity or one gray: R03-color (`rgba(0,0,0,.4)`), R16-color (`rgba(0,0,0,.42)`), R07-color (`#646464`), R05-color (`#676767`).
- Not pure black on pure white: R05-color (`#282828`), R14-color (`#444`), R18-color (`#444` on `#F8F8F8`), R13-color (`#333`), R11-color (`hsl(222 22% 5%)`).
- Hairlines at 10-20% alpha: R17-color (`#dcd7f222`), R03-color (`rgba(0,0,0,.2)`), R05-color (`#e2e2df`).
- Loud single-color field (exception): R03-color (`#FDDB29`).

### Dark mode
- **USE** `color-scheme: light dark` + `prefers-color-scheme` swap of 3-6 CSS variables: R04-dark (`#111` / `#eee` / `#ccf`), R09-color (`#282C35` / `rgba(255,255,255,.88)` / `#ffa7c4`), R14-color (`#01242e`), R12-dark (zero CSS).
- Warm or soft dark, not pure black: R01-dark (`#261412` / `#FFFCF0`), R05-color (`#1b1a19` / `#e8e5df`), R10-dark (`#1c1b18` / `#c2bfba`), R07-color (`#1a1a1a` / `#f2f2f2`), R08-color (`hsl(0 0% 8.5%)`).
- Raise accent lightness in dark rather than inverting: R10-dark (`#960462` -> `#e85aab`), R09-color (`#d23669` -> `#ffa7c4`), R01-dark (`#7ACEFF`).
- Hairline swap in dark: R08-dark (inset 1px `hsla(0 0% 100% / .1)` instead of shadow), R05-color (divider `#3b3936`).
- Class-based with animated swap: R11-theme, R17-link (`.25s`), R01-theme.
- Three-way toggle: R20-color. Single-theme: R16-color, R21-color.

### Motion
- **USE** One entrance: fade with per-item stagger 38-120ms: R16-motion (1.1s, `cubic-bezier(.2,.6,.2,1)`, 38ms + 60ms), R07-motion (.6s, translateY(10px), .12s).
- Hover: opacity .72 or color shift in `.16-.25s`: R05-link, R17-link (.25s), R09-motion (`scale(1.005)`, .2s), R03-link (border color).
- Heading clip-reveal on first load: R08-home.
- Theme swap cross-fade: R11-theme, R17-link.
- Respect reduced motion: R07-motion, R09-motion. Duration tokens 220 / 300 / 800ms: R16-motion.
- Smooth scroll only: R10-motion. No motion: R12-structure, R13-layout, R21-layout.

### Homepage structure
- **USE** One-sentence home, bottom-left, links inline: R06-home (15px, 22rem max, `items-end`).
- Intro paragraph then labeled link groups: R15-home; R07-home (columns with dim h2); R05-home (bio + two lists, 2-col notes).
- Name + role stacked, then work list with right-aligned years: R16-home, R15-layout.
- Newest-posts list (title, date, one-line summary): R09-list; plain date index: R12-structure.
- Wordmark with one illustrated gesture: R11-brand, R16-home.
- Left-aligned everything, no centered hero: R04-measure, R13-layout, R17-nav, R15-layout.
- Footer minimal or absent; if present centered, 25px vertical padding: R14-meta.

---
Verification: 21 references (R01-R21) with fetched source. Unverified items are flagged inline.
