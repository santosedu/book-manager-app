import { describe, it, expect, vi, beforeEach } from 'vitest';
import { autoresApi } from '../autores';
import * as client from '../client';

vi.mock('../client', () => ({
  api: vi.fn(),
}));

const mockApi = vi.mocked(client.api);

describe('autoresApi', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('findAll', () => {
    it('should fetch all autores', async () => {
      const mockAutores = [{ autorId: 1, nome: 'Autor 1' }];
      mockApi.mockResolvedValueOnce(mockAutores);

      const result = await autoresApi.findAll();

      expect(mockApi).toHaveBeenCalledWith('/autores');
      expect(result).toEqual(mockAutores);
    });
  });

  describe('findById', () => {
    it('should fetch an autor by id', async () => {
      const mockAutor = { autorId: 1, nome: 'Autor 1' };
      mockApi.mockResolvedValueOnce(mockAutor);

      const result = await autoresApi.findById(1);

      expect(mockApi).toHaveBeenCalledWith('/autores/1');
      expect(result).toEqual(mockAutor);
    });
  });

  describe('create', () => {
    it('should create a new autor', async () => {
      const mockAutor = { autorId: 1, nome: 'Novo Autor' };
      const requestData = { nome: 'Novo Autor' };
      mockApi.mockResolvedValueOnce(mockAutor);

      const result = await autoresApi.create(requestData);

      expect(mockApi).toHaveBeenCalledWith('/autores', {
        method: 'POST',
        body: JSON.stringify(requestData),
      });
      expect(result).toEqual(mockAutor);
    });
  });

  describe('update', () => {
    it('should update an existing autor', async () => {
      const mockAutor = { autorId: 1, nome: 'Autor Atualizado' };
      const requestData = { nome: 'Autor Atualizado' };
      mockApi.mockResolvedValueOnce(mockAutor);

      const result = await autoresApi.update(1, requestData);

      expect(mockApi).toHaveBeenCalledWith('/autores/1', {
        method: 'PUT',
        body: JSON.stringify(requestData),
      });
      expect(result).toEqual(mockAutor);
    });
  });

  describe('delete', () => {
    it('should delete an autor', async () => {
      mockApi.mockResolvedValueOnce(undefined);

      await autoresApi.delete(1);

      expect(mockApi).toHaveBeenCalledWith('/autores/1', { method: 'DELETE' });
    });
  });
});
