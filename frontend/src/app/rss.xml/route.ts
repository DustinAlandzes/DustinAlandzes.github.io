import { loadPosts } from "@/lib/posts";
import { buildRss } from "@/lib/rss";

export const dynamic = "force-static";

export function GET(): Response {
    return new Response(buildRss(loadPosts()), { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
