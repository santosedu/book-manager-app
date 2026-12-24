import { api } from './client';
import type { Editora } from '../types/entities';
import type { EditoraRequest } from '../types/requests';

export const editorasApi = {
  findAll: () => api<Editora[]>('/editoras'),

  findById: (id: number) => api<Editora>(`/editoras/${id}`),

  create: (data: EditoraRequest) =>
    api<Editora>('/editoras', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: number, data: EditoraRequest) =>
    api<Editora>(`/editoras/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: number) =>
    api<void>(`/editoras/${id}`, {
      method: 'DELETE',
    }),
};
