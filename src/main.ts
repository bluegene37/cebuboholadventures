// Gene - Oct 1, 2026: Installed Vue Router into the main Vue application instance.
/*
import { createApp } from 'vue'
import App from './App.vue'
import './assets/main.css'

const app = createApp(App)
app.mount('#app')
*/

// Gene - Dec, 31, 2026: hydrate prerendered SSG #app markup when present, fall back to createApp in vite dev
/*
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'

const app = createApp(App)
app.use(router)
app.mount('#app')
*/
// Gene - Dec, 31, 2026: wait for async route chunk before atomic client mount over prerendered SSG #app markup (avoids Teleport and localStorage hydration mismatches)
/*
import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'

function normalizeRoutePath(rawPath: string): string {
  const clean = (rawPath || '/').split('?')[0].split('#')[0].replace(/\/+$/, '')
  return clean || '/'
}

const rootEl = typeof document !== 'undefined' ? document.getElementById('app') : null
const currentPath = typeof window !== 'undefined' ? normalizeRoutePath(window.location.pathname) : '/'
const ssrPathAttr = rootEl?.getAttribute('data-ssr-path')
const hasMatchingSsrMarkup = Boolean(
  rootEl &&
    rootEl.children.length > 0 &&
    ssrPathAttr &&
    normalizeRoutePath(ssrPathAttr) === currentPath
)
if (!hasMatchingSsrMarkup && rootEl && rootEl.children.length > 0) {
  rootEl.innerHTML = ''
}
const app = hasMatchingSsrMarkup ? createSSRApp(App) : createApp(App)
app.use(router)
router.isReady().then(() => {
  app.mount('#app')
})
*/
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'

const app = createApp(App)
app.use(router)
router.isReady().then(() => {
  app.mount('#app')
})

// Gene - Dec, 25, 2026: register offline-ready PWA service worker in production builds
if (import.meta.env.PROD && typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Ignore SW registration issues in private windows or unsupported contexts
    })
  })
}

