import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Obtener la URL base de la API desde las variables de entorno
const apiBaseUrl = process.env.VITE_API_BASE_URL || 'http://localhost:3003';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    host: true,
    proxy: {
      '/api': {
        target: apiBaseUrl,
        changeOrigin: true,
        secure: false
      }
    }
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          utils: ['zustand', 'axios']
        }
      }
    },
    base: '/'
  }
});
