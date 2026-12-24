import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useAutoresStore } from '../autoresStore';
import * as autoresApi from '../../api/autores';

vi.mock('../../api/autores', () => ({
  autoresApi: {
    findAll: vi.fn(),
    findById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
}));

const mockAutoresApi = vi.mocked(autoresApi.autoresApi);

const mockAutor = {
  autorId: 1,
  nome: 'Test Author',
};

const mockAutorRequest = {
  nome: 'Test Author',
};

describe('useAutoresStore', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAutoresStore.setState({ autores: [], loading: false, error: null });
  });

  describe('initial state', () => {
    it('should have correct initial state', () => {
      const state = useAutoresStore.getState();
      expect(state.autores).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });
  });

  describe('fetchAll', () => {
    it('should fetch all autores successfully', async () => {
      const mockAutores = [mockAutor];
      mockAutoresApi.findAll.mockResolvedValueOnce(mockAutores);

      const { fetchAll } = useAutoresStore.getState();
      await fetchAll();

      const state = useAutoresStore.getState();
      expect(state.autores).toEqual(mockAutores);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockAutoresApi.findAll).toHaveBeenCalled();
    });

    it('should handle fetchAll error', async () => {
      const errorMessage = 'Network error';
      mockAutoresApi.findAll.mockRejectedValueOnce(new Error(errorMessage));

      const { fetchAll } = useAutoresStore.getState();
      await fetchAll();

      const state = useAutoresStore.getState();
      expect(state.autores).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });

    it('should set loading to true while fetching', async () => {
      mockAutoresApi.findAll.mockImplementationOnce(() => 
        new Promise(resolve => setTimeout(() => resolve([mockAutor]), 100))
      );

      const { fetchAll } = useAutoresStore.getState();
      const fetchPromise = fetchAll();

      const stateDuringFetch = useAutoresStore.getState();
      expect(stateDuringFetch.loading).toBe(true);

      await fetchPromise;
    });
  });

  describe('fetchById', () => {
    it('should fetch an autor by id successfully', async () => {
      mockAutoresApi.findById.mockResolvedValueOnce(mockAutor);

      const { fetchById } = useAutoresStore.getState();
      const result = await fetchById(1);

      expect(result).toEqual(mockAutor);
      expect(mockAutoresApi.findById).toHaveBeenCalledWith(1);
      
      const state = useAutoresStore.getState();
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });

    it('should handle fetchById error', async () => {
      const errorMessage = 'Not found';
      mockAutoresApi.findById.mockRejectedValueOnce(new Error(errorMessage));

      const { fetchById } = useAutoresStore.getState();
      const result = await fetchById(1);

      expect(result).toBeNull();
      
      const state = useAutoresStore.getState();
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('create', () => {
    it('should create a new autor successfully', async () => {
      mockAutoresApi.create.mockResolvedValueOnce(mockAutor);

      const { create } = useAutoresStore.getState();
      await create(mockAutorRequest);

      const state = useAutoresStore.getState();
      expect(state.autores).toContainEqual(mockAutor);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockAutoresApi.create).toHaveBeenCalledWith(mockAutorRequest);
    });

    it('should handle create error', async () => {
      const errorMessage = 'Validation error';
      mockAutoresApi.create.mockRejectedValueOnce(new Error(errorMessage));

      const { create } = useAutoresStore.getState();
      await create(mockAutorRequest);

      const state = useAutoresStore.getState();
      expect(state.autores).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('update', () => {
    it('should update an existing autor successfully', async () => {
      useAutoresStore.setState({ autores: [mockAutor] });
      
      const updatedAutor = { ...mockAutor, nome: 'Updated Name' };
      mockAutoresApi.update.mockResolvedValueOnce(updatedAutor);

      const { update } = useAutoresStore.getState();
      await update(1, { nome: 'Updated Name' });

      const state = useAutoresStore.getState();
      expect(state.autores[0]).toEqual(updatedAutor);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockAutoresApi.update).toHaveBeenCalledWith(1, { nome: 'Updated Name' });
    });

    it('should handle update error', async () => {
      useAutoresStore.setState({ autores: [mockAutor] });
      
      const errorMessage = 'Update failed';
      mockAutoresApi.update.mockRejectedValueOnce(new Error(errorMessage));

      const { update } = useAutoresStore.getState();
      await update(1, mockAutorRequest);

      const state = useAutoresStore.getState();
      expect(state.autores).toEqual([mockAutor]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('delete', () => {
    it('should delete an autor successfully', async () => {
      useAutoresStore.setState({ autores: [mockAutor] });
      mockAutoresApi.delete.mockResolvedValueOnce(undefined);

      const { delete: deleteAutor } = useAutoresStore.getState();
      await deleteAutor(1);

      const state = useAutoresStore.getState();
      expect(state.autores).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockAutoresApi.delete).toHaveBeenCalledWith(1);
    });

    it('should handle delete error', async () => {
      useAutoresStore.setState({ autores: [mockAutor] });
      
      const errorMessage = 'Delete failed';
      mockAutoresApi.delete.mockRejectedValueOnce(new Error(errorMessage));

      const { delete: deleteAutor } = useAutoresStore.getState();
      await deleteAutor(1);

      const state = useAutoresStore.getState();
      expect(state.autores).toEqual([mockAutor]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('clearError', () => {
    it('should clear error', () => {
      useAutoresStore.setState({ error: 'Some error' });

      const { clearError } = useAutoresStore.getState();
      clearError();

      const state = useAutoresStore.getState();
      expect(state.error).toBeNull();
    });
  });
});
