import React from "react";
import styles from "./Layout.module.css";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.logo}>✂️ URL Shortener</h1>
          <p className={styles.subtitle}>
            Creates short URLs from long ones and generates an alias.
          </p>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.content}>{children}</div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p>&copy; 2026 URL Shortener. Built with Next.js and React.</p>
        </div>
      </footer>
    </div>
  );
};
