import React from "react";
import Link from "next/link";
import type { Post } from "@/lib/posts";

export function TagLinks({ tags }: { tags: string[] }): React.JSX.Element {
    return <span className={"tags"}>
        {tags.map(t => <Link key={t} className={"tag"} href={`/blog/tags/${t}`}>{t}</Link>)}
    </span>
}

/** "all" plus one link per tag; `active` marks the current page. */
export function TagFilter({ tags, active }: { tags: string[]; active?: string }): React.JSX.Element {
    return <nav className={"chips"} aria-label={"Filter by tag"}>
        <Link className={"tag tag--plain"} href={"/blog"} aria-current={active ? undefined : "page"}>{"all"}</Link>
        {tags.map(t => <Link key={t} className={"tag"} href={`/blog/tags/${t}`} aria-current={t === active ? "page" : undefined}>{t}</Link>)}
    </nav>
}

export function PostList({ posts }: { posts: Post[] }): React.JSX.Element {
    if (posts.length === 0) return <p className={"lede"}>{"No posts yet."}</p>;
    return <ul className={"rows post-list"}>
        {posts.map(p => <li key={p.slug}>
            <div className={"post-row"}>
                <time className={"meta when"} dateTime={p.date}>{p.date}</time>
                <div className={"what"}>
                    <Link className={"row-title"} href={`/blog/${p.slug}`}>{p.title}</Link>
                    <p className={"dek"}>{p.description}</p>
                    <TagLinks tags={p.tags} />
                </div>
            </div>
        </li>)}
    </ul>
}
