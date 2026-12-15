import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    outDir: '../../projects/FrutigerNext',
    emptyOutDir: true,
    assetsInlineLimit: 0,
  },
});
