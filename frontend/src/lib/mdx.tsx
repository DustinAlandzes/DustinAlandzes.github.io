import React from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import Counter from "@/components/mdx/Counter";
import Pre from "@/components/mdx/Pre";
import { codeThemes } from "@/lib/code-theme";
import { type Heading, rehypeHeadings } from "@/lib/rehype-headings";

/** Components a post may use by name in its MDX. */
export const mdxComponents = { Counter, pre: Pre };

/** The rendered post body and its h2 headings (for the table of contents). */
export async function renderMdx(source: string): Promise<{ body: React.ReactElement; headings: Heading[] }> {
    const headings: Heading[] = [];
    const { content } = await compileMDX({
        source,
        components: mdxComponents,
        options: {
            mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [rehypeSlug, rehypeHeadings(headings), [rehypePrettyCode, { theme: codeThemes, keepBackground: false }]],
            },
        },
    });
    return { body: content, headings };
}
