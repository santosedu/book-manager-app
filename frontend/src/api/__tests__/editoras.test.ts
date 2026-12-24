import { describe, it, expect, vi, beforeEach } from 'vitest';
import { editorasApi } from '../editoras';
import * as client from '../client';

vi.mock('../client', () => ({
  api: vi.fn(),
}));

const mockApi = vi.mocked(client.api);

describe('editorasApi', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('findAll', () => {
    it('should fetch all editoras', async () => {
      const mockEditoras = [{ editoraId: 1, nome: 'Editora 1' }];
      mockApi.mockResolvedValueOnce(mockEditoras);

      const result = await editorasApi.findAll();

      expect(mockApi).toHaveBeenCalledWith('/editoras');
      expect(result).toEqual(mockEditoras);
    });
  });

  describe('findById', () => {
    it('should fetch an editora by id', async () => {
      const mockEditora = { editoraId: 1, nome: 'Editora 1' };
      mockApi.mockResolvedValueOnce(mockEditora);

      const result = await editorasApi.findById(1);

      expect(mockApi).toHaveBeenCalledWith('/editoras/1');
      expect(result).toEqual(mockEditora);
    });
  });

  describe('create', () => {
    it('should create a new editora', async () => {
      const mockEditora = { editoraId: 1, nome: 'Nova Editora' };
      const requestData = { nome: 'Nova Editora' };
      mockApi.mockResolvedValueOnce(mockEditora);

      const result = await editorasApi.create(requestData);

      expect(mockApi).toHaveBeenCalledWith('/editoras', {
        method: 'POST',
        body: JSON.stringify(requestData),
      });
      expect(result).toEqual(mockEditora);
    });
  });

  describe('update', () => {
    it('should update an existing editora', async () => {
      const mockEditora = { editoraId: 1, nome: 'Editora Atualizada' };
      const requestData = { nome: 'Editora Atualizada' };
      mockApi.mockResolvedValueOnce(mockEditora);

      const result = await editorasApi.update(1, requestData);

      expect(mockApi).toHaveBeenCalledWith('/editoras/1', {
        method: 'PUT',
        body: JSON.stringify(requestData),
      });
      expect(result).toEqual(mockEditora);
    });
  });

  describe('delete', () => {
    it('should delete an editora', async () => {
      mockApi.mockResolvedValueOnce(undefined);

      await editorasApi.delete(1);

      expect(mockApi).toHaveBeenCalledWith('/editoras/1', { method: 'DELETE' });
    });
  });
});
