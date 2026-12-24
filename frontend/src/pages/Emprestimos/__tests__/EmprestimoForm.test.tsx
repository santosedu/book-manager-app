import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { EmprestimoForm } from '../EmprestimoForm';
import { useEmprestimosStore } from '../../../stores/emprestimosStore';
import { useLivrosStore } from '../../../stores/livrosStore';

vi.mock('../../../stores/emprestimosStore', () => ({
  useEmprestimosStore: vi.fn(),
}));

vi.mock('../../../stores/livrosStore', () => ({
  useLivrosStore: vi.fn(),
}));

const mockLivros = [
  {
    livroId: 1,
    titulo: 'Livro 1',
    autor: { autorId: 1, nome: 'Autor 1' },
    editora: { editoraId: 1, nome: 'Editora 1' },
    descricao: 'Desc 1',
    anoLancamento: '2021',
  },
];

describe('EmprestimoForm', () => {
  const onClose = vi.fn();
  const create = vi.fn();
  const update = vi.fn();
  const fetchLivros = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (useEmprestimosStore as unknown as any).mockReturnValue({
      create,
      update,
      loading: false,
    });
    (useLivrosStore as unknown as any).mockReturnValue({
      livros: mockLivros,
      fetchAll: fetchLivros,
      loading: false,
    });
  });

  it('renders correctly for new loan', () => {
    render(<EmprestimoForm open={true} onClose={onClose} />);
    expect(screen.getByText('Novo Empréstimo')).toBeInTheDocument();
    expect(screen.getByLabelText(/Livro/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Nome da Pessoa/i)).toBeInTheDocument();
  });

  it('renders correctly for editing loan', () => {
    const emprestimo = {
      emprestimoId: 1,
      livro: mockLivros[0],
      nomePessoa: 'João',
      dataEmprestimo: '2024-01-01T00:00:00Z',
      dataDevolucao: null,
      devolvido: false,
      ativo: true,
    };
    render(<EmprestimoForm open={true} onClose={onClose} emprestimo={emprestimo} />);
    expect(screen.getByText('Editar Empréstimo')).toBeInTheDocument();
    expect(screen.getByDisplayValue('João')).toBeInTheDocument();
  });

  it('calls fetchLivros when opened', () => {
    render(<EmprestimoForm open={true} onClose={onClose} />);
    expect(fetchLivros).toHaveBeenCalled();
  });

  it('calls create when submitting new loan', async () => {
    render(<EmprestimoForm open={true} onClose={onClose} />);
    
    fireEvent.change(screen.getByLabelText(/Livro/i), { target: { value: '1' } });
    fireEvent.change(screen.getByLabelText(/Nome da Pessoa/i), { target: { value: 'Maria' } });
    fireEvent.change(screen.getByLabelText(/Data Empréstimo/i), { target: { value: '2024-03-12' } });
    fireEvent.change(screen.getByLabelText(/Devolução Prevista/i), { target: { value: '2024-03-20' } });
    
    fireEvent.submit(screen.getByRole('button', { name: /Salvar/i }));
    
    await waitFor(() => {
      expect(create).toHaveBeenCalledWith({
        livroId: 1,
        nomePessoa: 'Maria',
        dataEmprestimo: '2024-03-12',
        dataDevolucaoPrevista: '2024-03-20',
      });
      expect(onClose).toHaveBeenCalled();
    });
  });

  it('calls update when submitting edited loan', async () => {
    const emprestimo = {
      emprestimoId: 1,
      livro: mockLivros[0],
      nomePessoa: 'João',
      dataEmprestimo: '2024-01-01T00:00:00Z',
      dataDevolucao: null,
      devolvido: false,
      ativo: true,
    };
    render(<EmprestimoForm open={true} onClose={onClose} emprestimo={emprestimo} />);
    
    fireEvent.change(screen.getByLabelText(/Nome da Pessoa/i), { target: { value: 'João Alterado' } });
    fireEvent.change(screen.getByLabelText(/Devolução Prevista/i), { target: { value: '2024-03-20' } });
    
    fireEvent.submit(screen.getByRole('button', { name: /Atualizar/i }));
    
    await waitFor(() => {
      expect(update).toHaveBeenCalledWith(1, {
        livroId: 1,
        nomePessoa: 'João Alterado',
        dataEmprestimo: '2024-01-01',
        dataDevolucaoPrevista: '2024-03-20',
      });
      expect(onClose).toHaveBeenCalled();
    });
  });

  it('calls onClose when clicking cancel', () => {
    render(<EmprestimoForm open={true} onClose={onClose} />);
    fireEvent.click(screen.getByText('Cancelar'));
    expect(onClose).toHaveBeenCalled();
  });
});
