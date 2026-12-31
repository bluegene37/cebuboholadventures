// Gene - Dec, 31, 2026: tests for 10 SEO pillar hub configs, JSON-LD hub schema, and build-time Vue SSR rendering
import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { seoHubs, getSeoHubBySlug, getToursForSeoHub } from '../src/data/seoHubs'
import { tourPackages } from '../src/data/tours'
import { buildIslandHubSchema } from '../src/composables/useSeo'
import { createAppRouter } from '../src/router'
import { renderRoute } from '../src/entry-server'

const expectedHubSlugs = [
  'cebu-tours',
  'bohol-tours',
  'siquijor-tours',
  'dumaguete-tours',
  'oslob-tours',
  'moalboal-tours',
  'panglao-tours',
  'apo-island-tours',
  'bantayan-island-tours',
  'sipalay-tours'
]

describe('SEO Pillar Hubs & Build-Time Vue SSG', () => {
  it('defines all 10 primary and sub-hub SEO configurations with valid assets and FAQs', () => {
    expect(seoHubs.length).toBe(10)
    expect(seoHubs.map(h => h.slug)).toEqual(expectedHubSlugs)

    for (const hub of seoHubs) {
      expect(getSeoHubBySlug(hub.slug)?.slug).toBe(hub.slug)
      expect(hub.h1.length).toBeGreaterThan(10)
      expect(hub.metaTitle).toContain('Genexis Travel')
      expect(hub.metaDescription.length).toBeGreaterThan(60)
      expect(existsSync(`public${hub.heroImage}`), `Missing hero image for ${hub.slug}: ${hub.heroImage}`).toBe(true)
      expect(hub.faqs.length).toBeGreaterThanOrEqual(5)
      expect(hub.quickFacts.length).toBeGreaterThanOrEqual(4)
      expect(hub.logisticsGuide.length).toBeGreaterThanOrEqual(2)
      expect(hub.relatedHubSlugs.length).toBeGreaterThanOrEqual(2)
    }
  })

  it('matches active tour packages to primary island hubs and builds rich JSON-LD schema', () => {
    for (const primarySlug of ['cebu-tours', 'bohol-tours', 'siquijor-tours', 'dumaguete-tours']) {
      const hub = getSeoHubBySlug(primarySlug)!
      const matched = getToursForSeoHub(hub, tourPackages)
      expect(matched.length, `${primarySlug} should match tours`).toBeGreaterThan(0)

      const schema = buildIslandHubSchema(hub, matched) as { '@context': string; '@graph': Record<string, any>[] }
      expect(schema['@context']).toBe('https://schema.org')
      const destNode = schema['@graph'].find(n => n['@type'] === 'TouristDestination')
      const listNode = schema['@graph'].find(n => n['@type'] === 'ItemList')
      const faqNode = schema['@graph'].find(n => n['@type'] === 'FAQPage')
      const breadcrumbNode = schema['@graph'].find(n => n['@type'] === 'BreadcrumbList')

      expect(destNode?.name).toBe(hub.destinationName)
      expect(listNode?.itemListElement.length).toBe(matched.length)
      expect(faqNode?.mainEntity.length).toBe(hub.faqs.length)
      expect(breadcrumbNode?.itemListElement.length).toBe(2)
    }
  })

  it('registers all 10 SEO hub paths and legacy .html island redirects in createAppRouter', async () => {
    const ssrRouter = createAppRouter(true)
    for (const slug of expectedHubSlugs) {
      const resolved = ssrRouter.resolve(`/${slug}`)
      expect(resolved.name, `/${slug} should resolve to island-hub`).toBe('island-hub')
    }

    const legacyMap: Record<string, string> = {
      '/cebu.html': '/cebu-tours',
      '/bohol.html': '/bohol-tours',
      '/siquijor.html': '/siquijor-tours',
      '/negros.html': '/dumaguete-tours'
    }
    for (const [oldPath, targetPath] of Object.entries(legacyMap)) {
      await ssrRouter.push(oldPath)
      expect(ssrRouter.currentRoute.value.path).toBe(targetPath)
    }
  })

  it('renders full server-side HTML inside #app via renderRoute without browser errors', async () => {
    const routesToCheck = [
      { url: '/', expectedText: 'Genexis Travel' },
      { url: '/cebu-tours', expectedText: 'Cebu' },
      { url: '/bohol-tours', expectedText: 'Bohol' },
      { url: '/siquijor-tours', expectedText: 'Siquijor' },
      { url: '/dumaguete-tours', expectedText: 'Dumaguete' },
      { url: '/oslob-tours', expectedText: 'Oslob' },
      { url: '/moalboal-tours', expectedText: 'Moalboal' },
      { url: '/tours', expectedText: 'Oslob Whale Shark' },
      { url: '/tours/oslob-whale-shark-tumalog-falls', expectedText: 'Tumalog Falls' },
      { url: '/destinations', expectedText: 'Destinations' },
      { url: '/blog', expectedText: 'Blog' },
      { url: '/about', expectedText: 'Genexis Travel' },
      { url: '/contact', expectedText: 'Contact' }
    ]

    for (const item of routesToCheck) {
      const html = await renderRoute(item.url)
      expect(html.length, `${item.url} rendered empty HTML`).toBeGreaterThan(1000)
      expect(html).toContain('<h1')
      expect(html).toContain(item.expectedText)
      // Gene - Dec, 31, 2026: make sure Node 22+ global navigator does not bake the offline banner into SSG HTML
      expect(html).not.toContain('You are offline.')
    }

    if (existsSync('dist/siquijor-tours.html')) {
      const flatSnapshot = readFileSync('dist/siquijor-tours.html', 'utf-8')
      expect(flatSnapshot).toContain('data-ssr-path="/siquijor-tours"')
      expect(flatSnapshot).toContain('Siquijor Tours, Private Coastal Loops')
    }
  })
})
