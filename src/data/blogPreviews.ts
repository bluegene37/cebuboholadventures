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

// Gene - Dec, 25, 2026: sync preview count and top 3 cards with the new Dec 2026 guides in blog.ts
// export const totalBlogPostsCount = 15
// export const totalBlogPostsCount = 10
export const totalBlogPostsCount = 14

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
