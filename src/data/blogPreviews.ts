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

// Gene - Dec, 25, 2026: match the 10 active blog posts and first 3 entries in blog.ts
// export const totalBlogPostsCount = 15
export const totalBlogPostsCount = 10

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
