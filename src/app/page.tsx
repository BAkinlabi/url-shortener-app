'use client';

import React, { useEffect } from 'react';
import { Layout } from '@/components/Layout/Layout';
import { UrlShortener } from '@/components/UrlShortener/UrlShortener';
import { UrlList } from '@/components/UrlList/UrlList';
import { ErrorMessage } from '@/components/ErrorMessage/ErrorMessage';
import { useUrlService } from '@/hooks/useUrlService';

export default function Home() {
  const {
    urls,
    loading,
    error,
    shortenUrl,
    getUrls,
    deleteUrl,
    clearError,
  } = useUrlService();

  // Fetch URLs on component mount
  useEffect(() => {
    getUrls();
  }, [getUrls]);

  return (
    <Layout>
      {error && (
        <ErrorMessage message={error} onClose={clearError} />
      )}
      
      <UrlShortener
        onShorten={shortenUrl}
        loading={loading}
      />
      
      <UrlList
        urls={urls}
        onDelete={deleteUrl}
        loading={loading}
      />
    </Layout>
  );
}