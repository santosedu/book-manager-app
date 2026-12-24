import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { EmptyState } from '../EmptyState'
import { Button } from '../Button'

describe('EmptyState', () => {
  it('renders title', () => {
    render(<EmptyState title="No items found" />)
    expect(screen.getByText('No items found')).toBeInTheDocument()
  })

  it('renders description', () => {
    render(
      <EmptyState title="No items" description="Start by adding your first item" />
    )
    expect(screen.getByText('Start by adding your first item')).toBeInTheDocument()
  })

  it('renders icon', () => {
    const icon = <span data-testid="custom-icon">Icon</span>
    render(<EmptyState title="Empty" icon={icon} />)
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument()
  })

  it('renders action', () => {
    render(
      <EmptyState title="No items" action={<Button>Add Item</Button>} />
    )
    expect(screen.getByText('Add Item')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<EmptyState title="Empty" className="custom-class" />)
    const container = screen.getByText('Empty').parentElement
    expect(container).toHaveClass('custom-class')
  })

  it('has proper heading level', () => {
    render(<EmptyState title="Empty State" />)
    const heading = screen.getByRole('heading', { level: 3 })
    expect(heading).toHaveTextContent('Empty State')
  })

  it('renders all elements together', () => {
    const icon = <span>Icon</span>
    render(
      <EmptyState
        title="No books yet"
        description="Add your first book to get started"
        icon={icon}
        action={<Button>Add Book</Button>}
      />
    )
    
    expect(screen.getByText('No books yet')).toBeInTheDocument()
    expect(screen.getByText('Add your first book to get started')).toBeInTheDocument()
    expect(screen.getByText('Icon')).toBeInTheDocument()
    expect(screen.getByText('Add Book')).toBeInTheDocument()
  })
})
