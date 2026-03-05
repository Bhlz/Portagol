import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  build: {
    // Split vendor libraries into separate cacheable chunks
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react':  ['react', 'react-dom'],
          'vendor-three':  ['three'],
          'vendor-r3f':    ['@react-three/fiber', '@react-three/drei'],
          'vendor-gsap':   ['gsap', '@gsap/react'],
          'vendor-framer': ['framer-motion'],
        },
      },
    },
    // Increase warning threshold (Three.js chunks are inherently large)
    chunkSizeWarningLimit: 1500,
  },

  // Pre-bundle heavy deps so dev server starts faster
  optimizeDeps: {
    include: [
      'three',
      '@react-three/fiber',
      '@react-three/drei',
      'gsap',
      '@gsap/react',
    ],
  },
})
