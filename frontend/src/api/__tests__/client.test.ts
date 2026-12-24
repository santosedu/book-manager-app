import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { api, ApiError } from '../client';

const mockFetch = vi.fn();

describe('api client', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', mockFetch);
    mockFetch.mockReset();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it('should make a GET request and return JSON data', async () => {
    const mockData = { id: 1, name: 'Test' };
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: () => Promise.resolve(mockData),
    });

    const result = await api('/test');

    expect(mockFetch).toHaveBeenCalledWith('http://localhost:8080/api/test', {
      headers: { 'Content-Type': 'application/json' },
    });
    expect(result).toEqual(mockData);
  });

  it('should make a POST request with body', async () => {
    const mockData = { id: 1, name: 'Created' };
    const requestBody = { name: 'New' };
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 201,
      json: () => Promise.resolve(mockData),
    });

    const result = await api('/test', {
      method: 'POST',
      body: JSON.stringify(requestBody),
    });

    expect(mockFetch).toHaveBeenCalledWith('http://localhost:8080/api/test', {
      headers: { 'Content-Type': 'application/json' },
      method: 'POST',
      body: JSON.stringify(requestBody),
    });
    expect(result).toEqual(mockData);
  });

  it('should return undefined for 204 No Content', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 204,
    });

    const result = await api<void>('/test', { method: 'DELETE' });

    expect(result).toBeUndefined();
  });

  it('should throw ApiError when response is not ok', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 404,
      statusText: 'Not Found',
    });

    try {
      await api('/test');
      expect.fail('Should have thrown');
    } catch (error) {
      expect(error).toBeInstanceOf(ApiError);
      expect((error as ApiError).status).toBe(404);
      expect((error as ApiError).message).toBe('API Error: 404');
    }
  });

  it('should log error to console when response fails', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
    });

    await expect(api('/test')).rejects.toThrow();

    expect(consoleSpy).toHaveBeenCalledWith('API Error: 500 Internal Server Error');
    consoleSpy.mockRestore();
  });
});
