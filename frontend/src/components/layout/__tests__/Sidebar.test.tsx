import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { Sidebar } from '../Sidebar'

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  )
}

describe('Sidebar', () => {
  it('renders the app title', () => {
    renderWithRouter(<Sidebar />)
    expect(screen.getByText('Book Manager')).toBeInTheDocument()
  })

  it('renders all navigation links', () => {
    renderWithRouter(<Sidebar />)
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText('Livros')).toBeInTheDocument()
    expect(screen.getByText('Autores')).toBeInTheDocument()
    expect(screen.getByText('Editoras')).toBeInTheDocument()
    expect(screen.getByText('Empréstimos')).toBeInTheDocument()
  })

  it('renders navigation icons', () => {
    renderWithRouter(<Sidebar />)
    expect(screen.getByText('📊')).toBeInTheDocument()
    expect(screen.getByText('📚')).toBeInTheDocument()
    expect(screen.getByText('✍️')).toBeInTheDocument()
    expect(screen.getByText('🏢')).toBeInTheDocument()
    expect(screen.getByText('📤')).toBeInTheDocument()
  })

  it('has correct link hrefs', () => {
    renderWithRouter(<Sidebar />)
    expect(screen.getByRole('link', { name: /dashboard/i })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: /livros/i })).toHaveAttribute('href', '/livros')
    expect(screen.getByRole('link', { name: /autores/i })).toHaveAttribute('href', '/autores')
    expect(screen.getByRole('link', { name: /editoras/i })).toHaveAttribute('href', '/editoras')
    expect(screen.getByRole('link', { name: /empréstimos/i })).toHaveAttribute('href', '/emprestimos')
  })
})
