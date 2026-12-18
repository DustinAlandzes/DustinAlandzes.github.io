import React from "react";
import type { Metadata } from "next";
import { PostList, TagFilter } from "@/components/Blog";
import { loadPosts, tagsOf } from "@/lib/posts";

export const metadata: Metadata = { title: "Blog | Dustin Alandzes", description: "Notes on building this site and the tools around it.", alternates: { canonical: "/blog" } };

export default function BlogIndex(): React.JSX.Element {
    const posts = loadPosts();
    return <main id={"main"} className={"container-measure blog"}>
        <h1 className={"page-title"}>{"Blog"}</h1>
        <p className={"lede"}>{"Notes on building this site and the tools around it."}</p>
        <TagFilter tags={tagsOf(posts)} />
        <PostList posts={posts} />
        <p className={"rss"}><a href={"/rss.xml"}>{"RSS feed"}</a></p>
    </main>
}
