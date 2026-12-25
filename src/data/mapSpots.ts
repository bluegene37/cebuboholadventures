// Gene - Dec, 24, 2026: curated map coordinates, island highlight zones, travel arcs, and photo galleries for Cebu, Bohol, Negros, and Siquijor
export type IslandKey = 'cebu' | 'bohol' | 'negros' | 'siquijor'

export type SpotCategory =
  | 'Marine & Reef'
  | 'Waterfalls'
  | 'Beaches & Islands'
  | 'Heritage & City'
  | 'Nature & Views'

export interface IslandZone {
  id: IslandKey
  name: string
  subtitle: string
  description: string
  color: string
  center: [number, number]
  zoom: number
  bounds: [[number, number], [number, number]]
  polygon: [number, number][]
  heroImage: string
  tourLink: string
}

export interface IslandRoute {
  id: string
  label: string
  // Gene - Dec, 24, 2026: include Fast Craft and RoRo modes for port-to-port crossings
  // mode: 'Ferry' | 'Private Van'
  mode: 'Fast Craft' | 'RoRo & Fast Craft' | 'Ferry' | 'Private Van'
  duration: string
  color: string
  points: [number, number][]
}

export interface MapSpot {
  id: string
  name: string
  island: IslandKey
  location: string
  category: SpotCategory
  coords: [number, number]
  tagline: string
  description: string
  bestTime: string
  highlights: string[]
  image: string
  gallery: string[]
  tourCode?: string
  tourSlug?: string
  tourTitle?: string
  badge?: string
}

// Gene - Dec, 24, 2026: arrival airport gateway pins kept separate from the 24 tourist spots
export interface MapAirport {
  id: string
  iata: string
  name: string
  shortName: string
  island: IslandKey
  city: string
  airportType: 'International' | 'Domestic' | 'Domestic / Regional'
  coords: [number, number]
  summary: string
  flightNotes: string
  pickupNote: string
  tourLink: string
  // Gene - Dec, 24, 2026: pixel offset [dx, dy] at zoom < 12 so pills stay clear of photo pins
  calloutOffset?: [number, number]
}

// Gene - Dec, 24, 2026: well-known hotels and resorts kept separate from spots and airports
export interface MapHotel {
  id: string
  name: string
  shortName: string
  island: IslandKey
  area: string
  tier: string
  coords: [number, number]
  summary: string
  pickupNote: string
  nearbySpots: string[]
  tourLink: string
}

// Gene - Dec, 24, 2026: ferry and RoRo seaport terminals connecting all 4 islands
export interface MapPort {
  id: string
  name: string
  shortName: string
  island: IslandKey
  municipality: string
  portType: 'Fast Craft & RoRo' | 'RoRo & Fast Craft'
  coords: [number, number]
  summary: string
  connections: string[]
  pickupNote: string
  tourLink: string
}

export const spotCategories: SpotCategory[] = [
  'Beaches & Islands',
  'Waterfalls',
  'Marine & Reef',
  'Nature & Views',
  'Heritage & City'
]

export const islandZones: IslandZone[] = [
  {
    id: 'cebu',
    name: 'Cebu',
    subtitle: 'Whale Sharks, Canyoneering & Heritage',
    description:
      'From Bantayan sandbars in the north to Oslob whale sharks, Kawasan Falls, and heritage streets in Cebu City.',
    color: '#0284c7',
    center: [10.12, 123.72],
    zoom: 9,
    bounds: [
      [9.35, 123.22],
      [11.28, 124.16]
    ],
    polygon: [
      [11.30, 123.76],
      [11.22, 124.08],
      [10.82, 124.09],
      [10.42, 124.12],
      [10.22, 124.10],
      [10.02, 123.80],
      [9.72, 123.58],
      [9.38, 123.43],
      [9.40, 123.28],
      [9.76, 123.26],
      [10.04, 123.30],
      [10.38, 123.56],
      [10.82, 123.68],
      [11.18, 123.64]
    ],
    heroImage: '/images/tours/whale-shark.jpg',
    tourLink: '/tours?category=cebu'
  },
  {
    id: 'bohol',
    name: 'Bohol',
    subtitle: 'Chocolate Hills, Tarsiers & Panglao',
    description:
      'Conical limestone hills in Carmen, quiet tarsier sanctuaries, Loboc River cruises, and clear Panglao reefs.',
    color: '#059669',
    center: [9.72, 124.08],
    zoom: 10,
    bounds: [
      [9.46, 123.68],
      [10.12, 124.55]
    ],
    polygon: [
      [10.12, 124.08],
      [10.06, 124.44],
      [9.82, 124.58],
      [9.58, 124.44],
      [9.52, 124.06],
      [9.46, 123.78],
      [9.56, 123.68],
      [9.76, 123.74],
      [9.96, 123.90]
    ],
    heroImage: '/images/tours/chocolate-hills.jpg',
    tourLink: '/tours?category=bohol'
  },
  {
    id: 'negros',
    name: 'Negros',
    subtitle: 'Dumaguete & Sipalay',
    description:
      'Private Dumaguete-based van routes covering Rizal Boulevard, Valencia waterfalls, Apo Island, and Sipalay beaches.',
    color: '#ea580c',
    center: [9.40, 122.88],
    zoom: 9,
    bounds: [
      [9.02, 122.30],
      [9.88, 123.42]
    ],
    polygon: [
      [9.86, 122.40],
      [9.78, 122.74],
      [9.58, 123.16],
      [9.40, 123.38],
      [9.05, 123.34],
      [9.02, 123.02],
      [9.22, 122.72],
      [9.48, 122.42],
      [9.68, 122.30]
    ],
    // Gene - Dec, 25, 2026: use new Sipalay Perth Paradise photo for Negros zone card
    // heroImage: '/images/blog/valencia-pulang-bato.jpg',
    heroImage: '/images/destinations/sipalay-perth-paradise-2026.jpg',
    tourLink: '/tours?category=negros'
  },
  {
    id: 'siquijor',
    name: 'Siquijor',
    subtitle: 'Beaches, Waterfalls & Old Convents',
    description:
      'Easy coastal loops linking Paliton Beach sunsets, multi-tiered Cambugahay Falls, Lazi Convent, and Salagdoong.',
    color: '#0d9488',
    center: [9.17, 123.59],
    zoom: 11,
    bounds: [
      [9.08, 123.42],
      [9.29, 123.73]
    ],
    polygon: [
      [9.28, 123.54],
      [9.24, 123.72],
      [9.14, 123.72],
      [9.08, 123.58],
      [9.12, 123.43],
      [9.22, 123.44]
    ],
    heroImage: '/images/destinations/siquijor-paliton.jpg',
    tourLink: '/tours?category=siquijor'
  }
]

// Gene - Dec, 24, 2026: align sea routes precisely between the 8 seaports and RoRo terminals across all 4 islands
/*
export const islandRoutes: IslandRoute[] = [
  {
    id: 'cebu-bohol-ferry',
    label: 'Cebu City - Tagbilaran / Bohol',
    mode: 'Ferry',
    duration: '~2 hrs fast craft',
    color: '#0284c7',
    points: [
      [10.2928, 123.9058],
      [9.96, 123.92],
      [9.6496, 123.8548],
      [9.5484, 123.7745]
    ]
  },
  {
    id: 'oslob-dumaguete-ferry',
    label: 'Oslob - Dumaguete',
    mode: 'Ferry',
    duration: '~30 min crossing',
    color: '#0d9488',
    points: [
      [9.4631, 123.3802],
      [9.38, 123.35],
      [9.3068, 123.3054]
    ]
  },
  {
    id: 'dumaguete-siquijor-ferry',
    label: 'Dumaguete - Siquijor',
    mode: 'Ferry',
    duration: '~45-60 min fast craft',
    color: '#0d9488',
    points: [
      [9.3068, 123.3054],
      [9.24, 123.40],
      [9.1704, 123.4659]
    ]
  },
  {
    id: 'dumaguete-sipalay-van',
    label: 'Dumaguete - Sipalay',
    mode: 'Private Van',
    duration: '~3.5-4 hrs coastal drive',
    color: '#ea580c',
    points: [
      [9.3068, 123.3054],
      [9.42, 123.02],
      [9.56, 122.70],
      [9.7519, 122.4044]
    ]
  }
]
*/
export const islandRoutes: IslandRoute[] = [
  {
    id: 'cebu-tagbilaran-ferry',
    label: 'Cebu Pier 1 - Tagbilaran Port (Bohol)',
    mode: 'Fast Craft',
    duration: '~2 hrs fast craft',
    color: '#0284c7',
    points: [
      [10.2935, 123.9048],
      [9.95, 123.86],
      [9.6488, 123.8468]
    ]
  },
  {
    id: 'cebu-tubigon-roro',
    label: 'Cebu Pier 1 - Tubigon RoRo Port (Bohol)',
    mode: 'RoRo & Fast Craft',
    duration: '~1 hr fast craft / ~2.5 hrs RoRo',
    color: '#0ea5e9',
    points: [
      [10.2935, 123.9048],
      [10.12, 123.94],
      [9.9564, 123.9578]
    ]
  },
  {
    id: 'liloan-sibulan-roro',
    label: 'Liloan Port (Cebu) - Sibulan Port (Negros)',
    mode: 'RoRo & Fast Craft',
    duration: '~25 min crossing',
    color: '#0d9488',
    points: [
      [9.4166, 123.3030],
      [9.39, 123.294],
      [9.3619, 123.2854]
    ]
  },
  {
    id: 'dumaguete-siquijor-ferry',
    label: 'Dumaguete Port - Siquijor Pier',
    mode: 'RoRo & Fast Craft',
    duration: '~45-60 min fast craft',
    color: '#059669',
    points: [
      [9.3125, 123.3106],
      [9.265, 123.41],
      [9.2180, 123.5122]
    ]
  },
  {
    id: 'tagbilaran-larena-ferry',
    label: 'Tagbilaran Port (Bohol) - Larena Port (Siquijor)',
    mode: 'Fast Craft',
    duration: '~1.5 hrs fast craft',
    color: '#0891b2',
    points: [
      [9.6488, 123.8468],
      [9.45, 123.72],
      [9.2513, 123.5904]
    ]
  },
  {
    id: 'tagbilaran-dumaguete-ferry',
    label: 'Tagbilaran Port (Bohol) - Dumaguete Port (Negros)',
    mode: 'Fast Craft',
    duration: '~2 hrs fast craft',
    color: '#1d4ed8',
    points: [
      [9.6488, 123.8468],
      [9.47, 123.58],
      [9.3125, 123.3106]
    ]
  },
  {
    id: 'dumaguete-sipalay-van',
    label: 'Dumaguete - Sipalay',
    mode: 'Private Van',
    duration: '~3.5-4 hrs coastal drive',
    color: '#ea580c',
    points: [
      [9.3125, 123.3106],
      [9.42, 123.02],
      [9.56, 122.70],
      [9.7519, 122.4044]
    ]
  }
]

export const mapSpots: MapSpot[] = [
  // CEBU (11 spots)
  {
    id: 'oslob-whale-shark',
    name: 'Oslob Whale Shark Watching',
    island: 'cebu',
    location: 'Tan-awan, Oslob, Cebu',
    category: 'Marine & Reef',
    coords: [9.4631, 123.3802],
    tagline: 'Early-morning swim alongside gentle whale sharks in southern Cebu.',
    description:
      'Tan-awan sits along the southeastern coast of Cebu where travelers watch or snorkel near visiting whale sharks right after sunrise before pairing the morning with nearby waterfalls or Sumilon Island.',
    bestTime: '6:00 AM - 9:00 AM',
    highlights: [
      'Guided morning boat briefing and snorkeling window',
      'Pairs easily with Tumalog Falls and Sumilon Sandbar',
      'Private early pickup from Cebu City or Mactan hotels'
    ],
    image: '/images/tours/whale-shark.jpg',
    gallery: [
      '/images/tours/whale-shark.jpg',
      // Gene - Dec, 25, 2026: swap 300x225 whale-shark-2.jpg for Tumalog Falls stop photo
      // '/images/tours/whale-shark-2.jpg',
      '/images/tours/whale-shark-3.jpg',
      '/images/tours/tumalog-falls.jpg'
    ],
    tourCode: 'GTP01',
    tourSlug: 'oslob-whale-shark-tumalog-falls',
    tourTitle: 'Oslob Whale Shark Watching + Sumilon Sandbar + Tumalog Falls',
    badge: 'Top Pick'
  },
  {
    id: 'tumalog-falls',
    name: 'Tumalog Falls',
    island: 'cebu',
    location: 'Oslob, Cebu',
    category: 'Waterfalls',
    coords: [9.4864, 123.3688],
    tagline: 'Wide curtain-like waterfall tucked in lush jungle hills above Oslob.',
    description:
      'Just minutes up the ridge from the Oslob coast, Tumalog Falls drops down a tall mossy limestone wall into a shallow turquoise pool cool enough for an easy post-swim break.',
    bestTime: '8:00 AM - 11:00 AM',
    highlights: [
      'Gentle misty cascade with shallow wading pool',
      '10-minute ride from the Tan-awan whale shark area',
      'Great shaded stop before heading to Sumilon or Badian'
    ],
    image: '/images/tours/tumalog-falls.jpg',
    gallery: [
      '/images/tours/tumalog-falls.jpg',
      '/images/tours/tumalog-falls-2.jpg',
      '/images/blog/tumalog-falls.jpg'
    ],
    tourCode: 'GTP01',
    tourSlug: 'oslob-whale-shark-tumalog-falls',
    tourTitle: 'Oslob Whale Shark Watching + Sumilon Sandbar + Tumalog Falls'
  },
  {
    id: 'sumilon-island',
    name: 'Sumilon Island Sandbar',
    island: 'cebu',
    location: 'Oslob, Cebu',
    category: 'Beaches & Islands',
    coords: [9.4317, 123.3894],
    tagline: 'Clear coral lagoon and shifting white sandbar off southern Cebu.',
    description:
      'A short boat hop from Oslob brings you to Sumilon, the first marine sanctuary in the Philippines. Swim off its famous white sandbar, snorkel the reef edge, or book a day pass at the island resort.',
    bestTime: '9:30 AM - 2:30 PM',
    highlights: [
      'Iconic shifting sandbar surrounded by clear aqua water',
      'Protected coral reefs ideal for easy snorkeling',
      'Optional day-use resort access with lagoon and infinity pool'
    ],
    image: '/images/tours/sumilon-sandbar.jpg',
    gallery: [
      '/images/tours/sumilon-sandbar.jpg',
      '/images/tours/sumilon-resort.jpg',
      '/images/destinations/sumilon.jpg'
    ],
    // Gene - Dec, 24, 2026: repoint Sumilon pin to active GTP01 after hiding classic GTP05
    // tourCode: 'GTP05',
    // tourSlug: 'sumilon-bluewater-island-whale-shark-tumalog',
    // tourTitle: 'Sumilon Bluewater Island Resort Day Tour + Whale Shark + Tumalog Falls',
    tourCode: 'GTP01',
    tourSlug: 'oslob-whale-shark-tumalog-falls',
    tourTitle: 'Oslob Whale Shark Watching + Sumilon Sandbar + Tumalog Falls',
    badge: 'Sandbar'
  },
  {
    id: 'kawasan-falls',
    name: 'Kawasan Falls & Canyoneering',
    island: 'cebu',
    location: 'Badian, Cebu',
    category: 'Waterfalls',
    coords: [9.8031, 123.3742],
    tagline: 'Multi-tiered turquoise river gorge famous for guided canyoneering.',
    description:
      'Follow the Kanlaob River gorge through cliff jumps, natural rock slides, and jungle pools before finishing at the bright blue main cascade of Kawasan Falls in Badian.',
    bestTime: '7:30 AM - 1:00 PM',
    highlights: [
      'Guided river trek with helmets and life vests provided',
      'Optional cliff jumps up to 30+ ft (always with bypass trails)',
      'Finishes at Kawasan Falls turquoise swimming basin'
    ],
    image: '/images/tours/kawasan-falls.jpg',
    gallery: [
      '/images/tours/kawasan-falls.jpg',
      '/images/tours/canyoneering-action.jpg',
      // Gene - Dec, 25, 2026: replace two low-res Kawasan shots with 960x600 canyon lagoon photo
      // '/images/tours/kawasan-falls-2.jpg',
      // '/images/tours/kawasan-falls-3.jpg'
      '/images/tours/kawasan-lagoon-2026.jpg'
    ],
    tourCode: 'GTP07',
    tourSlug: 'kawasan-falls-canyoneering',
    tourTitle: 'Kawasan Falls with Badian Canyoneering Day Tour',
    badge: 'Adventure'
  },
  {
    id: 'moalboal-pescador',
    name: 'Moalboal Sardine Run & Pescador',
    island: 'cebu',
    location: 'Moalboal, Cebu',
    category: 'Marine & Reef',
    coords: [9.9478, 123.3661],
    tagline: 'Millions of sardines, sea turtles, and coral walls in one bay.',
    description:
      'Snorkel right off Panagsama Beach into dense swirling schools of sardines, swim calmly near sea turtles at Talisay Point, and boat out to Pescador Island for vibrant reef drop-offs.',
    bestTime: '7:00 AM - 12:00 PM',
    highlights: [
      'Year-round sardine run just meters from the shoreline',
      'High chance of spotting green sea turtles in shallow water',
      'Coral wall boat stop at nearby Pescador Island'
    ],
    image: '/images/tours/moalboal-snorkeling.jpg',
    gallery: [
      '/images/tours/moalboal-snorkeling.jpg',
      '/images/tours/pescador-reef.jpg',
      '/images/tours/pescador-dive.jpg'
    ],
    tourCode: 'GTP09',
    tourSlug: 'moalboal-sardine-run-turtle-snorkeling',
    tourTitle: 'Moalboal Sardine Run, Sea Turtles & Pescador Island',
    badge: 'Marine Life'
  },
  {
    id: 'simala-shrine',
    name: 'Simala Shrine',
    island: 'cebu',
    location: 'Sibonga, Cebu',
    category: 'Heritage & City',
    coords: [9.9742, 123.5997],
    tagline: 'Castle-like hillside monastery visited by pilgrims and sightseers.',
    description:
      'Set in Marian Hills along the southern highway, the Monastery of the Holy Eucharist stands out with sweeping white towers, grand courtyards, and hilltop views that fit naturally into a South Cebu loop.',
    bestTime: '9:00 AM - 3:00 PM',
    highlights: [
      'Iconic castle-style church architecture on Marian Hills',
      'Easy stop between Cebu City and Oslob or Dalaguete',
      'Remember modest dress code for entering the main hall'
    ],
    image: '/images/tours/simala-shrine.jpg',
    gallery: [
      '/images/tours/simala-shrine.jpg',
      '/images/tours/simala-shrine-2.jpg',
      '/images/destinations/simala.jpg'
    ]
    // Gene - Dec, 24, 2026: unlink hidden classic GTP04 so spot opens a custom inquiry
    // tourCode: 'GTP04',
    // tourSlug: 'simala-shrine-oslob-whale-shark-tumalog-falls',
    // tourTitle: 'Simala Church + Oslob Whale Shark Watching + Tumalog Falls'
  },
  {
    id: 'cebu-city-heritage',
    name: 'Cebu City Heritage District',
    island: 'cebu',
    location: 'Downtown Cebu City',
    category: 'Heritage & City',
    coords: [10.2928, 123.9058],
    tagline: 'Fort San Pedro, Magellan Cross, Basilica, and historic monuments.',
    description:
      'Trace four centuries of Visayas history across walkable downtown landmarks including triangular Fort San Pedro, Magellan Cross, the Basilica del Santo Nino, and the Heritage of Cebu Monument.',
    bestTime: '8:30 AM - 4:30 PM',
    highlights: [
      'Fort San Pedro, Magellan Cross, and Basilica in one loop',
      'Local lunch stops featuring classic Cebu lechon',
      'Smooth pairing with Mactan Shrine and guitar factories'
    ],
    // Gene - Dec, 25, 2026: use higher-res Fort San Pedro photo
    // image: '/images/tours/fort-san-pedro.jpg',
    image: '/images/tours/fort-san-pedro-2026.jpg',
    gallery: [
      // '/images/tours/fort-san-pedro.jpg',
      '/images/tours/fort-san-pedro-2026.jpg',
      '/images/tours/heritage-monument.jpg',
      // Gene - Dec, 25, 2026: swap watermarked cebu-twin-city image for clean Mactan Shrine shot
      // '/images/tours/cebu-twin-city.jpg'
      '/images/tours/mactan-shrine.jpg'
    ],
    tourCode: 'GTP08',
    tourSlug: 'cebu-mactan-twin-city-tour',
    tourTitle: 'Cebu & Mactan Twin City, Sirao & Mountain Tour'
  },
  {
    id: 'sirao-busay',
    name: 'Sirao Garden & Busay Highlands',
    island: 'cebu',
    location: 'Mt. Busay, Cebu City',
    category: 'Nature & Views',
    coords: [10.4059, 123.8669],
    tagline: 'Colorful mountain flower terraces and panoramic city viewpoints.',
    description:
      'Climb cool mountain roads above Cebu City to Sirao Flower Garden, Temple of Leah, and Taoist Temple, trading downtown traffic for bright celosia blooms and wide coastal views.',
    bestTime: '7:30 AM - 10:30 AM or Sunset',
    highlights: [
      'Cool upland air with sweeping Metro Cebu views',
      'Pairs with Temple of Leah and UNLI lechon lunch stop',
      'Popular photo decks and flower walkways'
    ],
    image: '/images/tours/cebu-sirao.webp',
    gallery: [
      '/images/tours/cebu-sirao.webp',
      // Gene - Dec, 25, 2026: swap watermarked cebu-city photo for clean Fort San Pedro shot
      // '/images/destinations/cebu-city.jpg'
      '/images/tours/fort-san-pedro-2026.jpg'
    ],
    tourCode: 'GTP11',
    tourSlug: '1-day-cebu-city-unli-lechon',
    tourTitle: '1 Day Cebu City Tour (UNLI Lechon Lunch)'
  },
  {
    id: 'mactan-island-hopping',
    name: 'Mactan Island Hopping',
    island: 'cebu',
    location: 'Lapu-Lapu & Olango Reef, Cebu',
    category: 'Beaches & Islands',
    coords: [10.2706, 124.0019],
    tagline: 'Relaxed boat day to Hilutungan, Nalusuan, and Caohagan islands.',
    description:
      'Minutes away from Mactan resorts and the airport, private outrigger boats hop between shallow coral sanctuaries, bright sandbars, and relaxed seafood picnic beaches.',
    bestTime: '8:30 AM - 3:00 PM',
    highlights: [
      'Close to Mactan hotels and Mactan-Cebu Airport (CEB)',
      'Calm reef snorkeling suited for families and beginners',
      'Fresh island barbecue lunch stop available'
    ],
    image: '/images/tours/mactan-island-hopping.jpg',
    gallery: [
      '/images/tours/mactan-island-hopping.jpg',
      '/images/tours/mactan-snorkeling-1.jpg',
      '/images/tours/mactan-shrine.jpg'
    ]
    // Gene - Dec, 24, 2026: unlink hidden classic GTP03 so spot opens a custom inquiry
    // tourCode: 'GTP03',
    // tourSlug: 'mactan-island-hopping-day-tour',
    // tourTitle: 'Mactan Island Hopping Adventure Day Tour'
  },
  {
    id: 'cebu-safari',
    name: 'Cebu Safari & Adventure Park',
    island: 'cebu',
    location: 'Carmen, North Cebu',
    category: 'Nature & Views',
    coords: [10.5949, 123.9636],
    tagline: 'Hillside wildlife sanctuary with safari trams and open habitats.',
    description:
      'Spread across the hills of Carmen north of Cebu City, Cebu Safari brings families close to African savanna exhibits, botanical gardens, bird shows, and panoramic mountain overlooks.',
    bestTime: '8:00 AM - 2:00 PM',
    highlights: [
      'Ideal full-day outing for kids and multi-gen families',
      'Air-conditioned private transport from Cebu or Mactan',
      'Tram access between upper gardens and wildlife enclosures'
    ],
    image: '/images/tours/cebu-safari.webp',
    gallery: [
      '/images/tours/cebu-safari.webp',
      // Gene - Dec, 25, 2026: swap watermarked cebu-twin-city image for clean Sirao shot
      // '/images/tours/cebu-twin-city.jpg'
      '/images/tours/cebu-sirao.webp'
    ],
    tourCode: 'GTP12',
    tourSlug: 'cebu-safari-adventure-park',
    tourTitle: 'Cebu Safari & Adventure Park Day Tour'
  },
  {
    id: 'bantayan-island',
    name: 'Bantayan Island & Virgin Island',
    island: 'cebu',
    location: 'Santa Fe, Northern Cebu',
    category: 'Beaches & Islands',
    coords: [11.1670, 123.7900],
    tagline: 'Powdery white beaches, shallow lagoons, and slow island sunsets.',
    description:
      'Located off the northern tip of Cebu, Bantayan offers wide stretches of fine white sand at Kota Beach, clear sandbar trips to Virgin Island, and quiet coastal roads great for overnight getaways.',
    bestTime: 'November - May',
    highlights: [
      'Wide white-sand shoreline with gentle turquoise water',
      'Day boat hops to Virgin Island and Ogtong Cave',
      'Best enjoyed on a custom 2D1N or 3D2N northern Cebu trip'
    ],
    image: '/images/tours/bantayan-island.jpg',
    gallery: [
      '/images/tours/bantayan-island.jpg',
      '/images/destinations/bantayan.jpg'
    ],
    badge: 'Custom Trip'
  },

  // BOHOL (5 spots)
  {
    id: 'chocolate-hills',
    name: 'Chocolate Hills',
    island: 'bohol',
    location: 'Carmen, Bohol',
    category: 'Nature & Views',
    coords: [9.8297, 124.1397],
    tagline: 'Over 1,200 symmetrical limestone mounds across central Bohol.',
    description:
      'Bohol signature landmark stretches across Carmen and surrounding towns. The viewing deck gives a 360-degree panorama of grass-covered domes that turn warm cocoa-brown in dry summer months.',
    bestTime: '7:30 AM - 10:30 AM or Late Afternoon',
    highlights: [
      'Sweeping 360-degree observation deck panorama',
      'Centerpiece of the classic Bohol Countryside loop',
      'Optional ATV trail rides along hill foothills'
    ],
    image: '/images/tours/chocolate-hills.jpg',
    gallery: [
      '/images/tours/chocolate-hills.jpg',
      '/images/destinations/bohol.jpg',
      '/images/slider/slide-4-chocohills.jpg'
    ],
    tourCode: 'GTP06',
    tourSlug: 'bohol-countryside-tour',
    tourTitle: 'Bohol Countryside Day Tour from Cebu',
    badge: 'Iconic'
  },
  {
    id: 'tarsier-sanctuary',
    name: 'Philippine Tarsier Sanctuary',
    island: 'bohol',
    location: 'Corella, Bohol',
    category: 'Nature & Views',
    coords: [9.6908, 123.9526],
    tagline: 'Quiet shaded forest trail protecting one of the world smallest primates.',
    description:
      'Walk softly along forested paths with conservation guides to spot tiny wide-eyed tarsiers resting beneath leafy branches without disturbing their daytime sleep.',
    bestTime: '8:30 AM - 11:30 AM',
    highlights: [
      'Close-up ethical viewing in natural woodland cover',
      'Short scenic drive inland from Tagbilaran Port',
      'Easy pair with Loboc River and Chocolate Hills'
    ],
    image: '/images/tours/tarsier.jpg',
    gallery: [
      '/images/tours/tarsier.jpg',
      '/images/tours/bohol-3day.jpg'
    ],
    tourCode: 'GTP06',
    tourSlug: 'bohol-countryside-tour',
    tourTitle: 'Bohol Countryside Day Tour from Cebu'
  },
  {
    id: 'loboc-river',
    name: 'Loboc River Floating Cruise',
    island: 'bohol',
    location: 'Loboc, Bohol',
    category: 'Nature & Views',
    coords: [9.6368, 124.0318],
    tagline: 'Emerald jungle river cruise paired with local buffet and live music.',
    description:
      'Glide slowly past palm-lined banks and small riverside villages on a floating restaurant deck, pausing near the gentle Busay Falls turnaround with acoustic performances onboard.',
    bestTime: '11:30 AM - 1:30 PM',
    highlights: [
      'Relaxing Filipino lunch buffet along jade-green waters',
      'Live folk music and riverside cultural stop',
      'Shaded midday break between countryside landmarks'
    ],
    image: '/images/tours/loboc-river.jpg',
    gallery: [
      '/images/tours/loboc-river.jpg',
      '/images/tours/bohol-3day.jpg'
    ],
    tourCode: 'GTP06',
    tourSlug: 'bohol-countryside-tour',
    tourTitle: 'Bohol Countryside Day Tour from Cebu'
  },
  {
    id: 'bilar-man-made-forest',
    name: 'Bilar Mahogany Forest',
    island: 'bohol',
    location: 'Bilar, Bohol',
    category: 'Nature & Views',
    coords: [9.6716, 124.0797],
    tagline: 'Two-kilometer canopy tunnel of towering red and white mahogany trees.',
    description:
      'Connecting Loboc and Batuan, this dense reforestation drive drops several degrees cooler beneath overlapping mahogany branches, making it a favorite quick photo stop on the countryside loop.',
    bestTime: '9:00 AM - 4:00 PM',
    highlights: [
      'Dramatic green tree canopy lining the mountain highway',
      'Cool microclimate between Loboc and Chocolate Hills',
      'Quick scenic stop with easy driver parking nearby'
    ],
    image: '/images/tours/man-made-forest.jpg',
    gallery: [
      '/images/tours/man-made-forest.jpg',
      '/images/tours/chocolate-hills.jpg'
    ],
    tourCode: 'GTP06',
    tourSlug: 'bohol-countryside-tour',
    tourTitle: 'Bohol Countryside Day Tour from Cebu'
  },
  {
    id: 'panglao-balicasag',
    name: 'Panglao & Balicasag Island',
    island: 'bohol',
    location: 'Panglao, Bohol',
    category: 'Beaches & Islands',
    coords: [9.5484, 123.7745],
    tagline: 'White-sand resorts, dolphin morning boats, and coral sanctuary reefs.',
    description:
      'Base yourself on Panglao Island for golden sunsets along Alona Beach, morning boat hops to Balicasag marine sanctuary for reef fish and turtles, and relaxed sandbar stops.',
    bestTime: '6:00 AM - 12:00 PM (Boat Hop)',
    highlights: [
      'Easy airport and resort access on Panglao Island',
      'Clear reef snorkeling around Balicasag Island',
      'Seamless add-on to 3-day Bohol countryside packages'
    ],
    image: '/images/tours/bohol-3day.jpg',
    gallery: [
      '/images/tours/bohol-3day.jpg',
      '/images/tours/mactan-snorkeling-2.jpg'
    ],
    tourCode: 'GTP13',
    tourSlug: '3-day-bohol-countryside-island-hopping',
    tourTitle: '3-Day Bohol Countryside & Island Hopping',
    badge: 'Island Base'
  },

  // NEGROS - strictly Dumaguete & Sipalay only (4 spots)
  {
    id: 'dumaguete-boulevard',
    name: 'Dumaguete City & Rizal Boulevard',
    island: 'negros',
    location: 'Dumaguete City, Negros Oriental',
    category: 'Heritage & City',
    coords: [9.3068, 123.3054],
    tagline: 'Seafront promenade, Silliman campus, and base of our Negros van.',
    description:
      'Dumaguete sets an easygoing pace along tree-lined Rizal Boulevard looking across to Cebu and Siquijor. Start here with our private Dumaguete-based van for Valencia, Apo Island, or the drive to Sipalay.',
    bestTime: '4:00 PM - 6:30 PM',
    highlights: [
      'Home base of our private air-conditioned Negros van',
      'Rizal Boulevard seafront, Silliman University, and Belfry',
      'Direct ferry links to Oslob/Cebu and Siquijor Island'
    ],
    // Gene - Dec, 25, 2026: replace misplaced Manjuyod image with Dumaguete Rizal Boulevard
    // image: '/images/destinations/negros.jpg',
    image: '/images/destinations/dumaguete-boulevard-2026.jpg',
    gallery: [
      // '/images/destinations/negros.jpg',
      '/images/destinations/dumaguete-boulevard-2026.jpg',
      '/images/blog/valencia-pulang-bato.jpg'
    ],
    tourCode: 'GTP23',
    tourSlug: 'negros-dumaguete-tour',
    tourTitle: 'Dumaguete City, Valencia Falls & Apo Island Private Tour',
    badge: 'Van Hub'
  },
  {
    id: 'valencia-pulangbato',
    name: 'Valencia & Pulangbato Falls',
    island: 'negros',
    location: 'Valencia, Negros Oriental',
    category: 'Waterfalls',
    coords: [9.2869, 123.1869],
    tagline: 'Red-rock waterfalls and cool highland overlooks west of Dumaguete.',
    description:
      'Less than 30 minutes uphill from Dumaguete City, Pulangbato Falls tumbles over iron-rich red rock into cool swimming pools surrounded by leafy ridges, sulfur vents, and Tierra Alta viewpoints.',
    bestTime: '8:30 AM - 2:00 PM',
    highlights: [
      'Striking red-mineral waterfall cliffs and plunge pool',
      'Easy short drive up from Dumaguete hotels or airport',
      'Combines nicely with Tierra Alta and city landmarks'
    ],
    image: '/images/blog/valencia-pulang-bato.jpg',
    gallery: [
      '/images/blog/valencia-pulang-bato.jpg',
      // Gene - Dec, 25, 2026: swap misplaced Manjuyod image for Dumaguete Boulevard
      // '/images/destinations/negros.jpg'
      '/images/destinations/dumaguete-boulevard-2026.jpg'
    ],
    tourCode: 'GTP23',
    tourSlug: 'negros-dumaguete-tour',
    tourTitle: 'Dumaguete City, Valencia Falls & Apo Island Private Tour'
  },
  {
    id: 'apo-island',
    name: 'Apo Island Turtle Sanctuary',
    island: 'negros',
    location: 'Off Dauin, Dumaguete Area',
    category: 'Marine & Reef',
    coords: [9.0785, 123.2712],
    tagline: 'Protected volcanic island famous for shallow sea turtle snorkeling.',
    description:
      'A scenic boat ride out from Malatapay south of Dumaguete takes you to Apo Island Marine Sanctuary, where green sea turtles graze effortlessly across sunlit coral beds just off the beach.',
    bestTime: '7:30 AM - 12:30 PM',
    highlights: [
      'Reliable sightings of resident green sea turtles',
      'Optional boat coordination added to your Dumaguete tour',
      'Vivid hard coral gardens along calm shallow bays'
    ],
    image: '/images/blog/apo-island.jpg',
    gallery: [
      '/images/blog/apo-island.jpg',
      '/images/tours/moalboal-snorkeling.jpg'
    ],
    tourCode: 'GTP23',
    tourSlug: 'negros-dumaguete-tour',
    tourTitle: 'Dumaguete City, Valencia Falls & Apo Island Private Tour',
    badge: 'Sea Turtles'
  },
  {
    id: 'sipalay-beaches',
    name: 'Sipalay, Perth Paradise & Tinagong Dagat',
    island: 'negros',
    location: 'Sipalay, Southern Negros',
    category: 'Beaches & Islands',
    coords: [9.7519, 122.4044],
    tagline: 'Laid-back coastline of Sugar Beach, rocky islets, and lagoon decks.',
    description:
      'Ride across southern Negros from Dumaguete in our private van to explore Sipalay dramatic turquoise coves, wide golden sands along Sugar Beach, and hilltop viewpoints over Tinagong Dagat.',
    bestTime: 'Full Day or 2D1N Overnight',
    highlights: [
      'Panoramic islet views from Perth Paradise overlook',
      'Relaxed swimming along Sugar Beach and Punta Ballo',
      'Private van direct from Dumaguete City or DGT Airport'
    ],
    // Gene - Dec, 25, 2026: replace Cebu hero and slider shots with Sipalay photos
    // image: '/images/hero/cebu-hero.jpg',
    image: '/images/destinations/sipalay-perth-paradise-2026.jpg',
    gallery: [
      // '/images/hero/cebu-hero.jpg',
      // '/images/slider/slide-1-welcome.jpg'
      '/images/destinations/sipalay-perth-paradise-2026.jpg',
      '/images/destinations/sipalay-sugar-beach-2026.jpg'
    ],
    tourCode: 'GTP24',
    tourSlug: 'negros-sipalay-tour',
    tourTitle: 'Sipalay Beach, Perth Paradise & Tinagong Dagat Tour',
    badge: 'Road Trip'
  },

  // SIQUIJOR (4 spots)
  {
    id: 'paliton-beach',
    name: 'Paliton Beach',
    island: 'siquijor',
    location: 'San Juan, Siquijor',
    category: 'Beaches & Islands',
    coords: [9.1704, 123.4659],
    tagline: 'Palm-fringed white sand cove facing golden sunsets in San Juan.',
    description:
      'Known for leaning coconut palms, clear swimming flats, and glowing twilight skies looking toward Dumaguete, Paliton Beach anchors most Siquijor island day loops.',
    bestTime: '3:30 PM - 6:00 PM (Sunset)',
    highlights: [
      'Calm turquoise shoreline ideal for afternoon swims',
      'Signature Siquijor sunset view facing Negros',
      'Close to San Juan cafes and Siquijor ferry port'
    ],
    image: '/images/destinations/siquijor-paliton.jpg',
    gallery: [
      '/images/destinations/siquijor-paliton.jpg',
      // Gene - Dec, 25, 2026: swap generic hero slider shot for Salagdoong Beach
      // '/images/slider/slide-1-welcome.jpg'
      '/images/destinations/siquijor-salagdoong-2026.jpg'
    ],
    tourCode: 'GTP25',
    tourSlug: 'siquijor-island-highlights-day-tour',
    tourTitle: 'Siquijor Island Day Tour: Paliton Beach, Cambugahay Falls & Lazi Convent',
    badge: 'Sunset Spot'
  },
  {
    id: 'cambugahay-falls',
    name: 'Cambugahay Falls',
    island: 'siquijor',
    location: 'Lazi, Siquijor',
    category: 'Waterfalls',
    coords: [9.1408, 123.6272],
    tagline: 'Three-tiered milky blue pools shaded by jungle vines and palms.',
    description:
      'Descend a short stone staircase into cool, multi-level pools fed by natural springs. Rope swings and quiet lower basins make Cambugahay the island most memorable freshwater stop.',
    bestTime: '8:00 AM - 10:30 AM',
    highlights: [
      'Three tiered jade-blue swimming lagoons',
      'Fun rope swings and bamboo rafts with local guides',
      'Pairs smoothly with Lazi Convent and coastal stops'
    ],
    // Gene - Dec, 25, 2026: use dedicated Salagdoong Beach photo
    // image: '/images/destinations/siquijor-cambugahay.jpg',
    image: '/images/destinations/siquijor-salagdoong-2026.jpg',
    gallery: [
      // '/images/destinations/siquijor-cambugahay.jpg',
      '/images/destinations/siquijor-salagdoong-2026.jpg',
      '/images/destinations/siquijor-paliton.jpg'
    ],
    tourCode: 'GTP25',
    tourSlug: 'siquijor-island-highlights-day-tour',
    tourTitle: 'Siquijor Island Day Tour: Paliton Beach, Cambugahay Falls & Lazi Convent',
    badge: 'Must-See'
  },
  {
    id: 'lazi-convent-balete',
    name: 'Lazi Convent & Old Balete Tree',
    island: 'siquijor',
    location: 'Lazi, Siquijor',
    category: 'Heritage & City',
    coords: [9.1264, 123.6352],
    tagline: '19th-century coral-stone convent and 400-year-old spring-fed balete tree.',
    description:
      'Step back into Spanish-era island history at San Isidro Labrador Church and its sprawling hardwood convent before cooling your feet at the enchanted Old Balete Tree fish-spa spring.',
    bestTime: '10:30 AM - 3:00 PM',
    highlights: [
      'One of the largest historic convents in the Philippines',
      'Natural cold spring flowing directly beneath giant roots',
      'Easy 10-minute drive from Cambugahay Falls'
    ],
    // Gene - Dec, 25, 2026: use dedicated Lazi Convent photo
    // image: '/images/destinations/siquijor-paliton.jpg',
    image: '/images/destinations/siquijor-lazi-convent-2026.jpg',
    gallery: [
      // '/images/destinations/siquijor-paliton.jpg',
      '/images/destinations/siquijor-lazi-convent-2026.jpg',
      '/images/destinations/siquijor-cambugahay.jpg'
    ],
    tourCode: 'GTP25',
    tourSlug: 'siquijor-island-highlights-day-tour',
    tourTitle: 'Siquijor Island Day Tour: Paliton Beach, Cambugahay Falls & Lazi Convent'
  },
  {
    id: 'salagdoong-cangbangag',
    name: 'Salagdoong Beach & Cangbangag',
    island: 'siquijor',
    location: 'Maria, Eastern Siquijor',
    category: 'Beaches & Islands',
    coords: [9.2143, 123.6820],
    tagline: 'Turquoise rocky coves, cliff decks, and hidden jungle cascades.',
    description:
      'Loop east around Siquijor to discover Salagdoong bright aqua cove framed by molave forest and rocky jump platforms, then detour inland to quieter turquoise pools at Cangbangag Falls.',
    bestTime: '9:30 AM - 2:30 PM',
    highlights: [
      'Iconic twin-cove turquoise beach on Siquijor east coast',
      'Shaded man-made molave forest drive leading to the bay',
      'Quiet waterfall detour at Cangbangag Falls'
    ],
    // Gene - Dec, 25, 2026: use dedicated Salagdoong Beach photo
    // image: '/images/destinations/siquijor-cambugahay.jpg',
    image: '/images/destinations/siquijor-salagdoong-2026.jpg',
    gallery: [
      // '/images/destinations/siquijor-cambugahay.jpg',
      '/images/destinations/siquijor-salagdoong-2026.jpg',
      '/images/destinations/siquijor-paliton.jpg'
    ],
    tourCode: 'GTP26',
    tourSlug: 'siquijor-waterfalls-coastal-escape',
    tourTitle: 'Siquijor Waterfalls, Salagdoong Beach & Coastal Heritage Tour'
  }
]

// Gene - Dec, 24, 2026: Visayas arrival airports for pickup planning and island transfers
export const mapAirports: MapAirport[] = [
  {
    id: 'ceb',
    iata: 'CEB',
    name: 'Mactan-Cebu International Airport',
    shortName: 'Cebu Airport',
    island: 'cebu',
    city: 'Lapu-Lapu City, Mactan Island, Cebu',
    airportType: 'International',
    coords: [10.3075, 123.9794],
    summary:
      'Main international and domestic gateway to Central Visayas, located on Mactan Island near our Lapu-Lapu base.',
    flightNotes: 'Direct domestic flights from Manila, Davao, Clark, and regional hubs plus international routes.',
    pickupNote: 'About 15 to 20 mins from Mactan resorts and our Lapu-Lapu office. Private pickups available 24/7.',
    tourLink: '/tours?category=cebu',
    calloutOffset: [76, -4]
  },
  {
    id: 'tag',
    iata: 'TAG',
    name: 'Bohol-Panglao International Airport',
    shortName: 'Bohol-Panglao',
    island: 'bohol',
    city: 'Panglao Island, Bohol',
    airportType: 'International',
    coords: [9.5642, 123.7654],
    summary:
      'Modern gateway on Panglao Island for Bohol Countryside tours, Chocolate Hills, Loboc River, and Balicasag island hopping.',
    flightNotes: 'Frequent daily flights from Manila, Clark, and Davao alongside select international services.',
    pickupNote: 'Roughly 10 mins from Alona Beach resorts and 35 mins from Tagbilaran City.',
    tourLink: '/tours?category=bohol',
    calloutOffset: [68, 38]
  },
  {
    id: 'dgt',
    iata: 'DGT',
    name: 'Sibulan Airport (Dumaguete)',
    shortName: 'Dumaguete',
    island: 'negros',
    city: 'Sibulan, Negros Oriental',
    airportType: 'Domestic',
    coords: [9.3337, 123.3005],
    summary:
      'Closest airport to Dumaguete City, Valencia waterfalls, Apo Island jump-off, and Siquijor ferry connections.',
    flightNotes: 'Daily domestic flights connecting through Manila and Cebu.',
    pickupNote: 'Our Dumaguete-based private van meets arrivals right outside the terminal for city, Apo, or Sipalay trips.',
    tourLink: '/tours?category=negros',
    calloutOffset: [-76, -54]
  },
  {
    id: 'bcd',
    iata: 'BCD',
    name: 'Bacolod-Silay International Airport',
    shortName: 'Bacolod-Silay',
    island: 'negros',
    city: 'Silay City, Negros Occidental',
    airportType: 'Domestic / Regional',
    coords: [10.7764, 123.0147],
    summary:
      'Northern Negros arrival gateway for travelers heading south toward Sipalay beaches or cross-island transfers.',
    flightNotes: 'Multiple daily domestic connections from Manila, Cebu, and Davao.',
    pickupNote: 'Gateway pin only for Negros Occidental arrivals. Ask us for custom road transfers south to Sipalay or Dumaguete.',
    tourLink: '/tours?category=negros',
    calloutOffset: [0, 0]
  }
]

// Gene - Dec, 24, 2026: 12 well-known stay and pickup hubs across Cebu, Bohol, Negros (Dumaguete & Sipalay), and Siquijor
export const mapHotels: MapHotel[] = [
  {
    id: 'shangri-la-mactan',
    name: 'Shangri-La Mactan, Cebu',
    shortName: 'Shangri-La Mactan',
    island: 'cebu',
    area: 'Punta Engano, Mactan Island, Cebu',
    tier: '5-Star Beach Resort',
    coords: [10.3080, 124.0195],
    summary:
      'Flagship beachfront resort on Mactan Peninsula with a private marine sanctuary, oceanfront pools, and family villas.',
    pickupNote: 'Direct lobby pickup about 20 mins from CEB airport and 15 mins from our Lapu-Lapu base.',
    nearbySpots: ['Mactan Island Hopping', 'Cebu City Heritage District'],
    tourLink: '/tours?category=cebu'
  },
  {
    id: 'plantation-bay-mactan',
    name: 'Plantation Bay Resort and Spa',
    shortName: 'Plantation Bay',
    island: 'cebu',
    area: 'Marigondon, Mactan Island, Cebu',
    tier: 'Lagoon Resort',
    coords: [10.2614, 123.9826],
    summary:
      'Sprawling saltwater lagoon resort known for colonial-style villas, calm swimming coves, and family-friendly activities.',
    pickupNote: 'Easy private van staging at the main gate for South Cebu early departures and island-hopping trips.',
    nearbySpots: ['Mactan Island Hopping', 'Cebu City Heritage District'],
    tourLink: '/tours?category=cebu'
  },
  {
    id: 'radisson-blu-cebu',
    name: 'Radisson Blu Cebu',
    shortName: 'Radisson Blu',
    island: 'cebu',
    area: 'SM City & Port Area, Cebu City',
    tier: '5-Star City Hotel',
    coords: [10.3105, 123.9197],
    summary:
      'Central city hotel connected to SM City Cebu and minutes from Pier 1 ferries bound for Bohol.',
    pickupNote: 'Fast morning pickup for Bohol fast-craft transfers, city tours, and South Cebu highway routes.',
    nearbySpots: ['Cebu City Heritage District', 'Sirao Garden & Busay Highlands'],
    tourLink: '/tours?category=cebu'
  },
  {
    id: 'nustar-fili-cebu',
    name: 'NUSTAR Resort & Fili Hotel Cebu',
    shortName: 'NUSTAR / Fili',
    island: 'cebu',
    area: 'South Road Properties (SRP), Cebu City',
    tier: '5-Star Waterfront Resort',
    coords: [10.2717, 123.8819],
    summary:
      'Modern bayfront complex along SRP offering Filipino-inspired Fili Hotel suites, dining, and quick coastal highway access.',
    pickupNote: 'Convenient southern city exit point for Oslob, Kawasan canyoneering, and Moalboal trips.',
    nearbySpots: ['Cebu City Heritage District', 'Simala Shrine'],
    tourLink: '/tours?category=cebu'
  },
  {
    id: 'henann-alona-bohol',
    name: 'Henann Resort Alona Beach',
    shortName: 'Henann Alona',
    island: 'bohol',
    area: 'Alona Beach, Panglao, Bohol',
    tier: '5-Star Beach Resort',
    coords: [9.5495, 123.7765],
    summary:
      'Popular beachfront resort right along Alona Beach with expansive lagoon pools and direct boat-hop access.',
    pickupNote: 'About 10 mins from Bohol-Panglao Airport (TAG). Private vans pick up at the main lobby for countryside loops.',
    nearbySpots: ['Panglao & Balicasag Island', 'Loboc River Floating Cruise'],
    tourLink: '/tours?category=bohol'
  },
  {
    id: 'oceanica-resort-panglao',
    name: 'Oceanica Resort Panglao',
    shortName: 'Oceanica Panglao',
    island: 'bohol',
    area: 'Bolod Beach, Panglao, Bohol',
    tier: 'Beachfront Resort',
    coords: [9.5525, 123.7983],
    summary:
      'Wide powdery white-sand beachfront property (formerly Bohol Beach Club) set along a quieter stretch of Panglao.',
    pickupNote: 'Roughly 15 mins from TAG airport with smooth driveway access for day-tour pickups.',
    nearbySpots: ['Panglao & Balicasag Island', 'Philippine Tarsier Sanctuary'],
    tourLink: '/tours?category=bohol'
  },
  {
    id: 'bellevue-bohol',
    name: 'The Bellevue Resort Bohol',
    shortName: 'Bellevue Bohol',
    island: 'bohol',
    area: 'Doljo Beach, Panglao, Bohol',
    tier: '5-Star Beach Resort',
    coords: [9.5878, 123.7309],
    summary:
      'Quiet upscale resort facing Doljo sunset cove with infinity pool views and spacious family rooms.',
    pickupNote: 'Around 15 mins from TAG airport; ideal home base for relaxed 3D2N Bohol packages.',
    nearbySpots: ['Panglao & Balicasag Island', 'Chocolate Hills'],
    tourLink: '/tours?category=bohol'
  },
  {
    id: 'hotel-essencia-dumaguete',
    name: 'Hotel Essencia',
    shortName: 'Hotel Essencia',
    island: 'negros',
    area: 'Downtown Dumaguete City, Negros Oriental',
    tier: 'City Landmark Hotel',
    coords: [9.3102, 123.3079],
    summary:
      'Well-known downtown stay steps from Silliman University, Quezon Park, and seafront dining on Rizal Boulevard.',
    pickupNote: 'Close to our Dumaguete-based van hub for city tours, Valencia waterfalls, Apo Island, and Sipalay drives.',
    nearbySpots: ['Dumaguete City & Rizal Boulevard', 'Valencia & Pulangbato Falls'],
    tourLink: '/tours?category=negros'
  },
  {
    id: 'atmosphere-resorts-dauin',
    name: 'Atmosphere Resorts & Spa',
    shortName: 'Atmosphere Dauin',
    island: 'negros',
    area: 'Dauin Coast, Negros Oriental',
    tier: 'Luxury Dive & Beach Resort',
    coords: [9.1598, 123.2443],
    summary:
      'Boutique beachfront dive and wellness resort along Dauin facing Apo Island with coconut-grove suites and infinity pools.',
    pickupNote: 'Direct coastal pickup south of Dumaguete, right on the jump-off corridor to Apo Island boats.',
    nearbySpots: ['Apo Island Turtle Sanctuary', 'Dumaguete City & Rizal Boulevard'],
    tourLink: '/tours?category=negros'
  },
  {
    id: 'perth-paradise-sipalay',
    name: 'Perth Paradise Resort',
    shortName: 'Perth Paradise',
    island: 'negros',
    area: 'Punta Ballo, Sipalay City, Southern Negros',
    tier: 'Viewpoint & Lagoon Resort',
    coords: [9.7042, 122.3897],
    summary:
      'Cliffside Sipalay favorite overlooking Tinagong Dagat limestone islets with a signature hillside infinity pool.',
    pickupNote: 'Reached by our private Dumaguete-to-Sipalay van route for day tours or overnight southern Negros stays.',
    nearbySpots: ['Sipalay, Perth Paradise & Tinagong Dagat'],
    tourLink: '/tours?category=negros'
  },
  {
    id: 'coco-grove-siquijor',
    name: 'Coco Grove Beach Resort',
    shortName: 'Coco Grove',
    island: 'siquijor',
    area: 'Tubod, San Juan, Siquijor',
    tier: 'Beachfront Resort',
    coords: [9.1421, 123.5120],
    summary:
      'Siquijor longest-running beachfront sanctuary set along a protected coral reef with pools and sunset dining.',
    pickupNote: 'Short ride from Siquijor port and an easy start point for coastal, Paliton, and waterfall tours.',
    nearbySpots: ['Paliton Beach', 'Cambugahay Falls'],
    tourLink: '/tours?category=siquijor'
  },
  {
    id: 'infinity-heights-siquijor',
    name: 'Infinity Heights Resort',
    shortName: 'Infinity Heights',
    island: 'siquijor',
    area: 'Pili, Siquijor',
    tier: 'Hilltop View Resort',
    coords: [9.2128, 123.5575],
    summary:
      'Elevated boutique stay known for wide ocean-and-sunset vistas over northern Siquijor and a peaceful hilltop pool.',
    pickupNote: 'Private car or van pickup available right from the hilltop lobby for full-island loops.',
    nearbySpots: ['Lazi Convent & Old Balete Tree', 'Salagdoong Beach & Cangbangag'],
    tourLink: '/tours?category=siquijor'
  }
]

// Gene - Dec, 24, 2026: 8 real seaports and RoRo terminals (2 per island) linking Cebu, Bohol, Negros, and Siquijor
export const mapPorts: MapPort[] = [
  {
    id: 'cebu-pier-1',
    name: 'Cebu Port (Pier 1 Terminal)',
    shortName: 'Cebu Pier 1',
    island: 'cebu',
    municipality: 'Cebu City Port Area, Cebu',
    portType: 'Fast Craft & RoRo',
    coords: [10.2935, 123.9048],
    summary:
      'Main passenger terminal in downtown Cebu City for fast-craft and ferry trips across the Visayas.',
    connections: [
      'Tagbilaran Port, Bohol (~2 hrs fast craft)',
      'Tubigon Port, Bohol (~1 hr fast craft / ~2.5 hrs RoRo)',
      'Dumaguete & Siquijor ferry connections'
    ],
    pickupNote: 'Private van drop-off and pickup right outside Pier 1 gate, minutes from Fort San Pedro and downtown hotels.',
    tourLink: '/tours?category=cebu'
  },
  {
    id: 'liloan-santander-port',
    name: 'Liloan Port (Santander)',
    shortName: 'Liloan RoRo',
    island: 'cebu',
    municipality: 'Santander, Southern Cebu',
    portType: 'RoRo & Fast Craft',
    coords: [9.4166, 123.3030],
    summary:
      'Southernmost Cebu RoRo and passenger jump-off closest to Oslob whale sharks and Dumaguete across Tanon Strait.',
    connections: [
      'Sibulan Port, Negros Oriental (~25 min RoRo / fast craft)'
    ],
    pickupNote: 'About 20 mins past Oslob. Smooth transfer hub between South Cebu tours and our Dumaguete-based van.',
    tourLink: '/tours?category=cebu'
  },
  {
    id: 'tagbilaran-port',
    name: 'Tagbilaran City Seaport',
    shortName: 'Tagbilaran Port',
    island: 'bohol',
    municipality: 'Tagbilaran City, Bohol',
    portType: 'Fast Craft & RoRo',
    coords: [9.6488, 123.8468],
    summary:
      'Primary Bohol passenger gateway linking fast-craft arrivals directly to countryside tours and Panglao resorts.',
    connections: [
      'Cebu Pier 1 (~2 hrs fast craft)',
      'Dumaguete Port, Negros (~2 hrs fast craft)',
      'Larena Port, Siquijor (~1.5 hrs fast craft)'
    ],
    pickupNote: 'Our driver waits at the port exit with a name sign for Bohol Countryside pickups or 30-min rides to Panglao.',
    tourLink: '/tours?category=bohol'
  },
  {
    id: 'tubigon-port',
    name: 'Tubigon RoRo Port',
    shortName: 'Tubigon RoRo',
    island: 'bohol',
    municipality: 'Tubigon, Northern Bohol',
    portType: 'RoRo & Fast Craft',
    coords: [9.9564, 123.9578],
    summary:
      'Shorter Cebu-to-Bohol sea crossing favored by vehicle RoRo ferries and travelers heading inland toward Chocolate Hills.',
    connections: [
      'Cebu City Port (~1 hr fast craft / ~2.5 hrs RoRo)'
    ],
    pickupNote: 'Convenient alternative arrival pier roughly 1 hour drive north of Tagbilaran and Carmen.',
    tourLink: '/tours?category=bohol'
  },
  {
    id: 'dumaguete-port',
    name: 'Dumaguete City Seaport',
    shortName: 'Dumaguete Port',
    island: 'negros',
    municipality: 'Dumaguete City, Negros Oriental',
    portType: 'Fast Craft & RoRo',
    coords: [9.3125, 123.3106],
    summary:
      'Bustling seafront terminal just north of Rizal Boulevard connecting Negros Oriental to Siquijor and Bohol.',
    connections: [
      'Siquijor Pier (~45-60 min fast craft / ~1.5 hrs RoRo)',
      'Larena Port, Siquijor (RoRo & fast craft)',
      'Tagbilaran Port, Bohol (~2 hrs fast craft)'
    ],
    pickupNote: 'Right beside our Dumaguete van hub for immediate transfers to hotels, Valencia falls, Apo Island, or Sipalay.',
    tourLink: '/tours?category=negros'
  },
  {
    id: 'sibulan-port',
    name: 'Sibulan RoRo Port',
    shortName: 'Sibulan RoRo',
    island: 'negros',
    municipality: 'Sibulan, Negros Oriental',
    portType: 'RoRo & Fast Craft',
    coords: [9.3619, 123.2854],
    summary:
      'Fastest vehicle RoRo and boat crossing from southern Cebu straight into the Dumaguete area.',
    connections: [
      'Liloan Port, Santander Cebu (~25 min RoRo / fast craft)'
    ],
    pickupNote: 'Only 10 mins north of Dumaguete Airport (DGT) and 15 mins from downtown Rizal Boulevard.',
    tourLink: '/tours?category=negros'
  },
  {
    id: 'siquijor-port',
    name: 'Siquijor Pier',
    shortName: 'Siquijor Pier',
    island: 'siquijor',
    municipality: 'Siquijor Town, Siquijor',
    portType: 'Fast Craft & RoRo',
    coords: [9.2180, 123.5122],
    summary:
      'Popular arrival pier closest to San Juan resorts, Paliton Beach sunsets, and Siquijor day-tour coastal loops.',
    connections: [
      'Dumaguete Port, Negros (~45-60 min fast craft / ~1.5 hrs RoRo)'
    ],
    pickupNote: 'Easy 15-min drive south to San Juan hotels and Paliton Beach for sunset arrivals.',
    tourLink: '/tours?category=siquijor'
  },
  {
    id: 'larena-port',
    name: 'Larena RoRo Port',
    shortName: 'Larena RoRo',
    island: 'siquijor',
    municipality: 'Larena, Northern Siquijor',
    portType: 'RoRo & Fast Craft',
    coords: [9.2513, 123.5904],
    summary:
      'Deep-water RoRo port on the northern bay linking Siquijor with Bohol fast craft and larger vehicle ferries.',
    connections: [
      'Tagbilaran Port, Bohol (~1.5 hrs fast craft)',
      'Dumaguete Port, Negros (RoRo & fast craft)',
      'Cebu City via Tagbilaran / direct ferry'
    ],
    pickupNote: 'Great entry point for looping east toward Salagdoong Beach or south toward Lazi and Cambugahay Falls.',
    tourLink: '/tours?category=siquijor'
  }
]
