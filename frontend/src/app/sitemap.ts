import type { MetadataRoute } from "next";
import { loadPosts, tagsOf } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    const posts = loadPosts();
    return [
        { url: `${SITE_URL}/` },
        { url: `${SITE_URL}/blog`, lastModified: posts[0]?.date },
        ...posts.map(p => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.date })),
        ...tagsOf(posts).map(t => ({ url: `${SITE_URL}/blog/tags/${t}` })),
    ];
}
