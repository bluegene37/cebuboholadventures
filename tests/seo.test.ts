// Gene - Dec, 24, 2026: unit tests for SEO helpers, JSON-LD schemas, robots.txt, and sitemap.xml
import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import {
  SITE_URL,
  toAbsoluteUrl,
  buildCanonicalUrl,
  buildBreadcrumbSchema,
  // Gene - Dec, 30, 2026: test tour-specific FAQ helper alongside tour schema
  buildTourFaqs,
  buildTourSchema,
  buildBlogPostSchema,
  buildFaqSchema,
  // Gene - Dec, 24, 2026: test ItemList builders for tours and map spots
  buildTourListSchema,
  buildMapSpotsSchema
} from '../src/composables/useSeo'
import { tourPackages } from '../src/data/tours'
import { blogPosts } from '../src/data/blog'
import { mapSpots } from '../src/data/mapSpots'

describe('SEO Helpers & Static Files', () => {
  it('builds absolute image URLs and canonical paths cleanly', () => {
    // Gene - Dec, 24, 2026: verify revised /images/logo.png v3 and vector logo.svg exist
    expect(toAbsoluteUrl('/images/logo.png')).toBe(`${SITE_URL}/images/logo.png`)
    expect(existsSync('public/images/logo.png')).toBe(true)
    expect(existsSync('public/images/logo.svg')).toBe(true)
    const htmlWithoutComments = readFileSync('index.html', 'utf-8').replace(/<!--[\s\S]*?-->/g, '')
    // expect(htmlWithoutComments).toContain('rel="icon" type="image/png" href="/images/logo.png?v=2"')
    // expect(htmlWithoutComments).toContain('rel="shortcut icon" type="image/png" href="/images/logo.png?v=2"')
    // expect(htmlWithoutComments).toContain('rel="apple-touch-icon" href="/images/logo.png?v=2"')
    expect(htmlWithoutComments).toContain('rel="icon" type="image/png" href="/images/logo.png?v=3"')
    expect(htmlWithoutComments).toContain('rel="shortcut icon" type="image/png" href="/images/logo.png?v=3"')
    expect(htmlWithoutComments).toContain('rel="apple-touch-icon" href="/images/logo.png?v=3"')
    expect(htmlWithoutComments).not.toContain('/favicon.svg')
    expect(toAbsoluteUrl('https://cdn.example.com/a.jpg')).toBe('https://cdn.example.com/a.jpg')
    expect(buildCanonicalUrl('/')).toBe(`${SITE_URL}/`)
    expect(buildCanonicalUrl('/tours/')).toBe(`${SITE_URL}/tours`)
    expect(buildCanonicalUrl('/tours?search=oslob#top')).toBe(`${SITE_URL}/tours`)
  })

  it('builds BreadcrumbList schema with sequential positions', () => {
    const bc = buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Tours', path: '/tours' }
    ]) as { '@type': string; itemListElement: { position: number; item: string }[] }
    expect(bc['@type']).toBe('BreadcrumbList')
    expect(bc.itemListElement.length).toBe(2)
    expect(bc.itemListElement[0].position).toBe(1)
    expect(bc.itemListElement[1].item).toBe(`${SITE_URL}/tours`)
  })

  it('builds TouristTrip, Product AggregateOffer, and FAQPage schema in PHP', () => {
    const tour = tourPackages[0]
    const faqs = buildTourFaqs(tour)
    expect(faqs.length).toBeGreaterThanOrEqual(4)

    const schema = buildTourSchema(tour) as { '@graph': Record<string, any>[] }
    const trip = schema['@graph'].find(node => node['@type'] === 'TouristTrip')
    const product = schema['@graph'].find(node => node['@type'] === 'Product')
    const faqPage = schema['@graph'].find(node => node['@type'] === 'FAQPage')
    expect(trip).toBeDefined()
    expect(trip?.name).toBe(tour.title)
    expect(product?.offers['@type']).toBe('AggregateOffer')
    expect(product?.offers.priceCurrency).toBe('PHP')
    expect(product?.offers.lowPrice).toBeLessThanOrEqual(product?.offers.highPrice)
    expect(faqPage?.mainEntity?.length).toBe(faqs.length)

    // Gene - Dec, 30, 2026: verify 5th FAQ includes child pricing, add-on fees, and overtime/closure rules
    const safariTour = tourPackages.find(t => t.code === 'GTP12')!
    const safariFaqs = buildTourFaqs(safariTour)
    expect(safariFaqs.length).toBe(5)
    expect(safariFaqs[4].answer).toContain('PHP 350/hour')
    expect(safariFaqs[4].answer).toContain('+PHP 200 per guest')
    expect(safariFaqs[4].answer).toContain('Kids 4 to 10')
  })

  // Gene - Dec, 24, 2026: verify quote-only tours emit Offer without a zero price
  it('builds Product Offer without zero price for quote-only tours', () => {
    // Gene - Dec, 31, 2026: use synthetic quoteOnly fixture now that all 31 active tours publish starting tiers
    // const quoteTour = tourPackages.find(t => t.quoteOnly)
    const quoteTour = {
      ...tourPackages[0],
      quoteOnly: true,
      priceFrom: 0,
      pricingTiers: [],
      pricingVariants: undefined
    }
    expect(quoteTour).toBeDefined()
    const schema = buildTourSchema(quoteTour) as { '@graph': Record<string, any>[] }
    const product = schema['@graph'].find(node => node['@type'] === 'Product')
    expect(product?.offers['@type']).toBe('Offer')
    expect(product?.offers.priceCurrency).toBe('PHP')
    expect(product?.offers.lowPrice).toBeUndefined()
    expect(product?.offers.price).toBeUndefined()
  })

  it('builds BlogPosting and FAQPage schemas', () => {
    const postSchema = buildBlogPostSchema(blogPosts[0]) as { '@graph': Record<string, any>[] }
    const blogNode = postSchema['@graph'].find(node => node['@type'] === 'BlogPosting')
    expect(blogNode?.headline).toBe(blogPosts[0].title)
    expect(blogNode?.datePublished).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(blogNode?.wordCount).toBeGreaterThan(50)

    const faqSchema = buildFaqSchema([{ question: 'Q?', answer: 'A.' }]) as { '@graph': Record<string, any>[] }
    const faqNode = faqSchema['@graph'].find(node => node['@type'] === 'FAQPage')
    expect(faqNode?.mainEntity.length).toBe(1)

    const tourList = buildTourListSchema(tourPackages) as { '@graph': Record<string, any>[] }
    const tourListNode = tourList['@graph'].find(node => node['@type'] === 'ItemList')
    // Gene - Dec, 24, 2026: match 21 active tours after hiding 5 old 2021 classic packages
    // expect(tourListNode?.itemListElement.length).toBe(21)
    // Gene - Dec, 31, 2026: match 31 active priced packages across all 4 islands
    expect(tourListNode?.itemListElement.length).toBe(31)

    const mapList = buildMapSpotsSchema(mapSpots) as { '@graph': Record<string, any>[] }
    const mapListNode = mapList['@graph'].find(node => node['@type'] === 'ItemList')
    expect(mapListNode?.itemListElement.length).toBe(24)
    expect(mapListNode?.itemListElement[0].item['@type']).toBe('TouristAttraction')
  })

  it('includes valid manifest, hosting headers, vercel config, and prerender script', () => {
    expect(existsSync('public/site.webmanifest')).toBe(true)
    expect(existsSync('public/_headers')).toBe(true)
    expect(existsSync('vercel.json')).toBe(true)
    expect(existsSync('scripts/prerender-seo.mjs')).toBe(true)

    // Gene - Dec, 24, 2026: verify Genexis Travel brand, default URL, and zero old domain links
    const manifest = JSON.parse(readFileSync('public/site.webmanifest', 'utf-8'))
    expect(manifest.name).toBe('Genexis Travel')
    expect(manifest.short_name).toBe('Genexis Travel')
    expect(manifest.icons[0].src).toBe('/images/logo.png')

    const activeHtml = readFileSync('index.html', 'utf-8').replace(/<!--[\s\S]*?-->/g, '')
    expect(activeHtml).toContain('<title>Genexis Travel')
    expect(activeHtml).toContain(SITE_URL)
    expect(activeHtml).not.toContain('cebuboholadventure.com')
    expect(activeHtml).not.toContain('travel.genexis.dev')
    expect(activeHtml).not.toContain('Cebu Bohol Adventure')
    // Gene - Dec, 25, 2026: keep partner legal name and archived review rating out of Genexis Travel JSON-LD
    expect(activeHtml).not.toContain('E.S. Happy Tours')
    expect(activeHtml).not.toContain('aggregateRating')

    const vercel = JSON.parse(readFileSync('vercel.json', 'utf-8'))
    expect(vercel.cleanUrls).toBe(true)
    expect(Array.isArray(vercel.rewrites)).toBe(true)
    // Gene - Dec, 30, 2026: keep /_vercel/* edge routes (Web Analytics / Speed Insights) out of SPA catch-all rewrite
    // Gene - Dec, 31, 2026: also exclude /api/* serverless lead capture routes from SPA catch-all rewrite
    /*
    expect(vercel.rewrites).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          // source: '/((?!_vercel/).*)',
          source: '/((?!api/|_vercel/).*)',
          destination: '/index.html'
        })
      ])
    )
    */
    // Gene - Dec, 31, 2026: route SPA fallbacks to "/" under cleanUrls while preserving /_vercel/* and /api/*
    expect(vercel.rewrites).toEqual([
      { source: '/_vercel/(.*)', destination: '/_vercel/$1' },
      { source: '/api/(.*)', destination: '/api/$1' },
      { source: '/(.*)', destination: '/' }
    ])
    // Gene - Dec, 30, 2026: verify permanent host redirect from travel.genexis.dev to genexistravel.com
    expect(Array.isArray(vercel.redirects)).toBe(true)
    expect(vercel.redirects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          destination: 'https://genexistravel.com/:path*',
          permanent: true,
          has: expect.arrayContaining([
            expect.objectContaining({ type: 'host', value: 'travel.genexis.dev' })
          ])
        })
      ])
    )
  })

  it('includes valid robots.txt and sitemap.xml containing every tour and blog slug', () => {
    expect(existsSync('public/robots.txt')).toBe(true)
    expect(existsSync('public/sitemap.xml')).toBe(true)

    const robots = readFileSync('public/robots.txt', 'utf-8')
    const activeRobots = robots.replace(/^\s*#.*$/gm, '')
    expect(activeRobots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`)
    expect(robots).toContain('OAI-SearchBot')
    expect(robots).toContain('PerplexityBot')
    expect(robots).toContain('llms.txt')
    expect(activeRobots).not.toContain('cebuboholadventure.com')
    expect(activeRobots).not.toContain('travel.genexis.dev')

    const sitemap = readFileSync('public/sitemap.xml', 'utf-8')
    // Gene - Dec, 24, 2026: verify hidden /payment URL is excluded and /maps is included
    const activeSitemap = sitemap.replace(/<!--[\s\S]*?-->/g, '')
    expect(activeSitemap).not.toContain('cebuboholadventure.com')
    expect(activeSitemap).not.toContain('travel.genexis.dev')
    expect(activeSitemap).toContain('https://genexistravel.com/')
    expect(activeSitemap).not.toContain(`${SITE_URL}/payment`)
    expect(activeSitemap).toContain(`${SITE_URL}/maps`)
    for (const hiddenSlug of [
      'oslob-whale-shark-kawasan-canyoneering',
      'mactan-island-hopping-day-tour',
      'simala-shrine-oslob-whale-shark-tumalog-falls',
      'sumilon-bluewater-island-whale-shark-tumalog',
      'oslob-whale-shark-sumilon-kawasan-falls'
    ]) {
      expect(activeSitemap).not.toContain(`/tours/${hiddenSlug}`)
    }
    for (const tour of tourPackages) {
      expect(activeSitemap).toContain(`/tours/${tour.slug}`)
    }
    // Gene - Dec, 25, 2026: verify hidden blog posts are excluded and active posts are included
    for (const hiddenBlogSlug of [
      'afffordable-tour-packages-for-cebu-and-bohol',
      'balay-negrense',
      'cebu-bohol-adventure-know-your-agency-know-their-history',
      'manjuyod-white-sand-bar',
      'top-10-beautiful-places-philippines-guy-nailed'
    ]) {
      expect(activeSitemap).not.toContain(`/blog/${hiddenBlogSlug}`)
    }
    for (const post of blogPosts) {
      expect(activeSitemap).toContain(`/blog/${post.slug}`)
    }
  })
})
