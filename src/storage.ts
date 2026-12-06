import type { KeyValueStore } from './backend/backend.ts';
import { createWebStore } from './web-storage.ts';
import type { WebStorage } from './web-storage.ts';

export function storageReady(): Promise<void> {
  return Promise.resolve();
}

export function createBrowserStore(): KeyValueStore {
  const prefix = new URLSearchParams(window.location.search).get('lab') === '1' ? 'eldra.lab.v1.' : 'eldra.voxel.v1.';
  return createWebStore((): WebStorage => ({
    getItem: (key: string): string | null => window.localStorage.getItem(prefix + key),
    setItem: (key: string, value: string): void => window.localStorage.setItem(prefix + key, value),
    removeItem: (key: string): void => window.localStorage.removeItem(prefix + key),
  }));
}
