import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { siteConfig } from '@/config/site';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'portfolio-theme';

/** Thème clair par défaut (palette Lumière). */
const DEFAULT_MODE: ThemeMode = 'light';
const DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';

function isThemeMode(value: string | null): value is ThemeMode {
  return value === 'light' || value === 'dark' || value === 'system';
}

function readStoredMode(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeMode(stored) ? stored : DEFAULT_MODE;
  } catch {
    return DEFAULT_MODE;
  }
}

function subscribeToSystemTheme(onChange: () => void): () => void {
  const media = window.matchMedia(DARK_SCHEME_QUERY);
  media.addEventListener('change', onChange);

  return () => {
    media.removeEventListener('change', onChange);
  };
}

function getSystemTheme(): ResolvedTheme {
  return window.matchMedia(DARK_SCHEME_QUERY).matches ? 'dark' : 'light';
}

function persistMode(mode: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Stockage indisponible (navigation privée, quota) : la session reste utilisable.
  }
}

// Store externe : tous les `useTheme` montés partagent le même mode.
let modeCache: ThemeMode | null = null;
const modeListeners = new Set<() => void>();

function getModeSnapshot(): ThemeMode {
  modeCache ??= readStoredMode();
  return modeCache;
}

function subscribeToMode(listener: () => void): () => void {
  modeListeners.add(listener);

  return () => {
    modeListeners.delete(listener);
  };
}

function writeMode(mode: ThemeMode): void {
  modeCache = mode;
  persistMode(mode);

  for (const listener of modeListeners) {
    listener();
  }
}

export function useTheme() {
  const mode = useSyncExternalStore(subscribeToMode, getModeSnapshot, () => DEFAULT_MODE);
  const systemTheme = useSyncExternalStore<ResolvedTheme>(
    subscribeToSystemTheme,
    getSystemTheme,
    () => 'light',
  );

  const resolvedTheme: ResolvedTheme = mode === 'system' ? systemTheme : mode;

  useEffect(() => {
    document.documentElement.dataset.palette = siteConfig.palette;
    document.documentElement.dataset.theme = resolvedTheme;
    document.documentElement.style.colorScheme = resolvedTheme;
  }, [resolvedTheme]);

  const setMode = useCallback((next: ThemeMode) => {
    writeMode(next);
  }, []);

  return { mode, resolvedTheme, setMode };
}
