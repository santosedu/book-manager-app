import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useEmprestimosStore } from '../emprestimosStore';
import * as emprestimosApi from '../../api/emprestimos';

vi.mock('../../api/emprestimos', () => ({
  emprestimosApi: {
    findAll: vi.fn(),
    findById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    finalizar: vi.fn(),
    delete: vi.fn(),
  },
}));

const mockEmprestimosApi = vi.mocked(emprestimosApi.emprestimosApi);

const mockLivro = {
  livroId: 1,
  titulo: 'Test Book',
  autor: { autorId: 1, nome: 'Test Author' },
  editora: { editoraId: 1, nome: 'Test Publisher' },
  descricao: 'Test description',
  anoLancamento: '2024',
};

const mockEmprestimo = {
  emprestimoId: 1,
  livro: mockLivro,
  nomePessoa: 'João Silva',
  dataEmprestimo: '2024-01-01',
  dataDevolucao: null,
  devolvido: false,
  ativo: true,
};

const mockEmprestimoRequest = {
  livroId: 1,
  nomePessoa: 'João Silva',
  dataEmprestimo: '2024-01-01',
  dataDevolucaoPrevista: '2024-02-01',
};

describe('useEmprestimosStore', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useEmprestimosStore.setState({ emprestimos: [], loading: false, error: null });
  });

  describe('initial state', () => {
    it('should have correct initial state', () => {
      const state = useEmprestimosStore.getState();
      expect(state.emprestimos).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });
  });

  describe('fetchAll', () => {
    it('should fetch all emprestimos successfully', async () => {
      const mockEmprestimos = [mockEmprestimo];
      mockEmprestimosApi.findAll.mockResolvedValueOnce(mockEmprestimos);

      const { fetchAll } = useEmprestimosStore.getState();
      await fetchAll();

      const state = useEmprestimosStore.getState();
      expect(state.emprestimos).toEqual(mockEmprestimos);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockEmprestimosApi.findAll).toHaveBeenCalled();
    });

    it('should handle fetchAll error', async () => {
      const errorMessage = 'Network error';
      mockEmprestimosApi.findAll.mockRejectedValueOnce(new Error(errorMessage));

      const { fetchAll } = useEmprestimosStore.getState();
      await fetchAll();

      const state = useEmprestimosStore.getState();
      expect(state.emprestimos).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });

    it('should set loading to true while fetching', async () => {
      mockEmprestimosApi.findAll.mockImplementationOnce(() => 
        new Promise(resolve => setTimeout(() => resolve([mockEmprestimo]), 100))
      );

      const { fetchAll } = useEmprestimosStore.getState();
      const fetchPromise = fetchAll();

      const stateDuringFetch = useEmprestimosStore.getState();
      expect(stateDuringFetch.loading).toBe(true);

      await fetchPromise;
    });
  });

  describe('fetchById', () => {
    it('should fetch an emprestimo by id successfully', async () => {
      mockEmprestimosApi.findById.mockResolvedValueOnce(mockEmprestimo);

      const { fetchById } = useEmprestimosStore.getState();
      const result = await fetchById(1);

      expect(result).toEqual(mockEmprestimo);
      expect(mockEmprestimosApi.findById).toHaveBeenCalledWith(1);
      
      const state = useEmprestimosStore.getState();
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });

    it('should handle fetchById error', async () => {
      const errorMessage = 'Not found';
      mockEmprestimosApi.findById.mockRejectedValueOnce(new Error(errorMessage));

      const { fetchById } = useEmprestimosStore.getState();
      const result = await fetchById(1);

      expect(result).toBeNull();
      
      const state = useEmprestimosStore.getState();
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('create', () => {
    it('should create a new emprestimo successfully', async () => {
      mockEmprestimosApi.create.mockResolvedValueOnce(mockEmprestimo);

      const { create } = useEmprestimosStore.getState();
      await create(mockEmprestimoRequest);

      const state = useEmprestimosStore.getState();
      expect(state.emprestimos).toContainEqual(mockEmprestimo);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockEmprestimosApi.create).toHaveBeenCalledWith(mockEmprestimoRequest);
    });

    it('should handle create error', async () => {
      const errorMessage = 'Validation error';
      mockEmprestimosApi.create.mockRejectedValueOnce(new Error(errorMessage));

      const { create } = useEmprestimosStore.getState();
      await create(mockEmprestimoRequest);

      const state = useEmprestimosStore.getState();
      expect(state.emprestimos).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('update', () => {
    it('should update an existing emprestimo successfully', async () => {
      useEmprestimosStore.setState({ emprestimos: [mockEmprestimo] });
      
      const updatedEmprestimo = { ...mockEmprestimo, nomePessoa: 'Maria Santos' };
      mockEmprestimosApi.update.mockResolvedValueOnce(updatedEmprestimo);

      const { update } = useEmprestimosStore.getState();
      await update(1, { ...mockEmprestimoRequest, nomePessoa: 'Maria Santos' });

      const state = useEmprestimosStore.getState();
      expect(state.emprestimos[0]).toEqual(updatedEmprestimo);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockEmprestimosApi.update).toHaveBeenCalledWith(1, { ...mockEmprestimoRequest, nomePessoa: 'Maria Santos' });
    });

    it('should handle update error', async () => {
      useEmprestimosStore.setState({ emprestimos: [mockEmprestimo] });
      
      const errorMessage = 'Update failed';
      mockEmprestimosApi.update.mockRejectedValueOnce(new Error(errorMessage));

      const { update } = useEmprestimosStore.getState();
      await update(1, mockEmprestimoRequest);

      const state = useEmprestimosStore.getState();
      expect(state.emprestimos).toEqual([mockEmprestimo]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('finalizar', () => {
    it('should finalize an emprestimo successfully', async () => {
      useEmprestimosStore.setState({ emprestimos: [mockEmprestimo] });
      
      const finalizedEmprestimo = {
        ...mockEmprestimo,
        devolvido: true,
        ativo: false,
        dataDevolucao: '2024-01-15',
      };
      mockEmprestimosApi.finalizar.mockResolvedValueOnce(finalizedEmprestimo);

      const { finalizar } = useEmprestimosStore.getState();
      await finalizar(1);

      const state = useEmprestimosStore.getState();
      expect(state.emprestimos[0]).toEqual(finalizedEmprestimo);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockEmprestimosApi.finalizar).toHaveBeenCalledWith(1);
    });

    it('should handle finalizar error', async () => {
      useEmprestimosStore.setState({ emprestimos: [mockEmprestimo] });
      
      const errorMessage = 'Finalize failed';
      mockEmprestimosApi.finalizar.mockRejectedValueOnce(new Error(errorMessage));

      const { finalizar } = useEmprestimosStore.getState();
      await finalizar(1);

      const state = useEmprestimosStore.getState();
      expect(state.emprestimos).toEqual([mockEmprestimo]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('delete', () => {
    it('should delete an emprestimo successfully', async () => {
      useEmprestimosStore.setState({ emprestimos: [mockEmprestimo] });
      mockEmprestimosApi.delete.mockResolvedValueOnce(undefined);

      const { delete: deleteEmprestimo } = useEmprestimosStore.getState();
      await deleteEmprestimo(1);

      const state = useEmprestimosStore.getState();
      expect(state.emprestimos).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockEmprestimosApi.delete).toHaveBeenCalledWith(1);
    });

    it('should handle delete error', async () => {
      useEmprestimosStore.setState({ emprestimos: [mockEmprestimo] });
      
      const errorMessage = 'Delete failed';
      mockEmprestimosApi.delete.mockRejectedValueOnce(new Error(errorMessage));

      const { delete: deleteEmprestimo } = useEmprestimosStore.getState();
      await deleteEmprestimo(1);

      const state = useEmprestimosStore.getState();
      expect(state.emprestimos).toEqual([mockEmprestimo]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('clearError', () => {
    it('should clear error', () => {
      useEmprestimosStore.setState({ error: 'Some error' });

      const { clearError } = useEmprestimosStore.getState();
      clearError();

      const state = useEmprestimosStore.getState();
      expect(state.error).toBeNull();
    });
  });
});
