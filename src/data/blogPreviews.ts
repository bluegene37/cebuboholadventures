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

// Gene - Dec, 30, 2026: sync preview count and top 3 cards after adding 3 Path A SEO guides in blog.ts
// export const totalBlogPostsCount = 14
export const totalBlogPostsCount = 17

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
