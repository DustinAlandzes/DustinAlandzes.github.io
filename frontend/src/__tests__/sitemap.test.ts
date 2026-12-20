import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { loadPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

describe('sitemap and robots', () => {
  it('lists home, blog and every post as absolute URLs', () => {
    const urls = sitemap().map(e => e.url)
    const posts = loadPosts()
    expect(urls).toEqual(expect.arrayContaining([`${SITE_URL}/`, `${SITE_URL}/blog`]))
    for (const p of posts) expect(urls).toContain(`${SITE_URL}/blog/${p.slug}`)
    expect(new Set(urls).size).toBe(urls.length)
  });

  it('robots allows everything and points at the sitemap', () => {
    expect(robots()).toEqual({ rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` })
  });

  it('SITE_URL has no trailing slash', () => {
    expect(SITE_URL.endsWith("/")).toBe(false)
  });
})
