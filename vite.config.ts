import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), tailwindcss()],
  build: { outDir: process.env.OUT_DIR ?? 'dist', emptyOutDir: true, assetsInlineLimit: 0 },
});
