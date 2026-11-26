import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei', 'meshline'],
          'physics-vendor': ['@react-three/rapier'],
          'motion-vendor': ['gsap', 'lenis'],
        },
      },
    },
  },
});
