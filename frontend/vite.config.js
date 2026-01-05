import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Vite Configuration
 * ==================
 * 
 * Vite is a modern build tool that provides:
 * - Fast development server with Hot Module Replacement (HMR)
 * - Optimized production builds
 * - ES modules support
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,  // Frontend runs on port 3000
    
    /**
     * Proxy Configuration
     * -------------------
     * Routes /api requests to the backend server
     * This avoids CORS issues during development
     * 
     * Example: 
     * Frontend calls: /api/bookings
     * Proxy sends to: http://localhost:8080/api/bookings
     */
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
