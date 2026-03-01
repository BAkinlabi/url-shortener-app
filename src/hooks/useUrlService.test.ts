import { renderHook, act } from '@testing-library/react';
import { useUrlService } from './useUrlService';
import { urlApiService } from '@/services/urlApiService';
import { ApiError } from '@/types/ApiError';

jest.mock('@/services/urlApiService');
const mockedUrlService = urlApiService as jest.Mocked<typeof urlApiService>;

describe('useUrlShortener', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('should initialize with empty state', () => {
    const { result } = renderHook(() => useUrlService());
    
    expect(result.current.urls).toEqual([]);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('should shorten URL successfully', async () => {
    mockedUrlService.shortenUrl.mockResolvedValue({ shortUrl: 'http://short.url/abc123' });
    mockedUrlService.getAllUrls.mockResolvedValue([
      { alias: 'abc123', fullUrl: 'https://example.com', shortUrl: 'http://short.url/abc123' }
    ]);

    const { result } = renderHook(() => useUrlService());

    let shortUrl: string | null = null;
    await act(async () => {
      shortUrl = await result.current.shortenUrl('https://example.com');
    });

    expect(shortUrl).toBe('http://short.url/abc123');
    expect(mockedUrlService.shortenUrl).toHaveBeenCalledWith({ fullUrl: 'https://example.com' });
    expect(result.current.urls).toHaveLength(1);
  });

  it('should handle shorten URL error', async () => {
    const error: ApiError = { message: 'Alias already exists', status: 400 };
    mockedUrlService.shortenUrl.mockRejectedValue(error);

    const { result } = renderHook(() => useUrlService());

    let shortUrl: string | null = null;
    await act(async () => {
      shortUrl = await result.current.shortenUrl('https://example.com');
    });

    expect(shortUrl).toBeNull();
    expect(result.current.error).toBe('Alias already exists');
  });

  it('should fetch URLs successfully', async () => {
    const mockUrls = [
      { alias: 'abc123', fullUrl: 'https://example.com', shortUrl: 'http://short.url/abc123' }
    ];
    mockedUrlService.getAllUrls.mockResolvedValue(mockUrls);

    const { result } = renderHook(() => useUrlService());

    await act(async () => {
      await result.current.getUrls();
    });

    expect(result.current.urls).toEqual(mockUrls);
    expect(result.current.error).toBeNull();
  });

  it('should delete URL successfully', async () => {
    const mockUrls = [
      { alias: 'abc123', fullUrl: 'https://example.com', shortUrl: 'http://short.url/abc123' },
      { alias: 'def456', fullUrl: 'https://test.com', shortUrl: 'http://short.url/def456' }
    ];
    
    const { result } = renderHook(() => useUrlService());
    
    // Set initial URLs
    await act(async () => {
      mockedUrlService.getAllUrls.mockResolvedValue(mockUrls);
      await result.current.getUrls();
    });

    // Delete one URL
    mockedUrlService.deleteUrl.mockResolvedValue();
    
    let success: boolean = false;
    await act(async () => {
      success = await result.current.deleteUrl('abc123');
    });

    expect(success).toBe(true);
    expect(result.current.urls).toHaveLength(1);
    expect(result.current.urls[0].alias).toBe('def456');
  });
});