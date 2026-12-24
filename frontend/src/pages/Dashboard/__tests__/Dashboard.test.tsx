import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Dashboard } from '../Dashboard';
import { useLivrosStore } from '../../../stores/livrosStore';
import { useAutoresStore } from '../../../stores/autoresStore';
import { useEditorasStore } from '../../../stores/editorasStore';
import { useEmprestimosStore } from '../../../stores/emprestimosStore';

vi.mock('../../../stores/livrosStore', () => ({
  useLivrosStore: vi.fn(),
}));

vi.mock('../../../stores/autoresStore', () => ({
  useAutoresStore: vi.fn(),
}));

vi.mock('../../../stores/editorasStore', () => ({
  useEditorasStore: vi.fn(),
}));

vi.mock('../../../stores/emprestimosStore', () => ({
  useEmprestimosStore: vi.fn(),
}));

describe('Dashboard', () => {
  const mockFetchLivros = vi.fn();
  const mockFetchAutores = vi.fn();
  const mockFetchEditoras = vi.fn();
  const mockFetchEmprestimos = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    (useLivrosStore as unknown as ReturnType<typeof vi.fn>).mockReturnValue({
      livros: [{ livroId: 1 }, { livroId: 2 }],
      fetchAll: mockFetchLivros,
    });

    (useAutoresStore as unknown as ReturnType<typeof vi.fn>).mockReturnValue({
      autores: [{ autorId: 1 }, { autorId: 2 }, { autorId: 3 }],
      fetchAll: mockFetchAutores,
    });

    (useEditorasStore as unknown as ReturnType<typeof vi.fn>).mockReturnValue({
      editoras: [{ editoraId: 1 }],
      fetchAll: mockFetchEditoras,
    });

    (useEmprestimosStore as unknown as ReturnType<typeof vi.fn>).mockReturnValue({
      emprestimos: [
        { emprestimoId: 1, ativo: true },
        { emprestimoId: 2, ativo: true },
        { emprestimoId: 3, ativo: true },
        { emprestimoId: 4, ativo: true },
        { emprestimoId: 5, ativo: false },
        { emprestimoId: 6, ativo: false },
        { emprestimoId: 7, ativo: false },
        { emprestimoId: 8, ativo: false },
        { emprestimoId: 9, ativo: false },
      ],
      fetchAll: mockFetchEmprestimos,
    });
  });

  it('renders correctly the titles and counts', () => {
    render(<Dashboard />);
    
    // Header should be rendered
    expect(screen.getByText('Dashboard', { selector: 'h2' })).toBeInTheDocument();

    // Verify quantities inside cards
    expect(screen.getByText('Livros')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();

    expect(screen.getByText('Autores')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();

    expect(screen.getByText('Editoras')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();

    expect(screen.getByText('Empréstimos Ativos')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument(); // 4 active
    
    expect(screen.getByText('Empréstimos Devolvidos')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument(); // 5 returned
  });

  it('calls fetchAll methods for all stores on mount', () => {
    render(<Dashboard />);

    expect(mockFetchLivros).toHaveBeenCalled();
    expect(mockFetchAutores).toHaveBeenCalled();
    expect(mockFetchEditoras).toHaveBeenCalled();
    expect(mockFetchEmprestimos).toHaveBeenCalled();
  });
});
