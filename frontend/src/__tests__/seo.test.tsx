import { render, screen } from '@testing-library/react'
import React from "react";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import Pre from "@/components/mdx/Pre";
import { type HastNode, rehypeHeadings, slugify, type Heading } from "@/lib/rehype-headings";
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

describe('rehypeHeadings', () => {
  const text = (value: string): HastNode => ({ type: "text", value })
  const el = (tagName: string, children: HastNode[], properties: Record<string, unknown> = {}): HastNode => ({ type: "element", tagName, properties, children })

  it('gives each h2 an id from its rendered text, including inline markup, and ignores other headings', () => {
    const h3 = el("h3", [text("Not this")])
    const tree: HastNode = { type: "root", children: [
      el("h2", [text("The "), el("code", [text("foo")]), text(" flag")]),
      h3,
      el("h2", [el("a", [text("Linked")]), text(" and "), el("strong", [text("bold")])]),
    ] }
    const sink: Heading[] = []
    rehypeHeadings(sink)()(tree)
    expect(sink).toEqual([{ id: "the-foo-flag", text: "The foo flag" }, { id: "linked-and-bold", text: "Linked and bold" }])
    expect(tree.children?.[0].properties?.id).toBe("the-foo-flag")
    expect(tree.children?.[2].properties?.id).toBe("linked-and-bold")
    expect(h3.properties?.id).toBeUndefined()
  });

  it('adds -1, -2 to repeated headings, and never reuses an id', () => {
    const tree: HastNode = { type: "root", children: [
      el("h2", [text("Setup")]), el("h2", [text("Setup")]), el("h2", [text("Setup 1")]), el("h2", [text("Setup")]),
    ] }
    const sink: Heading[] = []
    rehypeHeadings(sink)()(tree)
    expect(sink.map(h => h.id)).toEqual(["setup", "setup-1", "setup-1-1", "setup-2"])
    expect(new Set(sink.map(h => h.id)).size).toBe(4)
  });

  it('never gives a heading the id "main", which the page uses for <main>', () => {
    const tree: HastNode = { type: "root", children: [el("h2", [text("Main")]), el("h2", [text("Main")])] }
    const sink: Heading[] = []
    rehypeHeadings(sink)()(tree)
    expect(sink.map(h => h.id)).toEqual(["main-1", "main-2"])
  });

  it.each([
    ["Tailwind v4", "tailwind-v4"],
    ["What I removed", "what-i-removed"],
    ["  Static   export!  ", "static-export"],
    ["C++ & Rust: why?", "c-rust-why"],
    ["---", "---"],
    ["???", "section"],
  ])('slugify(%j) is %j', (input, expected) => {
    expect(slugify(input)).toBe(expected)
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
