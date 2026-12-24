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

export const totalBlogPostsCount = 15

export const featuredBlogPreviews: BlogPreview[] = [
  {
    id: 3789,
    slug: 'afffordable-tour-packages-for-cebu-and-bohol',
    title: 'AFFFORDABLE TOUR PACKAGES for CEBU and BOHOL',
    category: 'Tour Packages',
    date: 'August 25, 2018',
    readTime: '4 min read',
    excerpt: 'If you wanna explore the island of Cebu and Bohol then we are the perfect agency for you.',
    image: '/images/blog/affordable-packages.jpg'
  },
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
    id: 3654,
    slug: 'balay-negrense',
    title: 'BALAY NEGRENSE',
    category: 'Negros & Neighboring Islands',
    date: 'June 1, 2018',
    readTime: '7 min read',
    excerpt: 'Shortly after Spanish-American War and the Philippines had been ceded Spain to the United States, Victor decided to build another house right in the town of Silay (the exact date when this house was actually...',
    image: '/images/blog/balay-negrense.jpg'
  }
]
