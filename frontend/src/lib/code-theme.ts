import type { ThemeRegistrationRaw } from "shiki";

/** The only copy of the code colors. shiki writes them into the HTML as --shiki-light / --shiki-dark,
 *  and globals.css picks one by the site theme. A Jest test checks their contrast on the code background. */
export const TOKENS = {
    light: { bg: "#FFFCF0", k: "#66645e", s: "#7a5a2f", c: "#66645e", f: "#232220", t: "#4b5f6b" },
    dark: { bg: "#261412", k: "#B5A9A0", s: "#d1a96b", c: "#9d9087", f: "#F3EEE2", t: "#8fb0c2" },
} as const;

function theme(name: string, type: "light" | "dark"): ThemeRegistrationRaw {
    const t = TOKENS[type];
    return {
        name,
        type,
        colors: { "editor.background": t.bg, "editor.foreground": t.f },
        settings: [
            { settings: { foreground: t.f } },
            { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: t.c, fontStyle: "italic" } },
            { scope: ["keyword", "storage", "storage.type", "storage.modifier", "keyword.control", "constant.language"], settings: { foreground: t.k } },
            { scope: ["string", "constant.numeric", "constant.character", "string.template"], settings: { foreground: t.s } },
            { scope: ["entity.name.function", "support.function", "meta.function-call"], settings: { foreground: t.f } },
            { scope: ["entity.name.type", "entity.name.class", "support.type", "support.class", "entity.other.inherited-class"], settings: { foreground: t.t } },
        ],
    };
}

export const codeThemes = { light: theme("system-a-light", "light"), dark: theme("system-a-dark", "dark") };
