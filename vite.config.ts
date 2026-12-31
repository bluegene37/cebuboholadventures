import { readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Gene - Dec, 24, 2026: read package version and stamp build day/time in PHT for the footer
const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf-8')) as {
  version?: string
}
const appVersion = pkg.version || '1.0.0'
const appReleasedAt = `${new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Manila',
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true
}).format(new Date())} PHT`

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
// Gene - Dec, 31, 2026: disable vendor manualChunks during SSR build so externalized modules bundle cleanly
/*
export default defineConfig({
  plugins: [vue()],
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
    __APP_RELEASED_AT__: JSON.stringify(appReleasedAt)
  },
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
          // Gene - Dec, 25, 2026: split map dataset into its own cacheable chunk
          if (id.includes('/src/data/mapSpots.ts')) return 'data-map'
        }
      }
    }
  }
})
*/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [vue()],
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
    __APP_RELEASED_AT__: JSON.stringify(appReleasedAt)
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: isSsrBuild
        ? {}
        : {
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
              if (id.includes('/src/data/mapSpots.ts')) return 'data-map'
            }
          }
    }
  }
}))
