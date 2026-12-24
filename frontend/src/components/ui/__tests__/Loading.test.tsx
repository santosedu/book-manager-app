import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Loading, Spinner, Skeleton, TableSkeleton } from '../Loading'

describe('Spinner', () => {
  it('renders spinner element', () => {
    render(<Spinner />)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('has loading label', () => {
    render(<Spinner />)
    expect(screen.getByLabelText('Carregando')).toBeInTheDocument()
  })

  it('applies size classes', () => {
    const { rerender } = render(<Spinner size="sm" />)
    expect(screen.getByRole('status')).toHaveClass('h-4', 'w-4')
    
    rerender(<Spinner size="md" />)
    expect(screen.getByRole('status')).toHaveClass('h-8', 'w-8')
    
    rerender(<Spinner size="lg" />)
    expect(screen.getByRole('status')).toHaveClass('h-12', 'w-12')
  })

  it('applies custom className', () => {
    render(<Spinner className="custom-class" />)
    expect(screen.getByRole('status')).toHaveClass('custom-class')
  })
})

describe('Loading', () => {
  it('renders with default message', () => {
    render(<Loading />)
    expect(screen.getByText('Carregando...', { selector: 'p' })).toBeInTheDocument()
  })

  it('renders with custom message', () => {
    render(<Loading message="Please wait..." />)
    expect(screen.getByText('Please wait...')).toBeInTheDocument()
  })

  it('renders spinner', () => {
    render(<Loading />)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<Loading className="custom-class" />)
    const container = screen.getByRole('status').parentElement
    expect(container).toHaveClass('custom-class')
  })
})

describe('Skeleton', () => {
  it('renders skeleton element', () => {
    render(<Skeleton />)
    const skeleton = document.querySelector('.animate-pulse')
    expect(skeleton).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<Skeleton className="h-8 w-full" />)
    const skeleton = document.querySelector('.h-8')
    expect(skeleton).toBeInTheDocument()
  })

  it('has aria-hidden attribute', () => {
    render(<Skeleton />)
    const skeleton = document.querySelector('[aria-hidden="true"]')
    expect(skeleton).toBeInTheDocument()
  })
})

describe('TableSkeleton', () => {
  it('renders with default rows and columns', () => {
    render(<TableSkeleton />)
    const skeleton = document.querySelector('.animate-pulse')?.parentElement?.parentElement
    expect(skeleton).toBeInTheDocument()
  })

  it('renders with custom rows', () => {
    render(<TableSkeleton rows={3} columns={2} />)
    const rows = document.querySelectorAll('.border-b')
    expect(rows.length).toBe(4)
  })

  it('applies custom className', () => {
    render(<TableSkeleton className="custom-class" />)
    const container = document.querySelector('.custom-class')
    expect(container).toBeInTheDocument()
  })
})
