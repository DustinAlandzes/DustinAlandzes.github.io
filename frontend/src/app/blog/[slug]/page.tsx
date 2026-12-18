import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TagLinks } from "@/components/Blog";
import { renderMdx } from "@/lib/mdx";
import { adjacentPosts, headingsOf, loadPosts, readingMinutes } from "@/lib/posts";

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
    return loadPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const post = loadPosts().find(p => p.slug === slug);
    return post ? { title: `${post.title} | Dustin Alandzes`, description: post.description } : {};
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }): Promise<React.JSX.Element> {
    const { slug } = await params;
    const posts = loadPosts();
    const post = posts.find(p => p.slug === slug);
    if (!post) notFound();
    const body = await renderMdx(post.content);
    const toc = headingsOf(post.content);
    const { newer, older } = adjacentPosts(posts, slug);
    return <main id={"main"} className={"container-measure post"}>
        <article>
            <header>
                <Link className={"back"} href={"/blog"}>{"All posts"}</Link>
                <h1 className={"page-title"}>{post.title}</h1>
                <p className={"lead"}>{post.description}</p>
                <div className={"post-meta meta"}>
                    <time dateTime={post.date}>{post.date}</time>
                    <span>{`${readingMinutes(post.content)} min read`}</span>
                    <TagLinks tags={post.tags} />
                </div>
                {toc.length > 1 && <details className={"toc"} open>
                    <summary>{"On this page"}</summary>
                    <ol>{toc.map(h => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol>
                </details>}
            </header>
            <div className={"prose"}>{body}</div>
            {(newer || older) && <nav className={"pn"} aria-label={"Posts"}>
                {older ? <Link href={`/blog/${older.slug}`}><small>{"Previous"}</small>{older.title}</Link> : <span />}
                {newer && <Link className={"nx"} href={`/blog/${newer.slug}`}><small>{"Next"}</small>{newer.title}</Link>}
            </nav>}
        </article>
    </main>
}
