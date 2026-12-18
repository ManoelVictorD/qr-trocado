import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/qr-trocado/',
  // Host fixado em loopback (A52): dev/preview nunca expõem na rede local.
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
  plugins: [react()],
  build: {
    // Nada de asset embutido como data: URI: violaria a CSP
    // (`font-src 'self'`) e sujaria o console (baseline A39).
    assetsInlineLimit: 0,
    // Code-splitting (ESP-04/15): vendor React em chunk proprio
    // cacheavel; o jogo muda sem invalidar o vendor.
    rollupOptions: { output: { manualChunks: { vendor: ['react', 'react-dom'] } } },
  },
});
