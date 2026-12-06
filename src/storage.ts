import type { KeyValueStore } from './backend/backend.ts';
import { createWebStore } from './web-storage.ts';
import type { WebStorage } from './web-storage.ts';

export function storageReady(): Promise<void> {
  return Promise.resolve();
}

export function createBrowserStore(): KeyValueStore {
  return createWebStore((): WebStorage => ({
    getItem: (key: string): string | null => window.localStorage.getItem('eldra.voxel.v1.' + key),
    setItem: (key: string, value: string): void => window.localStorage.setItem('eldra.voxel.v1.' + key, value),
    removeItem: (key: string): void => window.localStorage.removeItem('eldra.voxel.v1.' + key),
  }));
}
