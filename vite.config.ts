import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Gene - Dec, 24, 2026: split vendor and large data modules into cacheable chunks
/*
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
*/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/leaflet')) return 'leaflet'
          if (id.includes('node_modules/lucide-vue-next')) return 'icons'
          if (
            id.includes('node_modules/vue-router') ||
            id.includes('node_modules/vue/') ||
            id.includes('node_modules/@vue/')
          ) {
            return 'vue-vendor'
          }
          if (id.includes('/src/data/tours.ts')) return 'data-tours'
          if (id.includes('/src/data/blog.ts')) return 'data-blog'
        }
      }
    }
  }
})
