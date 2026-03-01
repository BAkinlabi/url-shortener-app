import axios from 'axios';
import { urlApiService } from './urlApiService';
import { ShortenUrlRequest } from '@/types/ShortenUrlRequest';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('urlApiService', () => {
  beforeEach(() => {
    mockedAxios.create.mockReturnValue(mockedAxios);
    mockedAxios.interceptors = {
      response: {
        use: jest.fn(),
      },
    } as any;
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  describe('shortenUrl', () => {
    it('should call POST /shorten with correct data', async () => {
      const request: ShortenUrlRequest = {
        fullUrl: 'https://example.com',
        customAlias: 'test-alias',
      };
      
      const mockResponse = {
        data: { shortUrl: 'http://short.url/test-alias' },
      };
      
      mockedAxios.post.mockResolvedValue(mockResponse);
      
      const result = await urlApiService.shortenUrl(request);
      
      expect(mockedAxios.post).toHaveBeenCalledWith('/shorten', request);
      expect(result).toEqual({ shortUrl: 'http://short.url/test-alias' });
    });
  });

  describe('getAllUrls', () => {
    it('should call GET /urls and return array of URLs', async () => {
      const mockResponse = {
        data: [
          {
            alias: 'test-alias',
            fullUrl: 'https://example.com',
            shortUrl: 'http://short.url/test-alias',
          },
        ],
      };
      
      mockedAxios.get.mockResolvedValue(mockResponse);
      
      const result = await urlApiService.getAllUrls();
      
      expect(mockedAxios.get).toHaveBeenCalledWith('/urls');
      expect(result).toEqual(mockResponse.data);
    });
  });

  describe('deleteUrl', () => {
    it('should call DELETE /{alias}', async () => {
      mockedAxios.delete.mockResolvedValue({});
      
      await urlApiService.deleteUrl('test-alias');
      
      expect(mockedAxios.delete).toHaveBeenCalledWith('/test-alias');
    });
  });
});