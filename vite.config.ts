import { defineConfig } from 'vite';
export default defineConfig({ base: './', build: { target: 'es2020', outDir: 'dist', rollupOptions: { output: { format: 'iife', inlineDynamicImports: true, entryFileNames: 'game.js' } } }, server: { port: 3000, host: '0.0.0.0' } });
