export interface Heading { id: string; text: string }

export interface HastNode { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: HastNode[] }

const textOf = (node: HastNode): string =>
    node.type === "text" ? (node.value ?? "") : (node.children ?? []).map(textOf).join("");

/** Lowercase, drop everything but letters, digits, spaces and hyphens, join words with hyphens.
 *  shortcut: ASCII only (an accented letter is dropped), upgrade if a heading needs other scripts. */
export const slugify = (text: string): string =>
    text.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-") || "section";

/** Rehype plugin: gives each h2 an id from its rendered text (a repeat gets -1, -2, ...) and pushes
 *  its text and id into `sink`, so the table of contents always matches the page. */
export function rehypeHeadings(sink: Heading[]) {
    return () => (tree: HastNode) => {
        // "main" is taken by the page's <main id="main"> (the skip-link target).
        const used = new Set<string>(["main"]);
        const visit = (node: HastNode) => {
            if (node.type === "element" && node.tagName === "h2") {
                const text = textOf(node).trim();
                const base = slugify(text);
                let id = base;
                for (let n = 1; used.has(id); n++) id = `${base}-${n}`;
                used.add(id);
                node.properties = { ...node.properties, id };
                sink.push({ id, text });
            }
            node.children?.forEach(visit);
        };
        visit(tree);
    };
}
