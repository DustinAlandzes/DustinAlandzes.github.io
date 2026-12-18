import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import React from "react";
import { Jobs } from "@/app/data";
import Home from "@/app/page"
import { ContactSection, WorkSection } from "@/components/Sections";
import ThemeToggle from "@/components/ThemeToggle";
import Globe from "@/components/Globe";

describe('Home', () => {
  it('renders the intro, nav and every section', () => {
    render(<Home />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Software Applications Engineer at HP")
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    for (const name of ["Home", "Work", "Contact"]) {
      expect(within(nav).getByRole('link', { name })).toBeInTheDocument()
    }
    for (const label of ["Work", "Contact"]) {
      expect(screen.getByRole('heading', { level: 2, name: label })).toBeInTheDocument()
    }
  });

  it('renders every job from data.ts', () => {
    render(<WorkSection jobs={Jobs} />)
    for (const job of Jobs) expect(screen.getByText(job.company)).toBeInTheDocument()
  });

  it('does not render Certifications or Projects', () => {
    render(<Home />)
    expect(screen.queryByRole('heading', { level: 2, name: /Certifications|Projects/ })).toBeNull()
    expect(screen.queryByRole('link', { name: /Certifications|Projects/ })).toBeNull()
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

describe('Contact', () => {
  it('has mailto, LinkedIn and GitHub links and no form', () => {
    const { container } = render(<ContactSection />)
    expect(screen.getByRole('link', { name: "dustin@alandzes.com" })).toHaveAttribute('href', "mailto:dustin@alandzes.com")
    expect(screen.getByRole('link', { name: "LinkedIn" })).toHaveAttribute('href', "https://linkedin.com/in/dustinalandzes")
    expect(screen.getByRole('link', { name: "GitHub" })).toHaveAttribute('href', "https://github.com/DustinAlandzes")
    expect(container.querySelector('form')).toBeNull()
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
})
