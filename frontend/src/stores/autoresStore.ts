import { create } from 'zustand';
import { autoresApi } from '../api/autores';
import { useUIStore } from './uiStore';
import { getFriendlyErrorMessage } from '../utils/errors';
import type { Autor } from '../types/entities';
import type { AutorRequest } from '../types/requests';

interface AutoresState {
  autores: Autor[];
  loading: boolean;
  error: string | null;
  fetchAll: () => Promise<void>;
  fetchById: (id: number) => Promise<Autor | null>;
  create: (data: AutorRequest) => Promise<void>;
  update: (id: number, data: AutorRequest) => Promise<void>;
  delete: (id: number) => Promise<void>;
  clearError: () => void;
}

export const useAutoresStore = create<AutoresState>((set, get) => ({
  autores: [],
  loading: false,
  error: null,

  fetchAll: async () => {
    set({ loading: true, error: null });
    try {
      const autores = await autoresApi.findAll();
      set({ autores, loading: false });
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao carregar autores: ${friendlyMessage}`, 'error');
    }
  },

  fetchById: async (id: number) => {
    set({ loading: true, error: null });
    try {
      const autor = await autoresApi.findById(id);
      set({ loading: false });
      return autor;
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao carregar autor: ${friendlyMessage}`, 'error');
      return null;
    }
  },

  create: async (data: AutorRequest) => {
    set({ loading: true, error: null });
    try {
      const novoAutor = await autoresApi.create(data);
      set({ autores: [...get().autores, novoAutor], loading: false });
      useUIStore.getState().addToast('Autor cadastrado com sucesso!', 'success');
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao criar autor: ${friendlyMessage}`, 'error');
    }
  },

  update: async (id: number, data: AutorRequest) => {
    set({ loading: true, error: null });
    try {
      const autorAtualizado = await autoresApi.update(id, data);
      set({
        autores: get().autores.map((a) =>
          a.autorId === id ? autorAtualizado : a
        ),
        loading: false,
      });
      useUIStore.getState().addToast('Autor atualizado com sucesso!', 'success');
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao atualizar autor: ${friendlyMessage}`, 'error');
    }
  },

  delete: async (id: number) => {
    set({ loading: true, error: null });
    try {
      await autoresApi.delete(id);
      set({
        autores: get().autores.filter((a) => a.autorId !== id),
        loading: false,
      });
      useUIStore.getState().addToast('Autor excluído com sucesso!', 'success');
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao excluir autor: ${friendlyMessage}`, 'error');
    }
  },

  clearError: () => set({ error: null }),
}));
