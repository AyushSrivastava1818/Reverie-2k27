import { lazy } from 'react';

const RELOAD_STORAGE_KEY = 'reverie_chunk_reload_at';
const RELOAD_COOLDOWN_MS = 15000;

const CHUNK_ERROR_PATTERN =
  /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|Unable to preload CSS|ChunkLoadError/i;

export function isChunkLoadError(error) {
  if (!error) return false;
  if (error.name === 'ChunkLoadError') return true;
  const message = typeof error === 'string' ? error : error.message;
  return Boolean(message && CHUNK_ERROR_PATTERN.test(message));
}

function clearReloadFlag() {
  try {
    sessionStorage.removeItem(RELOAD_STORAGE_KEY);
  } catch {
    // Ignore storage access errors (private browsing / restricted contexts)
  }
}

export function reloadOnceForChunkError() {
  if (typeof window === 'undefined') return false;

  try {
    const now = Date.now();
    const lastReload = Number(sessionStorage.getItem(RELOAD_STORAGE_KEY) || 0);
    if (lastReload && now - lastReload < RELOAD_COOLDOWN_MS) {
      return false;
    }
    sessionStorage.setItem(RELOAD_STORAGE_KEY, String(now));
  } catch {
    // Avoid infinite reload loops if sessionStorage is unavailable
    return false;
  }

  window.location.reload();
  return true;
}

export function lazyWithRetry(importer) {
  return lazy(() =>
    importer()
      .then((module) => {
        clearReloadFlag();
        return module;
      })
      .catch((error) => {
        if (isChunkLoadError(error) && reloadOnceForChunkError()) {
          // Keep Suspense pending while the browser reloads fresh assets
          return new Promise(() => {});
        }
        throw error;
      })
  );
}

export function installVitePreloadErrorHandler() {
  if (typeof window === 'undefined') return;
  window.addEventListener('vite:preloadError', (event) => {
    if (reloadOnceForChunkError()) {
      event.preventDefault();
    }
  });
}
