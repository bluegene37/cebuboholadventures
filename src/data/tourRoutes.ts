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
  },
  // Gene - Dec, 31, 2026: wire interactive map route polylines and ferry legs for all 10 Visayas expansion tours
  'apo-island-turtle-snorkeling-day-tour': {
    slug: 'apo-island-turtle-snorkeling-day-tour',
    islands: ['negros'],
    spotIds: ['dumaguete-boulevard', 'apo-island'],
    routeNote: 'Private Dumaguete coastal drive south to Malatapay Wharf followed by outrigger boat crossing to Apo Island Marine Sanctuary.'
  },
  'manjuyod-sandbar-bais-dolphin-watching-tour': {
    slug: 'manjuyod-sandbar-bais-dolphin-watching-tour',
    islands: ['negros'],
    spotIds: ['dumaguete-boulevard'],
    routeNote: 'Early morning Negros Oriental drive north from Dumaguete to Bais Wharf for Tanon Strait dolphin watching and Manjuyod Sandbar.'
  },
  'valencia-highlands-pulangbato-falls-tour': {
    slug: 'valencia-highlands-pulangbato-falls-tour',
    islands: ['negros'],
    spotIds: ['dumaguete-boulevard', 'valencia-pulangbato'],
    routeNote: 'Dumaguete Rizal Boulevard heritage landmarks paired with cool mountain cascades and hot springs in Valencia.'
  },
  'panglao-balicasag-island-hopping-bohol': {
    slug: 'panglao-balicasag-island-hopping-bohol',
    islands: ['bohol'],
    spotIds: ['panglao-balicasag'],
    routeNote: 'Sunrise private outrigger cruise from Panglao to offshore dolphin channels and Balicasag Marine Sanctuary turtle reefs.'
  },
  'mactan-island-hopping-marine-sanctuary-tour': {
    slug: 'mactan-island-hopping-marine-sanctuary-tour',
    islands: ['cebu'],
    spotIds: ['mactan-island-hopping'],
    routeNote: 'Private Mactan boat circuit across Hilutungan Marine Sanctuary, Nalusuan boardwalk lagoon, and Caohagan Island.'
  },
  'bantayan-island-2d1n-private-beach-escape': {
    slug: 'bantayan-island-2d1n-private-beach-escape',
    islands: ['cebu'],
    spotIds: ['cebu-city-heritage', 'bantayan-island'],
    routeNote: 'Private northern Cebu drive to Hagnaya Port, RoRo crossing to Santa Fe, Kota Sandbar, and Virgin Island hopping.'
  },
  '2d1n-dumaguete-apo-island-siquijor-combo': {
    slug: '2d1n-dumaguete-apo-island-siquijor-combo',
    islands: ['negros', 'siquijor'],
    spotIds: ['dumaguete-boulevard', 'apo-island', 'lazi-convent-balete', 'cambugahay-falls', 'paliton-beach'],
    seaCrossingRouteIds: ['dumaguete-siquijor-ferry'],
    routeNote: 'Apo Island sea turtles from Dumaguete on Day 1 paired with the 45-minute fastcraft and full Siquijor coastal loop on Day 2.'
  },
  '2d1n-bohol-siquijor-twin-island-tour': {
    slug: '2d1n-bohol-siquijor-twin-island-tour',
    islands: ['bohol', 'siquijor'],
    spotIds: ['loboc-river', 'tarsier-sanctuary', 'chocolate-hills', 'lazi-convent-balete', 'cambugahay-falls', 'paliton-beach'],
    seaCrossingRouteIds: ['tagbilaran-larena-ferry'],
    routeNote: 'Bohol Countryside highlights on Day 1 linked via Tagbilaran-Siquijor fast ferry to a full private Siquijor coastal loop on Day 2.'
  },
  '3d2n-dumaguete-siquijor-manjuyod-tour': {
    slug: '3d2n-dumaguete-siquijor-manjuyod-tour',
    islands: ['negros', 'siquijor'],
    spotIds: ['dumaguete-boulevard', 'apo-island', 'valencia-pulangbato', 'cambugahay-falls', 'salagdoong-cangbangag', 'paliton-beach'],
    seaCrossingRouteIds: ['dumaguete-siquijor-ferry'],
    routeNote: '3-day Negros Oriental and Siquijor circuit covering Apo Island, Bais/Manjuyod, Valencia highlands, and Siquijor waterfalls.'
  },
  '4d3n-cebu-bohol-siquijor-visayas-loop': {
    slug: '4d3n-cebu-bohol-siquijor-visayas-loop',
    islands: ['cebu', 'siquijor', 'bohol'],
    spotIds: [
      'moalboal-pescador',
      'kawasan-falls',
      'oslob-whale-shark',
      'tumalog-falls',
      'cambugahay-falls',
      'paliton-beach',
      'loboc-river',
      'tarsier-sanctuary',
      'chocolate-hills'
    ],
    seaCrossingRouteIds: ['liloan-sibulan-roro', 'dumaguete-siquijor-ferry', 'tagbilaran-larena-ferry', 'cebu-tagbilaran-ferry'],
    routeNote: 'Complete 4-day Central Visayas private loop linking Southwest/South Cebu, Siquijor Island, and Bohol without backtracking.'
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
