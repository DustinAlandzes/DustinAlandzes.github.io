import { render, screen } from '@testing-library/react'
import React from "react";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import Pre from "@/components/mdx/Pre";
import { type HastNode, rehypeHeadings, type Heading } from "@/lib/rehype-headings";
import { loadPosts, tagsOf } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

describe('sitemap and robots', () => {
  it('lists home, blog, every post and every tag as absolute URLs', () => {
    const urls = sitemap().map(e => e.url)
    const posts = loadPosts()
    expect(urls).toEqual(expect.arrayContaining([`${SITE_URL}/`, `${SITE_URL}/blog`]))
    for (const p of posts) expect(urls).toContain(`${SITE_URL}/blog/${p.slug}`)
    for (const t of tagsOf(posts)) expect(urls).toContain(`${SITE_URL}/blog/tags/${t}`)
    expect(new Set(urls).size).toBe(urls.length)
  });

  it('robots allows everything and points at the sitemap', () => {
    expect(robots()).toEqual({ rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` })
  });

  it('SITE_URL has no trailing slash', () => {
    expect(SITE_URL.endsWith("/")).toBe(false)
  });
})

describe('rehypeHeadings', () => {
  const text = (value: string): HastNode => ({ type: "text", value })
  const el = (tagName: string, children: HastNode[], properties: Record<string, unknown> = {}): HastNode => ({ type: "element", tagName, properties, children })

  it('uses the rendered text and id of each h2, including inline markup, and ignores other headings', () => {
    const tree: HastNode = { type: "root", children: [
      el("h2", [text("The "), el("code", [text("foo")]), text(" flag")], { id: "the-foo-flag" }),
      el("h3", [text("Not this")], { id: "not-this" }),
      el("h2", [el("a", [text("Linked")]), text(" and "), el("strong", [text("bold")])], { id: "linked-and-bold" }),
      el("h2", [text("No id")]),
    ] }
    const sink: Heading[] = []
    rehypeHeadings(sink)()(tree)
    expect(sink).toEqual([{ id: "the-foo-flag", text: "The foo flag" }, { id: "linked-and-bold", text: "Linked and bold" }])
  });
})

describe('Pre (code block)', () => {
  it('is a named region so its focus stop is announced', () => {
    render(<Pre data-language="css" tabIndex={0}><code>{"a {}"}</code></Pre>)
    const region = screen.getByRole('region', { name: 'css code' })
    expect(region.tagName).toBe('PRE')
    expect(region).toHaveAttribute('tabindex', '0')
  });

  it('falls back to a generic name', () => {
    render(<Pre><code>{"x"}</code></Pre>)
    expect(screen.getByRole('region', { name: 'Code' })).toBeInTheDocument()
  });
})
