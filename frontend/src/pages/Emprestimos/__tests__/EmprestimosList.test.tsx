import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { EmprestimosList } from '../EmprestimosList';
import { useEmprestimosStore } from '../../../stores/emprestimosStore';

vi.mock('../../../stores/emprestimosStore', () => ({
  useEmprestimosStore: vi.fn(),
}));

const mockEmprestimos = [
  {
    emprestimoId: 1,
    livro: { livroId: 1, titulo: 'Livro Teste' },
    nomePessoa: 'João Silva',
    dataEmprestimo: '2024-01-01T10:00:00Z',
    dataDevolucao: null,
    devolvido: false,
    ativo: true,
  },
  {
    emprestimoId: 2,
    livro: { livroId: 2, titulo: 'Outro Livro' },
    nomePessoa: 'Maria Souza',
    dataEmprestimo: '2024-01-05T10:00:00Z',
    dataDevolucao: '2024-01-10T10:00:00Z',
    devolvido: true,
    ativo: false,
  },
];

describe('EmprestimosList', () => {
  const fetchAll = vi.fn();
  const finalizar = vi.fn();
  const deleteEmprestimo = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (useEmprestimosStore as unknown as any).mockReturnValue({
      emprestimos: mockEmprestimos,
      loading: false,
      error: null,
      fetchAll,
      finalizar,
      delete: deleteEmprestimo,
    });
    
    // Mock confirm
    vi.stubGlobal('confirm', vi.fn(() => true));
  });

  it('renders title and button', () => {
    render(<EmprestimosList />);
    expect(screen.getByText('Empréstimos')).toBeInTheDocument();
    expect(screen.getByText('Novo Empréstimo')).toBeInTheDocument();
  });

  it('calls fetchAll on mount', () => {
    render(<EmprestimosList />);
    expect(fetchAll).toHaveBeenCalled();
  });

  it('renders table with loans', () => {
    render(<EmprestimosList />);
    expect(screen.getByText('Livro Teste')).toBeInTheDocument();
    expect(screen.getByText('João Silva')).toBeInTheDocument();
    expect(screen.getByText('Outro Livro')).toBeInTheDocument();
    expect(screen.getByText('Maria Souza')).toBeInTheDocument();
  });

  it('shows status correctly', () => {
    render(<EmprestimosList />);
    expect(screen.getByText('Ativo')).toBeInTheDocument();
    expect(screen.getByText('Devolvido')).toBeInTheDocument();
  });

  it('calls finalizar when finalize button is clicked', async () => {
    render(<EmprestimosList />);
    const finalizeButtons = screen.getAllByText('Finalizar');
    fireEvent.click(finalizeButtons[0]);
    expect(window.confirm).toHaveBeenCalled();
    expect(finalizar).toHaveBeenCalledWith(1);
  });

  it('calls delete when delete button is clicked', async () => {
    render(<EmprestimosList />);
    const deleteButtons = screen.getAllByText('Excluir');
    fireEvent.click(deleteButtons[0]);
    expect(window.confirm).toHaveBeenCalled();
    expect(deleteEmprestimo).toHaveBeenCalledWith(1);
  });

  it('shows empty state when no loans', () => {
    (useEmprestimosStore as unknown as any).mockReturnValue({
      emprestimos: [],
      loading: false,
      error: null,
      fetchAll,
    });
    render(<EmprestimosList />);
    expect(screen.getByText('Nenhum empréstimo encontrado')).toBeInTheDocument();
  });

  it('shows loading state', () => {
    (useEmprestimosStore as unknown as any).mockReturnValue({
      emprestimos: [],
      loading: true,
      error: null,
      fetchAll,
    });
    render(<EmprestimosList />);
    expect(screen.getByText('Carregando empréstimos...')).toBeInTheDocument();
  });
});
