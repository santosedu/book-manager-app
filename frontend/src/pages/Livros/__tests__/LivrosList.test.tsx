import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LivrosList } from '../LivrosList';
import { useLivrosStore } from '../../../stores/livrosStore';

// Mock the store
vi.mock('../../../stores/livrosStore', () => ({
  useLivrosStore: vi.fn(),
}));

// Mock the form so we don't have to deal with its internals
// eslint-disable-next-line @typescript-eslint/no-explicit-any
vi.mock('../LivroForm', () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  LivroForm: ({ open, onClose }: any) => (
    open ? <div data-testid="livro-form-mock"><button onClick={onClose}>Close Form</button></div> : null
  ),
}));

const mockLivros = [
  {
    livroId: 1,
    titulo: 'Clean Code',
    autor: { autorId: 1, nome: 'Robert C. Martin' },
    editora: { editoraId: 1, nome: 'Prentice Hall' },
    descricao: 'A Handbook of Agile Software Craftsmanship',
    anoLancamento: '2008',
    urlImagem: '',
  },
  {
    livroId: 2,
    titulo: 'O Senhor dos Anéis',
    autor: { autorId: 2, nome: 'J.R.R. Tolkien' },
    editora: { editoraId: 2, nome: 'HarperCollins' },
    descricao: 'Fantasia',
    anoLancamento: '1954',
    urlImagem: '',
  }
];

describe('LivrosList', () => {
  const mockFetchAll = vi.fn();
  const mockDelete = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (useLivrosStore as any).mockReturnValue({
      livros: mockLivros,
      loading: false,
      error: null,
      fetchAll: mockFetchAll,
      delete: mockDelete,
    });
  });

  it('renders a list of books', () => {
    render(<LivrosList />);
    expect(screen.getByText('Clean Code')).toBeInTheDocument();
    expect(screen.getByText('O Senhor dos Anéis')).toBeInTheDocument();
    expect(screen.getByText('Robert C. Martin')).toBeInTheDocument();
    expect(screen.getByText('HarperCollins')).toBeInTheDocument();
  });

  it('calls fetchAll on mount', () => {
    render(<LivrosList />);
    expect(mockFetchAll).toHaveBeenCalled();
  });

  it('opens new book form when clicking "Novo Livro"', () => {
    render(<LivrosList />);
    const newButton = screen.getByText('Novo Livro');
    fireEvent.click(newButton);
    expect(screen.getByTestId('livro-form-mock')).toBeInTheDocument();
  });

  it('opens edit form when clicking "Editar"', () => {
    render(<LivrosList />);
    const editButtons = screen.getAllByText('Editar');
    fireEvent.click(editButtons[0]);
    expect(screen.getByTestId('livro-form-mock')).toBeInTheDocument();
  });

  it('calls delete function when clicking "Excluir" and confirming', () => {
    window.confirm = vi.fn(() => true);
    render(<LivrosList />);
    const deleteButtons = screen.getAllByText('Excluir');
    fireEvent.click(deleteButtons[0]);
    expect(window.confirm).toHaveBeenCalledWith('Tem certeza que deseja excluir este livro?');
    expect(mockDelete).toHaveBeenCalledWith(1);
  });

  it('does not call delete function when clicking "Excluir" and canceling', () => {
    window.confirm = vi.fn(() => false);
    render(<LivrosList />);
    const deleteButtons = screen.getAllByText('Excluir');
    fireEvent.click(deleteButtons[0]);
    expect(window.confirm).toHaveBeenCalledWith('Tem certeza que deseja excluir este livro?');
    expect(mockDelete).not.toHaveBeenCalled();
  });

  it('shows error message if there is an error', () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (useLivrosStore as any).mockReturnValue({
      livros: [],
      loading: false,
      error: 'Erro de conexão',
      fetchAll: mockFetchAll,
      delete: mockDelete,
    });
    render(<LivrosList />);
    expect(screen.getByText(/Erro ao carregar livros: Erro de conexão/i)).toBeInTheDocument();
  });
});
