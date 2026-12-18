# Round 1 brief (shared by all workers)

Project: redesign homepage of Dustin Alandzes (software engineer). Target register: wondering.app: minimal, quiet, typographic. Everything in `exploration/` is disposable and never ships.

## Content (use REAL content, do not invent copy)
`exploration/content.json` holds `Jobs`, `certifications`, `projects` (extracted from the site's data.ts). Render ALL entries: company, position, date range (format "Feb 2025 - Present", "Feb 2020 - Nov 2023"; note JS months are 0-based and already converted to ISO in the JSON, use the ISO date as given), description, link. Certifications have name (trim whitespace), description, dates, link, badge image. Projects have name, description, link.
- Name: "Dustin Alandzes". Role line: "Software Applications Engineer at HP" (from Jobs[0]). Do not invent a bio; a short line built only from the data is fine.
- Contact (replaces the old form): mailto:dustin@alandzes.com, LinkedIn https://linkedin.com/in/dustinalandzes, GitHub https://github.com/DustinAlandzes. Also a "Blog" nav item (page will exist later; href="#").
- Images: reference by relative path from `exploration/variants/`: `../../frontend/public/<file>`. Badges: terraform-associate.png, aws-solutions-architect-professional.png, aws-generative-ai.png. Logos: drchrono_logo_charcoal.png (DrChrono), legalist_dark.png (Legalist), github-mark.png. Optional; minimal designs may omit logos/badges, but certifications must still appear.

## Hard rules for every variant
1. One self-contained HTML file: `exploration/variants/<axis>-<n>.html`, n = 1..4. Inline `<style>`; JS inline only if the variant needs it. External allowed: Google Fonts `<link>` (one or two families), and for the three.js axis a CDN module import. No build step, no other files.
2. ALL design tokens (colors, font families, type scale, spacing, radii, measure) are CSS custom properties in `:root` at the top of the `<style>` block; the rest of the CSS uses only `var(--...)`. Dark values (if any) in a `prefers-color-scheme: dark` or `[data-theme]` override of the same variables.
3. Right after `<title>`, an HTML comment: `<!-- axis: ..., idea: one line, cites: R05-type, R07-measure, ... -->` citing at least 3 pattern IDs from `exploration/research/digest.md` (read it first, including the Pattern catalog), and each cited choice must actually be visible in the file.
4. Four variants per axis must be GENUINELY different from each other (different layout/type/color decisions, not recolors). Wide exploration beats polish. Must work at 1440x900 and 390x844 (responsive, no horizontal scroll).
5. Homepage must contain: name/role, work experience, certifications, projects, contact links, nav (including Blog). Order and form are yours.
6. Verify: run `exploration/shot.sh <axis>` (screenshots `exploration/screenshots/<name>-{desktop,mobile}.png` plus `-full.png`, and regenerates gallery.html), then LOOK at every screenshot with the image viewer (read_file on the png), fix visible problems (overflow, missing fonts, broken images, console errors printed by the harness), re-run. Do not finish until you have inspected all 8 above-the-fold images and fixed defects.
7. Write only your own files `exploration/variants/<axis>-*.html` (and their screenshots via the harness). Do not touch frontend/, data, other axes, digest.md, or the harness. Two workers may run `shot.sh` at the same time: always pass your axis argument.
8. Finish with a reply of at most 6 lines: the 4 file names with a 6-word description each, and any known defects.

## Axes (the file prefix is the axis id)
- `type`: typography-led minimal. Type does everything; almost no color, no boxes. Explore serif vs sans vs mono, scale, measure, weight contrast.
- `swiss`: Swiss / grid. Visible column grid, strong alignment, numbered or labeled sections, tabular data feel.
- `warm`: soft / warm. Paper tones, gentle color, rounded forms, friendly (stay minimal, wondering.app-like warmth).
- `dark`: dark-first designs. Different dark treatments (true dark, warm dark, high contrast accent, low contrast), not just inverted light.
- `three`: three.js accent. Minimal page with one restrained three.js element (hero object, particle field, shader, tiny scene) loaded from a CDN (`https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js` via importmap). Must degrade gracefully, cost little, and stay secondary to the type. Headless screenshots may lack WebGL: fall back (`--use-gl=swiftshader` is already enabled; if a canvas renders blank in screenshots, note it in your reply).
- `struct`: structure experiments. Different information architectures: single scrolling page, index/list home, split sidebar, tabs/sections one at a time, timeline, command-menu style, etc.
