import { describe, it, expect, vi, beforeEach } from 'vitest';
import { livrosApi } from '../livros';
import * as client from '../client';

vi.mock('../client', () => ({
  api: vi.fn(),
}));

const mockApi = vi.mocked(client.api);

describe('livrosApi', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('findAll', () => {
    it('should fetch all livros', async () => {
      const mockLivros = [
        { livroId: 1, titulo: 'Livro 1', autor: { autorId: 1, nome: 'Autor' }, editora: { editoraId: 1, nome: 'Editora' }, descricao: '', anoLancamento: '2024' },
      ];
      mockApi.mockResolvedValueOnce(mockLivros);

      const result = await livrosApi.findAll();

      expect(mockApi).toHaveBeenCalledWith('/livros');
      expect(result).toEqual(mockLivros);
    });
  });

  describe('findById', () => {
    it('should fetch a livro by id', async () => {
      const mockLivro = { livroId: 1, titulo: 'Livro 1', autor: { autorId: 1, nome: 'Autor' }, editora: { editoraId: 1, nome: 'Editora' }, descricao: '', anoLancamento: '2024' };
      mockApi.mockResolvedValueOnce(mockLivro);

      const result = await livrosApi.findById(1);

      expect(mockApi).toHaveBeenCalledWith('/livros/1');
      expect(result).toEqual(mockLivro);
    });
  });

  describe('create', () => {
    it('should create a new livro', async () => {
      const mockLivro = { livroId: 1, titulo: 'Novo Livro', autor: { autorId: 1, nome: 'Autor' }, editora: { editoraId: 1, nome: 'Editora' }, descricao: '', anoLancamento: '2024' };
      const requestData = { titulo: 'Novo Livro', autorId: 1, editoraId: 1, descricao: '', anoLancamento: '2024' };
      mockApi.mockResolvedValueOnce(mockLivro);

      const result = await livrosApi.create(requestData);

      expect(mockApi).toHaveBeenCalledWith('/livros', {
        method: 'POST',
        body: JSON.stringify(requestData),
      });
      expect(result).toEqual(mockLivro);
    });
  });

  describe('update', () => {
    it('should update an existing livro', async () => {
      const mockLivro = { livroId: 1, titulo: 'Livro Atualizado', autor: { autorId: 1, nome: 'Autor' }, editora: { editoraId: 1, nome: 'Editora' }, descricao: '', anoLancamento: '2024' };
      const requestData = { titulo: 'Livro Atualizado', autorId: 1, editoraId: 1, descricao: '', anoLancamento: '2024' };
      mockApi.mockResolvedValueOnce(mockLivro);

      const result = await livrosApi.update(1, requestData);

      expect(mockApi).toHaveBeenCalledWith('/livros/1', {
        method: 'PUT',
        body: JSON.stringify(requestData),
      });
      expect(result).toEqual(mockLivro);
    });
  });

  describe('delete', () => {
    it('should delete a livro', async () => {
      mockApi.mockResolvedValueOnce(undefined);

      await livrosApi.delete(1);

      expect(mockApi).toHaveBeenCalledWith('/livros/1', { method: 'DELETE' });
    });
  });
});
