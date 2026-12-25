// Gene - Dec, 24, 2026: write per-route static HTML snapshots in dist/ for crawlers and social cards
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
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
      export { mapSpots, mapHotels, mapPorts } from './src/data/mapSpots.ts'
      export { siteConfig } from './src/data/siteConfig.ts'
      export {
        SITE_URL,
        buildCanonicalUrl,
        toAbsoluteUrl,
        buildBreadcrumbSchema,
        buildTourSchema,
        buildTourListSchema,
        buildBlogPostSchema,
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
      VITE_SITE_URL: process.env.VITE_SITE_URL || ''
    })
  }
})

const dataUrl = `data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`
const mod = await import(dataUrl)

const {
  tourPackages,
  blogPosts,
  mapSpots,
  mapHotels,
  mapPorts,
  siteConfig,
  SITE_URL,
  buildCanonicalUrl,
  toAbsoluteUrl,
  buildBreadcrumbSchema,
  buildTourSchema,
  buildTourListSchema,
  buildBlogPostSchema,
  buildMapSpotsSchema
} = mod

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
  schema,
  noscriptHtml
}) {
  const canonicalUrl = buildCanonicalUrl(canonicalPath)
  const absImage = toAbsoluteUrl(image || '/images/slider/slide-1-welcome.jpg')
  const alt = imageAlt || title

  let html = template.replace(/https:\/\/travel\.genexis\.dev/g, SITE_URL)
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
  html = replaceMeta(html, 'name', 'description', description)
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

  if (noscriptHtml) {
    html = html.replace(
      '<div id="app"></div>',
      `<div id="app"></div>\n    <noscript>${noscriptHtml}</noscript>`
    )
  }

  return html
}

function writeRoute(routePath, html) {
  const clean = routePath.replace(/^\/+|\/+$/g, '')
  const outFile = clean ? join(distDir, clean, 'index.html') : join(distDir, 'index.html')
  mkdirSync(dirname(outFile), { recursive: true })
  writeFileSync(outFile, html, 'utf-8')
}

let count = 0

// Gene - Dec, 24, 2026: rewrite default origin so VITE_SITE_URL updates homepage canonicals and JSON-LD too
const baseTemplate = template.replace(/https:\/\/travel\.genexis\.dev/g, SITE_URL)
// Gene - Dec, 25, 2026: reflect independent Genexis Travel coordinator role with local partners
const homeNoscript = `<main><h1>${escapeHtml(siteConfig.brandName)}</h1><p>Private day tours and multi-day packages across Cebu, Bohol, Negros (Dumaguete &amp; Sipalay), and Siquijor coordinated with trusted local ground partners.</p><nav><a href="/tours">Rates &amp; Tour Packages</a> | <a href="/maps">Interactive Island Map</a> | <a href="/customize-itinerary">Customize Itinerary</a> | <a href="/destinations">Destinations</a> | <a href="/blog">Blog</a> | <a href="/about">About Us</a> | <a href="/contact">Contact</a></nav></main>`
writeRoute(
  '/',
  baseTemplate.replace('<div id="app"></div>', `<div id="app"></div>\n    <noscript>${homeNoscript}</noscript>`)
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
    description:
      'Genexis Travel is run independently by Gene and Bry, coordinating private Visayas tours with Cebu Bohol Adventure, E.S. Happy Tours and Transport Services, and Travel Star Tours.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About Us & Partners', path: '/about' }
        ])
      ]
    },
    noscriptHtml: `<main><h1>About ${escapeHtml(siteConfig.brandName)}</h1><p>Run independently by Gene and Bry, partnering with Cebu Bohol Adventure, E.S. Happy Tours and Transport Services, and Travel Star Tours across Cebu, Bohol, Negros, and Siquijor.</p></main>`
  },
  {
    path: '/contact',
    title: `Contact, Bookings & FAQ | ${siteConfig.brandName}`,
    description:
      `Call or email ${siteConfig.brandName} for private tours in Cebu, Bohol, Negros (Dumaguete & Sipalay), and Siquijor.`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact & FAQ', path: '/contact' }
        ])
      ]
    },
    noscriptHtml:
      `<main><h1>Contact &amp; Trip Planning</h1><p>Reach ${escapeHtml(siteConfig.brandName)} for private tour quotes, pickup timing, and custom itineraries across Cebu, Bohol, Negros, and Siquijor.</p></main>`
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
  writeRoute(
    page.path,
    renderPage({
      title: page.title,
      description: page.description,
      canonicalPath: page.path,
      schema: page.schema,
      noscriptHtml: page.noscriptHtml
    })
  )
  count++
}

for (const tour of tourPackages) {
  const rateSummary =
    tour.quoteOnly || tour.priceFrom <= 0
      ? 'Custom private rate based on group size and pickup island.'
      : `Starting from PHP ${tour.priceFrom.toLocaleString()}/pax.`
  const path = `/tours/${tour.slug}`
  writeRoute(
    path,
    renderPage({
      title: `${tour.title} | ${siteConfig.brandName}`,
      description: `${tour.tagline} ${rateSummary}`,
      canonicalPath: path,
      image: tour.images.hero,
      imageAlt: tour.title,
      schema: buildTourSchema(tour),
      noscriptHtml: `<main><h1>${escapeHtml(tour.title)}</h1><p>${escapeHtml(tour.tagline)}</p><p>${escapeHtml(rateSummary)}</p><ul>${tour.highlights
        .map(h => `<li>${escapeHtml(h)}</li>`)
        .join('')}</ul><p><a href="/tours">Browse all tour packages</a></p></main>`
    })
  )
  count++
}

for (const post of blogPosts) {
  const path = `/blog/${post.slug}`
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
      noscriptHtml: `<article><h1>${escapeHtml(post.title)}</h1><p>${escapeHtml(post.excerpt)}</p><p><a href="/blog">Back to all articles</a></p></article>`
    })
  )
  count++
}

console.log(`prerender-seo: generated ${count} HTML route files in dist/`)

// Gene - Dec, 24, 2026: write dist/robots.txt and dist/sitemap.xml from active SITE_URL and routes
// Gene - Dec, 25, 2026: bump sitemap lastmod for Dec 25 blog and photo updates
// const lastmod = '2026-12-24'
const lastmod = '2026-12-25'
const sitemapEntries = [
  { loc: '/', changefreq: 'weekly', priority: '1.0' },
  { loc: '/tours', changefreq: 'weekly', priority: '0.9' },
  { loc: '/customize-itinerary', changefreq: 'monthly', priority: '0.9' },
  { loc: '/destinations', changefreq: 'monthly', priority: '0.8' },
  { loc: '/maps', changefreq: 'monthly', priority: '0.9' },
  { loc: '/about', changefreq: 'monthly', priority: '0.8' },
  { loc: '/contact', changefreq: 'monthly', priority: '0.8' },
  { loc: '/blog', changefreq: 'weekly', priority: '0.8' },
  ...tourPackages.map(t => ({ loc: `/tours/${t.slug}`, changefreq: 'weekly', priority: '0.8' })),
  ...blogPosts.map(p => ({ loc: `/blog/${p.slug}`, changefreq: 'monthly', priority: '0.6' }))
]
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries
  .map(
    e =>
      `  <url><loc>${escapeHtml(buildCanonicalUrl(e.loc))}</loc><lastmod>${lastmod}</lastmod><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`
  )
  .join('\n')}\n</urlset>\n`
writeFileSync(join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8')
writeFileSync(
  join(distDir, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  'utf-8'
)
console.log(`prerender-seo: generated dist/sitemap.xml (${sitemapEntries.length} URLs) and dist/robots.txt`)
