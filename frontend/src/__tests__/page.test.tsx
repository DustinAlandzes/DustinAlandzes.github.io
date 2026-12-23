import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import React from "react";
import { certifications, Jobs } from "@/app/data";
import Home from "@/app/page"
import { WorkSection } from "@/components/Sections";
import ThemeToggle from "@/components/ThemeToggle";
import Globe from "@/components/Globe";
import * as THREE from "three";
import type { Post } from "@/lib/posts";

const mockLoadPosts = jest.fn<Post[], []>();
jest.mock("../lib/posts", () => ({ loadPosts: () => mockLoadPosts() }));

const mockRender = jest.fn<void, [THREE.Scene, THREE.Camera]>();
jest.mock("three", () => {
  const actual = jest.requireActual("three");
  return {
    ...actual,
    WebGLRenderer: class {
      setPixelRatio() {}
      setSize() {}
      render = mockRender;
      dispose() {}
    },
  };
});

describe('Home', () => {
  beforeEach(() => {
    mockLoadPosts.mockReturnValue([]);
  });

  it('renders work, recent posts, and certifications', () => {
    render(<Home />)
    expect(screen.getAllByRole('heading', { level: 2 }).map(heading => heading.textContent)).toEqual(["Work", "Blog", "Certifications"])
    expect(screen.queryByRole('heading', { level: 2, name: "Contact" })).not.toBeInTheDocument()
  });

  it('links visible certifications to their credentials and omits hidden ones', () => {
    render(<Home />)
    const section = screen.getByRole('heading', { level: 2, name: 'Certifications' }).closest('section')!
    for (const certification of certifications) {
      const link = within(section).queryByRole('link', { name: certification.name.trim() })
      if (certification.hidden) expect(link).toBeNull()
      else {
        expect(link).toHaveAttribute('href', certification.url.toString())
        expect(within(link!).getByRole('img', { name: certification.name.trim() })).toBeInTheDocument()
      }
    }
  });

  it('shows only the three most recent posts after work', () => {
    mockLoadPosts.mockReturnValue(["one", "two", "three", "four"].map(slug => ({
      slug, title: slug, description: `${slug} description`, date: "2026-01-01", draft: false, content: "",
    })))
    render(<Home />)
    const blog = screen.getByRole('heading', { level: 2, name: 'Blog' }).closest('section')!
    expect(within(blog).getAllByRole('link').map(link => link.getAttribute('href'))).toEqual([
      '/blog/one', '/blog/two', '/blog/three',
    ])
  });

  it('renders every job from data.ts', () => {
    render(<WorkSection jobs={Jobs} />)
    for (const job of Jobs) expect(screen.getByText(job.company)).toBeInTheDocument()
  });

  it('shows "Present" for a current job and a date range for a past one', () => {
    render(<WorkSection jobs={Jobs} />)
    expect(screen.getByText("Feb 2025 - Present")).toBeInTheDocument()
    expect(screen.getByText("Feb 2020 - Nov 2023")).toBeInTheDocument()
  });

  it('does not link jobs that have no url', () => {
    render(<WorkSection jobs={Jobs} />)
    expect(screen.getByText("Freelance Web Development").closest('a')).toBeNull()
    expect(screen.getByText("HP").closest('a')).toHaveAttribute('href', "https://hp.com/")
  });
})

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.clear()
    delete document.documentElement.dataset.theme
  })

  it('switches light to dark and back, and stores the choice', async () => {
    document.documentElement.dataset.theme = "light"
    render(<ThemeToggle />)
    const button = screen.getByRole('button', { name: /theme/i })
    expect(button).toHaveAttribute('aria-pressed', 'false')
    fireEvent.click(button)
    expect(document.documentElement.dataset.theme).toBe("dark")
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'true'))
    expect(localStorage.getItem("theme")).toBe("dark")
    fireEvent.click(button)
    expect(document.documentElement.dataset.theme).toBe("light")
    expect(localStorage.getItem("theme")).toBe("light")
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'false'))
  });

  it('reflects a theme set outside the button (system change) in aria-pressed', async () => {
    document.documentElement.dataset.theme = "light"
    render(<ThemeToggle />)
    document.documentElement.dataset.theme = "dark"
    await waitFor(() => expect(screen.getByRole('button', { name: /theme/i })).toHaveAttribute('aria-pressed', 'true'))
  });
})

describe('Globe', () => {
  it('renders the static SVG fallback and no canvas before it is in view', () => {
    const { container } = render(<Globe />)
    expect(container.querySelector('.globe svg')).not.toBeNull()
    expect(container.querySelector('.globe canvas')).toBeNull()
  });

  it('tilts toward the cursor and eases back on pointer leave', async () => {
    const originalObserver = window.IntersectionObserver;
    let intersect: IntersectionObserverCallback;
    class TestObserver implements IntersectionObserver {
      root = null; rootMargin = ''; scrollMargin = ''; thresholds = [];
      constructor(callback: IntersectionObserverCallback) { intersect = callback; }
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords(): IntersectionObserverEntry[] { return []; }
    }
    window.IntersectionObserver = TestObserver;
    let frame: FrameRequestCallback = () => {};
    const raf = jest.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => { frame = callback; return 1; });
    const cancel = jest.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
    mockRender.mockClear();
    const { container, unmount } = render(<Globe />);
    const globe = container.querySelector('.globe')!;
    (globe as HTMLElement).style.color = 'black';
    jest.spyOn(globe, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 100, 100));
    intersect!([{ isIntersecting: true } as IntersectionObserverEntry], new TestObserver(() => {}));
    await waitFor(() => expect(globe).toHaveClass('live'));
    frame(100);
    const group = mockRender.mock.calls[0][0].children[0];
    const move = new MouseEvent('pointermove', { clientX: 100, clientY: 100, bubbles: true });
    Object.defineProperty(move, 'pointerType', { value: 'mouse' });
    fireEvent(globe, move);
    frame(200);
    expect(group.rotation.x).toBeGreaterThan(0);
    expect(group.rotation.y).toBeGreaterThan(0);
    const tilted = group.rotation.x;
    fireEvent.pointerLeave(globe);
    frame(300);
    expect(group.rotation.x).toBeGreaterThan(0);
    expect(group.rotation.x).toBeLessThan(tilted);
    const returning = group.rotation.x;
    const touch = new MouseEvent('pointermove', { clientX: 100, clientY: 100, bubbles: true });
    Object.defineProperty(touch, 'pointerType', { value: 'touch' });
    fireEvent(globe, touch);
    frame(400);
    expect(group.rotation.x).toBeLessThan(returning);
    unmount();
    raf.mockRestore();
    cancel.mockRestore();
    window.IntersectionObserver = originalObserver;
  });
})
