import React from "react";
import type { Metadata } from "next";
import { PostList, TagFilter } from "@/components/Blog";
import { loadPosts, postCount, postsByTag, tagsOf } from "@/lib/posts";

export const dynamicParams = false;

export function generateStaticParams(): { tag: string }[] {
    return tagsOf(loadPosts()).map(tag => ({ tag }));
}

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }): Promise<Metadata> {
    const { tag } = await params;
    return { title: `Tag: ${tag} | Dustin Alandzes`, alternates: { canonical: `/blog/tags/${tag}` } };
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }): Promise<React.JSX.Element> {
    const { tag } = await params;
    const posts = loadPosts();
    const tagged = postsByTag(posts, tag);
    return <main id={"main"} className={"container-measure blog"}>
        <h1 className={"page-title"}>{`Tag: ${tag}`}</h1>
        <p className={"lede"}>{`${postCount(tagged.length)} tagged ${tag}.`}</p>
        <TagFilter tags={tagsOf(posts)} active={tag} />
        <PostList posts={tagged} />
    </main>
}
