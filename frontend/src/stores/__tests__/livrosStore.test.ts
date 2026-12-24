import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useLivrosStore } from '../livrosStore';
import * as livrosApi from '../../api/livros';

vi.mock('../../api/livros', () => ({
  livrosApi: {
    findAll: vi.fn(),
    findById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
}));

const mockLivrosApi = vi.mocked(livrosApi.livrosApi);

const mockLivro = {
  livroId: 1,
  titulo: 'Test Book',
  autor: { autorId: 1, nome: 'Test Author' },
  editora: { editoraId: 1, nome: 'Test Publisher' },
  descricao: 'Test description',
  anoLancamento: '2024',
  urlImagem: 'http://example.com/image.jpg',
};

const mockLivroRequest = {
  titulo: 'Test Book',
  autorId: 1,
  editoraId: 1,
  descricao: 'Test description',
  anoLancamento: '2024',
  urlImagem: 'http://example.com/image.jpg',
};

describe('useLivrosStore', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useLivrosStore.setState({ livros: [], loading: false, error: null });
  });

  describe('initial state', () => {
    it('should have correct initial state', () => {
      const state = useLivrosStore.getState();
      expect(state.livros).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });
  });

  describe('fetchAll', () => {
    it('should fetch all livros successfully', async () => {
      const mockLivros = [mockLivro];
      mockLivrosApi.findAll.mockResolvedValueOnce(mockLivros);

      const { fetchAll } = useLivrosStore.getState();
      await fetchAll();

      const state = useLivrosStore.getState();
      expect(state.livros).toEqual(mockLivros);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockLivrosApi.findAll).toHaveBeenCalled();
    });

    it('should handle fetchAll error', async () => {
      const errorMessage = 'Network error';
      mockLivrosApi.findAll.mockRejectedValueOnce(new Error(errorMessage));

      const { fetchAll } = useLivrosStore.getState();
      await fetchAll();

      const state = useLivrosStore.getState();
      expect(state.livros).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });

    it('should set loading to true while fetching', async () => {
      mockLivrosApi.findAll.mockImplementationOnce(() => 
        new Promise(resolve => setTimeout(() => resolve([mockLivro]), 100))
      );

      const { fetchAll } = useLivrosStore.getState();
      const fetchPromise = fetchAll();

      const stateDuringFetch = useLivrosStore.getState();
      expect(stateDuringFetch.loading).toBe(true);

      await fetchPromise;
    });
  });

  describe('fetchById', () => {
    it('should fetch a livro by id successfully', async () => {
      mockLivrosApi.findById.mockResolvedValueOnce(mockLivro);

      const { fetchById } = useLivrosStore.getState();
      const result = await fetchById(1);

      expect(result).toEqual(mockLivro);
      expect(mockLivrosApi.findById).toHaveBeenCalledWith(1);
      
      const state = useLivrosStore.getState();
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });

    it('should handle fetchById error', async () => {
      const errorMessage = 'Not found';
      mockLivrosApi.findById.mockRejectedValueOnce(new Error(errorMessage));

      const { fetchById } = useLivrosStore.getState();
      const result = await fetchById(1);

      expect(result).toBeNull();
      
      const state = useLivrosStore.getState();
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('create', () => {
    it('should create a new livro successfully', async () => {
      mockLivrosApi.create.mockResolvedValueOnce(mockLivro);

      const { create } = useLivrosStore.getState();
      await create(mockLivroRequest);

      const state = useLivrosStore.getState();
      expect(state.livros).toContainEqual(mockLivro);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockLivrosApi.create).toHaveBeenCalledWith(mockLivroRequest);
    });

    it('should handle create error', async () => {
      const errorMessage = 'Validation error';
      mockLivrosApi.create.mockRejectedValueOnce(new Error(errorMessage));

      const { create } = useLivrosStore.getState();
      await create(mockLivroRequest);

      const state = useLivrosStore.getState();
      expect(state.livros).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('update', () => {
    it('should update an existing livro successfully', async () => {
      useLivrosStore.setState({ livros: [mockLivro] });
      
      const updatedLivro = { ...mockLivro, titulo: 'Updated Title' };
      mockLivrosApi.update.mockResolvedValueOnce(updatedLivro);

      const { update } = useLivrosStore.getState();
      await update(1, { ...mockLivroRequest, titulo: 'Updated Title' });

      const state = useLivrosStore.getState();
      expect(state.livros[0]).toEqual(updatedLivro);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockLivrosApi.update).toHaveBeenCalledWith(1, { ...mockLivroRequest, titulo: 'Updated Title' });
    });

    it('should handle update error', async () => {
      useLivrosStore.setState({ livros: [mockLivro] });
      
      const errorMessage = 'Update failed';
      mockLivrosApi.update.mockRejectedValueOnce(new Error(errorMessage));

      const { update } = useLivrosStore.getState();
      await update(1, mockLivroRequest);

      const state = useLivrosStore.getState();
      expect(state.livros).toEqual([mockLivro]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('delete', () => {
    it('should delete a livro successfully', async () => {
      useLivrosStore.setState({ livros: [mockLivro] });
      mockLivrosApi.delete.mockResolvedValueOnce(undefined);

      const { delete: deleteLivro } = useLivrosStore.getState();
      await deleteLivro(1);

      const state = useLivrosStore.getState();
      expect(state.livros).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockLivrosApi.delete).toHaveBeenCalledWith(1);
    });

    it('should handle delete error', async () => {
      useLivrosStore.setState({ livros: [mockLivro] });
      
      const errorMessage = 'Delete failed';
      mockLivrosApi.delete.mockRejectedValueOnce(new Error(errorMessage));

      const { delete: deleteLivro } = useLivrosStore.getState();
      await deleteLivro(1);

      const state = useLivrosStore.getState();
      expect(state.livros).toEqual([mockLivro]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('clearError', () => {
    it('should clear error', () => {
      useLivrosStore.setState({ error: 'Some error' });

      const { clearError } = useLivrosStore.getState();
      clearError();

      const state = useLivrosStore.getState();
      expect(state.error).toBeNull();
    });
  });
});
