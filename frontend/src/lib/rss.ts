import type { Post } from "@/lib/posts";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://dustinalandzes.github.io").replace(/\/$/, "");

const escapeXml = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** `posts` must already exclude drafts (loadPosts does). */
export function buildRss(posts: Post[], siteUrl: string = SITE_URL): string {
    const base = siteUrl.replace(/\/$/, "");
    const items = posts.map(p => {
        const url = `${base}/blog/${p.slug}`;
        return `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${p.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(p.description)}</description>
${p.tags.map(t => `      <category>${escapeXml(t)}</category>`).join("\n")}
    </item>`;
    }).join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Dustin Alandzes: Blog</title>
    <link>${base}/blog</link>
    <description>Notes on building this site and the tools around it.</description>
    <language>en</language>
    <atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}
