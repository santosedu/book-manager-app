import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Select } from '../Select'

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
]

describe('Select', () => {
  it('renders select element', () => {
    render(<Select options={options} />)
    expect(screen.getByRole('combobox')).toBeInTheDocument()
  })

  it('renders with label', () => {
    render(<Select label="Category" options={options} />)
    expect(screen.getByLabelText('Category')).toBeInTheDocument()
  })

  it('renders all options', () => {
    render(<Select options={options} />)
    options.forEach((option) => {
      expect(screen.getByText(option.label)).toBeInTheDocument()
    })
  })

  it('renders placeholder option', () => {
    render(<Select options={options} placeholder="Select an option" />)
    expect(screen.getByText('Select an option')).toBeInTheDocument()
  })

  it('renders error message', () => {
    render(<Select options={options} error="Selection required" />)
    expect(screen.getByRole('alert')).toHaveTextContent('Selection required')
  })

  it('applies error styles when error is present', () => {
    render(<Select options={options} error="Error" />)
    const select = screen.getByRole('combobox')
    expect(select).toHaveClass('border-apple-red')
    expect(select).toHaveAttribute('aria-invalid', 'true')
  })

  it('calls onChange handler', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Select options={options} onChange={onChange} />)
    
    await user.selectOptions(screen.getByRole('combobox'), 'option1')
    expect(onChange).toHaveBeenCalled()
  })

  it('applies custom className', () => {
    render(<Select options={options} className="custom-class" />)
    expect(screen.getByRole('combobox')).toHaveClass('custom-class')
  })

  it('supports numeric option values', () => {
    const numericOptions = [
      { value: 1, label: 'One' },
      { value: 2, label: 'Two' },
    ]
    render(<Select options={numericOptions} />)
    expect(screen.getByRole('combobox')).toBeInTheDocument()
  })

  it('links error message with aria-describedby', () => {
    render(<Select label="Category" options={options} error="Required" />)
    const select = screen.getByRole('combobox')
    const errorMessage = screen.getByRole('alert')
    expect(select).toHaveAttribute('aria-describedby', errorMessage.id)
  })
})
