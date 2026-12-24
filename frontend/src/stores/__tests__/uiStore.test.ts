import { describe, it, expect, beforeEach } from 'vitest';
import { useUIStore } from '../uiStore';

describe('uiStore', () => {
  beforeEach(() => {
    // Reset store before each test
    const { toasts, removeToast } = useUIStore.getState();
    toasts.forEach(t => removeToast(t.id));
    useUIStore.setState({ globalLoading: false });
  });

  it('should add and remove toasts', () => {
    const { addToast, removeToast } = useUIStore.getState();
    
    addToast('Success message', 'success');
    
    let state = useUIStore.getState();
    expect(state.toasts).toHaveLength(1);
    expect(state.toasts[0].message).toBe('Success message');
    expect(state.toasts[0].type).toBe('success');
    
    const toastId = state.toasts[0].id;
    removeToast(toastId);
    
    state = useUIStore.getState();
    expect(state.toasts).toHaveLength(0);
  });

  it('should handle global loading state', () => {
    const { setGlobalLoading } = useUIStore.getState();
    
    expect(useUIStore.getState().globalLoading).toBe(false);
    
    setGlobalLoading(true);
    expect(useUIStore.getState().globalLoading).toBe(true);
    
    setGlobalLoading(false);
    expect(useUIStore.getState().globalLoading).toBe(false);
  });
});
