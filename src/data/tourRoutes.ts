// Gene - Dec, 25, 2026: map each active tour slug to its ordered mapSpots IDs and sea crossing routes for MapView Tour Route Mode
import { mapSpots, type IslandKey, type MapSpot } from './mapSpots'

export interface TourRouteSpec {
  slug: string
  islands: IslandKey[]
  spotIds: string[]
  seaCrossingRouteIds?: string[]
  routeNote: string
}

export const tourRoutes: Record<string, TourRouteSpec> = {
  '1-day-cebu-city-unli-lechon': {
    slug: '1-day-cebu-city-unli-lechon',
    islands: ['cebu'],
    spotIds: ['cebu-city-heritage', 'sirao-busay'],
    routeNote: 'Heritage downtown loop up to Busay highlands and Sirao Garden.'
  },
  'oslob-whale-shark-tumalog-falls': {
    slug: 'oslob-whale-shark-tumalog-falls',
    islands: ['cebu'],
    spotIds: ['oslob-whale-shark', 'sumilon-island', 'tumalog-falls'],
    routeNote: 'Early morning coastal drive south to Oslob, Sumilon Sandbar, and Tumalog Falls.'
  },
  'kawasan-falls-canyoneering': {
    slug: 'kawasan-falls-canyoneering',
    islands: ['cebu'],
    spotIds: ['kawasan-falls'],
    routeNote: 'Southwest Cebu drive to Badian base camp for the canyoneering river trek to Kawasan Falls.'
  },
  'moalboal-sardine-run-turtle-snorkeling': {
    slug: 'moalboal-sardine-run-turtle-snorkeling',
    islands: ['cebu'],
    spotIds: ['moalboal-pescador'],
    routeNote: 'West coast Cebu drive to Panagsama Beach and Pescador Island reef.'
  },
  'bohol-countryside-tour': {
    slug: 'bohol-countryside-tour',
    islands: ['cebu', 'bohol'],
    spotIds: ['loboc-river', 'tarsier-sanctuary', 'bilar-man-made-forest', 'chocolate-hills'],
    seaCrossingRouteIds: ['cebu-tagbilaran-ferry'],
    routeNote: 'Fast craft crossing from Cebu Pier 1 to Tagbilaran Port, then private Bohol countryside loop.'
  },
  'cebu-mactan-twin-city-tour': {
    slug: 'cebu-mactan-twin-city-tour',
    islands: ['cebu'],
    spotIds: ['mactan-island-hopping', 'cebu-city-heritage', 'sirao-busay'],
    routeNote: 'Mactan shrines and Cebu heritage streets paired with optional Busay highland views.'
  },
  'cebu-safari-adventure-park': {
    slug: 'cebu-safari-adventure-park',
    islands: ['cebu'],
    spotIds: ['cebu-safari'],
    routeNote: 'Northern Cebu highway drive to Carmen for a full day inside Cebu Safari & Adventure Park.'
  },
  '3-day-bohol-countryside-island-hopping': {
    slug: '3-day-bohol-countryside-island-hopping',
    islands: ['bohol'],
    spotIds: ['panglao-balicasag', 'loboc-river', 'tarsier-sanctuary', 'bilar-man-made-forest', 'chocolate-hills'],
    routeNote: '3-day Bohol itinerary combining Panglao & Balicasag marine sanctuary with the classic countryside loop.'
  },
  '2d1n-cebu-city-moalboal': {
    slug: '2d1n-cebu-city-moalboal',
    islands: ['cebu'],
    spotIds: ['cebu-city-heritage', 'sirao-busay', 'moalboal-pescador', 'kawasan-falls'],
    routeNote: 'Day 1 Cebu City and Busay highlands, Day 2 Moalboal sardine run and optional Kawasan stop.'
  },
  '2d1n-cebu-city-oslob': {
    slug: '2d1n-cebu-city-oslob',
    islands: ['cebu'],
    spotIds: ['cebu-city-heritage', 'sirao-busay', 'oslob-whale-shark', 'sumilon-island', 'tumalog-falls'],
    routeNote: 'Cebu City landmarks paired with southern Oslob whale sharks, Sumilon, and Tumalog Falls.'
  },
  '2d1n-cebu-city-bohol': {
    slug: '2d1n-cebu-city-bohol',
    islands: ['cebu', 'bohol'],
    spotIds: ['cebu-city-heritage', 'sirao-busay', 'loboc-river', 'tarsier-sanctuary', 'chocolate-hills'],
    seaCrossingRouteIds: ['cebu-tagbilaran-ferry'],
    routeNote: 'Cebu City tour on Day 1 followed by fast craft ferry crossing to Bohol countryside highlights.'
  },
  '2d1n-moalboal-oslob': {
    slug: '2d1n-moalboal-oslob',
    islands: ['cebu'],
    spotIds: ['moalboal-pescador', 'kawasan-falls', 'oslob-whale-shark', 'sumilon-island', 'tumalog-falls'],
    routeNote: 'South Cebu loop linking Moalboal sardines, Badian canyoneering, and Oslob with an overnight stay.'
  },
  '2d1n-moalboal-bohol': {
    slug: '2d1n-moalboal-bohol',
    islands: ['cebu', 'bohol'],
    spotIds: ['moalboal-pescador', 'kawasan-falls', 'loboc-river', 'tarsier-sanctuary', 'chocolate-hills'],
    seaCrossingRouteIds: ['cebu-tagbilaran-ferry'],
    routeNote: 'West Cebu marine adventure paired with Bohol countryside via Tagbilaran fast craft.'
  },
  '2d1n-oslob-bohol': {
    slug: '2d1n-oslob-bohol',
    islands: ['cebu', 'bohol'],
    spotIds: ['oslob-whale-shark', 'tumalog-falls', 'loboc-river', 'tarsier-sanctuary', 'chocolate-hills'],
    seaCrossingRouteIds: ['cebu-tagbilaran-ferry'],
    routeNote: 'Southern Cebu whale sharks and waterfalls combined with Bohol countryside.'
  },
  '3d2n-cebu-city-moalboal-oslob': {
    slug: '3d2n-cebu-city-moalboal-oslob',
    islands: ['cebu'],
    spotIds: ['cebu-city-heritage', 'sirao-busay', 'moalboal-pescador', 'kawasan-falls', 'oslob-whale-shark', 'tumalog-falls'],
    routeNote: 'Complete 3-day Cebu circuit covering city heritage, Moalboal reef, Kawasan, and Oslob.'
  },
  '3d2n-cebu-bohol-twin-island-tour': {
    slug: '3d2n-cebu-bohol-twin-island-tour',
    islands: ['cebu', 'bohol'],
    spotIds: ['moalboal-pescador', 'kawasan-falls', 'oslob-whale-shark', 'loboc-river', 'tarsier-sanctuary', 'chocolate-hills'],
    seaCrossingRouteIds: ['cebu-tagbilaran-ferry'],
    routeNote: 'Twin-island adventure linking South Cebu reefs and whale sharks with Bohol countryside.'
  },
  '4d3n-cebu-moalboal-oslob-bohol': {
    slug: '4d3n-cebu-moalboal-oslob-bohol',
    islands: ['cebu', 'bohol'],
    spotIds: [
      'cebu-city-heritage',
      'sirao-busay',
      'moalboal-pescador',
      'kawasan-falls',
      'oslob-whale-shark',
      'sumilon-island',
      'loboc-river',
      'tarsier-sanctuary',
      'chocolate-hills'
    ],
    seaCrossingRouteIds: ['cebu-tagbilaran-ferry'],
    routeNote: 'Grand 4-day Cebu and Bohol route covering city sights, Moalboal, Kawasan, Oslob, and Bohol.'
  },
  'negros-dumaguete-tour': {
    slug: 'negros-dumaguete-tour',
    islands: ['negros'],
    spotIds: ['dumaguete-boulevard', 'valencia-pulangbato', 'apo-island'],
    routeNote: 'Dumaguete-based private van loop covering Rizal Boulevard, Valencia highlands, and Apo Island boat jump-off.'
  },
  'negros-sipalay-tour': {
    slug: 'negros-sipalay-tour',
    islands: ['negros'],
    spotIds: ['dumaguete-boulevard', 'sipalay-beaches'],
    seaCrossingRouteIds: ['dumaguete-sipalay-van'],
    routeNote: 'Scenic southern Negros coastal drive from Dumaguete to Sipalay Sugar Beach, Perth Paradise, and Tinagong Dagat.'
  },
  'siquijor-island-highlights-day-tour': {
    slug: 'siquijor-island-highlights-day-tour',
    islands: ['siquijor'],
    spotIds: ['paliton-beach', 'lazi-convent-balete', 'cambugahay-falls'],
    routeNote: 'Classic coastal circuit across San Juan Paliton Beach, Old Balete Tree, Lazi Convent, and Cambugahay Falls.'
  },
  'siquijor-waterfalls-coastal-escape': {
    slug: 'siquijor-waterfalls-coastal-escape',
    islands: ['siquijor'],
    spotIds: ['cambugahay-falls', 'lazi-convent-balete', 'salagdoong-cangbangag', 'paliton-beach'],
    routeNote: 'Full-island Siquijor loop pairing waterfalls and heritage stops with Salagdoong cliffs and Paliton sunset.'
  }
}

export function getTourRoute(slug: string): TourRouteSpec | null {
  return tourRoutes[slug] || null
}

export function getTourRouteSpots(slug: string): MapSpot[] {
  const spec = getTourRoute(slug)
  if (!spec) return []
  const spotMap = new Map(mapSpots.map(s => [s.id, s]))
  return spec.spotIds
    .map(id => spotMap.get(id))
    .filter((s): s is MapSpot => Boolean(s))
}
