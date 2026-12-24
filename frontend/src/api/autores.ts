import { api } from './client';
import type { Autor } from '../types/entities';
import type { AutorRequest } from '../types/requests';

export const autoresApi = {
  findAll: () => api<Autor[]>('/autores'),

  findById: (id: number) => api<Autor>(`/autores/${id}`),

  create: (data: AutorRequest) =>
    api<Autor>('/autores', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: number, data: AutorRequest) =>
    api<Autor>(`/autores/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: number) =>
    api<void>(`/autores/${id}`, {
      method: 'DELETE',
    }),
};
