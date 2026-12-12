import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.js'],
  },
  resolve: {
    alias: {
      '@/services': path.resolve(import.meta.dirname, './server/services'),
      '@/lib': path.resolve(import.meta.dirname, './server/lib'),
      '@': path.resolve(import.meta.dirname, './client/src'),
      '@server': path.resolve(import.meta.dirname, './server'),
    },
  },
});
