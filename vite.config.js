import { defineConfig } from 'vite';

export default defineConfig({
  base: '/header-gathsession/', 
  server: {
    // Si usas WSL o disco montado y no recarga, activa polling:
    watch: { usePolling: true, interval: 200 }
  }
});