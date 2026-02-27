import React from "react";
import { ShortenedUrl } from "@/types/ShortenedUrl";
import styles from "./UrlList.module.css";

interface UrlListProps {
  urls: ShortenedUrl[];
  onDelete: (alias: string) => Promise<boolean>;
  loading: boolean;
}

export const UrlList: React.FC<UrlListProps> = ({
  urls,
  onDelete,
  loading,
}) => {
  const handleDelete = async (alias: string, fullUrl: string) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the shortened URL for ${fullUrl}?`,
    );

    if (confirmed) {
      await onDelete(alias);
    }
  };

  const handleCopyUrl = async (shortUrl: string) => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      // You could add a toast notification here
    } catch (err) {
      console.error("Failed to copy URL:", err);
    }
  };

  if (loading && urls.length === 0) {
    return (
      <div className={styles.container}>
        <h2 className={styles.title}>Your Shortened URLs</h2>
        <div className={styles.loading}>Loading...</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Your Shortened URLs</h2>

      {urls.length === 0 ? (
        <div className={styles.empty}>
          <p>No shortened URLs yet. Create one above!</p>
        </div>
      ) : (
        <div className={styles.urlGrid}>
          {urls.map((url) => (
            <div key={url.alias} className={styles.urlCard}>
              <div className={styles.urlInfo}>
                <div className={styles.shortUrlContainer}>
                  <label className={styles.urlLabel}>Short URL:</label>
                  <div className={styles.urlRow}>
                    <input
                      type="text"
                      value={url.shortUrl}
                      readOnly
                      className={styles.urlInput}
                    />
                    <button
                      onClick={() => handleCopyUrl(url.shortUrl)}
                      className={styles.copyButton}
                      title="Copy to clipboard"
                      type="button"
                    >
                      📋
                    </button>
                  </div>
                </div>

                <div className={styles.fullUrlContainer}>
                  <label className={styles.urlLabel}>Original URL:</label>
                  <div className={styles.fullUrl} title={url.fullUrl}>
                    {url.fullUrl}
                  </div>
                </div>

                <div className={styles.aliasContainer}>
                  <label className={styles.urlLabel}>Alias:</label>
                  <code className={styles.alias}>{url.alias}</code>
                </div>
              </div>

              <div className={styles.actions}>
                <button
                  onClick={() => window.open(url.shortUrl, "_blank")}
                  className={styles.visitButton}
                  title="Visit shortened URL"
                  type="button"
                >
                  Visit
                </button>
                <button
                  onClick={() => handleDelete(url.alias, url.fullUrl)}
                  className={styles.deleteButton}
                  disabled={loading}
                  title="Delete shortened URL"
                  type="button"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
