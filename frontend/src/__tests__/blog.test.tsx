import { fireEvent, render, screen, within } from '@testing-library/react'
import React from "react";
import { PostList, TagFilter, TagLinks } from "@/components/Blog";
import Counter from "@/components/mdx/Counter";
import { currentNav } from "@/components/Nav";
import { Footer, Header } from "@/components/SiteChrome";
import type { Post } from "@/lib/posts";

let pathname = "/"
jest.mock("next/navigation", () => ({ usePathname: () => pathname }))

const post = (over: Partial<Post>): Post => ({
  slug: "one", title: "First post", description: "About the first post.", date: "2026-02-03", tags: ["design", "meta"], draft: false, content: "", ...over,
})

describe('Nav', () => {
  it.each([
    ["/", "home"], ["/blog", "blog"], ["/blog/some-post", "blog"], ["/blog/tags/design", "blog"], ["/blogging", undefined], ["/nope", undefined],
  ])('currentNav(%s) is %s', (path, expected) => {
    expect(currentNav(path)).toBe(expected)
  });

  it.each([
    ["/", "Home"], ["/blog", "Blog"], ["/blog/some-post", "Blog"],
  ])('on %s only "%s" is aria-current', (path, current) => {
    pathname = path
    render(<Header />)
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    for (const name of ["Home", "Blog", "Work", "Contact"]) {
      const link = within(nav).getByRole('link', { name })
      if (name === current) expect(link).toHaveAttribute('aria-current', 'page')
      else expect(link).not.toHaveAttribute('aria-current')
    }
    expect(within(nav).getByRole('link', { name: 'Blog' })).toHaveAttribute('href', '/blog')
    expect(within(nav).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/#work')
  });

  it('puts an RSS link in the footer', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: 'RSS' })).toHaveAttribute('href', '/rss.xml')
  });
})

describe('PostList', () => {
  it('lists title, date, description and tag links for each post', () => {
    render(<PostList posts={[post({}), post({ slug: "two", title: "Second", description: "About the second.", date: "2026-01-01", tags: ["meta"] })]} />)
    expect(screen.getByRole('link', { name: 'First post' })).toHaveAttribute('href', '/blog/one')
    expect(screen.getByText("2026-02-03")).toHaveAttribute('datetime', '2026-02-03')
    expect(screen.getByText("About the first post.")).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'meta' })[0]).toHaveAttribute('href', '/blog/tags/meta')
  });

  it('says so when there are no posts', () => {
    render(<PostList posts={[]} />)
    expect(screen.getByText("No posts yet.")).toBeInTheDocument()
  });
})

describe('TagFilter', () => {
  it('links "all" and every tag, and marks the active page', () => {
    render(<TagFilter tags={["design", "meta"]} active={"meta"} />)
    expect(screen.getByRole('link', { name: 'all' })).toHaveAttribute('href', '/blog')
    expect(screen.getByRole('link', { name: 'all' })).not.toHaveAttribute('aria-current')
    expect(screen.getByRole('link', { name: 'meta' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'design' })).not.toHaveAttribute('aria-current')
  });

  it('marks "all" when no tag is active', () => {
    render(<TagFilter tags={["design"]} />)
    expect(screen.getByRole('link', { name: 'all' })).toHaveAttribute('aria-current', 'page')
  });
})

describe('TagLinks', () => {
  it('links each tag to its page', () => {
    render(<TagLinks tags={["a", "b"]} />)
    expect(screen.getByRole('link', { name: 'b' })).toHaveAttribute('href', '/blog/tags/b')
  });
})

describe('Counter (embeddable MDX component)', () => {
  it('counts up by step, and resets to start', () => {
    render(<Counter start={5} step={2} />)
    const out = screen.getByRole('status')
    expect(out).toHaveTextContent("5")
    fireEvent.click(screen.getByRole('button', { name: 'Add one' }))
    expect(out).toHaveTextContent("7")
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(out).toHaveTextContent("5")
  });
})
