import fs from "node:fs";
import path from "node:path";
import { codeThemes, TOKENS } from "@/lib/code-theme";

const css = fs.readFileSync(path.join(process.cwd(), "src/app/globals.css"), "utf8");
const block = (start: string) => {
  const from = css.indexOf(start);
  return css.slice(from, css.indexOf("}", from));
};
const tokens = (b: string) => Object.fromEntries([...b.matchAll(/--color-tok-([kscft]):\s*(#[0-9a-fA-F]{6})/g)].map(m => [m[1], m[2].toLowerCase()]));

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const mix = (fg: number[], a: number, bg: string) => "#" + [1, 3, 5].map((i, n) => Math.round(fg[n] * a + parseInt(bg.slice(i, i + 2), 16) * (1 - a)).toString(16).padStart(2, "0")).join("");

// --color-code-bg over the page background
const CODE_BG = { light: mix([35, 34, 32], 0.06, "#FFFCF0"), dark: mix([243, 238, 226], 0.08, "#261412") };

describe("code theme", () => {
  it.each(["light", "dark"] as const)("%s literals equal the CSS tokens", (mode) => {
    const fromCss = tokens(block(mode === "light" ? "@theme" : ':root[data-theme="dark"]'));
    const { bg, ...literal } = TOKENS[mode];
    expect(bg).toBe(mode === "light" ? "#FFFCF0" : "#261412");
    expect(Object.fromEntries(Object.entries(literal).map(([k, v]) => [k, v.toLowerCase()]))).toEqual(fromCss);
  });

  it("the no-JS dark media block matches the data-theme dark block", () => {
    expect(tokens(block(":root:not([data-theme])"))).toEqual(tokens(block(':root[data-theme="dark"]')));
  });

  it.each(["light", "dark"] as const)("every %s token, comments included, is at least 4.5:1 on the code background", (mode) => {
    const { bg: _bg, ...colors } = TOKENS[mode];
    void _bg;
    for (const [name, color] of Object.entries(colors)) {
      expect({ name, ratio: ratio(color, CODE_BG[mode]) >= 4.5 }).toEqual({ name, ratio: true });
    }
  });

  it("exports a light and a dark shiki theme", () => {
    expect(codeThemes.light.type).toBe("light");
    expect(codeThemes.dark.type).toBe("dark");
  });
});
