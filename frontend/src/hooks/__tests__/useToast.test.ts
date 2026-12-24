import { describe, it, expect, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useToast } from '../useToast';
import { useUIStore } from '../../stores/uiStore';

describe('useToast', () => {
  it('should call addToast with correct parameters for success', () => {
    const addToastSpy = vi.spyOn(useUIStore.getState(), 'addToast');
    const { result } = renderHook(() => useToast());

    result.current.success('Success message');

    expect(addToastSpy).toHaveBeenCalledWith('Success message', 'success');
  });

  it('should call addToast with correct parameters for error', () => {
    const addToastSpy = vi.spyOn(useUIStore.getState(), 'addToast');
    const { result } = renderHook(() => useToast());

    result.current.error('Error message');

    expect(addToastSpy).toHaveBeenCalledWith('Error message', 'error');
  });

  it('should call addToast with correct parameters for info', () => {
    const addToastSpy = vi.spyOn(useUIStore.getState(), 'addToast');
    const { result } = renderHook(() => useToast());

    result.current.info('Info message');

    expect(addToastSpy).toHaveBeenCalledWith('Info message', 'info');
  });
});
