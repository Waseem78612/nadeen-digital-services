import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    proxy: { '/api': 'http://localhost:5000' },
  },

  build: {
    // Target modern browsers — smaller, faster bundles
    target: 'es2020',
    // Code splitting for better cacheability (Core Web Vitals)
    rollupOptions: {
      output: {
        manualChunks: {
          // Separate vendor chunk — cached across navigations
          'react-vendor':  ['react', 'react-dom'],
          'router':        ['react-router-dom'],
          'helmet':        ['react-helmet-async'],
          'icons':         ['lucide-react'],
          'toast':         ['react-hot-toast'],
        },
      },
    },
    // Compress assets
    chunkSizeWarningLimit: 500,
    // Generate source maps for debugging (disable in prod)
    sourcemap: false,
    // CSS code splitting
    cssCodeSplit: true,
    // Minify
    minify: 'esbuild',
    // Report compressed size
    reportCompressedSize: true,
  },

  // Optimise dependency pre-bundling (faster dev server starts)
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'react-helmet-async', 'lucide-react', 'react-hot-toast'],
  },
});
