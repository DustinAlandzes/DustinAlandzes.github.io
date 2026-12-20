import React from "react";
import type { Metadata } from "next";
import { PostList } from "@/components/Blog";
import { loadPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Blog | Dustin Alandzes", description: "Notes on building this site and the tools around it." };

export default function BlogIndex(): React.JSX.Element {
    const posts = loadPosts();
    return <main id={"main"} className={"container-measure blog"}>
        <h1 className={"page-title"}>{"Blog"}</h1>
        <p className={"lede"}>{"Notes on building this site and the tools around it."}</p>
        <PostList posts={posts} />
    </main>
}
