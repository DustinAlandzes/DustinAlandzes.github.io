import { fireEvent, render, screen, within } from '@testing-library/react'
import React from "react";
import { PostList } from "@/components/Blog";
import NotFound from "@/app/not-found";
import Counter from "@/components/mdx/Counter";
import { currentNav } from "@/components/Nav";
import { Footer, Header } from "@/components/SiteChrome";
import type { Post } from "@/lib/posts";

let pathname = "/"
jest.mock("next/navigation", () => ({ usePathname: () => pathname }))

const post = (over: Partial<Post>): Post => ({
  slug: "one", title: "First post", description: "About the first post.", date: "2026-02-03", draft: false, content: "", ...over,
})

describe('Nav', () => {
  it.each([
    ["/", "home"], ["/blog", "blog"], ["/blog/some-post", "blog"], ["/blogging", undefined], ["/nope", undefined],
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

  it('footer has the three contact links and no copyright line', () => {
    const { container } = render(<Footer />)
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute('href', 'mailto:dustin@alandzes.com')
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://linkedin.com/in/dustinalandzes')
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/DustinAlandzes')
    expect(screen.getAllByRole('link')).toHaveLength(3)
    expect(container.textContent).not.toMatch(/©|copyright/i)
  });

  it('LinkedIn and GitHub are icon links: named by aria-label, svg hidden from screen readers, no icon text', () => {
    render(<Footer />)
    for (const name of ['LinkedIn', 'GitHub']) {
      const link = screen.getByRole('link', { name })
      expect(link).toHaveAttribute('aria-label', name)
      expect(link.textContent).toBe('')
      const svg = link.querySelector('svg')
      expect(svg).toHaveAttribute('aria-hidden', 'true')
      expect(svg?.querySelector('path')).not.toBeNull()
    }
    expect(screen.getByRole('link', { name: 'Email' }).querySelector('svg')).toBeNull()
  });

  it('links nothing to the RSS feed', () => {
    const { container } = render(<><Header /><Footer /></>)
    expect(screen.queryByRole('link', { name: /rss/i })).toBeNull()
    expect(container.querySelector('a[href*="rss"]')).toBeNull()
  });
})

describe('PostList', () => {
  it('lists title, date and description for each post', () => {
    render(<PostList posts={[post({}), post({ slug: "two", title: "Second", description: "About the second.", date: "2026-01-01" })]} />)
    expect(screen.getByRole('link', { name: 'First post' })).toHaveAttribute('href', '/blog/one')
    expect(screen.getByText("2026-02-03")).toHaveAttribute('datetime', '2026-02-03')
    expect(screen.getByText("About the first post.")).toBeInTheDocument()
  });

  it('says so when there are no posts', () => {
    render(<PostList posts={[]} />)
    expect(screen.getByText("No posts yet.")).toBeInTheDocument()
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

describe('404 page', () => {
  it('has the #main target the skip link points at, and a way home', () => {
    const { container } = render(<NotFound />)
    expect(container.querySelector('main#main')).not.toBeNull()
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/')
  });
})
