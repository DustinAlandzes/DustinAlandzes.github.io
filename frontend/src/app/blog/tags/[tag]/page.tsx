import React from "react";
import type { Metadata } from "next";
import { PostList, TagFilter } from "@/components/Blog";
import { loadPosts, postsByTag, tagsOf } from "@/lib/posts";

export const dynamicParams = false;

export function generateStaticParams(): { tag: string }[] {
    return tagsOf(loadPosts()).map(tag => ({ tag }));
}

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }): Promise<Metadata> {
    const { tag } = await params;
    return { title: `Posts tagged ${tag} | Dustin Alandzes` };
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }): Promise<React.JSX.Element> {
    const { tag } = await params;
    const posts = loadPosts();
    return <main id={"main"} className={"container-measure blog"}>
        <h1 className={"page-title"}>{`Tag: ${tag}`}</h1>
        <TagFilter tags={tagsOf(posts)} active={tag} />
        <PostList posts={postsByTag(posts, tag)} />
    </main>
}
