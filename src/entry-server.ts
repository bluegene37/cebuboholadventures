// Gene - Dec, 31, 2026: build-time Node SSR renderer so static HTML snapshots ship full #app markup
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { createAppRouter } from './router'

export async function renderRoute(url: string): Promise<string> {
  const app = createSSRApp(App)
  const ssrRouter = createAppRouter(true)
  app.use(ssrRouter)
  await ssrRouter.push(url)
  await ssrRouter.isReady()
  return renderToString(app)
}
