// Gene - Dec, 24, 2026: SEO metadata helper and JSON-LD schema builders for Genexis Travel
import type { TourPackage } from '../data/tours'
import type { BlogPost } from '../data/blog'
// Gene - Dec, 31, 2026: import SeoHubConfig for dedicated island and sub-hub JSON-LD schema
import type { SeoHubConfig } from '../data/seoHubs'
import { siteConfig } from '../data/siteConfig'

export const SITE_URL = siteConfig.siteUrl
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/slider/slide-1-welcome.jpg`

export interface BreadcrumbItem {
  name: string
  path: string
}

export interface SeoOptions {
  title: string
  description: string
  canonicalPath?: string
  image?: string
  // Gene - Dec, 24, 2026: optional alt text for OG and Twitter preview images
  imageAlt?: string
  type?: 'website' | 'article'
  robots?: string
  schema?: Record<string, unknown>
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (!pathOrUrl) return DEFAULT_OG_IMAGE
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${SITE_URL}${normalized}`
}

export function buildCanonicalUrl(path: string): string {
  const cleanPath = (path || '/').split('?')[0].split('#')[0]
  if (!cleanPath || cleanPath === '/') return `${SITE_URL}/`
  const withSlash = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`
  const trimmed = withSlash.length > 1 ? withSlash.replace(/\/+$/, '') : withSlash
  return `${SITE_URL}${trimmed}`
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path)
    }))
  }
}

// Gene - Dec, 30, 2026: build factual tour-specific FAQs for TourDetailView schema and AI search crawlers
export function buildTourFaqs(tour: TourPackage): { question: string; answer: string }[] {
  const allPrices = [
    ...tour.pricingTiers.map(t => t.pricePerPax),
    ...(tour.pricingVariants?.flatMap(v => v.tiers.map(t => t.pricePerPax)) || [])
  ].filter(n => typeof n === 'number' && n > 0)

  const hasPrices = !tour.quoteOnly && allPrices.length > 0
  const lowPrice = hasPrices ? Math.min(...allPrices) : 0
  const highPrice = hasPrices ? Math.max(...allPrices) : 0

  const rateAnswer = hasPrices
    ? `Private group rates for ${tour.title} range from PHP ${lowPrice.toLocaleString()} to PHP ${highPrice.toLocaleString()} per person depending on group size and package option. Larger groups pay less per person.`
    : `${tour.title} is priced by custom private quote based on group size, pickup island, and ferry or road transfer timing.`

  const inclusionsSummary =
    tour.inclusions.length > 0
      ? `Inclusions cover ${tour.inclusions.slice(0, 4).join(', ')}.`
      : 'Full private vehicle and driver coordination are confirmed in your written quote.'

  // Gene - Dec, 30, 2026: collect base tour FAQs before appending optional child/fee/overtime FAQ
  // return [
  const faqs = [
    {
      question: `How much is the ${tour.title} private tour?`,
      answer: rateAnswer
    },
    {
      question: `Is ${tour.title} a private tour and where is pickup?`,
      answer: `Yes, this is a 100% private tour with a dedicated air-conditioned vehicle for your group only. Typical duration is ${tour.duration} with pickup at ${tour.pickupLocation}.`
    },
    {
      question: `What is included in ${tour.title}?`,
      answer: inclusionsSummary
    },
    {
      question: `Do I need a credit card to inquire about ${tour.title}?`,
      answer:
        'No upfront card payment is required to inquire. Genexis Travel checks availability with our regional ground partners and confirms your exact rate and reschedule terms before any 20% deposit.'
    }
  ]

  // Gene - Dec, 30, 2026: surface child pricing, add-on fees, and overtime rules as a 5th tour FAQ when present
  const policyNotes: string[] = []
  if (tour.kidsPricing?.length) {
    policyNotes.push(`Child policy: ${tour.kidsPricing.join('; ')}.`)
  }
  if (tour.addOnFees?.length) {
    policyNotes.push(`Optional fees & add-ons: ${tour.addOnFees.join('; ')}.`)
  }
  if (tour.overtimeNote) {
    policyNotes.push(`Schedule & overtime: ${tour.overtimeNote}`)
  }
  if (policyNotes.length > 0) {
    faqs.push({
      question: `What child rates, add-on fees, or schedule notes apply to ${tour.title}?`,
      answer: policyNotes.join(' ')
    })
  }

  return faqs
}

export function buildTourSchema(tour: TourPackage): Record<string, unknown> {
  const allPrices = [
    ...tour.pricingTiers.map(t => t.pricePerPax),
    ...(tour.pricingVariants?.flatMap(v => v.tiers.map(t => t.pricePerPax)) || [])
  ].filter(n => typeof n === 'number' && n > 0)

  const hasPrices = !tour.quoteOnly && allPrices.length > 0
  const lowPrice = hasPrices ? Math.min(...allPrices) : tour.priceFrom
  const highPrice = hasPrices ? Math.max(...allPrices) : tour.priceFrom
  const url = buildCanonicalUrl(`/tours/${tour.slug}`)
  const imageUrl = toAbsoluteUrl(tour.images.hero)
  const tourFaqs = buildTourFaqs(tour)
  // Gene - Dec, 24, 2026: emit a plain Offer without a zero price for quote-only tours
  const offers = hasPrices
    ? {
        '@type': 'AggregateOffer',
        url,
        priceCurrency: 'PHP',
        lowPrice,
        highPrice,
        offerCount: allPrices.length,
        availability: 'https://schema.org/InStock',
        seller: {
          '@id': `${SITE_URL}/#business`
        }
      }
    : {
        '@type': 'Offer',
        url,
        priceCurrency: 'PHP',
        availability: 'https://schema.org/InStock',
        seller: {
          '@id': `${SITE_URL}/#business`
        }
      }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristTrip',
        name: tour.title,
        description: tour.tagline,
        url,
        image: imageUrl,
        touristType: ['Families', 'Couples', 'Private Groups'],
        provider: {
          '@id': `${SITE_URL}/#business`
        },
        itinerary: {
          '@type': 'ItemList',
          itemListElement: tour.itinerary.map((stop, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${stop.time} - ${stop.activity}`,
            description: stop.notes || stop.activity
          }))
        }
      },
      {
        '@type': 'Product',
        name: tour.title,
        description: tour.tagline,
        image: [imageUrl, ...tour.images.gallery.map(toAbsoluteUrl)],
        sku: tour.code || tour.id,
        brand: {
          '@type': 'Brand',
          name: siteConfig.brandName
        },
        /*
        offers: {
          '@type': 'AggregateOffer',
          url,
          priceCurrency: 'PHP',
          lowPrice,
          highPrice,
          offerCount: allPrices.length || 1,
          availability: 'https://schema.org/InStock',
          seller: {
            '@id': `${SITE_URL}/#business`
          }
        }
        */
        offers
      },
      // Gene - Dec, 30, 2026: attach tour-specific FAQPage schema for rich search snippets and AI citations
      {
        '@type': 'FAQPage',
        mainEntity: tourFaqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Tours', path: '/tours' },
        { name: tour.title, path: `/tours/${tour.slug}` }
      ])
    ]
  }
}

function toIsoDate(rawDate: string): string {
  const parsed = Date.parse(rawDate)
  if (Number.isNaN(parsed)) return rawDate
  const d = new Date(parsed)
  const y = d.getUTCFullYear()
  const m = String(d.getUTCMonth() + 1).padStart(2, '0')
  const day = String(d.getUTCDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function buildBlogPostSchema(post: BlogPost): Record<string, unknown> {
  const url = buildCanonicalUrl(`/blog/${post.slug}`)
  const imageUrl = toAbsoluteUrl(post.image)
  const isoDate = toIsoDate(post.date)
  const wordCount = post.content.trim().split(/\s+/).filter(Boolean).length

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        image: imageUrl,
        datePublished: isoDate,
        dateModified: isoDate,
        articleSection: post.category,
        wordCount,
        author: {
          '@type': 'Organization',
          name: post.author
        },
        publisher: {
          '@id': `${SITE_URL}/#business`
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': url
        }
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: post.title, path: `/blog/${post.slug}` }
      ])
    ]
  }
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Contact & FAQ', path: '/contact' }
      ])
    ]
  }
}

// Gene - Dec, 24, 2026: structured data builders for the tours catalog and interactive map spots
export function buildTourListSchema(tours: TourPackage[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        name: 'Cebu, Bohol, Negros & Siquijor Tour Packages',
        itemListElement: tours.map((tour, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: tour.title,
          url: buildCanonicalUrl(`/tours/${tour.slug}`),
          image: toAbsoluteUrl(tour.images.hero)
        }))
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Rates & Tour Packages', path: '/tours' }
      ])
    ]
  }
}

// Gene - Dec, 31, 2026: build TouristDestination, ItemList, FAQPage, and BreadcrumbList schema for island SEO hubs
export function buildIslandHubSchema(
  hub: SeoHubConfig,
  tours: TourPackage[]
): Record<string, unknown> {
  const hubUrl = buildCanonicalUrl(`/${hub.slug}`)
  const heroUrl = toAbsoluteUrl(hub.heroImage)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristDestination',
        '@id': `${hubUrl}#destination`,
        name: hub.destinationName,
        description: hub.metaDescription,
        url: hubUrl,
        image: heroUrl,
        touristType: ['Families', 'Couples', 'Private Groups', 'Island Hoppers'],
        containedInPlace: {
          '@type': 'Country',
          name: 'Philippines'
        }
      },
      {
        '@type': 'ItemList',
        name: hub.h1,
        url: hubUrl,
        numberOfItems: tours.length,
        itemListElement: tours.map((tour, idx) => {
          const allPrices = [
            ...tour.pricingTiers.map(t => t.pricePerPax),
            ...(tour.pricingVariants?.flatMap(v => v.tiers.map(t => t.pricePerPax)) || [])
          ].filter(n => typeof n === 'number' && n > 0)
          const hasPrices = !tour.quoteOnly && allPrices.length > 0
          const tourUrl = buildCanonicalUrl(`/tours/${tour.slug}`)

          return {
            '@type': 'ListItem',
            position: idx + 1,
            name: tour.title,
            url: tourUrl,
            item: {
              '@type': 'TouristTrip',
              name: tour.title,
              description: tour.tagline,
              url: tourUrl,
              image: toAbsoluteUrl(tour.images.hero),
              provider: { '@id': `${SITE_URL}/#business` },
              ...(hasPrices
                ? {
                    offers: {
                      '@type': 'AggregateOffer',
                      url: tourUrl,
                      priceCurrency: 'PHP',
                      lowPrice: Math.min(...allPrices),
                      highPrice: Math.max(...allPrices),
                      offerCount: allPrices.length,
                      availability: 'https://schema.org/InStock'
                    }
                  }
                : {})
            }
          }
        })
      },
      {
        '@type': 'FAQPage',
        mainEntity: hub.faqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: hub.shortName, path: `/${hub.slug}` }
      ])
    ]
  }
}

export function buildMapSpotsSchema(
  spots: { name: string; location: string; description: string; image: string; coords: [number, number] }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        name: 'Pinned Tourist Spots Across Cebu, Bohol, Negros & Siquijor',
        itemListElement: spots.map((spot, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'TouristAttraction',
            name: spot.name,
            description: spot.description,
            image: toAbsoluteUrl(spot.image),
            address: {
              '@type': 'PostalAddress',
              addressLocality: spot.location,
              addressCountry: 'PH'
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: spot.coords[0],
              longitude: spot.coords[1]
            }
          }
        }))
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Interactive Island Map', path: '/maps' }
      ])
    ]
  }
}

function setMetaTag(selector: string, attrs: Record<string, string>, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v))
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', url)
}

function setPageSchema(schema?: Record<string, unknown>) {
  const existing = document.getElementById('seo-page-schema')
  if (!schema) {
    if (existing) existing.remove()
    return
  }
  let script = existing as HTMLScriptElement | null
  if (!script) {
    script = document.createElement('script')
    script.id = 'seo-page-schema'
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(schema)
}

export function applySeo(options: SeoOptions) {
  if (typeof document === 'undefined') return

  const canonicalUrl = buildCanonicalUrl(options.canonicalPath || window.location.pathname)
  const imageUrl = toAbsoluteUrl(options.image || DEFAULT_OG_IMAGE)
  const ogType = options.type || 'website'
  const robots = options.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

  document.title = options.title
  setMetaTag('meta[name="description"]', { name: 'description' }, options.description)
  setMetaTag('meta[name="robots"]', { name: 'robots' }, robots)
  setCanonical(canonicalUrl)

  setMetaTag('meta[property="og:type"]', { property: 'og:type' }, ogType)
  setMetaTag('meta[property="og:site_name"]', { property: 'og:site_name' }, siteConfig.brandName)
  setMetaTag('meta[property="og:locale"]', { property: 'og:locale' }, 'en_PH')
  setMetaTag('meta[property="og:title"]', { property: 'og:title' }, options.title)
  setMetaTag('meta[property="og:description"]', { property: 'og:description' }, options.description)
  setMetaTag('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl)
  setMetaTag('meta[property="og:image"]', { property: 'og:image' }, imageUrl)
  const imageAlt = options.imageAlt || options.title
  setMetaTag('meta[property="og:image:alt"]', { property: 'og:image:alt' }, imageAlt)

  setMetaTag('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image')
  // Gene - Dec, 24, 2026: omit partner twitter:site handle
  // setMetaTag('meta[name="twitter:site"]', { name: 'twitter:site' }, siteConfig.social.twitterHandle)
  setMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, options.title)
  setMetaTag('meta[name="twitter:description"]', { name: 'twitter:description' }, options.description)
  setMetaTag('meta[name="twitter:image"]', { name: 'twitter:image' }, imageUrl)
  setMetaTag('meta[name="twitter:image:alt"]', { name: 'twitter:image:alt' }, imageAlt)

  setPageSchema(options.schema)
}
