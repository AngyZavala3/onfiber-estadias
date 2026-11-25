import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Manejador centralizado para ignorar cortes de conexión esperados (ECONNABORTED, ECONNRESET)
const handleProxyError = (proxy: any) => {
  proxy.on('error', (err: Error & { code?: string }) => {
    if (err.code === 'ECONNABORTED' || err.code === 'ECONNRESET') {
      return;
    }
    console.error('Vite Proxy Error:', err.message);
  });
};

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Proxy para peticiones HTTP de la API (sin ws: true para evitar falsas conexiones de socket)
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        secure: false,
        configure: handleProxyError,
      },
      // Proxy exclusivo para WebSockets (Socket.IO)
      '/socket.io': {
        target: 'http://localhost:3001',
        ws: true,
        changeOrigin: true,
        configure: handleProxyError,
      },
    },
  },
});