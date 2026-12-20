import { codeThemes, TOKENS } from "@/lib/code-theme";

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const mix = (fg: number[], a: number, bg: string) => "#" + [1, 3, 5].map((i, n) => Math.round(fg[n] * a + parseInt(bg.slice(i, i + 2), 16) * (1 - a)).toString(16).padStart(2, "0")).join("");

// --color-code-bg over the page background
const CODE_BG = { light: mix([35, 34, 32], 0.06, "#FFFCF0"), dark: mix([243, 238, 226], 0.08, "#261412") };

describe("code theme", () => {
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
