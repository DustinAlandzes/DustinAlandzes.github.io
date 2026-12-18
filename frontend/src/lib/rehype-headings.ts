export interface Heading { id: string; text: string }

export interface HastNode { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: HastNode[] }

const textOf = (node: HastNode): string =>
    node.type === "text" ? (node.value ?? "") : (node.children ?? []).map(textOf).join("");

/** Rehype plugin: pushes each h2 (its rendered text and its id) into `sink`. Run it after rehype-slug,
 *  so the table of contents uses the same ids and text as the page, whatever inline markup the heading has. */
export function rehypeHeadings(sink: Heading[]) {
    return () => (tree: HastNode) => {
        const visit = (node: HastNode) => {
            if (node.type === "element" && node.tagName === "h2" && typeof node.properties?.id === "string") {
                sink.push({ id: node.properties.id, text: textOf(node).trim() });
            }
            node.children?.forEach(visit);
        };
        visit(tree);
    };
}
