import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Node 26 can expose an unavailable localStorage global to JSDOM. Provide a
// small in-memory browser storage implementation so tests stay isolated.
function createMemoryStorage(): Storage {
  const values = new Map<string, string>();

  return {
    get length() {
      return values.size;
    },
    clear: () => values.clear(),
    getItem: (key) => values.get(String(key)) ?? null,
    key: (index) => Array.from(values.keys())[index] ?? null,
    removeItem: (key) => values.delete(String(key)),
    setItem: (key, value) => values.set(String(key), String(value)),
  };
}

const localStorageFallback = createMemoryStorage();
const sessionStorageFallback = createMemoryStorage();

Object.defineProperty(window, 'localStorage', { configurable: true, value: localStorageFallback });
Object.defineProperty(window, 'sessionStorage', { configurable: true, value: sessionStorageFallback });
Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: localStorageFallback });
Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: sessionStorageFallback });

// Clears browser storage so each unit test starts from a clean demo state.
beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
});

// Unmounts rendered components so DOM state cannot leak across test cases.
afterEach(() => cleanup());
