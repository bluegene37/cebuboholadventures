// Gene - Dec, 25, 2026: full catalog search index loaded lazily by CommandPalette so initial page bundle stays small
import { tourPackages } from '../data/tours'
import { mapSpots, mapAirports, mapPorts, mapHotels } from '../data/mapSpots'
import { blogPosts } from '../data/blog'
import { contactFaqs } from '../data/faqs'

export type SearchResultKind = 'tour' | 'spot' | 'hub' | 'guide' | 'faq'

export interface GlobalSearchItem {
  id: string
  kind: SearchResultKind
  title: string
  subtitle: string
  badge: string
  to: string
  searchText: string
  pricePhp?: number
  quoteOnly?: boolean
  image?: string
}

const catalogIndex: GlobalSearchItem[] = [
  ...tourPackages.map<GlobalSearchItem>(t => ({
    id: `tour-${t.id}`,
    kind: 'tour',
    title: t.title,
    subtitle: `${t.duration} · ${t.pickupLocation}`,
    badge: t.code || t.category.toUpperCase(),
    to: `/tours/${t.slug}`,
    pricePhp: t.priceFrom,
    quoteOnly: Boolean(t.quoteOnly) || t.priceFrom <= 0,
    image: t.images.hero,
    searchText: [t.code, t.title, t.tagline, t.category, t.pickupLocation, ...t.highlights]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
  })),
  ...mapSpots.map<GlobalSearchItem>(s => ({
    id: `spot-${s.id}`,
    kind: 'spot',
    title: s.name,
    subtitle: `${s.location} · ${s.category}`,
    badge: s.island.toUpperCase(),
    to: `/maps?spot=${encodeURIComponent(s.id)}`,
    image: s.image,
    searchText: [s.name, s.location, s.island, s.category, s.tagline, ...s.highlights]
      .join(' ')
      .toLowerCase()
  })),
  ...mapAirports.map<GlobalSearchItem>(a => ({
    id: `airport-${a.id}`,
    kind: 'hub',
    title: `${a.iata} — ${a.name}`,
    subtitle: `${a.city} · ${a.airportType} Airport`,
    badge: 'AIRPORT',
    to: `/maps?island=${encodeURIComponent(a.island)}`,
    searchText: [a.iata, a.name, a.shortName, a.city, a.island, a.summary, 'airport flight']
      .join(' ')
      .toLowerCase()
  })),
  ...mapPorts.map<GlobalSearchItem>(p => ({
    id: `port-${p.id}`,
    kind: 'hub',
    title: p.name,
    subtitle: `${p.municipality} · ${p.portType}`,
    badge: 'SEAPORT',
    to: `/maps?island=${encodeURIComponent(p.island)}`,
    searchText: [p.name, p.shortName, p.municipality, p.island, p.summary, ...p.connections, 'ferry port roro']
      .join(' ')
      .toLowerCase()
  })),
  ...mapHotels.map<GlobalSearchItem>(h => ({
    id: `hotel-${h.id}`,
    kind: 'hub',
    title: h.name,
    subtitle: `${h.area} · ${h.tier}`,
    badge: 'HOTEL',
    to: `/maps?island=${encodeURIComponent(h.island)}`,
    searchText: [h.name, h.shortName, h.area, h.island, h.tier, ...h.nearbySpots, 'hotel resort pickup']
      .join(' ')
      .toLowerCase()
  })),
  ...blogPosts.map<GlobalSearchItem>(b => ({
    id: `guide-${b.id}`,
    kind: 'guide',
    title: b.title,
    subtitle: `${b.category} · ${b.readTime}`,
    badge: 'GUIDE',
    to: `/blog/${b.slug}`,
    image: b.image,
    searchText: [b.title, b.category, b.excerpt, b.slug].join(' ').toLowerCase()
  })),
  ...contactFaqs.map<GlobalSearchItem>(f => ({
    id: `faq-${f.id}`,
    kind: 'faq',
    title: f.question,
    subtitle: f.answer,
    badge: 'FAQ',
    to: '/contact#faq',
    searchText: `${f.question} ${f.answer} faq deposit cancel luggage pickup`.toLowerCase()
  }))
]

export function searchGlobalCatalog(rawQuery: string, limit = 18): GlobalSearchItem[] {
  const clean = rawQuery.trim().toLowerCase()
  if (!clean) {
    const popularTours = catalogIndex.filter(i => i.kind === 'tour').slice(0, 4)
    const popularGuides = catalogIndex.filter(i => i.kind === 'guide').slice(0, 2)
    return [...popularTours, ...popularGuides]
  }

  const tokens = clean.split(/\s+/).filter(Boolean)
  const scored: { item: GlobalSearchItem; score: number }[] = []

  for (const item of catalogIndex) {
    const titleLower = item.title.toLowerCase()
    const badgeLower = item.badge.toLowerCase()
    const allTokensMatch = tokens.every(tok => item.searchText.includes(tok))
    if (!allTokensMatch) continue

    let score = 10
    if (titleLower === clean || badgeLower === clean) score += 100
    else if (titleLower.startsWith(clean)) score += 60
    else if (titleLower.includes(clean)) score += 35
    if (item.kind === 'tour') score += 15
    else if (item.kind === 'spot') score += 10
    else if (item.kind === 'guide') score += 6

    scored.push({ item, score })
  }

  scored.sort((a, b) => b.score - a.score)
  return scored.slice(0, limit).map(s => s.item)
}
