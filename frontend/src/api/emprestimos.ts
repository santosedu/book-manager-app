import { api } from './client';
import type { Emprestimo } from '../types/entities';
import type { EmprestimoRequest } from '../types/requests';

export const emprestimosApi = {
  findAll: () => api<Emprestimo[]>('/emprestimos'),

  findById: (id: number) => api<Emprestimo>(`/emprestimos/${id}`),

  create: (data: EmprestimoRequest) =>
    api<Emprestimo>('/emprestimos', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: number, data: EmprestimoRequest) =>
    api<Emprestimo>(`/emprestimos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  finalizar: (id: number) =>
    api<Emprestimo>(`/emprestimos/${id}/finalizar`, {
      method: 'PUT',
    }),

  delete: (id: number) =>
    api<void>(`/emprestimos/${id}`, {
      method: 'DELETE',
    }),
};
