import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { MainLayout } from '../MainLayout'

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  )
}

describe('MainLayout', () => {
  it('renders the layout container', () => {
    const { container } = renderWithRouter(<MainLayout />)
    const layout = container.querySelector('.flex.h-screen')
    expect(layout).toBeInTheDocument()
  })

  it('has correct background class', () => {
    const { container } = renderWithRouter(<MainLayout />)
    const layout = container.querySelector('.bg-apple-gray-50')
    expect(layout).toBeInTheDocument()
  })

  it('renders main content area', () => {
    const { container } = renderWithRouter(<MainLayout />)
    const main = container.querySelector('main')
    expect(main).toBeInTheDocument()
    expect(main).toHaveClass('flex-1')
    expect(main).toHaveClass('overflow-auto')
  })
})
