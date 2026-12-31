// Gene - Dec, 31, 2026: tests for 31-package 4-island priced tour catalog, estimated rate flags, and 24 topic-cluster guides
import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { tourPackages } from '../src/data/tours'
import { blogPosts } from '../src/data/blog'
import { totalBlogPostsCount, tourRelatedGuides } from '../src/data/blogPreviews'
import { seoHubs, getSeoHubBySlug, getToursForSeoHub } from '../src/data/seoHubs'
import { buildTourSchema } from '../src/composables/useSeo'

const expectedNewTourSlugs = [
  'apo-island-turtle-snorkeling-day-tour',
  'manjuyod-sandbar-bais-dolphin-watching-tour',
  'valencia-highlands-pulangbato-falls-tour',
  'panglao-balicasag-island-hopping-bohol',
  'mactan-island-hopping-marine-sanctuary-tour',
  'bantayan-island-2d1n-private-beach-escape',
  '2d1n-dumaguete-apo-island-siquijor-combo',
  '2d1n-bohol-siquijor-twin-island-tour',
  '3d2n-dumaguete-siquijor-manjuyod-tour',
  '4d3n-cebu-bohol-siquijor-visayas-loop'
]

const expectedNewGuideSlugs = [
  'dumaguete-to-siquijor-ferry-day-trip-guide',
  'manjuyod-sandbar-bais-dolphin-watching-tide-guide',
  'panglao-balicasag-island-hopping-complete-guide',
  'cebu-to-bantayan-island-private-van-ferry-guide'
]

describe('Phase 2: 4-Island Priced Catalog & Cluster Guides Expansion', () => {
  it('expands active catalog to 31 priced packages with AggregateOffer rich snippets across all 4 islands', () => {
    expect(tourPackages.length).toBe(31)

    for (const slug of expectedNewTourSlugs) {
      expect(tourPackages.some(t => t.slug === slug), `Missing tour slug ${slug}`).toBe(true)
    }

    for (const tour of tourPackages) {
      expect(tour.quoteOnly, `${tour.code} should have published or estimated starting tiers`).toBeFalsy()
      expect(tour.priceFrom, `${tour.code} priceFrom > 0`).toBeGreaterThan(0)
      expect(tour.pricingTiers.length, `${tour.code} pricingTiers`).toBeGreaterThan(0)
      expect(existsSync(`public${tour.images.hero}`), `${tour.code} hero missing`).toBe(true)

      const schema = buildTourSchema(tour) as { '@graph': Record<string, any>[] }
      const product = schema['@graph'].find(n => n['@type'] === 'Product')
      expect(product?.offers['@type'], `${tour.code} should emit AggregateOffer`).toBe('AggregateOffer')
      expect(product?.offers.lowPrice).toBeGreaterThan(0)
    }

    // Siquijor and Dumaguete packages carry isEstimatedRate: true for transparent benchmark labeling
    for (const code of ['GTP23', 'GTP24', 'GTP25', 'GTP26', 'GTP27', 'GTP28', 'GTP29']) {
      const found = tourPackages.find(t => t.code === code)
      expect(found?.isEstimatedRate, `${code} should have isEstimatedRate=true`).toBe(true)
      expect(found?.defaultPartnerId, `${code} should have defaultPartnerId`).toBeTruthy()
    }
  })

  it('connects all 10 SEO hubs to their dedicated island and sub-hub tour packages', () => {
    const apoHub = getSeoHubBySlug('apo-island-tours')!
    expect(getToursForSeoHub(apoHub, tourPackages).some(t => t.slug === 'apo-island-turtle-snorkeling-day-tour')).toBe(true)

    const bantayanHub = getSeoHubBySlug('bantayan-island-tours')!
    expect(getToursForSeoHub(bantayanHub, tourPackages).some(t => t.slug === 'bantayan-island-2d1n-private-beach-escape')).toBe(true)

    const panglaoHub = getSeoHubBySlug('panglao-tours')!
    expect(getToursForSeoHub(panglaoHub, tourPackages).some(t => t.slug === 'panglao-balicasag-island-hopping-bohol')).toBe(true)

    const siquijorHub = getSeoHubBySlug('siquijor-tours')!
    expect(getToursForSeoHub(siquijorHub, tourPackages).length).toBeGreaterThanOrEqual(5)

    const dumagueteHub = getSeoHubBySlug('dumaguete-tours')!
    expect(getToursForSeoHub(dumagueteHub, tourPackages).length).toBeGreaterThanOrEqual(6)

    for (const hub of seoHubs) {
      expect(getToursForSeoHub(hub, tourPackages).length, `${hub.slug} must have active tours`).toBeGreaterThan(0)
    }
  })

  it('adds 4 Visayas planning guides synced with blogPreviews and relatedTourSlug links', () => {
    expect(blogPosts.length).toBe(24)
    expect(totalBlogPostsCount).toBe(24)

    for (const slug of expectedNewGuideSlugs) {
      const guide = blogPosts.find(p => p.slug === slug)
      expect(guide, `Missing guide ${slug}`).toBeDefined()
      expect(guide?.relatedTourSlug).toBeTruthy()
      expect(tourPackages.some(t => t.slug === guide?.relatedTourSlug)).toBe(true)
      expect(tourRelatedGuides.some(g => g.slug === slug)).toBe(true)
    }
  })
})
