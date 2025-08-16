import { defineConfig } from 'vite';


export default defineConfig({
  base: '/REPO_NAME/',     // ej: '/spa-header-hero-2/'
  server: {
    // Si usas WSL o disco montado y no recarga, activa polling:
    watch: { usePolling: true, interval: 200 }
  }
});