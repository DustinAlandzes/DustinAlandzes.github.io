# Round 2 delta (read after BRIEF.md; BRIEF rules 1-8 still apply, with the changes below)

Round 1 winners the owner liked (baselines, see their files in exploration/variants/):
three-1 (paper serif + wireframe icosahedron), type-2 (all-mono text index), warm-3 (sticky sidebar + dotted timeline, Fraunces),
dark-3 (black + lime mono sidebar), dark-2 (warm brown-black serif column), struct-1 (serif index list, right-aligned dates), struct-4 (dark command palette).
Round-1 screenshots: exploration/screenshots/<name>-desktop.png. LOOK at the baseline screenshot first.

Naming: files are `exploration/variants/<prefix>-<n>.html` with the prefix given in your task (gallery groups by name minus trailing -N). Run `exploration/shot.sh <prefix>` to screenshot (argument is a substring filter).
Tokens rule is unchanged: every value in `:root` custom properties; no literal sizes/colors in rules outside `:root` (use tokens for borders and gaps too). Cite at least 3 pattern IDs in the header comment; if exploration/research/digest2.md exists, you may cite it too.
Use the real content (content.json) as before. Also inspect the `-full.png` screenshots (below-the-fold sections, badges) and fix defects, not just the above-the-fold ones.
Only write your own prefix files. Reply max 6 lines: file names + what single thing differs + known defects.
