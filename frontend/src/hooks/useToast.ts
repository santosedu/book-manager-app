import { useUIStore } from '../stores/uiStore';

export function useToast() {
  const addToast = useUIStore((state) => state.addToast);

  const success = (message: string) => addToast(message, 'success');
  const error = (message: string) => addToast(message, 'error');
  const info = (message: string) => addToast(message, 'info');

  return { success, error, info };
}
