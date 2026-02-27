import React from "react";
import styles from "./ErrorMessage.module.css";

interface ErrorMessageProps {
  message: string;
  onClose?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  onClose,
}) => {
  return (
    <div className={styles.errorContainer} role="alert">
      <div className={styles.errorMessage}>
        <span className={styles.errorIcon}>⚠️</span>
        <span className={styles.errorText}>{message}</span>
        {onClose && (
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close error message"
            type="button"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};
