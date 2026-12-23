import { render, screen } from '@testing-library/react'
import React from "react";
import Pre from "@/components/mdx/Pre";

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
