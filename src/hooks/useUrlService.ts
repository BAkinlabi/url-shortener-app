// custom hooks - reusable functions that encapsulate stateful logic and side effects.

import { useState, useCallback } from "react";
import { urlApiService } from "@/services/urlApiService";
import { ShortenedUrl } from "@/types/ShortenedUrl";
import { ShortenUrlRequest } from "@/types/ShortenUrlRequest";
import { ApiError } from "@/types/ApiError";
import { getErrorMessage } from "@/utils/validation";

export const useUrlService = () => {
  const [urls, setUrls] = useState<ShortenedUrl[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shortenUrl = useCallback(
    async (fullUrl: string, customAlias?: string): Promise<string | null> => {
      setLoading(true);
      setError(null);
      try {
        // Create the request object from the parameters
        const request: ShortenUrlRequest = {
          fullUrl,
          customAlias
        };
        const response = await urlApiService.shortenUrl(request);
        await getUrls(); // Refresh the list
        return response.shortUrl;
      } catch (err) {
        const errorMessage = getErrorMessage(err);
        setError(errorMessage);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const getUrls = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const fetchedUrls = await urlApiService.getAllUrls();
      setUrls(fetchedUrls);
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteUrl = useCallback(async (alias: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      await urlApiService.deleteUrl(alias);
      setUrls((prevUrls) => prevUrls.filter((url) => url.alias !== alias));
      return true;
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    urls,
    loading,
    error,
    shortenUrl,
    getUrls,
    deleteUrl,
    clearError: () => setError(null),
  };
};
