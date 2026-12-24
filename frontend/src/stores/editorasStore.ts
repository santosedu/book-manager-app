import { create } from 'zustand';
import { editorasApi } from '../api/editoras';
import { useUIStore } from './uiStore';
import { getFriendlyErrorMessage } from '../utils/errors';
import type { Editora } from '../types/entities';
import type { EditoraRequest } from '../types/requests';

interface EditorasState {
  editoras: Editora[];
  loading: boolean;
  error: string | null;
  fetchAll: () => Promise<void>;
  fetchById: (id: number) => Promise<Editora | null>;
  create: (data: EditoraRequest) => Promise<void>;
  update: (id: number, data: EditoraRequest) => Promise<void>;
  delete: (id: number) => Promise<void>;
  clearError: () => void;
}

export const useEditorasStore = create<EditorasState>((set, get) => ({
  editoras: [],
  loading: false,
  error: null,

  fetchAll: async () => {
    set({ loading: true, error: null });
    try {
      const editoras = await editorasApi.findAll();
      set({ editoras, loading: false });
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao carregar editoras: ${friendlyMessage}`, 'error');
    }
  },

  fetchById: async (id: number) => {
    set({ loading: true, error: null });
    try {
      const editora = await editorasApi.findById(id);
      set({ loading: false });
      return editora;
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao carregar editora: ${friendlyMessage}`, 'error');
      return null;
    }
  },

  create: async (data: EditoraRequest) => {
    set({ loading: true, error: null });
    try {
      const novaEditora = await editorasApi.create(data);
      set({ editoras: [...get().editoras, novaEditora], loading: false });
      useUIStore.getState().addToast('Editora cadastrada com sucesso!', 'success');
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao criar editora: ${friendlyMessage}`, 'error');
    }
  },

  update: async (id: number, data: EditoraRequest) => {
    set({ loading: true, error: null });
    try {
      const editoraAtualizada = await editorasApi.update(id, data);
      set({
        editoras: get().editoras.map((e) =>
          e.editoraId === id ? editoraAtualizada : e
        ),
        loading: false,
      });
      useUIStore.getState().addToast('Editora atualizada com sucesso!', 'success');
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao atualizar editora: ${friendlyMessage}`, 'error');
    }
  },

  delete: async (id: number) => {
    set({ loading: true, error: null });
    try {
      await editorasApi.delete(id);
      set({
        editoras: get().editoras.filter((e) => e.editoraId !== id),
        loading: false,
      });
      useUIStore.getState().addToast('Editora excluída com sucesso!', 'success');
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao excluir editora: ${friendlyMessage}`, 'error');
    }
  },

  clearError: () => set({ error: null }),
}));
