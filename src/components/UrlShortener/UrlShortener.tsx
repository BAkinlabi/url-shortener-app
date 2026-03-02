import React, { useState } from "react";
import { validateUrl /* , validateAlias */ } from "@/utils/validation";
import styles from "./UrlShortener.module.css";

interface UrlShortenerProps {
  onShorten: (fullUrl: string, customAlias?: string) => Promise<string | null>;
  loading: boolean;
}

export const UrlShortener: React.FC<UrlShortenerProps> = ({
  onShorten,
  loading,
}) => {
  const [fullUrl, setFullUrl] = useState("");
  const [customAlias, setCustomAlias] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<{
    url?: string;
    alias?: string;
  }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reset previous results and errors
    setResult(null);
    setValidationErrors({});

    // Validation
    const errors: { url?: string; alias?: string } = {};

    if (!fullUrl.trim()) {
      errors.url = "URL is required";
    } else if (!validateUrl(fullUrl)) {
      errors.url = "Please enter a valid URL";
    }

    //    if (customAlias && !validateAlias(customAlias)) {
    //      errors.alias = 'Alias must be 3-50 characters long and contain only letters, numbers, hyphens, and underscores';
    //    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    const shortUrl = await onShorten(fullUrl, customAlias || undefined);
    if (shortUrl) {
      setResult(shortUrl);
      setFullUrl("");
      setCustomAlias("");
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Shorten URL</h2>

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <div className={styles.inputGroup}>
          <label htmlFor="fullUrl" className={styles.label}>
            Full URL *
          </label>
          <input
            id="fullUrl"
            type="url"
            value={fullUrl}
            onChange={(e) => setFullUrl(e.target.value)}
            placeholder="https://tpximpact.com/extra/long/url"
            className={`${styles.input} ${validationErrors.url ? styles.inputError : ""}`}
            disabled={loading}
            required
          />
          {validationErrors.url && (
            <span className={styles.errorText}>{validationErrors.url}</span>
          )}
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="customAlias" className={styles.label}>
            Custom Alias (optional)
          </label>
          <input
            id="customAlias"
            type="text"
            value={customAlias}
            onChange={(e) => setCustomAlias(e.target.value)}
            placeholder="my-custom-alias"
            className={`${styles.input} ${validationErrors.alias ? styles.inputError : ""}`}
            disabled={loading}
          />
          {validationErrors.alias && (
            <span className={styles.errorText}>{validationErrors.alias}</span>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className={styles.submitButton}
        >
          {loading ? "Shortening..." : "Shorten URL"}
        </button>
      </form>

      {result && (
        <div className={styles.result}>
          <h3 className={styles.resultTitle}>Shortened URL:</h3>
          <div className={styles.resultUrl}>
            <input
              type="text"
              value={result}
              readOnly
              className={styles.resultInput}
            />
            <button
              onClick={() => navigator.clipboard.writeText(result)}
              className={styles.copyButton}
              type="button"
            >
              Copy
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
