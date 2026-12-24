import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Header } from '../Header'

describe('Header', () => {
  it('renders with title', () => {
    render(<Header title="Test Title" />)
    expect(screen.getByText('Test Title')).toBeInTheDocument()
  })

  it('renders without title', () => {
    const { container } = render(<Header />)
    expect(container.querySelector('header')).toBeInTheDocument()
  })

  it('applies correct styling classes', () => {
    render(<Header title="Title" />)
    const header = screen.getByRole('banner')
    expect(header).toHaveClass('h-16')
    expect(header).toHaveClass('bg-white')
    expect(header).toHaveClass('border-b')
  })

  it('renders title with correct styling', () => {
    render(<Header title="My Title" />)
    const title = screen.getByText('My Title')
    expect(title).toHaveClass('text-xl')
    expect(title).toHaveClass('font-semibold')
  })
})
