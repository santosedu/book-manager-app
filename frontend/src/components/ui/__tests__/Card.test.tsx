import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Card, CardHeader, CardBody, CardFooter } from '../Card'

describe('Card', () => {
  it('renders children', () => {
    render(<Card>Card Content</Card>)
    expect(screen.getByText('Card Content')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<Card className="custom-class">Content</Card>)
    const card = screen.getByText('Content').closest('[class*="custom-class"]')
    expect(card).toHaveClass('custom-class')
  })

  it('has base card styles', () => {
    render(<Card>Content</Card>)
    const card = screen.getByText('Content').closest('[class*="bg-white"]')
    expect(card).toHaveClass('bg-white')
    expect(card).toHaveClass('rounded-xl')
    expect(card).toHaveClass('shadow-sm')
  })
})

describe('CardHeader', () => {
  it('renders children', () => {
    render(<CardHeader>Header Content</CardHeader>)
    expect(screen.getByText('Header Content')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<CardHeader className="custom-class">Header</CardHeader>)
    expect(screen.getByText('Header')).toHaveClass('custom-class')
  })

  it('has border styling', () => {
    render(<CardHeader>Header</CardHeader>)
    const header = screen.getByText('Header')
    expect(header).toHaveClass('border-b')
    expect(header).toHaveClass('border-apple-gray-100')
  })
})

describe('CardBody', () => {
  it('renders children', () => {
    render(<CardBody>Body Content</CardBody>)
    expect(screen.getByText('Body Content')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<CardBody className="custom-class">Body</CardBody>)
    expect(screen.getByText('Body')).toHaveClass('custom-class')
  })

  it('has padding', () => {
    render(<CardBody>Body</CardBody>)
    const body = screen.getByText('Body')
    expect(body).toHaveClass('px-6')
    expect(body).toHaveClass('py-4')
  })
})

describe('CardFooter', () => {
  it('renders children', () => {
    render(<CardFooter>Footer Content</CardFooter>)
    expect(screen.getByText('Footer Content')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<CardFooter className="custom-class">Footer</CardFooter>)
    expect(screen.getByText('Footer')).toHaveClass('custom-class')
  })

  it('has border styling', () => {
    render(<CardFooter>Footer</CardFooter>)
    const footer = screen.getByText('Footer')
    expect(footer).toHaveClass('border-t')
    expect(footer).toHaveClass('border-apple-gray-100')
  })
})

describe('Card composition', () => {
  it('works with all subcomponents together', () => {
    render(
      <Card>
        <CardHeader>Header</CardHeader>
        <CardBody>Body</CardBody>
        <CardFooter>Footer</CardFooter>
      </Card>
    )
    
    expect(screen.getByText('Header')).toBeInTheDocument()
    expect(screen.getByText('Body')).toBeInTheDocument()
    expect(screen.getByText('Footer')).toBeInTheDocument()
  })
})
