import { buildRss } from "@/lib/rss";
import type { Post } from "@/lib/posts";

const post = (over: Partial<Post>): Post => ({
  slug: "a", title: "A & B <c>", description: "Desc \"q\"", date: "2026-02-03", tags: ["x"], draft: false, content: "", ...over,
});

describe("buildRss", () => {
  const xml = buildRss([post({}), post({ slug: "b", title: "Second", date: "2026-01-01" })], "https://example.com");

  it("is an RSS 2.0 feed with one item per post and absolute links", () => {
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain('<rss version="2.0"');
    expect(xml.match(/<item>/g)).toHaveLength(2);
    expect(xml).toContain("<link>https://example.com/blog/a</link>");
    expect(xml).toContain('<guid isPermaLink="true">https://example.com/blog/b</guid>');
  });

  it("escapes XML in titles and descriptions", () => {
    expect(xml).toContain("<title>A &amp; B &lt;c&gt;</title>");
    expect(xml).toContain("Desc &quot;q&quot;");
  });

  it("formats the date as RFC 822 at UTC midnight", () => {
    expect(xml).toContain("<pubDate>Tue, 03 Feb 2026 00:00:00 GMT</pubDate>");
  });

  it("drops characters XML 1.0 forbids, and keeps tab and newline", () => {
    const out = buildRss([post({ title: "A\u0001B\u000bC\u001fD\tE", description: "x\ny" })], "https://example.com");
    expect(out).toContain("<title>ABCD\tE</title>");
    expect(out).toContain("x\ny");
    expect(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(out)).toBe(false);
  });

  it("strips a trailing slash from the site url", () => {
    expect(buildRss([post({})], "https://example.com/")).toContain("<link>https://example.com/blog/a</link>");
  });
});
