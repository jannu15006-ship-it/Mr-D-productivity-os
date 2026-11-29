import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 4173,
    host: true, // Expose to LAN so any device on your WiFi can access
  },
  build: {
    sourcemap: true,
  },
});
