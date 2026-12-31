// Gene - Dec, 24, 2026: write per-route static HTML snapshots in dist/ for crawlers and social cards
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'esbuild'

const cwd = process.cwd()
const distDir = join(cwd, 'dist')
// Gene - Dec, 24, 2026: strip HTML comments from the dist template so replacements only hit active head tags
const template = readFileSync(join(distDir, 'index.html'), 'utf-8')
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/\n\s*\n/g, '\n')

const bundled = await build({
  stdin: {
    contents: `
      export { tourPackages } from './src/data/tours.ts'
      export { blogPosts } from './src/data/blog.ts'
      export { contactFaqs } from './src/data/faqs.ts'
      export { mapSpots, mapAirports, mapHotels, mapPorts } from './src/data/mapSpots.ts'
      export { siteConfig } from './src/data/siteConfig.ts'
      export { seoHubs, getToursForSeoHub } from './src/data/seoHubs.ts'
      export {
        SITE_URL,
        buildCanonicalUrl,
        toAbsoluteUrl,
        buildBreadcrumbSchema,
        buildTourFaqs,
        buildTourSchema,
        buildTourListSchema,
        buildIslandHubSchema,
        buildBlogPostSchema,
        buildFaqSchema,
        buildMapSpotsSchema
      } from './src/composables/useSeo.ts'
    `,
    resolveDir: cwd,
    loader: 'ts'
  },
  bundle: true,
  format: 'esm',
  platform: 'node',
  write: false,
  define: {
    'import.meta.env': JSON.stringify({
      VITE_SITE_URL: process.env.VITE_SITE_URL || '',
      VITE_GOOGLE_BUSINESS_URL: process.env.VITE_GOOGLE_BUSINESS_URL || '',
      VITE_GOOGLE_REVIEWS_URL: process.env.VITE_GOOGLE_REVIEWS_URL || '',
      VITE_MESSENGER_URL: process.env.VITE_MESSENGER_URL || ''
    })
  }
})

const dataUrl = `data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`
const mod = await import(dataUrl)

const {
  tourPackages,
  blogPosts,
  contactFaqs,
  mapSpots,
  mapAirports,
  mapHotels,
  mapPorts,
  siteConfig,
  seoHubs,
  getToursForSeoHub,
  SITE_URL,
  buildCanonicalUrl,
  toAbsoluteUrl,
  buildBreadcrumbSchema,
  buildTourFaqs,
  buildTourSchema,
  buildTourListSchema,
  buildIslandHubSchema,
  buildBlogPostSchema,
  buildFaqSchema,
  buildMapSpotsSchema
} = mod

// Gene - Dec, 31, 2026: load compiled Vue 3 SSR bundle to render real markup inside #app
const ssrEntryPath = join(cwd, 'dist-ssr', 'entry-server.js')
let renderRoute = null
if (existsSync(ssrEntryPath)) {
  const ssrMod = await import(pathToFileURL(ssrEntryPath).href)
  renderRoute = ssrMod.renderRoute
}

// Gene - Dec, 30, 2026: inject optional Google/Bing verification meta tags and Google Business Profile sameAs at build time
const googleVerification = (process.env.VITE_GOOGLE_SITE_VERIFICATION || '').trim()
const bingVerification = (process.env.VITE_BING_SITE_VERIFICATION || '').trim()
const googleBusinessUrl = (process.env.VITE_GOOGLE_BUSINESS_URL || '').trim()

function injectVerificationAndProfile(html) {
  let next = html
  if (googleVerification) {
    next = replaceMeta(next, 'name', 'google-site-verification', googleVerification)
  }
  if (bingVerification) {
    next = replaceMeta(next, 'name', 'msvalidate.01', bingVerification)
  }
  if (/^https?:\/\//i.test(googleBusinessUrl)) {
    next = next.replace(
      '"sameAs": ["https://genexis.dev/"]',
      `"sameAs": ${JSON.stringify(['https://genexis.dev/', googleBusinessUrl])}`
    )
  }
  return next
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function replaceMeta(html, attrName, attrVal, content) {
  const escaped = escapeHtml(content)
  const re = new RegExp(`<meta\\s+${attrName}="${escapeRegExp(attrVal)}"\\s+content="[^"]*"\\s*/?>`, 'i')
  const tag = `<meta ${attrName}="${attrVal}" content="${escaped}" />`
  if (re.test(html)) return html.replace(re, tag)
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function renderPage({
  title,
  description,
  canonicalPath,
  image,
  imageAlt,
  ogType = 'website',
  robots,
  schema,
  appHtml,
  noscriptHtml
}) {
  const canonicalUrl = buildCanonicalUrl(canonicalPath)
  const absImage = toAbsoluteUrl(image || '/images/slider/slide-1-welcome.jpg')
  const alt = imageAlt || title

  // Gene - Dec, 30, 2026: rewrite either default domain when VITE_SITE_URL overrides the site origin
  // let html = injectVerificationAndProfile(template.replace(/https:\/\/travel\.genexis\.dev/g, SITE_URL))
  let html = injectVerificationAndProfile(
    template.replace(/https:\/\/(?:genexistravel\.com|travel\.genexis\.dev)/g, SITE_URL)
  )
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
  html = replaceMeta(html, 'name', 'description', description)
  // Gene - Dec, 31, 2026: allow per-page robots meta overrides such as noindex on /admin
  if (robots) {
    html = replaceMeta(html, 'name', 'robots', robots)
  }
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  )
  html = replaceMeta(html, 'property', 'og:type', ogType)
  html = replaceMeta(html, 'property', 'og:title', title)
  html = replaceMeta(html, 'property', 'og:description', description)
  html = replaceMeta(html, 'property', 'og:url', canonicalUrl)
  html = replaceMeta(html, 'property', 'og:image', absImage)
  html = replaceMeta(html, 'property', 'og:image:alt', alt)
  if (image && image !== '/images/slider/slide-1-welcome.jpg') {
    html = html.replace(/\s*<meta\s+property="og:image:(?:width|height)"\s+content="[^"]*"\s*\/?>/gi, '')
  }
  html = replaceMeta(html, 'name', 'twitter:title', title)
  html = replaceMeta(html, 'name', 'twitter:description', description)
  html = replaceMeta(html, 'name', 'twitter:image', absImage)
  html = replaceMeta(html, 'name', 'twitter:image:alt', alt)

  if (schema) {
    const jsonLd = JSON.stringify(schema).replace(/</g, '\\u003c')
    html = html.replace(
      '</head>',
      `    <script type="application/ld+json" id="seo-page-schema">${jsonLd}</script>\n  </head>`
    )
  }

  // Gene - Dec, 31, 2026: inject full Vue 3 SSR HTML directly into #app; fall back to noscript only when SSR bundle is absent
  /*
  if (noscriptHtml) {
    html = html.replace(
      '<div id="app"></div>',
      `<div id="app"></div>\n    <noscript>${noscriptHtml}</noscript>`
    )
  }
  */
  if (appHtml) {
    html = html.replace(
      '<div id="app"></div>',
      `<div id="app" data-ssr-path="${escapeHtml(canonicalPath || '/')}">${appHtml}</div>`
    )
  } else if (noscriptHtml) {
    html = html.replace(
      '<div id="app"></div>',
      `<div id="app"></div>\n    <noscript>${noscriptHtml}</noscript>`
    )
  }

  return html
}

function writeRoute(routePath, html) {
  const clean = routePath.replace(/^\/+|\/+$/g, '')
  if (!clean) {
    writeFileSync(join(distDir, 'index.html'), html, 'utf-8')
    return
  }
  const outFile = join(distDir, clean, 'index.html')
  mkdirSync(dirname(outFile), { recursive: true })
  writeFileSync(outFile, html, 'utf-8')
  // Gene - Dec, 31, 2026: also write flat <route>.html for cleanUrls + trailingSlash:false hosts and vite preview
  const flatFile = `${join(distDir, clean)}.html`
  mkdirSync(dirname(flatFile), { recursive: true })
  writeFileSync(flatFile, html, 'utf-8')
}

let count = 0

// Gene - Dec, 24, 2026: rewrite default origin so VITE_SITE_URL updates homepage canonicals and JSON-LD too
// Gene - Dec, 30, 2026: enrich homepage crawler fallback and rewrite either default domain to SITE_URL
// const baseTemplate = injectVerificationAndProfile(template.replace(/https:\/\/travel\.genexis\.dev/g, SITE_URL))
const baseTemplate = injectVerificationAndProfile(
  template.replace(/https:\/\/(?:genexistravel\.com|travel\.genexis\.dev)/g, SITE_URL)
)
// Gene - Dec, 30, 2026: include all 2026 guides dynamically in homepage fallback, llms.txt, and llms-full.txt
const currentYearGuides = blogPosts.filter(p => /2026/.test(p.date))
const featuredGuidesForIndex = currentYearGuides.length > 0 ? currentYearGuides : blogPosts.slice(0, 10)

const homeNoscript = `<main><h1>${escapeHtml(siteConfig.brandName)}</h1><p>Private day tours and multi-day packages across Cebu, Bohol, Negros (Dumaguete &amp; Sipalay), and Siquijor coordinated with trusted local ground partners.</p><nav><a href="/tours">Rates &amp; Tour Packages</a> | <a href="/maps">Interactive Island Map</a> | <a href="/customize-itinerary">Customize Itinerary</a> | <a href="/destinations">Destinations</a> | <a href="/blog">Blog</a> | <a href="/about">About Us</a> | <a href="/contact">Contact</a></nav><h2>Active Private Tour Packages</h2><ul>${tourPackages
  .map(t => `<li><a href="/tours/${escapeHtml(t.slug)}">${escapeHtml(t.title)}</a> - ${escapeHtml(t.duration)} (${t.quoteOnly || t.priceFrom <= 0 ? 'Custom Private Quote' : `From PHP ${t.priceFrom.toLocaleString()}/pax`})</li>`)
  .join('')}</ul><h2>2026 Visayas Travel Guides</h2><ul>${featuredGuidesForIndex
  .map(p => `<li><a href="/blog/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a></li>`)
  .join('')}</ul></main>`
// Gene - Dec, 31, 2026: render real Vue SSR HTML into dist/index.html with data-ssr-path="/"
const homeAppHtml = renderRoute ? await renderRoute('/') : ''
writeRoute(
  '/',
  homeAppHtml
    ? baseTemplate.replace('<div id="app"></div>', `<div id="app" data-ssr-path="/">${homeAppHtml}</div>`)
    : baseTemplate.replace('<div id="app"></div>', `<div id="app"></div>\n    <noscript>${homeNoscript}</noscript>`)
)
count++

const staticPages = [
  {
    path: '/tours',
    title: `Rates & Tour Packages (2026) | ${siteConfig.brandName}`,
    description:
      `Browse ${tourPackages.length} private Cebu, Bohol, Negros, and Siquijor tour packages from 1 day to 4D3N with updated 2026 per-person group rates and custom island quotes.`,
    schema: buildTourListSchema(tourPackages),
    noscriptHtml: `<main><h1>Cebu, Bohol, Negros &amp; Siquijor Tour Packages</h1><ul>${tourPackages
      .map(t => `<li><a href="/tours/${escapeHtml(t.slug)}">${escapeHtml(t.title)}</a></li>`)
      .join('')}</ul></main>`
  },
  {
    path: '/customize-itinerary',
    title: `Customize Itinerary | ${siteConfig.brandName}`,
    description:
      'Build a custom private tour across Cebu, Bohol, Negros, and Siquijor. Send your dates, group size, and desired stops for a tailored quote.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Customize Itinerary', path: '/customize-itinerary' }
        ])
      ]
    },
    noscriptHtml:
      '<main><h1>Design Your Own Tour Itinerary</h1><p>Pick destinations across Cebu, Bohol, Negros (Dumaguete &amp; Sipalay), and Siquijor for a custom private tour quote.</p></main>'
  },
  {
    path: '/destinations',
    title: `Travel Helps & Popular Destinations | ${siteConfig.brandName}`,
    description:
      'Explore top destinations across Cebu, Bohol, Negros, and Siquijor including Paliton Beach, Cambugahay Falls, Oslob, Kawasan, and Chocolate Hills.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Travel Helps & Destinations', path: '/destinations' }
        ])
      ]
    },
    noscriptHtml:
      '<main><h1>Popular Destinations &amp; Travel Helps</h1><p>Regional travel guides, ferry tips, and photo highlights across Cebu, Bohol, Negros, and Siquijor.</p></main>'
  },
  {
    path: '/maps',
    title: `Interactive Island Map | ${siteConfig.brandName}`,
    // Gene - Dec, 24, 2026: include seaports and RoRo terminals in static /maps snapshot
    description:
      `Explore 24 pinned spots, 4 arrival airports, ${mapPorts.length} seaports and RoRo terminals, and ${mapHotels.length} well-known hotels connecting Cebu, Bohol, Negros, and Siquijor.`,
    schema: buildMapSpotsSchema(mapSpots),
    noscriptHtml: `<main><h1>Interactive Island Map</h1><p>24 pinned spots, 4 arrival airports (CEB, TAG, DGT, BCD), ${mapPorts.length} seaports and RoRo terminals, and ${mapHotels.length} well-known hotels connecting Cebu, Bohol, Negros (Dumaguete &amp; Sipalay), and Siquijor.</p><ul>${mapSpots
      .map(s => `<li>${escapeHtml(s.name)} (${escapeHtml(s.location)})</li>`)
      .join('')}</ul><h2>Seaports &amp; RoRo Gateways</h2><ul>${mapPorts
      .map(p => `<li>${escapeHtml(p.name)} (${escapeHtml(p.municipality)})</li>`)
      .join('')}</ul><h2>Well-Known Hotels &amp; Resorts</h2><ul>${mapHotels
      .map(h => `<li>${escapeHtml(h.name)} (${escapeHtml(h.area)})</li>`)
      .join('')}</ul></main>`
  },
  {
    path: '/about',
    title: `About Us & Partners | ${siteConfig.brandName}`,
    // Gene - Dec, 30, 2026: list exclusive partners Cebu Bohol Adventure and E.S. Happy Tours
    description:
      'Genexis Travel is run independently by Gene and Bry, coordinating private Visayas tours exclusively with Cebu Bohol Adventure and DOT-accredited E.S. Happy Tours and Transport Services.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About Us & Partners', path: '/about' }
        ])
      ]
    },
    noscriptHtml: `<main><h1>About ${escapeHtml(siteConfig.brandName)}</h1><p>Run independently by Gene and Bry, partnering exclusively with Cebu Bohol Adventure and DOT-accredited E.S. Happy Tours and Transport Services across Cebu, Bohol, Negros, and Siquijor.</p></main>`
  },
  {
    path: '/contact',
    title: `Contact, Bookings & FAQ | ${siteConfig.brandName}`,
    description:
      `Call, message on WhatsApp, or email ${siteConfig.brandName} for private tours in Cebu, Bohol, Negros (Dumaguete & Sipalay), and Siquijor.`,
    // Gene - Dec, 30, 2026: emit full FAQPage JSON-LD and Q&A list directly in static /contact HTML
    schema: buildFaqSchema(contactFaqs),
    noscriptHtml: `<main><h1>Contact, Bookings &amp; Frequently Asked Questions</h1><p>Reach ${escapeHtml(siteConfig.brandName)} for private tour quotes, pickup timing, and custom itineraries across Cebu, Bohol, Negros, and Siquijor.</p><dl>${contactFaqs
      .map(f => `<dt>${escapeHtml(f.question)}</dt><dd>${escapeHtml(f.answer)}</dd>`)
      .join('')}</dl></main>`
  },
  {
    path: '/blog',
    title: `Blog, News & Guests Corner | ${siteConfig.brandName}`,
    description:
      'Travel stories, guides, and tips for Cebu, Bohol, Negros, and Siquijor including Oslob whale sharks, Sumilon Island, Dumaguete, Sipalay, and Simala Shrine.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' }
        ])
      ]
    },
    noscriptHtml: `<main><h1>Blog, News &amp; Guests Corner</h1><ul>${blogPosts
      .map(p => `<li><a href="/blog/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a></li>`)
      .join('')}</ul></main>`
  }
]

for (const page of staticPages) {
  const appHtml = renderRoute ? await renderRoute(page.path) : ''
  writeRoute(
    page.path,
    renderPage({
      title: page.title,
      description: page.description,
      canonicalPath: page.path,
      schema: page.schema,
      appHtml,
      noscriptHtml: page.noscriptHtml
    })
  )
  count++
}

// Gene - Dec, 31, 2026: prerender all 10 dedicated island and sub-hub SEO pillar landing pages
for (const hub of seoHubs) {
  const hubPath = `/${hub.slug}`
  const matched = getToursForSeoHub(hub, tourPackages)
  const appHtml = renderRoute ? await renderRoute(hubPath) : ''
  writeRoute(
    hubPath,
    renderPage({
      title: hub.metaTitle,
      description: hub.metaDescription,
      canonicalPath: hubPath,
      image: hub.heroImage,
      imageAlt: hub.heroImageAlt,
      schema: buildIslandHubSchema(hub, matched),
      appHtml,
      noscriptHtml: `<main><h1>${escapeHtml(hub.h1)}</h1><p>${escapeHtml(hub.introSummary)}</p></main>`
    })
  )
  count++
}

// Gene - Dec, 30, 2026: render full itinerary, pricing tiers, inclusions, exclusions, and FAQs for static/AI crawlers
for (const tour of tourPackages) {
  const rateSummary =
    tour.quoteOnly || tour.priceFrom <= 0
      ? 'Custom private rate based on group size and pickup island.'
      : `Starting from PHP ${tour.priceFrom.toLocaleString()}/pax.`
  const path = `/tours/${tour.slug}`
  // Gene - Dec, 30, 2026: render all pricing variants, child rates, add-on fees, and overtime notes in static HTML
  // const pricingHtml =
  //   !tour.quoteOnly && tour.pricingTiers.length > 0
  //     ? `<h2>Group Rates (PHP per person)</h2><ul>${tour.pricingTiers
  //         .map(t => `<li>${escapeHtml(t.pax)}: PHP ${t.pricePerPax.toLocaleString()}/pax</li>`)
  //         .join('')}</ul>`
  //     : `<p>${escapeHtml(tour.rateNote || rateSummary)}</p>`
  const pricingHtml = !tour.quoteOnly && tour.pricingVariants?.length
    ? tour.pricingVariants
        .map(
          v =>
            `<h2>${escapeHtml(v.label)} (PHP per person)</h2><ul>${v.tiers
              .map(t => `<li>${escapeHtml(t.pax)}: PHP ${t.pricePerPax.toLocaleString()}/pax</li>`)
              .join('')}</ul>`
        )
        .join('')
    : !tour.quoteOnly && tour.pricingTiers.length > 0
      ? `<h2>Group Rates (PHP per person)</h2><ul>${tour.pricingTiers
          .map(t => `<li>${escapeHtml(t.pax)}: PHP ${t.pricePerPax.toLocaleString()}/pax</li>`)
          .join('')}</ul>`
      : `<p>${escapeHtml(tour.rateNote || rateSummary)}</p>`
  const notesItems = [
    ...(tour.kidsPricing || []),
    ...(tour.addOnFees || []),
    ...(tour.overtimeNote ? [tour.overtimeNote] : [])
  ]
  const notesHtml =
    notesItems.length > 0
      ? `<h2>Child Rates, Add-On Fees &amp; Notes</h2><ul>${notesItems
          .map(n => `<li>${escapeHtml(n)}</li>`)
          .join('')}</ul>`
      : ''
  const itineraryHtml = `<h2>Itinerary</h2><ol>${tour.itinerary
    .map(stop => `<li><strong>${escapeHtml(stop.time)}</strong> - ${escapeHtml(stop.activity)}${stop.notes ? ` (${escapeHtml(stop.notes)})` : ''}</li>`)
    .join('')}</ol>`
  const inclusionsHtml = `<h2>Inclusions</h2><ul>${tour.inclusions
    .map(inc => `<li>${escapeHtml(inc)}</li>`)
    .join('')}</ul>`
  const exclusionsHtml =
    tour.exclusions.length > 0
      ? `<h2>Exclusions</h2><ul>${tour.exclusions.map(exc => `<li>${escapeHtml(exc)}</li>`).join('')}</ul>`
      : ''
  const faqsHtml = `<h2>Frequently Asked Questions</h2><dl>${buildTourFaqs(tour)
    .map(f => `<dt>${escapeHtml(f.question)}</dt><dd>${escapeHtml(f.answer)}</dd>`)
    .join('')}</dl>`

  const tourAppHtml = renderRoute ? await renderRoute(path) : ''
  writeRoute(
    path,
    renderPage({
      title: `${tour.title} | ${siteConfig.brandName}`,
      description: `${tour.tagline} ${rateSummary}`,
      canonicalPath: path,
      image: tour.images.hero,
      imageAlt: tour.title,
      schema: buildTourSchema(tour),
      appHtml: tourAppHtml,
      // noscriptHtml: `<main>...${exclusionsHtml}${faqsHtml}...</main>`
      noscriptHtml: `<main><h1>${escapeHtml(tour.title)}</h1><p>${escapeHtml(tour.tagline)}</p><p><strong>Duration:</strong> ${escapeHtml(tour.duration)} | <strong>Pickup:</strong> ${escapeHtml(tour.pickupLocation)} | <strong>Code:</strong> ${escapeHtml(tour.code || tour.id)}</p>${pricingHtml}<h2>Highlights</h2><ul>${tour.highlights
        .map(h => `<li>${escapeHtml(h)}</li>`)
        .join('')}</ul>${itineraryHtml}${inclusionsHtml}${exclusionsHtml}${notesHtml}${faqsHtml}<p><a href="/tours">Browse all tour packages</a> | <a href="/customize-itinerary">Customize Itinerary</a></p></main>`
    })
  )
  count++
}

// Gene - Dec, 30, 2026: include full article paragraphs in static blog snapshots for search and AI indexing
for (const post of blogPosts) {
  const path = `/blog/${post.slug}`
  const bodyHtml = post.content
    .split(/\n\n+/)
    .map(para => `<p>${escapeHtml(para.trim())}</p>`)
    .join('')
  const relatedHtml = post.relatedTourSlug
    ? `<p><a href="/tours/${escapeHtml(post.relatedTourSlug)}">${escapeHtml(post.relatedTourLabel || 'View Related Tour Package')}</a></p>`
    : ''
  const blogAppHtml = renderRoute ? await renderRoute(path) : ''
  writeRoute(
    path,
    renderPage({
      title: `${post.title} | ${siteConfig.brandName}`,
      description: post.excerpt,
      canonicalPath: path,
      image: post.image,
      imageAlt: post.title,
      ogType: 'article',
      schema: buildBlogPostSchema(post),
      appHtml: blogAppHtml,
      noscriptHtml: `<article><h1>${escapeHtml(post.title)}</h1><p>${escapeHtml(post.category)} | ${escapeHtml(post.date)} | ${escapeHtml(post.readTime)}</p>${bodyHtml}${relatedHtml}<p><a href="/blog">Back to all articles</a></p></article>`
    })
  )
  count++
}

// Gene - Dec, 31, 2026: write a clean noindex SPA shell for /admin so direct loads do not 404 or flash homepage HTML
writeRoute(
  '/admin',
  renderPage({
    title: `Partner Dispatch & Commission Portal | ${siteConfig.brandName}`,
    description: 'Internal partner booking referral and commission ledger for Genexis Travel.',
    canonicalPath: '/admin',
    robots: 'noindex, nofollow'
  })
)

console.log(`prerender-seo: generated ${count} HTML route files in dist/`)

// Gene - Dec, 24, 2026: write dist/robots.txt and dist/sitemap.xml from active SITE_URL and routes
// Gene - Dec, 30, 2026: update lastmod and welcome search + AI discovery bots alongside llms.txt
// const lastmod = '2026-12-25'
// const lastmod = '2026-12-30'
const lastmod = '2026-12-31'
const sitemapEntries = [
  { loc: '/', changefreq: 'weekly', priority: '1.0' },
  { loc: '/tours', changefreq: 'weekly', priority: '0.9' },
  // Gene - Dec, 31, 2026: list all 10 dedicated island and sub-hub SEO pillar URLs at 0.95 priority
  ...seoHubs.map(h => ({ loc: `/${h.slug}`, changefreq: 'weekly', priority: '0.95' })),
  { loc: '/customize-itinerary', changefreq: 'monthly', priority: '0.9' },
  { loc: '/destinations', changefreq: 'monthly', priority: '0.8' },
  { loc: '/maps', changefreq: 'monthly', priority: '0.9' },
  { loc: '/about', changefreq: 'monthly', priority: '0.8' },
  { loc: '/contact', changefreq: 'monthly', priority: '0.8' },
  { loc: '/blog', changefreq: 'weekly', priority: '0.8' },
  ...tourPackages.map(t => ({ loc: `/tours/${t.slug}`, changefreq: 'weekly', priority: '0.8' })),
  ...blogPosts.map(p => ({ loc: `/blog/${p.slug}`, changefreq: 'monthly', priority: '0.7' }))
]
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries
  .map(
    e =>
      `  <url><loc>${escapeHtml(buildCanonicalUrl(e.loc))}</loc><lastmod>${lastmod}</lastmod><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`
  )
  .join('\n')}\n</urlset>\n`
writeFileSync(join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8')
// Gene - Dec, 31, 2026: keep public/sitemap.xml synced when building against default production domain
if (SITE_URL === 'https://genexistravel.com') {
  writeFileSync(join(cwd, 'public', 'sitemap.xml'), sitemapXml, 'utf-8')
}

const robotsTxt = [
  'User-agent: *',
  'Allow: /',
  '',
  'User-agent: OAI-SearchBot',
  'Allow: /',
  '',
  'User-agent: ChatGPT-User',
  'Allow: /',
  '',
  'User-agent: PerplexityBot',
  'Allow: /',
  '',
  'User-agent: ClaudeBot',
  'Allow: /',
  '',
  `Sitemap: ${SITE_URL}/sitemap.xml`,
  `# AI directory: ${SITE_URL}/llms.txt`,
  ''
].join('\n')
writeFileSync(join(distDir, 'robots.txt'), robotsTxt, 'utf-8')

// Gene - Dec, 30, 2026: generate llms.txt and llms-full.txt so AI travel planners can read live routes, rates, and FAQs
const llmsTxt = [
  `# ${siteConfig.brandName}`,
  '',
  '> Independent private-tour coordinator for Cebu, Bohol, Negros (Dumaguete & Sipalay), and Siquijor in the Philippines. All tours use private air-conditioned vehicles operated with vetted regional ground partners. No credit card required to inquire; dates and final rates are confirmed before any 20% deposit.',
  '',
  `Website: ${SITE_URL}/`,
  `Full structured catalog: ${SITE_URL}/llms-full.txt`,
  `Operating Hours: ${siteConfig.operatingHours}`,
  '',
  '## Core Pages',
  `- [All Private Tour Packages & 2026 Rates](${SITE_URL}/tours): ${tourPackages.length} active private day trips and 2D1N to 4D3N multi-island combos.`,
  `- [Trip Studio & Custom Itinerary Builder](${SITE_URL}/customize-itinerary): Day-by-day planner with ferry detection, vehicle sizing, and live multi-currency estimates.`,
  `- [Interactive 4-Island Map](${SITE_URL}/maps): ${mapSpots.length} pinned tourist spots, ${mapAirports.length} airports (CEB, TAG, DGT, BCD), ${mapPorts.length} seaports/RoRo terminals, and ${mapHotels.length} hotels.`,
  `- [Popular Destinations & Seasons Guide](${SITE_URL}/destinations): Regional overviews and Visayas weather timing.`,
  `- [Travel Guides & Planning Blog](${SITE_URL}/blog): Practical ferry schedules, CEB airport transfer times, and private group budgets.`,
  `- [About & Regional Partners](${SITE_URL}/about): Coordinator details and vetted local ground operators.`,
  `- [Contact & Booking FAQs](${SITE_URL}/contact): Direct inquiry form, WhatsApp/phone/email coordination, and policies.`,
  '',
  '## Dedicated Island & Sub-Hub Tour Pages',
  ...seoHubs.map(h => `- [${h.shortName}](${SITE_URL}/${h.slug}): ${h.metaDescription}`),
  '',
  '## Active Private Tour Packages (PHP per person)',
  ...tourPackages.map(t => {
    const rate =
      t.quoteOnly || t.priceFrom <= 0
        ? 'Custom private quote'
        : `From PHP ${t.priceFrom.toLocaleString()}/pax`
    return `- [${t.code ? `${t.code}: ` : ''}${t.title}](${SITE_URL}/tours/${t.slug}) (${t.duration}, ${rate}): ${t.tagline}`
  }),
  '',
  '## 2026 Travel & Planning Guides',
  ...featuredGuidesForIndex.map(p => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`),
  ''
].join('\n')
writeFileSync(join(distDir, 'llms.txt'), llmsTxt, 'utf-8')

const llmsFullTxt = [
  `# ${siteConfig.brandName} - Complete Visayas Private Tour Reference`,
  '',
  `Canonical URL: ${SITE_URL}/`,
  `Updated: ${lastmod}`,
  'Coverage: Cebu, Bohol, Negros (Dumaguete, Valencia, Apo Island, Sipalay), and Siquijor.',
  // Gene - Dec, 30, 2026: name exclusive Cebu & Visayas ground partners in llms-full.txt (no outbound URLs)
  // 'Model: 100% private vehicles (Sedan, SUV/Innova, Toyota Hi-Ace Van, Coaster) coordinated through Genexis Travel with DOT-accredited regional transport and local ground partners.',
  'Model: 100% private vehicles (Toyota Innova / SUV for up to 6 guests, Toyota Hi-Ace Van for 7-12 guests, Coaster for larger groups) coordinated through Genexis Travel exclusively with Cebu Bohol Adventure (Ely & Rose) and DOT-accredited E.S. Happy Tours and Transport Services.',
  'Booking Flow: Free inquiry via website form, WhatsApp, phone, or email -> Genexis Travel verifies date, vehicle, and final rate -> 20% deposit only after confirmation -> Balance payable on tour day.',
  '',
  '## Airports & Seaports Covered',
  ...mapAirports.map(a => `- ${a.iata} (${a.name}, ${a.city}): ${a.pickupNote}`),
  ...mapPorts.map(p => `- ${p.name} (${p.municipality}): ${p.summary}`),
  '',
  '## Full Tour Catalog & Live Group Pricing',
  ...tourPackages.flatMap(t => {
    const lines = [
      `### ${t.code ? `${t.code} - ` : ''}${t.title}`,
      `URL: ${SITE_URL}/tours/${t.slug}`,
      `Category: ${t.category} | Duration: ${t.duration} | Pickup: ${t.pickupLocation}`,
      `Summary: ${t.tagline}`
    ]
    // if (!t.quoteOnly && t.pricingTiers.length > 0) { ... }
    if (!t.quoteOnly && t.pricingVariants?.length) {
      // Gene - Dec, 30, 2026: include every live pricing variant, child policy, add-on, and overtime note in llms-full.txt
      for (const variant of t.pricingVariants) {
        lines.push(
          `Rates - ${variant.label} (PHP/pax): ${variant.tiers
            .map(tier => `${tier.pax}: PHP ${tier.pricePerPax.toLocaleString()}`)
            .join(' | ')}`
        )
      }
    } else if (!t.quoteOnly && t.pricingTiers.length > 0) {
      lines.push(`Rates (PHP/pax): ${t.pricingTiers.map(tier => `${tier.pax}: PHP ${tier.pricePerPax.toLocaleString()}`).join(' | ')}`)
    } else {
      lines.push(`Rates: ${t.rateNote || 'Custom private quote based on group size and island pickup.'}`)
    }
    lines.push(`Highlights: ${t.highlights.join('; ')}`)
    lines.push(`Inclusions: ${t.inclusions.join('; ')}`)
    if (t.exclusions.length > 0) {
      lines.push(`Exclusions: ${t.exclusions.join('; ')}`)
    }
    if (t.kidsPricing?.length) {
      lines.push(`Child Policy: ${t.kidsPricing.join('; ')}`)
    }
    if (t.addOnFees?.length) {
      lines.push(`Add-On Fees: ${t.addOnFees.join('; ')}`)
    }
    if (t.overtimeNote) {
      lines.push(`Overtime / Schedule: ${t.overtimeNote}`)
    }
    lines.push('')
    return lines
  }),
  '## Frequently Asked Questions',
  ...contactFaqs.flatMap(f => [`Q: ${f.question}`, `A: ${f.answer}`, '']),
  '## 2026 Practical Route Guides',
  ...featuredGuidesForIndex.flatMap(p => [
    `### ${p.title}`,
    `URL: ${SITE_URL}/blog/${p.slug}`,
    p.excerpt,
    ''
  ])
].join('\n')
writeFileSync(join(distDir, 'llms-full.txt'), llmsFullTxt, 'utf-8')

console.log(
  `prerender-seo: generated dist/sitemap.xml (${sitemapEntries.length} URLs), dist/robots.txt, dist/llms.txt, and dist/llms-full.txt`
)
