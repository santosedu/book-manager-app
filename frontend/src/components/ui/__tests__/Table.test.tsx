import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Table } from '../Table'

interface TestData {
  id: number
  name: string
  email: string
}

const testData: TestData[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
]

const columns = [
  { key: 'name', header: 'Name' },
  { key: 'email', header: 'Email' },
]

describe('Table', () => {
  it('renders table with data', () => {
    render(
      <Table
        columns={columns}
        data={testData}
        keyExtractor={(item) => item.id}
      />
    )
    
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('jane@example.com')).toBeInTheDocument()
  })

  it('renders empty message when no data', () => {
    render(
      <Table<TestData>
        columns={columns}
        data={[] as TestData[]}
        keyExtractor={(item) => item.id}
        emptyMessage="No data available"
      />
    )
    
    expect(screen.getByText('No data available')).toBeInTheDocument()
  })

  it('renders default empty message', () => {
    render(
      <Table<TestData>
        columns={columns}
        data={[] as TestData[]}
        keyExtractor={(item) => item.id}
      />
    )
    
    expect(screen.getByText('Nenhum registro encontrado')).toBeInTheDocument()
  })

  it('renders custom cell content with render function', () => {
    const columnsWithRender = [
      { key: 'name', header: 'Name' },
      {
        key: 'actions',
        header: 'Actions',
        render: (item: TestData) => <button>Edit {item.name}</button>,
      },
    ]
    
    render(
      <Table
        columns={columnsWithRender}
        data={testData}
        keyExtractor={(item) => item.id}
      />
    )
    
    expect(screen.getByText('Edit John Doe')).toBeInTheDocument()
    expect(screen.getByText('Edit Jane Smith')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(
      <Table
        columns={columns}
        data={testData}
        keyExtractor={(item) => item.id}
        className="custom-class"
      />
    )
    
    const container = screen.getByRole('table').parentElement
    expect(container).toHaveClass('custom-class')
  })

  it('renders column headers with correct styling', () => {
    render(
      <Table
        columns={columns}
        data={testData}
        keyExtractor={(item) => item.id}
      />
    )
    
    const nameHeader = screen.getByText('Name')
    expect(nameHeader.tagName).toBe('TH')
  })

  it('supports column className', () => {
    const columnsWithClass = [
      { key: 'name', header: 'Name', className: 'w-1/2' },
      { key: 'email', header: 'Email' },
    ]
    
    render(
      <Table
        columns={columnsWithClass}
        data={testData}
        keyExtractor={(item) => item.id}
      />
    )
    
    const nameHeader = screen.getByText('Name')
    expect(nameHeader).toHaveClass('w-1/2')
  })
})
