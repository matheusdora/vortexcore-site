import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/',
  input: {
    pt: resolve(import.meta.dirname, 'index.html'),
    en: resolve(import.meta.dirname, 'en.html'),
    es: resolve(import.meta.dirname, 'es.html'),
  },
});
