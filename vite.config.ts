import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  build: {
    // Inline small assets directly — reduces HTTP requests
    assetsInlineLimit: 4096,
    // Source maps off for production (smaller bundle)
    sourcemap: false,
    rollupOptions: {
      output: {
        // Predictable chunk names for cache busting
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react'
          }
          if (id.includes('node_modules/framer-motion')) {
            return 'vendor-motion'
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons'
          }
        },
      },
    },
  },

  // Preload directives for critical assets
  server: {
    headers: {
      // Security headers that also help SEO trust signals
      'X-Content-Type-Options':  'nosniff',
      'X-Frame-Options':         'SAMEORIGIN',
      'Referrer-Policy':         'strict-origin-when-cross-origin',
      'Permissions-Policy':      'camera=(), microphone=(), geolocation=()',
    },
  },
})
