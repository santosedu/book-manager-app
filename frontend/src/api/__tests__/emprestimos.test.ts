import { describe, it, expect, vi, beforeEach } from 'vitest';
import { emprestimosApi } from '../emprestimos';
import * as client from '../client';

vi.mock('../client', () => ({
  api: vi.fn(),
}));

const mockApi = vi.mocked(client.api);

const mockLivro = { livroId: 1, titulo: 'Livro 1', autor: { autorId: 1, nome: 'Autor' }, editora: { editoraId: 1, nome: 'Editora' }, descricao: '', anoLancamento: '2024' };

describe('emprestimosApi', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('findAll', () => {
    it('should fetch all emprestimos', async () => {
      const mockEmprestimos = [
        { emprestimoId: 1, livro: mockLivro, nomePessoa: 'João', dataEmprestimo: '2024-01-01', dataDevolucao: null, devolvido: false, ativo: true },
      ];
      mockApi.mockResolvedValueOnce(mockEmprestimos);

      const result = await emprestimosApi.findAll();

      expect(mockApi).toHaveBeenCalledWith('/emprestimos');
      expect(result).toEqual(mockEmprestimos);
    });
  });

  describe('findById', () => {
    it('should fetch an emprestimo by id', async () => {
      const mockEmprestimo = { emprestimoId: 1, livro: mockLivro, nomePessoa: 'João', dataEmprestimo: '2024-01-01', dataDevolucao: null, devolvido: false, ativo: true };
      mockApi.mockResolvedValueOnce(mockEmprestimo);

      const result = await emprestimosApi.findById(1);

      expect(mockApi).toHaveBeenCalledWith('/emprestimos/1');
      expect(result).toEqual(mockEmprestimo);
    });
  });

  describe('create', () => {
    it('should create a new emprestimo', async () => {
      const mockEmprestimo = { emprestimoId: 1, livro: mockLivro, nomePessoa: 'João', dataEmprestimo: '2024-01-01', dataDevolucao: null, devolvido: false, ativo: true };
      const requestData = { livroId: 1, nomePessoa: 'João', dataEmprestimo: '2024-01-01', dataDevolucaoPrevista: '2024-02-01' };
      mockApi.mockResolvedValueOnce(mockEmprestimo);

      const result = await emprestimosApi.create(requestData);

      expect(mockApi).toHaveBeenCalledWith('/emprestimos', {
        method: 'POST',
        body: JSON.stringify(requestData),
      });
      expect(result).toEqual(mockEmprestimo);
    });
  });

  describe('update', () => {
    it('should update an existing emprestimo', async () => {
      const mockEmprestimo = { emprestimoId: 1, livro: mockLivro, nomePessoa: 'Maria', dataEmprestimo: '2024-01-01', dataDevolucao: null, devolvido: false, ativo: true };
      const requestData = { livroId: 1, nomePessoa: 'Maria', dataEmprestimo: '2024-01-01', dataDevolucaoPrevista: '2024-02-01' };
      mockApi.mockResolvedValueOnce(mockEmprestimo);

      const result = await emprestimosApi.update(1, requestData);

      expect(mockApi).toHaveBeenCalledWith('/emprestimos/1', {
        method: 'PUT',
        body: JSON.stringify(requestData),
      });
      expect(result).toEqual(mockEmprestimo);
    });
  });

  describe('finalizar', () => {
    it('should finalize an emprestimo', async () => {
      const mockEmprestimo = { emprestimoId: 1, livro: mockLivro, nomePessoa: 'João', dataEmprestimo: '2024-01-01', dataDevolucao: '2024-01-15', devolvido: true, ativo: false };
      mockApi.mockResolvedValueOnce(mockEmprestimo);

      const result = await emprestimosApi.finalizar(1);

      expect(mockApi).toHaveBeenCalledWith('/emprestimos/1/finalizar', {
        method: 'PUT',
      });
      expect(result).toEqual(mockEmprestimo);
    });
  });

  describe('delete', () => {
    it('should delete an emprestimo', async () => {
      mockApi.mockResolvedValueOnce(undefined);

      await emprestimosApi.delete(1);

      expect(mockApi).toHaveBeenCalledWith('/emprestimos/1', { method: 'DELETE' });
    });
  });
});
