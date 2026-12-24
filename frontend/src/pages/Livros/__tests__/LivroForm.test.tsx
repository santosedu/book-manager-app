import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LivroForm } from '../LivroForm';
import { useLivrosStore } from '../../../stores/livrosStore';
import { useAutoresStore } from '../../../stores/autoresStore';
import { useEditorasStore } from '../../../stores/editorasStore';

vi.mock('../../../stores/livrosStore', () => ({
  useLivrosStore: vi.fn(),
}));

vi.mock('../../../stores/autoresStore', () => ({
  useAutoresStore: vi.fn(),
}));

vi.mock('../../../stores/editorasStore', () => ({
  useEditorasStore: vi.fn(),
}));

describe('LivroForm', () => {
  const mockCreate = vi.fn();
  const mockUpdate = vi.fn();
  const mockFetchAutores = vi.fn();
  const mockFetchEditoras = vi.fn();
  const mockOnClose = vi.fn();

  const mockAutores = [{ autorId: 1, nome: 'Robert C. Martin' }];
  const mockEditoras = [{ editoraId: 1, nome: 'Prentice Hall' }];

  beforeEach(() => {
    vi.clearAllMocks();
    
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (useLivrosStore as any).mockReturnValue({
      create: mockCreate,
      update: mockUpdate,
      loading: false,
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (useAutoresStore as any).mockReturnValue({
      autores: mockAutores,
      fetchAll: mockFetchAutores,
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (useEditorasStore as any).mockReturnValue({
      editoras: mockEditoras,
      fetchAll: mockFetchEditoras,
    });
  });

  it('does not render when open is false', () => {
    render(<LivroForm open={false} onClose={mockOnClose} livro={null} />);
    expect(screen.queryByText('Novo Livro')).not.toBeInTheDocument();
  });

  it('renders new book form correctly', () => {
    render(<LivroForm open={true} onClose={mockOnClose} livro={null} />);
    expect(screen.getByText('Novo Livro')).toBeInTheDocument();
    expect(mockFetchAutores).toHaveBeenCalled();
    expect(mockFetchEditoras).toHaveBeenCalled();
  });

  it('calls create on form submit when livro is null', async () => {
    render(<LivroForm open={true} onClose={mockOnClose} livro={null} />);
    
    fireEvent.change(screen.getByLabelText('Título'), { target: { value: 'Novo Livro' } });
    fireEvent.change(screen.getByLabelText('Autor'), { target: { value: '1' } });
    fireEvent.change(screen.getByLabelText('Editora'), { target: { value: '1' } });
    fireEvent.change(screen.getByLabelText('Ano Lançamento'), { target: { value: '2023' } });
    
    fireEvent.click(screen.getByText('Salvar'));
    
    await waitFor(() => {
      expect(mockCreate).toHaveBeenCalledWith({
        titulo: 'Novo Livro',
        autorId: 1,
        editoraId: 1,
        descricao: '',
        anoLancamento: '2023',
        urlImagem: '',
      });
      expect(mockOnClose).toHaveBeenCalled();
    });
  });

  it('renders edit book form correctly', () => {
    const livro = {
      livroId: 1,
      titulo: 'Clean Code',
      autor: { autorId: 1, nome: 'Robert C. Martin' },
      editora: { editoraId: 1, nome: 'Prentice Hall' },
      descricao: 'Testing description',
      anoLancamento: '2008',
      urlImagem: '',
    };
    
    render(<LivroForm open={true} onClose={mockOnClose} livro={livro} />);
    expect(screen.getByText('Editar Livro')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Clean Code')).toBeInTheDocument();
  });

  it('calls update on form submit when editing a book', async () => {
    const livro = {
      livroId: 1,
      titulo: 'Clean Code',
      autor: { autorId: 1, nome: 'Robert C. Martin' },
      editora: { editoraId: 1, nome: 'Prentice Hall' },
      descricao: '',
      anoLancamento: '2008',
      urlImagem: '',
    };
    
    render(<LivroForm open={true} onClose={mockOnClose} livro={livro} />);
    
    fireEvent.change(screen.getByLabelText('Título'), { target: { value: 'Clean Code 2' } });
    fireEvent.click(screen.getByText('Atualizar'));
    
    await waitFor(() => {
      expect(mockUpdate).toHaveBeenCalledWith(1, {
        titulo: 'Clean Code 2',
        autorId: 1,
        editoraId: 1,
        descricao: '',
        anoLancamento: '2008',
        urlImagem: '',
      });
      expect(mockOnClose).toHaveBeenCalled();
    });
  });
});
