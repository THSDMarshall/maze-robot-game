import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/maze-robot-game/',
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
