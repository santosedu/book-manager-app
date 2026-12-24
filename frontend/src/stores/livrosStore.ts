import { create } from 'zustand';
import { livrosApi } from '../api/livros';
import { useUIStore } from './uiStore';
import { getFriendlyErrorMessage } from '../utils/errors';
import type { Livro } from '../types/entities';
import type { LivroRequest } from '../types/requests';

interface LivrosState {
  livros: Livro[];
  loading: boolean;
  error: string | null;
  fetchAll: () => Promise<void>;
  fetchById: (id: number) => Promise<Livro | null>;
  create: (data: LivroRequest) => Promise<void>;
  update: (id: number, data: LivroRequest) => Promise<void>;
  delete: (id: number) => Promise<void>;
  clearError: () => void;
}

export const useLivrosStore = create<LivrosState>((set, get) => ({
  livros: [],
  loading: false,
  error: null,

  fetchAll: async () => {
    set({ loading: true, error: null });
    try {
      const livros = await livrosApi.findAll();
      set({ livros, loading: false });
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao carregar livros: ${friendlyMessage}`, 'error');
    }
  },

  fetchById: async (id: number) => {
    set({ loading: true, error: null });
    try {
      const livro = await livrosApi.findById(id);
      set({ loading: false });
      return livro;
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao carregar livro: ${friendlyMessage}`, 'error');
      return null;
    }
  },

  create: async (data: LivroRequest) => {
    set({ loading: true, error: null });
    try {
      const novoLivro = await livrosApi.create(data);
      set({ livros: [...get().livros, novoLivro], loading: false });
      useUIStore.getState().addToast('Livro cadastrado com sucesso!', 'success');
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao criar livro: ${friendlyMessage}`, 'error');
    }
  },

  update: async (id: number, data: LivroRequest) => {
    set({ loading: true, error: null });
    try {
      const livroAtualizado = await livrosApi.update(id, data);
      set({
        livros: get().livros.map((l) =>
          l.livroId === id ? livroAtualizado : l
        ),
        loading: false,
      });
      useUIStore.getState().addToast('Livro atualizado com sucesso!', 'success');
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao atualizar livro: ${friendlyMessage}`, 'error');
    }
  },

  delete: async (id: number) => {
    set({ loading: true, error: null });
    try {
      await livrosApi.delete(id);
      set({
        livros: get().livros.filter((l) => l.livroId !== id),
        loading: false,
      });
      useUIStore.getState().addToast('Livro excluído com sucesso!', 'success');
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao excluir livro: ${friendlyMessage}`, 'error');
    }
  },

  clearError: () => set({ error: null }),
}));
