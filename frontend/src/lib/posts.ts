import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";

export interface Post {
    slug: string;
    title: string;
    description: string;
    /** YYYY-MM-DD */
    date: string;
    tags: string[];
    draft: boolean;
    content: string;
}

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const TAG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function fail(file: string, field: string, why: string): never {
    throw new Error(`${file}: invalid frontmatter "${field}": ${why}`);
}

function text(file: string, field: string, value: unknown): string {
    if (typeof value !== "string" || value.trim() === "") fail(file, field, "must be a non-empty string");
    return value.trim();
}

function isoDate(file: string, value: unknown): string {
    // YAML turns an unquoted 2026-03-04 into a Date.
    const s = value instanceof Date && !isNaN(value.getTime()) ? value.toISOString().slice(0, 10) : value;
    if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) fail(file, "date", "must be YYYY-MM-DD");
    const d = new Date(`${s}T00:00:00Z`);
    if (isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== s) fail(file, "date", "is not a real date");
    return s;
}

/** Parse one post file. Throws, naming the file and field, on bad frontmatter. */
export function parsePost(file: string, raw: string): Post {
    const { data, content } = matter(raw);
    const tags: unknown = data.tags;
    if (!Array.isArray(tags) || !tags.every(t => typeof t === "string" && TAG.test(t))) {
        fail(file, "tags", "must be a list of lowercase slugs like \"design\" or \"static-export\"");
    }
    if (data.draft !== undefined && typeof data.draft !== "boolean") fail(file, "draft", "must be true or false");
    return {
        slug: file.replace(/\.mdx?$/, ""),
        title: text(file, "title", data.title),
        description: text(file, "description", data.description),
        date: isoDate(file, data.date),
        tags,
        draft: data.draft === true,
        content,
    };
}

/** Published posts (drafts never leave this function), newest first. */
export function loadPosts(dir: string = POSTS_DIR): Post[] {
    const posts = fs.readdirSync(dir)
        .filter(f => /\.mdx?$/.test(f))
        .map(f => parsePost(f, fs.readFileSync(path.join(dir, f), "utf8")));
    const seen = new Set<string>();
    for (const p of posts) {
        if (seen.has(p.slug)) throw new Error(`Duplicate post slug "${p.slug}"`);
        seen.add(p.slug);
    }
    return posts.filter(p => !p.draft).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export const tagsOf = (posts: Post[]): string[] => [...new Set(posts.flatMap(p => p.tags))].sort();

export const postsByTag = (posts: Post[], tag: string): Post[] => posts.filter(p => p.tags.includes(tag));

/** `posts` is newest first, so the next index is the older post. */
export function adjacentPosts(posts: Post[], slug: string): { newer?: Post; older?: Post } {
    const i = posts.findIndex(p => p.slug === slug);
    return { newer: i > 0 ? posts[i - 1] : undefined, older: i >= 0 ? posts[i + 1] : undefined };
}

export const readingMinutes = (content: string): number =>
    Math.max(1, Math.ceil(content.split(/\s+/).filter(Boolean).length / 200));

/** h2 headings of an MDX body, with the ids rehype-slug gives them. Lines inside code fences are skipped. */
export function headingsOf(content: string): { id: string; text: string }[] {
    const slugger = new GithubSlugger();
    let fenced = false;
    const out: { id: string; text: string }[] = [];
    for (const line of content.split("\n")) {
        if (/^\s*```/.test(line)) fenced = !fenced;
        const m = !fenced && /^##\s+(.+?)\s*#*\s*$/.exec(line);
        if (m) out.push({ id: slugger.slug(m[1]), text: m[1] });
    }
    return out;
}
