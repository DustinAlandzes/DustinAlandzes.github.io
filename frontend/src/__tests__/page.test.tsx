import { fireEvent, render, screen, within } from '@testing-library/react'
import React from "react";
import { Certification, certifications, Jobs, projects } from "@/app/data";
import Home from "@/app/page"
import { CertificationsSection, ContactSection, ProjectsSection, WorkSection } from "@/components/Sections";
import ThemeToggle from "@/components/ThemeToggle";
import Globe from "@/components/Globe";

const cert = (overrides: Partial<Certification>): Certification => ({
  ...certifications[0],
  name: "Cert",
  hidden: false,
  url: new URL("https://example.com/" + Math.random()),
  ...overrides,
})

describe('Home', () => {
  it('renders the intro, nav and every section', () => {
    render(<Home />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Software Applications Engineer at HP")
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    for (const name of ["Home", "Work", "Certifications", "Projects", "Contact"]) {
      expect(within(nav).getByRole('link', { name })).toBeInTheDocument()
    }
    for (const label of ["Work", "Certifications", "Projects", "Contact"]) {
      expect(screen.getByRole('heading', { level: 2, name: label })).toBeInTheDocument()
    }
  });

  it('renders every job and project from data.ts', () => {
    render(<><WorkSection jobs={Jobs} /><ProjectsSection projects={projects} /></>)
    for (const job of Jobs) expect(screen.getByText(job.company)).toBeInTheDocument()
    for (const project of projects) expect(screen.getByText(project.name)).toBeInTheDocument()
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

describe('Certifications', () => {
  it('skips certifications marked hidden', () => {
    const certs = [cert({ name: "Visible" }), cert({ name: "Expired", hidden: true })]
    render(<CertificationsSection certifications={certs} />)
    expect(screen.getByText("Visible")).toBeInTheDocument()
    expect(screen.queryByText("Expired")).not.toBeInTheDocument()
  });

  it('keeps the expired Terraform cert in data but does not render it', () => {
    const terraform = certifications.find(c => c.name.includes("Terraform"))
    expect(terraform?.hidden).toBe(true)
    render(<CertificationsSection certifications={certifications} />)
    expect(screen.queryByText(/Terraform Associate/)).not.toBeInTheDocument()
  });

  it('lists the CKA certification with its badge and Credly link', () => {
    const cka = certifications.find(c => c.name.startsWith("CKA"))
    expect(cka).toBeDefined()
    expect(cka?.hidden).toBeFalsy()
    render(<CertificationsSection certifications={certifications} />)
    const link = screen.getByText("CKA: Certified Kubernetes Administrator").closest('a')
    expect(link).toHaveAttribute('href', cka!.url.toString())
    expect(link?.querySelector('img')).not.toBeNull()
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

  it('switches light to dark and back, and stores the choice', () => {
    document.documentElement.dataset.theme = "light"
    render(<ThemeToggle />)
    const button = screen.getByRole('button', { name: /theme/i })
    fireEvent.click(button)
    expect(document.documentElement.dataset.theme).toBe("dark")
    expect(localStorage.getItem("theme")).toBe("dark")
    fireEvent.click(button)
    expect(document.documentElement.dataset.theme).toBe("light")
    expect(localStorage.getItem("theme")).toBe("light")
  });
})

describe('Globe', () => {
  it('renders the static SVG fallback and no canvas before it is in view', () => {
    const { container } = render(<Globe />)
    expect(container.querySelector('.globe svg')).not.toBeNull()
    expect(container.querySelector('.globe canvas')).toBeNull()
  });
})
