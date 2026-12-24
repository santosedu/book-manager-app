import { create } from 'zustand';
import { emprestimosApi } from '../api/emprestimos';
import { useUIStore } from './uiStore';
import { getFriendlyErrorMessage } from '../utils/errors';
import type { Emprestimo } from '../types/entities';
import type { EmprestimoRequest } from '../types/requests';

interface EmprestimosState {
  emprestimos: Emprestimo[];
  loading: boolean;
  error: string | null;
  fetchAll: () => Promise<void>;
  fetchById: (id: number) => Promise<Emprestimo | null>;
  create: (data: EmprestimoRequest) => Promise<void>;
  update: (id: number, data: EmprestimoRequest) => Promise<void>;
  finalizar: (id: number) => Promise<void>;
  delete: (id: number) => Promise<void>;
  clearError: () => void;
}

export const useEmprestimosStore = create<EmprestimosState>((set, get) => ({
  emprestimos: [],
  loading: false,
  error: null,

  fetchAll: async () => {
    set({ loading: true, error: null });
    try {
      const emprestimos = await emprestimosApi.findAll();
      set({ emprestimos, loading: false });
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao carregar empréstimos: ${friendlyMessage}`, 'error');
    }
  },

  fetchById: async (id: number) => {
    set({ loading: true, error: null });
    try {
      const emprestimo = await emprestimosApi.findById(id);
      set({ loading: false });
      return emprestimo;
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao carregar empréstimo: ${friendlyMessage}`, 'error');
      return null;
    }
  },

  create: async (data: EmprestimoRequest) => {
    set({ loading: true, error: null });
    try {
      const novoEmprestimo = await emprestimosApi.create(data);
      set({ emprestimos: [...get().emprestimos, novoEmprestimo], loading: false });
      useUIStore.getState().addToast('Empréstimo registrado com sucesso!', 'success');
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao criar empréstimo: ${friendlyMessage}`, 'error');
    }
  },

  update: async (id: number, data: EmprestimoRequest) => {
    set({ loading: true, error: null });
    try {
      const emprestimoAtualizado = await emprestimosApi.update(id, data);
      set({
        emprestimos: get().emprestimos.map((e) =>
          e.emprestimoId === id ? emprestimoAtualizado : e
        ),
        loading: false,
      });
      useUIStore.getState().addToast('Empréstimo atualizado com sucesso!', 'success');
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao atualizar empréstimo: ${friendlyMessage}`, 'error');
    }
  },

  finalizar: async (id: number) => {
    set({ loading: true, error: null });
    try {
      const emprestimoFinalizado = await emprestimosApi.finalizar(id);
      set({
        emprestimos: get().emprestimos.map((e) =>
          e.emprestimoId === id ? emprestimoFinalizado : e
        ),
        loading: false,
      });
      useUIStore.getState().addToast('Empréstimo finalizado com sucesso!', 'success');
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao finalizar empréstimo: ${friendlyMessage}`, 'error');
    }
  },

  delete: async (id: number) => {
    set({ loading: true, error: null });
    try {
      await emprestimosApi.delete(id);
      set({
        emprestimos: get().emprestimos.filter((e) => e.emprestimoId !== id),
        loading: false,
      });
      useUIStore.getState().addToast('Empréstimo excluído com sucesso!', 'success');
    } catch (error) {
      const friendlyMessage = getFriendlyErrorMessage(error);
      set({ error: friendlyMessage, loading: false });
      useUIStore.getState().addToast(`Erro ao excluir empréstimo: ${friendlyMessage}`, 'error');
    }
  },

  clearError: () => set({ error: null }),
}));
