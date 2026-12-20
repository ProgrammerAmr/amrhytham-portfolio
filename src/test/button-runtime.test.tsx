import { createRef } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Button } from '../components/ui/button'

describe('shared button runtime', () => {
  it('renders a slotted link with working refs and events under ReactDOM', () => {
    const onClick = vi.fn()
    const ref = createRef<HTMLButtonElement>()
    render(<Button asChild ref={ref} variant="portfolio" onClick={onClick}><a href="#projects">Open projects</a></Button>)
    const link = screen.getByRole('link', { name: 'Open projects' })
    expect(ref.current).toBe(link)
    fireEvent.click(link)
    expect(onClick).toHaveBeenCalledOnce()
  })
})