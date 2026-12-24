import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Textarea } from '../Textarea'

describe('Textarea', () => {
  it('renders textarea element', () => {
    render(<Textarea />)
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('renders with label', () => {
    render(<Textarea label="Description" />)
    expect(screen.getByLabelText('Description')).toBeInTheDocument()
  })

  it('renders error message', () => {
    render(<Textarea error="Too long" />)
    expect(screen.getByRole('alert')).toHaveTextContent('Too long')
  })

  it('applies error styles when error is present', () => {
    render(<Textarea error="Error" />)
    const textarea = screen.getByRole('textbox')
    expect(textarea).toHaveClass('border-apple-red')
    expect(textarea).toHaveAttribute('aria-invalid', 'true')
  })

  it('applies focus styles when no error', () => {
    render(<Textarea />)
    const textarea = screen.getByRole('textbox')
    expect(textarea).toHaveClass('border-apple-gray-200')
  })

  it('calls onChange handler', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Textarea onChange={onChange} />)
    
    await user.type(screen.getByRole('textbox'), 'test content')
    expect(onChange).toHaveBeenCalled()
  })

  it('applies custom className', () => {
    render(<Textarea className="custom-class" />)
    expect(screen.getByRole('textbox')).toHaveClass('custom-class')
  })

  it('supports placeholder', () => {
    render(<Textarea placeholder="Enter description" />)
    expect(screen.getByPlaceholderText('Enter description')).toBeInTheDocument()
  })

  it('supports rows attribute', () => {
    render(<Textarea rows={5} />)
    expect(screen.getByRole('textbox')).toHaveAttribute('rows', '5')
  })

  it('has minimum height class', () => {
    render(<Textarea />)
    expect(screen.getByRole('textbox')).toHaveClass('min-h-[100px]')
  })

  it('links error message with aria-describedby', () => {
    render(<Textarea label="Notes" error="Required field" />)
    const textarea = screen.getByRole('textbox')
    const errorMessage = screen.getByRole('alert')
    expect(textarea).toHaveAttribute('aria-describedby', errorMessage.id)
  })
})
