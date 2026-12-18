# Design tokens: System A (serif voice)

Source of truth: the `:root` block in `exploration/variants/sysa-home-1.html`, `sysa-blog-1.html`, `sysa-post-1.html` (byte-identical in all three; md5 checked). Rationale and component notes: `exploration/research/system-a.md`. Screenshots: `exploration/sheets/` and `exploration/screenshots/sysa-*`.

## Palette
Light is the default. Dark applies through `prefers-color-scheme: dark` and only swaps the values below.

| Name | Token | Light | Dark | Use |
|---|---|---|---|---|
| paper | `--bg` | `#FFFCF0` | `#261412` | page background |
| ink | `--ink` | `#232220` | `#F3EEE2` | text, active nav, hover borders |
| dim | `--dim` | `#6F6E69` | `#B5A9A0` | secondary text, meta, nav |
| rule | `--rule` | `rgba(35,34,32,.16)` | `rgba(243,238,226,.16)` | hairlines, dotted leaders, link underline |
| hover | `--hover-bg` | `rgba(35,34,32,.045)` | `rgba(243,238,226,.07)` | row hover tint |
| code bg | `--code-bg` | `rgba(35,34,32,.06)` | `rgba(243,238,226,.08)` | code background |
| accent | `--accent` | `#0366d6` | `#7aceff` | focus ring, selection, active tag, :target label, row :active title (nothing else) |
| on accent | `--on-accent` | `#FFFCF0` | `#261412` | text on accent (selection) |
| keyword | `--tok-k` | `#6F6E69` | `#B5A9A0` | code keyword |
| string | `--tok-s` | `#7a5a2f` | `#d1a96b` | code string/number |
| comment | `--tok-c` | `#7d7b73` | `#8f8279` | code comment |
| function | `--tok-f` | `#232220` | `#F3EEE2` | code function |
| type | `--tok-t` | `#4b5f6b` | `#8fb0c2` | code type |

Contrast: dim on paper is about 4.9:1 in light and above 7:1 in dark. Accent is never used for body text or decoration.

## Fonts
| Role | Token | Stack | Weights | Google Fonts / next/font |
|---|---|---|---|---|
| Serif (voice: name, nav, titles, prose, UI) | `--serif` | `"Newsreader",Georgia,serif` | 400, 500, 400 italic (opsz 6..72) | `Newsreader` |
| Mono (dates, tags, code, meta only) | `--mono` | `"JetBrains Mono",ui-monospace,monospace` | 400 | `JetBrains_Mono` |

Weights: `--w-text` `400`, `--w-strong` `500`. Google Fonts URL used: `family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=JetBrains+Mono:wght@400&display=swap`.

## Type scale
| Token | Value | Use |
|---|---|---|
| `--fs-meta` | `.8125rem` | dates, tags, section labels |
| `--fs-small` | `.9375rem` | nav, descriptions, TOC, footer |
| `--fs-body` | `1.0625rem` | default text, index titles |
| `--fs-prose` | `1.125rem` | post body |
| `--fs-brand` | `1.1875rem` | site name |
| `--fs-lead` | `1.3rem` | home role line, post lead |
| `--fs-h3` | `1.2rem` | post h3 |
| `--fs-h2` | `1.55rem` | post h2 |
| `--fs-h1` | `clamp(2rem,5vw,2.7rem)` | blog and post h1 |
| `--fs-code` | `.85rem` | code |
| `--lh-body` | `1.55` | UI and index line height |
| `--lh-prose` | `1.7` | post body line height |
| `--lh-snug` | `1.4` | leads, nav |
| `--lh-tight` | `1.15` | headings |
| `--lh-code` | `1.7` | code blocks |
| `--ls-tight` | `-.02em` | headings, brand |
| `--ls-label` | `.02em` | section labels |

## Spacing scale
| Token | Value | Use |
|---|---|---|
| `--sp-1` | `.25rem` | 4px |
| `--sp-2` | `.5rem` | 8px |
| `--sp-3` | `.75rem` | 12px |
| `--sp-4` | `1rem` | 16px |
| `--sp-5` | `1.5rem` | 24px |
| `--sp-6` | `2rem` | 32px |
| `--sp-7` | `3rem` | 48px |
| `--sp-8` | `4.5rem` | 72px |
| `--sp-9` | `7rem` | 112px, above footer |

## Layout and measure
| Token | Value | Use |
|---|---|---|
| `--measure` | `40rem` | header, footer, home and blog column |
| `--measure-prose` | `65ch` | post prose width |
| `--pad` | `clamp(1.25rem,5vw,3rem)` | side gutter |
| `--col-date` | `8rem` | blog date column |
| `--badge` | `2rem` | cert badge size |
| `--out-min` | `3ch` | demo counter min width |

Header, footer, home and blog share the `--measure` column. Posts use `--measure-prose` for text.

## Radii, hairline, focus
| Token | Value | Use |
|---|---|---|
| `--hair` | `1px` | every border and rule |
| `--r-s` | `3px` | code radius |
| `--r-pill` | `999px` | reserved, unused |
| `--focus-w` | `2px` | focus ring width |
| `--focus-off` | `3px` | focus ring offset |
| `--ul-off` | `.2em` | link underline offset |
| `--ul-off-nav` | `.4em` | active nav underline offset |
| `--shift` | `.75rem` | row hover inset |
| `--dots-lift` | `-.4em` | dotted leader lift |

## Motion
| Token | Value | Use |
|---|---|---|
| `--ease` | `cubic-bezier(.2,.6,.2,1)` | easing |
| `--t-fast` | `.2s` | color and underline |
| `--t-row` | `.25s` | row hover |
| `--t-in` | `1.1s` | home entrance |
| `--d-step` | `.1s` | entrance stagger |
| `--in-shift` | `.5rem` | entrance rise |

`prefers-reduced-motion: reduce` sets `animation: none`, `transition: none` and `scroll-behavior: auto` on everything.

## Dark scheme
- Approach: `@media (prefers-color-scheme: dark) { :root { ... } }` replaces the palette tokens. The page also sets `color-scheme: light dark`.
- No toggle, no script, no `localStorage`, no `data-theme`. The owner chose to follow the system setting only.
- Dark screenshots are made by emulating `colorScheme: 'dark'` (`exploration/shot-dark.mjs`).

## 3D globe rules
- Home page only. Blog and post have none.
- Static SVG fallback always present (`.globe svg`). The canvas fades in over `--globe-fade` once running.
- Lazy: three.js `0.170.0` is imported from jsDelivr only when `.globe` enters the viewport (IntersectionObserver).
- Off under `prefers-reduced-motion: reduce`: no import, SVG only.
- Same if WebGL or the CDN fails: the SVG stays.
- Size `--globe-size`, gap `--globe-gap`, dot `--globe-dot`, opacity `--globe-op`, spin `--globe-spin`. Color follows `--ink`. It re-reads the color when the system scheme changes. It pauses when the tab is hidden.

## Shared components
Same CSS in all three pages.
| Component | Class |
|---|---|
| Container | `.container` |
| Link, focus, selection | `a`, `:focus-visible`, `::selection` |
| Skip link | `.skip` |
| Header and brand | `.site-header`, `.brand` |
| Nav | `.nav` (`aria-current="page"` = ink + underline) |
| Footer | `.site-footer`, `.foot`, `.foot-links` |
| Section label | `.label` |
| Meta (mono) | `.meta` |
| Hairline row list | `.rows`, `.row`, `.row-title` |
| Tag | `.tag`, `.tags` |
| Post only (page CSS) | `.back`, `.lead`, `.post-meta`, `.toc`, `.prose`, `.tbl`, `.demo`, `.pn` |

## Port to Tailwind v4 `@theme`
Put light values in `@theme`, and override the color variables inside `@media (prefers-color-scheme: dark) { :root { ... } }`. Do not add a `dark:` toggle class.

| This token | `@theme` variable |
|---|---|
| `--bg` | `--color-bg` |
| `--ink` | `--color-ink` |
| `--dim` | `--color-dim` |
| `--rule` | `--color-rule` |
| `--hover-bg` | `--color-hover-bg` |
| `--code-bg` | `--color-code-bg` |
| `--accent` | `--color-accent` |
| `--on-accent` | `--color-on-accent` |
| `--tok-k` | `--color-tok-k` |
| `--tok-s` | `--color-tok-s` |
| `--tok-c` | `--color-tok-c` |
| `--tok-f` | `--color-tok-f` |
| `--tok-t` | `--color-tok-t` |
| `--serif` | `--font-serif` |
| `--mono` | `--font-mono` |
| `--fs-meta` | `--text-meta` |
| `--fs-small` | `--text-small` |
| `--fs-body` | `--text-body` |
| `--fs-prose` | `--text-prose` |
| `--fs-brand` | `--text-brand` |
| `--fs-lead` | `--text-lead` |
| `--fs-h3` | `--text-h3` |
| `--fs-h2` | `--text-h2` |
| `--fs-h1` | `--text-h1` |
| `--fs-code` | `--text-code` |
| `--lh-body` | `--leading-body` |
| `--lh-prose` | `--leading-prose` |
| `--lh-snug` | `--leading-snug` |
| `--lh-tight` | `--leading-tight` |
| `--lh-code` | `--leading-code` |
| `--ls-tight` | `--tracking-tight` |
| `--ls-label` | `--tracking-label` |
| `--sp-1` | `--spacing-1` |
| `--sp-2` | `--spacing-2` |
| `--sp-3` | `--spacing-3` |
| `--sp-4` | `--spacing-4` |
| `--sp-5` | `--spacing-5` |
| `--sp-6` | `--spacing-6` |
| `--sp-7` | `--spacing-7` |
| `--sp-8` | `--spacing-8` |
| `--sp-9` | `--spacing-9` |
| `--measure` | `--container-measure` |
| `--measure-prose` | `--container-prose` |
| `--r-s` | `--radius-s` |
| `--r-pill` | `--radius-pill` |
| `--ease` | `--ease-out-soft` |
| `--t-fast` | `--duration-fast` |
| `--t-row` | `--duration-row` |
| `--t-in` | `--duration-in` |
| `--d-step` | `--duration-step` |
| `--w-text`, `--w-strong` | `--font-weight-normal` (400), `--font-weight-medium` (500) |
| `--pad`, `--col-date`, `--badge`, `--globe-*` | plain `:root` vars, not theme keys |
| `--hair`, `--focus-*`, `--ul-off*`, `--shift`, `--dots-lift` | plain `:root` vars |
| `--r-s`, `--r-pill` | `--radius-s`, `--radius-pill` |

Fonts: load with `next/font/google` (`Newsreader`, `JetBrains_Mono`), expose as CSS variables, and point `--font-serif` and `--font-mono` at them.
