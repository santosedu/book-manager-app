import { create } from 'zustand';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface UIState {
  toasts: ToastMessage[];
  globalLoading: boolean;
  addToast: (message: string, type: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  setGlobalLoading: (loading: boolean) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  toasts: [],
  globalLoading: false,

  addToast: (message, type) => {
    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    set({ toasts: [...get().toasts, { id, message, type }] });
  },

  removeToast: (id) => {
    set({ toasts: get().toasts.filter((t) => t.id !== id) });
  },

  setGlobalLoading: (loading) => {
    set({ globalLoading: loading });
  },
}));
