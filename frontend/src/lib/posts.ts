import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import yaml from "js-yaml";

export interface Post {
    slug: string;
    title: string;
    description: string;
    /** YYYY-MM-DD */
    date: string;
    draft: boolean;
    content: string;
}

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
/** Slugs: lowercase words joined by single hyphens. */
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
/** CORE_SCHEMA has no timestamp type, so an unquoted 2026-02-30 stays a string and gets checked, instead of YAML turning it into 2026-03-02. */
const FRONTMATTER = /^---\r?\n(?:([\s\S]*?)\r?\n)?---[ \t]*(?:\r?\n|$)/;

function fail(file: string, field: string, why: string): never {
    throw new Error(`${file}: invalid frontmatter "${field}": ${why}`);
}

function text(file: string, field: string, value: unknown): string {
    if (typeof value !== "string" || value.trim() === "") fail(file, field, "must be a non-empty string");
    return value.trim();
}

function isoDate(file: string, s: unknown): string {
    if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) fail(file, "date", "must be YYYY-MM-DD");
    const d = new Date(`${s}T00:00:00Z`);
    if (isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== s) fail(file, "date", "is not a real date");
    return s;
}

/** Parse one post file. Throws, naming the file and field, on bad frontmatter. */
export function parsePost(file: string, raw: string): Post {
    const block = FRONTMATTER.exec(raw);
    if (!block) fail(file, "frontmatter", "the file must start with a --- block");
    const parsed = yaml.load(block[1] ?? "", { schema: yaml.CORE_SCHEMA });
    if (parsed !== undefined && (typeof parsed !== "object" || parsed === null || Array.isArray(parsed))) fail(file, "frontmatter", "must be key: value lines");
    const data = (parsed ?? {}) as Record<string, unknown>;
    const content = raw.slice(block[0].length);
    const slug = file.replace(/\.mdx?$/, "");
    if (!SLUG.test(slug)) fail(file, "file name", "must be lowercase words joined by hyphens, like \"my-post.mdx\"");
    if (data.draft !== undefined && typeof data.draft !== "boolean") fail(file, "draft", "must be true or false");
    return {
        slug,
        title: text(file, "title", data.title),
        description: text(file, "description", data.description),
        date: isoDate(file, data.date),
        draft: data.draft === true,
        content,
    };
}

/** Published posts (drafts never leave this function), newest first.
 *  cache(): a post page calls this 3 times per render; read and validate the files once. */
export const loadPosts = cache((dir: string = POSTS_DIR): Post[] => {
    const posts = fs.readdirSync(dir)
        .filter(f => /\.mdx?$/.test(f))
        .map(f => parsePost(f, fs.readFileSync(path.join(dir, f), "utf8")));
    const seen = new Set<string>();
    for (const p of posts) {
        if (seen.has(p.slug)) throw new Error(`Duplicate post slug "${p.slug}"`);
        seen.add(p.slug);
    }
    return posts.filter(p => !p.draft).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
});

/** `posts` is newest first, so the next index is the older post. */
export function adjacentPosts(posts: Post[], slug: string): { newer?: Post; older?: Post } {
    const i = posts.findIndex(p => p.slug === slug);
    return { newer: i > 0 ? posts[i - 1] : undefined, older: i >= 0 ? posts[i + 1] : undefined };
}

export const readingMinutes = (content: string): number =>
    Math.max(1, Math.ceil(content.split(/\s+/).filter(Boolean).length / 200));
