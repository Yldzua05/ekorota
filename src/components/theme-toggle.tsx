"use client";

import { useSyncExternalStore } from "react";

export type EkoRotaTheme = "light" | "dark";

const THEME_STORAGE_KEY = "ekorota-theme";
const THEME_CHANGE_EVENT = "ekorota-theme-change";

function getThemeSnapshot(): EkoRotaTheme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function subscribeToTheme(onStoreChange: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  return () => window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
}

export function useEkoRotaTheme() {
  return useSyncExternalStore<EkoRotaTheme | null>(subscribeToTheme, getThemeSnapshot, () => null);
}

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  function toggleTheme() {
    const root = document.documentElement;
    const nextTheme: EkoRotaTheme = root.dataset.theme === "dark" ? "light" : "dark";

    root.dataset.theme = nextTheme;

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Tema seçimi mevcut oturumda document üzerinde korunmaya devam eder.
    }

    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  return (
    <button
      className={`theme-toggle ${className}`.trim()}
      type="button"
      aria-label="Koyu veya açık temaya geç"
      title="Temayı değiştir"
      onClick={toggleTheme}
    >
      <svg className="theme-icon theme-icon--moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 15.2A8.4 8.4 0 0 1 8.8 4a8.6 8.6 0 1 0 11.2 11.2Z" />
      </svg>
      <svg className="theme-icon theme-icon--sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="3.5" />
        <path d="M12 2.3v2M12 19.7v2M4 4l1.4 1.4M18.6 18.6 20 20M2.3 12h2M19.7 12h2M4 20l1.4-1.4M18.6 5.4 20 4" />
      </svg>
    </button>
  );
}
