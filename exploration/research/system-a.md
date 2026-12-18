# System A: serif voice (sysa)

Files: `exploration/variants/sysa-home-1.html`, `sysa-blog-1.html`, `sysa-post-1.html`. Basis for `tokens.md`.
Decisions: digest2 D1 (follow system theme; the manual toggle was dropped by the owner), D2 (serif voice, mono only for dates, tags, code, meta), D3 (serif index home), D4 (globe on home only), D5 (accent only for focus, selection, active states), D6 (65ch prose), D7 (code tokens per theme), D8 (tags).
Fonts: Newsreader 400/500/400i and JetBrains Mono 400 (Google Fonts).

## Theme model
- No toggle, no script, no `localStorage`. Light by default; `@media (prefers-color-scheme: dark)` swaps the token values on `:root`.
- The `:root` token block (light + one dark override) is byte-identical in all three pages. Shared CSS is also byte-identical. Only the "PAGE CSS" section differs. Lint: no literal size or color outside `:root`, except media-query breakpoints (CSS cannot use `var()` there: 30rem, 36rem).

## Tokens
| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#FFFCF0` | `#261412` | page background |
| `--ink` | `#232220` | `#F3EEE2` | text, active nav, borders on hover |
| `--dim` | `#6F6E69` | `#B5A9A0` | secondary text: role, descriptions, meta, nav |
| `--rule` | `rgba(35,34,32,.16)` | `rgba(243,238,226,.16)` | hairlines, dotted leaders, link underline |
| `--hover-bg` | `rgba(35,34,32,.045)` | `rgba(243,238,226,.07)` | row hover tint |
| `--code-bg` | `rgba(35,34,32,.06)` | `rgba(243,238,226,.08)` | code block and inline code background |
| `--accent` | `#0366d6` | `#7aceff` | focus ring, selection, active tag, :target section label, row :active title |
| `--on-accent` | `#FFFCF0` | `#261412` | text on accent (selection) |
| `--tok-k` | `#6F6E69` | `#B5A9A0` | code keyword |
| `--tok-s` | `#7a5a2f` | `#d1a96b` | code string/number |
| `--tok-c` | `#7d7b73` | `#8f8279` | code comment |
| `--tok-f` | `#232220` | `#F3EEE2` | code function |
| `--tok-t` | `#4b5f6b` | `#8fb0c2` | code type |
| `--serif` | `"Newsreader",Georgia,serif` | same | voice: name, nav, titles, prose, UI |
| `--mono` | `"JetBrains Mono",ui-monospace,monospace` | same | dates, tags, code, meta only |
| `--w-text` | `400` | same | regular weight |
| `--w-strong` | `500` | same | titles, brand, labels |
| `--fs-meta` | `.8125rem` | same | dates, tags, labels |
| `--fs-small` | `.9375rem` | same | nav, descriptions, TOC, footer |
| `--fs-body` | `1.0625rem` | same | default text, index titles |
| `--fs-prose` | `1.125rem` | same | post body |
| `--fs-brand` | `1.1875rem` | same | site name |
| `--fs-lead` | `1.3rem` | same | home role line, post lead |
| `--fs-h3` | `1.2rem` | same | post h3 |
| `--fs-h2` | `1.55rem` | same | post h2 |
| `--fs-h1` | `clamp(2rem,5vw,2.7rem)` | same | blog and post h1 |
| `--fs-code` | `.85rem` | same | code |
| `--lh-body` | `1.55` | same | UI/index line height |
| `--lh-prose` | `1.7` | same | post body |
| `--lh-snug` | `1.4` | same | leads, nav |
| `--lh-tight` | `1.15` | same | headings |
| `--lh-code` | `1.7` | same | code blocks |
| `--ls-tight` | `-.02em` | same | headings, brand |
| `--ls-label` | `.02em` | same | section labels |
| `--sp-1` | `.25rem` | same | spacing 4px |
| `--sp-2` | `.5rem` | same | 8px |
| `--sp-3` | `.75rem` | same | 12px |
| `--sp-4` | `1rem` | same | 16px |
| `--sp-5` | `1.5rem` | same | 24px |
| `--sp-6` | `2rem` | same | 32px |
| `--sp-7` | `3rem` | same | 48px |
| `--sp-8` | `4.5rem` | same | 72px |
| `--sp-9` | `7rem` | same | 112px (above footer) |
| `--measure` | `40rem` | same | column width for header, footer, index, blog |
| `--measure-prose` | `65ch` | same | post prose width (D6) |
| `--pad` | `clamp(1.25rem,5vw,3rem)` | same | side gutter |
| `--col-date` | `8rem` | same | blog date column |
| `--out-min` | `3ch` | same | demo counter min width |
| `--badge` | `2rem` | same | cert badge size |
| `--globe-size` | `5rem` | same | home globe size |
| `--globe-gap` | `1.25rem` | same | globe to text |
| `--globe-dot` | `.045` | same | globe dot size (JS) |
| `--globe-op` | `.85` | same | globe opacity |
| `--globe-spin` | `.12` | same | globe spin speed (JS) |
| `--globe-fade` | `.6s` | same | canvas fade-in |
| `--hair` | `1px` | same | all borders/rules |
| `--r-s` | `3px` | same | code |
| `--r-pill` | `999px` | same | reserved (pills) |
| `--focus-w` | `2px` | same | focus ring width |
| `--focus-off` | `3px` | same | focus ring offset |
| `--ul-off` | `.2em` | same | underline offset |
| `--ul-off-nav` | `.4em` | same | active nav underline offset |
| `--shift` | `.75rem` | same | row hover inset |
| `--dots-lift` | `-.4em` | same | dotted leader lift |
| `--ease` | `cubic-bezier(.2,.6,.2,1)` | same | easing |
| `--t-fast` | `.2s` | same | color/underline |
| `--t-row` | `.25s` | same | row hover |
| `--t-in` | `1.1s` | same | home entrance |
| `--d-step` | `.1s` | same | entrance stagger |
| `--in-shift` | `.5rem` | same | entrance rise |

Dark values listed only where they differ. Contrast: dim `#6F6E69` on `#FFFCF0` is about 4.9:1; dim `#B5A9A0` on `#261412` is above 7:1. Accent `#0366d6` / `#7aceff`.

## Shared components (same CSS in all pages)
| Component | Class | Notes |
|---|---|---|
| Container | `.container` | `--measure` column, `--pad` gutters |
| Link | `a` | inherit color, underline in `--rule`, ink on hover |
| Focus, selection | `:focus-visible`, `::selection` | accent |
| Skip link | `.skip` | visible on focus |
| Header | `.site-header`, `.brand` | brand + nav, wraps on mobile |
| Nav | `.nav` | Home, Blog, Work, Certifications, Projects, Contact; `aria-current="page"` = ink + underline |
| Footer | `.site-footer`, `.foot`, `.foot-links` | copyright, Email, LinkedIn, GitHub, RSS |
| Section label | `.label` | small dim serif; accent on `:target` |
| Meta | `.meta` | mono, dim, tabular numbers |
| Row | `.rows`, `.row`, `.row-title` | hairlines; hover tint + inset shift + underlined title; `:active` accent |
| Tag | `.tag`, `.tags`, `.tag--plain` | mono `#tag`; `aria-pressed=true` = accent |

## Page use
- **Home**: `.intro` (globe + role line, page CSS), three `.rows` sections. `.row` is a grid: title, dotted leader, mono date, description with badge. Contact links in `.contact`. Globe: SVG fallback, lazy three.js points, off under reduced motion, home only.
- **Blog**: h1, lede, tag chips (`.tag` buttons filtering rows, hash `#tag=x`), `.rows` where `.row` is date column + (title, dek, `.tags`). RSS link.
- **Post**: back link, h1, lead, `.post-meta.meta` bar (date, read time, `.tag`s), collapsible TOC, `.prose` at `--measure-prose`, code/table/demo/blockquote, prev/next. Code colors use `--tok-*`.

## Known limits
- Header fits one line at 40rem now that the toggle is gone; it still wraps below about 36rem. Blog and post have no real posts; links point to the single sample post.
- `--r-pill` is defined but unused.
- Globe JS reads `--globe-dot` and `--globe-spin`; ring opacity literals live in JS.
