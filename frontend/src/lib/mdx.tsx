import React from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import Counter from "@/components/mdx/Counter";
import { codeThemes } from "@/lib/code-theme";

/** Components a post may use by name in its MDX. */
export const mdxComponents = { Counter };

export async function renderMdx(source: string): Promise<React.ReactElement> {
    const { content } = await compileMDX({
        source,
        components: mdxComponents,
        options: {
            mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [rehypeSlug, [rehypePrettyCode, { theme: codeThemes, keepBackground: false }]],
            },
        },
    });
    return content;
}
