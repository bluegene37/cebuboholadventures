// Gene - Dec, 24, 2026: lightweight homepage preview subset so HomeView does not bundle all 15 full blog articles
export interface BlogPreview {
  id: number
  slug: string
  title: string
  category: string
  date: string
  readTime: string
  excerpt: string
  image: string
}

// Gene - Dec, 30, 2026: sync preview count, top 3 cards, and lightweight tour->guide lookup after adding 3 more 2026 guides
// export const totalBlogPostsCount = 17
// export const totalBlogPostsCount = 20
// Gene - Dec, 31, 2026: bump active blog post count to 24 after adding 4 Visayas cluster guides
export const totalBlogPostsCount = 24

/*
export const featuredBlogPreviews: BlogPreview[] = [
  {
    id: 3769,
    slug: 'cebu-twin-city-tour-the-best-itineraries',
    title: 'Cebu Twin City Tour - The Best Itineraries',
    category: 'Heritage & City',
    date: 'August 16, 2018',
    readTime: '3 min read',
    excerpt: "In this twin city tour itinerary, it'll let you know, see and experience the rich history of Cebu dating back 1500's when Antonio Pigafetta documented Ferdinand Magellan's expedition that resulted in the first...",
    image: '/images/blog/cebu-twin-city.jpg'
  },
  {
    id: 3628,
    slug: 'mactan-shrine',
    title: 'MACTAN SHRINE: A bronze Statue Shrine or Lapu-Lapu Shrine',
    category: 'Heritage & City',
    date: 'May 31, 2018',
    readTime: '6 min read',
    excerpt: 'MACTAN SHRINE: Lapu-Lapu Shrine is a 20 meters (66 ft.) bronze statue in Punta Engaño, Lapu-Lapu City, Cebu, Philippines, erected in honor of Lapu-Lapu, a native leader who defeated Spanish soldiers led by the...',
    image: '/images/blog/mactan-shrine.jpg'
  },
  {
    id: 2242,
    slug: 'dancing-waves-apo-island-sea-turtle',
    title: 'The Dancing Waves of Apo Island',
    category: 'Negros & Neighboring Islands',
    date: 'February 4, 2018',
    readTime: '5 min read',
    excerpt: 'APO ISLAND - THE MOST INTERESTING TOUR I EVER HAD.',
    image: '/images/blog/apo-island.jpg'
  }
]
*/
/*
export const featuredBlogPreviews: BlogPreview[] = [
  {
    id: 4004,
    slug: 'bohol-countryside-ferry-day-trip-guide',
    title: 'Bohol Day Trip from Cebu: Ferry Timing, Chocolate Hills, Tarsiers & Loboc River',
    category: 'Bohol Guides',
    date: 'December 25, 2026',
    readTime: '5 min read',
    excerpt: 'How to time the Cebu Pier 1 fast craft, order your countryside stops around midday crowds, and still catch an easy evening ferry back or drop off in Panglao.',
    image: '/images/tours/chocolate-hills.jpg'
  },
  {
    id: 4003,
    slug: 'siquijor-island-day-trip-guide',
    title: 'Siquijor Island Day Trip Guide: Paliton Beach, Cambugahay Falls & Lazi Convent',
    category: 'Siquijor Guides',
    date: 'December 25, 2026',
    readTime: '5 min read',
    excerpt: 'Practical ferry routes from Dumaguete and Bohol, the best loop order for Cambugahay Falls and Lazi Convent, and timing sunset at Paliton Beach.',
    image: '/images/destinations/siquijor-salagdoong-2026.jpg'
  },
  {
    id: 4002,
    slug: 'dumaguete-sipalay-road-trip-guide',
    title: 'Dumaguete to Sipalay Road Trip: Sugar Beach, Perth Paradise & Tinagong Dagat',
    category: 'Negros & Neighboring Islands',
    date: 'December 25, 2026',
    readTime: '5 min read',
    excerpt: 'Planning the 3.5 to 4 hour coastal drive from Dumaguete to Sipalay, deciding between a day trip and 2D1N stay, and pairing stops with Valencia or Apo Island.',
    image: '/images/destinations/sipalay-perth-paradise-2026.jpg'
  }
]
*/
/*
export const featuredBlogPreviews: BlogPreview[] = [
  {
    id: 4007,
    slug: 'cebu-bohol-siquijor-4-day-private-itinerary-cost-2026',
    title: 'Cebu, Bohol & Siquijor 4-Day Private Itinerary (2026): Ferry Routes & Real Group Budget',
    category: 'Multi-Island Planning',
    date: 'December 30, 2026',
    readTime: '6 min read',
    excerpt: 'How to connect South Cebu, Bohol, and Siquijor in 4 to 5 days without backtracking, including realistic ferry times and per-person private group costs.',
    image: '/images/destinations/siquijor-paliton.jpg'
  },
  {
    id: 4006,
    slug: 'private-van-with-driver-cebu-bohol-rates-guide',
    title: 'Private Car & Van with Driver in Cebu & Bohol (2026): Real Per-Person Group Costs',
    category: 'Planning & Budgets',
    date: 'December 30, 2026',
    readTime: '5 min read',
    excerpt: 'How private sedan, SUV, and Toyota Hi-Ace van pricing scales from 2 to 12 guests in Cebu and Bohol, plus what fits inside with suitcases.',
    image: '/images/fleet/grandia-2022.jpg'
  },
  {
    id: 4005,
    slug: 'cebu-airport-to-oslob-moalboal-bohol-transfer-guide',
    title: 'Mactan-Cebu Airport (CEB) Arrival Guide: Transfers to Oslob, Moalboal & Bohol Pier 1',
    category: 'Cebu Guides',
    date: 'December 30, 2026',
    readTime: '5 min read',
    excerpt: 'Real drive times from Mactan-Cebu International Airport (CEB) to Cebu Pier 1, Moalboal, Kawasan Falls, and Oslob, plus how to time day-one pickups.',
    image: '/images/tours/kawasan-lagoon-2026.jpg'
  }
]
*/
export const featuredBlogPreviews: BlogPreview[] = [
  {
    id: 4010,
    slug: 'oceanjet-cebu-to-bohol-ferry-guide-2026',
    title: 'OceanJet Cebu to Bohol Ferry Guide (2026): Pier 1 Check-In, Luggage & Port Pickups',
    category: 'Bohol Guides',
    date: 'December 30, 2026',
    readTime: '5 min read',
    excerpt: 'Step-by-step Cebu Pier 1 boarding tips, check-in luggage fees, cabin class differences, and how to link your Tagbilaran arrival directly to a private Bohol tour.',
    image: '/images/tours/loboc-river.jpg'
  },
  {
    id: 4009,
    slug: 'moalboal-vs-oslob-south-cebu-tour-guide',
    title: 'Moalboal vs. Oslob (2026): Which South Cebu Private Tour Fits Your Group?',
    category: 'Cebu Guides',
    date: 'December 30, 2026',
    readTime: '5 min read',
    excerpt: 'Comparing drive times, wake-up hours, kid-friendliness, and 2026 private group costs for Moalboal sardines and Kawasan Falls versus Oslob whale sharks and Sumilon Island.',
    image: '/images/tours/moalboal-snorkeling.jpg'
  },
  {
    id: 4008,
    slug: 'dumaguete-to-apo-island-turtle-snorkeling-guide',
    title: 'Dumaguete to Apo Island Turtle Snorkeling Guide (2026): Boats & Private Transfers',
    category: 'Negros & Neighboring Islands',
    date: 'December 30, 2026',
    readTime: '5 min read',
    excerpt: 'How to pair Dumaguete City, Dauin, and Valencia with a smooth morning boat out from Malatapay to snorkel with green sea turtles at Apo Island.',
    image: '/images/destinations/dumaguete-boulevard-2026.jpg'
  }
]

// Gene - Dec, 30, 2026: lightweight tour-to-guide internal links so TourDetailView stays small without bundling all blog text
export interface GuideLinkSummary {
  slug: string
  title: string
  readTime: string
  category: string
  relatedTourSlug: string
}

export const tourRelatedGuides: GuideLinkSummary[] = [
  {
    slug: 'oceanjet-cebu-to-bohol-ferry-guide-2026',
    title: 'OceanJet Cebu to Bohol Ferry Guide (2026): Pier 1 Check-In, Luggage & Port Pickups',
    readTime: '5 min read',
    category: 'Bohol Guides',
    relatedTourSlug: 'bohol-countryside-tour'
  },
  {
    slug: 'bohol-countryside-ferry-day-trip-guide',
    title: 'Bohol Day Trip from Cebu: Ferry Timing, Chocolate Hills, Tarsiers & Loboc River',
    readTime: '5 min read',
    category: 'Bohol Guides',
    relatedTourSlug: 'bohol-countryside-tour'
  },
  {
    slug: 'moalboal-vs-oslob-south-cebu-tour-guide',
    title: 'Moalboal vs. Oslob (2026): Which South Cebu Private Tour Fits Your Group?',
    readTime: '5 min read',
    category: 'Cebu Guides',
    relatedTourSlug: '2d1n-moalboal-oslob'
  },
  {
    slug: 'cebu-airport-to-oslob-moalboal-bohol-transfer-guide',
    title: 'Mactan-Cebu Airport (CEB) Arrival Guide: Transfers to Oslob, Moalboal & Bohol Pier 1',
    readTime: '5 min read',
    category: 'Cebu Guides',
    relatedTourSlug: '2d1n-moalboal-oslob'
  },
  {
    slug: 'dumaguete-to-apo-island-turtle-snorkeling-guide',
    title: 'Dumaguete to Apo Island Turtle Snorkeling Guide (2026): Boats & Private Transfers',
    readTime: '5 min read',
    category: 'Negros & Neighboring Islands',
    relatedTourSlug: 'negros-dumaguete-tour'
  },
  {
    slug: 'dumaguete-sipalay-road-trip-guide',
    title: 'Dumaguete to Sipalay Road Trip: Sugar Beach, Perth Paradise & Tinagong Dagat',
    readTime: '5 min read',
    category: 'Negros & Neighboring Islands',
    relatedTourSlug: 'negros-sipalay-tour'
  },
  {
    slug: 'cebu-bohol-siquijor-4-day-private-itinerary-cost-2026',
    title: 'Cebu, Bohol & Siquijor 4-Day Private Itinerary (2026): Ferry Routes & Real Group Budget',
    readTime: '6 min read',
    category: 'Multi-Island Planning',
    relatedTourSlug: '4d3n-cebu-moalboal-oslob-bohol'
  },
  {
    slug: 'private-van-with-driver-cebu-bohol-rates-guide',
    title: 'Private Car & Van with Driver in Cebu & Bohol (2026): Real Per-Person Group Costs',
    readTime: '5 min read',
    category: 'Planning & Budgets',
    relatedTourSlug: '3d2n-cebu-bohol-twin-island-tour'
  },
  {
    slug: 'siquijor-island-day-trip-guide',
    title: 'Siquijor Island Day Trip Guide: Paliton Beach, Cambugahay Falls & Lazi Convent',
    readTime: '5 min read',
    category: 'Siquijor Guides',
    relatedTourSlug: 'siquijor-island-highlights-day-tour'
  },
  {
    slug: 'moalboal-sardine-run-kawasan-canyoneering-guide',
    title: 'Moalboal Sardine Run & Kawasan Canyoneering: Planning Your South Cebu Adventure',
    readTime: '5 min read',
    category: 'Cebu Guides',
    relatedTourSlug: 'moalboal-sardine-run-turtle-snorkeling'
  },
  // Gene - Dec, 31, 2026: link 4 new Visayas cluster guides to their dedicated packages
  {
    slug: 'dumaguete-to-siquijor-ferry-day-trip-guide',
    title: 'Dumaguete to Siquijor Ferry & Day Trip Guide (2026-2027): Port Tips, Schedules & Private Car Loop',
    readTime: '5 min read',
    category: 'Siquijor Guides',
    relatedTourSlug: '2d1n-dumaguete-apo-island-siquijor-combo'
  },
  {
    slug: 'manjuyod-sandbar-bais-dolphin-watching-tide-guide',
    title: 'Manjuyod Sandbar & Bais Dolphin Watching Tide Guide: Best Departure Hours from Dumaguete',
    readTime: '5 min read',
    category: 'Negros & Neighboring Islands',
    relatedTourSlug: 'manjuyod-sandbar-bais-dolphin-watching-tour'
  },
  {
    slug: 'panglao-balicasag-island-hopping-complete-guide',
    title: 'Panglao & Balicasag Island Hopping Guide: Turtle Sanctuary Quotas, Sunrise Boats & Countryside Combos',
    readTime: '5 min read',
    category: 'Bohol Guides',
    relatedTourSlug: 'panglao-balicasag-island-hopping-bohol'
  },
  {
    slug: 'cebu-to-bantayan-island-private-van-ferry-guide',
    title: 'Cebu to Bantayan Island Travel Guide: Private Van to Hagnaya Port, RoRo Ferries & 2D1N Santa Fe Tips',
    readTime: '5 min read',
    category: 'Cebu Guides',
    relatedTourSlug: 'bantayan-island-2d1n-private-beach-escape'
  }
]
