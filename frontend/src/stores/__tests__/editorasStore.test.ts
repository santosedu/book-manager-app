import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useEditorasStore } from '../editorasStore';
import * as editorasApi from '../../api/editoras';

vi.mock('../../api/editoras', () => ({
  editorasApi: {
    findAll: vi.fn(),
    findById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
}));

const mockEditorasApi = vi.mocked(editorasApi.editorasApi);

const mockEditora = {
  editoraId: 1,
  nome: 'Test Publisher',
};

const mockEditoraRequest = {
  nome: 'Test Publisher',
};

describe('useEditorasStore', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useEditorasStore.setState({ editoras: [], loading: false, error: null });
  });

  describe('initial state', () => {
    it('should have correct initial state', () => {
      const state = useEditorasStore.getState();
      expect(state.editoras).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });
  });

  describe('fetchAll', () => {
    it('should fetch all editoras successfully', async () => {
      const mockEditoras = [mockEditora];
      mockEditorasApi.findAll.mockResolvedValueOnce(mockEditoras);

      const { fetchAll } = useEditorasStore.getState();
      await fetchAll();

      const state = useEditorasStore.getState();
      expect(state.editoras).toEqual(mockEditoras);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockEditorasApi.findAll).toHaveBeenCalled();
    });

    it('should handle fetchAll error', async () => {
      const errorMessage = 'Network error';
      mockEditorasApi.findAll.mockRejectedValueOnce(new Error(errorMessage));

      const { fetchAll } = useEditorasStore.getState();
      await fetchAll();

      const state = useEditorasStore.getState();
      expect(state.editoras).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });

    it('should set loading to true while fetching', async () => {
      mockEditorasApi.findAll.mockImplementationOnce(() => 
        new Promise(resolve => setTimeout(() => resolve([mockEditora]), 100))
      );

      const { fetchAll } = useEditorasStore.getState();
      const fetchPromise = fetchAll();

      const stateDuringFetch = useEditorasStore.getState();
      expect(stateDuringFetch.loading).toBe(true);

      await fetchPromise;
    });
  });

  describe('fetchById', () => {
    it('should fetch an editora by id successfully', async () => {
      mockEditorasApi.findById.mockResolvedValueOnce(mockEditora);

      const { fetchById } = useEditorasStore.getState();
      const result = await fetchById(1);

      expect(result).toEqual(mockEditora);
      expect(mockEditorasApi.findById).toHaveBeenCalledWith(1);
      
      const state = useEditorasStore.getState();
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });

    it('should handle fetchById error', async () => {
      const errorMessage = 'Not found';
      mockEditorasApi.findById.mockRejectedValueOnce(new Error(errorMessage));

      const { fetchById } = useEditorasStore.getState();
      const result = await fetchById(1);

      expect(result).toBeNull();
      
      const state = useEditorasStore.getState();
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('create', () => {
    it('should create a new editora successfully', async () => {
      mockEditorasApi.create.mockResolvedValueOnce(mockEditora);

      const { create } = useEditorasStore.getState();
      await create(mockEditoraRequest);

      const state = useEditorasStore.getState();
      expect(state.editoras).toContainEqual(mockEditora);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockEditorasApi.create).toHaveBeenCalledWith(mockEditoraRequest);
    });

    it('should handle create error', async () => {
      const errorMessage = 'Validation error';
      mockEditorasApi.create.mockRejectedValueOnce(new Error(errorMessage));

      const { create } = useEditorasStore.getState();
      await create(mockEditoraRequest);

      const state = useEditorasStore.getState();
      expect(state.editoras).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('update', () => {
    it('should update an existing editora successfully', async () => {
      useEditorasStore.setState({ editoras: [mockEditora] });
      
      const updatedEditora = { ...mockEditora, nome: 'Updated Name' };
      mockEditorasApi.update.mockResolvedValueOnce(updatedEditora);

      const { update } = useEditorasStore.getState();
      await update(1, { nome: 'Updated Name' });

      const state = useEditorasStore.getState();
      expect(state.editoras[0]).toEqual(updatedEditora);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockEditorasApi.update).toHaveBeenCalledWith(1, { nome: 'Updated Name' });
    });

    it('should handle update error', async () => {
      useEditorasStore.setState({ editoras: [mockEditora] });
      
      const errorMessage = 'Update failed';
      mockEditorasApi.update.mockRejectedValueOnce(new Error(errorMessage));

      const { update } = useEditorasStore.getState();
      await update(1, mockEditoraRequest);

      const state = useEditorasStore.getState();
      expect(state.editoras).toEqual([mockEditora]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('delete', () => {
    it('should delete an editora successfully', async () => {
      useEditorasStore.setState({ editoras: [mockEditora] });
      mockEditorasApi.delete.mockResolvedValueOnce(undefined);

      const { delete: deleteEditora } = useEditorasStore.getState();
      await deleteEditora(1);

      const state = useEditorasStore.getState();
      expect(state.editoras).toEqual([]);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(mockEditorasApi.delete).toHaveBeenCalledWith(1);
    });

    it('should handle delete error', async () => {
      useEditorasStore.setState({ editoras: [mockEditora] });
      
      const errorMessage = 'Delete failed';
      mockEditorasApi.delete.mockRejectedValueOnce(new Error(errorMessage));

      const { delete: deleteEditora } = useEditorasStore.getState();
      await deleteEditora(1);

      const state = useEditorasStore.getState();
      expect(state.editoras).toEqual([mockEditora]);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(errorMessage);
    });
  });

  describe('clearError', () => {
    it('should clear error', () => {
      useEditorasStore.setState({ error: 'Some error' });

      const { clearError } = useEditorasStore.getState();
      clearError();

      const state = useEditorasStore.getState();
      expect(state.error).toBeNull();
    });
  });
});
