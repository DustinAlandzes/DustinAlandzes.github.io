import { fireEvent, render, screen, within } from '@testing-library/react'
import React from "react";
import { PostList } from "@/components/Blog";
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
  it('places the decorative globe next to the name in the header', () => {
    const { container } = render(<Header />)
    const brand = screen.getByRole('link', { name: 'Dustin Alandzes' })
    expect(brand).toHaveAttribute('href', '/')
    expect(brand.nextElementSibling).toHaveClass('globe')
    expect(container.querySelector('.globe')).toHaveAttribute('aria-hidden', 'true')
  });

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
    expect(within(nav).getAllByRole('link').map(link => link.textContent)).toEqual(["Home", "Work", "Blog"])
    for (const name of ["Home", "Work", "Blog"]) {
      const link = within(nav).getByRole('link', { name })
      if (name === current) expect(link).toHaveAttribute('aria-current', 'page')
      else expect(link).not.toHaveAttribute('aria-current')
    }
    expect(within(nav).getByRole('link', { name: 'Blog' })).toHaveAttribute('href', '/blog')
    expect(within(nav).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/#work')
  });

  it('footer has LinkedIn and GitHub links and no copyright line', () => {
    const { container } = render(<Footer />)
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://linkedin.com/in/dustinalandzes')
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/DustinAlandzes')
    expect(screen.getAllByRole('link')).toHaveLength(2)
    expect(container.textContent).not.toMatch(/©|copyright/i)
  });

  it('LinkedIn and GitHub are named icon links with decorative SVGs', () => {
    render(<Footer />)
    for (const name of ['LinkedIn', 'GitHub']) {
      const link = screen.getByRole('link', { name })
      expect(link).toHaveAttribute('aria-label', name)
      expect(link.textContent).toBe('')
      const svg = link.querySelector('svg')
      expect(svg).toHaveAttribute('aria-hidden', 'true')
    }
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
