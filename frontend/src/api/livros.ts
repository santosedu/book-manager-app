import { api } from './client';
import type { Livro } from '../types/entities';
import type { LivroRequest } from '../types/requests';

export const livrosApi = {
  findAll: () => api<Livro[]>('/livros'),

  findById: (id: number) => api<Livro>(`/livros/${id}`),

  create: (data: LivroRequest) =>
    api<Livro>('/livros', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: number, data: LivroRequest) =>
    api<Livro>(`/livros/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: number) =>
    api<void>(`/livros/${id}`, {
      method: 'DELETE',
    }),
};
