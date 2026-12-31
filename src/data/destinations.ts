/*
export interface Destination {
  id: string;
  name: string;
  tag: string;
  description: string;
  image: string;
  tourCount?: number;
}

export const destinations: Destination[] = [
  {
    id: 'oslob',
    name: 'Oslob',
    tag: 'Whale Shark Haven',
    description: 'World-famous coastal sanctuary for gentle whale sharks and the ethereal misty curtain of Tumalog Falls.',
    image: '/images/destinations/oslob.jpg',
    tourCount: 2
  },
  {
    id: 'badian',
    name: 'Badian & Kawasan',
    tag: 'Canyoneering & Waterfalls',
    description: 'Iconic turquoise river gorges, thrilling cliff jumps, and the multi-tier cascades of Kawasan Falls.',
    image: '/images/destinations/badian.jpg',
    tourCount: 2
  },
  {
    id: 'moalboal',
    name: 'Moalboal',
    tag: 'Marine Safari',
    description: 'Millions of swirling sardines just meters from the shore, wild sea turtles, and vibrant coral walls at Pescador Island.',
    image: '/images/destinations/moalboal.jpg',
    tourCount: 1
  },
  {
    id: 'bohol',
    name: 'Bohol Island',
    tag: 'Natural Wonders',
    description: 'Over 1,200 conical Chocolate Hills, wide-eyed Philippine tarsiers, and relaxing Loboc River floating restaurant cruises.',
    image: '/images/destinations/bohol.jpg',
    tourCount: 2
  },
  {
    id: 'bantayan',
    name: 'Bantayan Island',
    tag: 'Tropical Beaches',
    description: 'Powder-white sandbars, crystalline azure waters, cliff jumps at Virgin Island, and authentic laid-back island living.',
    image: '/images/destinations/bantayan.jpg',
    tourCount: 1
  }
]
*/

// Gene - Dec, 24, 2026: expanded destinations plus regional guides, 10 spot videos, and photo gallery from WP page 922
export interface Destination {
  id: string
  name: string
  tag: string
  description: string
  image: string
  tourCount: number
  tourLink: string
}

// Gene - Dec, 25, 2026: allow optional local poster thumbnail on SpotVideo so video cards never render black
/*
export interface SpotVideo {
  id: string
  title: string
  subtitle: string
  url: string
}
*/
export interface SpotVideo {
  id: string
  title: string
  subtitle: string
  url: string
  poster?: string
}

export interface RegionalGuide {
  id: string
  title: string
  summary: string
  image: string
  links: { label: string; url: string }[]
}

export interface GalleryPhoto {
  src: string
  title: string
  location: string
}

// Gene - Dec, 31, 2026: compute exact destination tour counts from live tourPackages so counts stay synced
import { tourPackages } from './tours'

function countToursForLink(tourLink: string): number {
  const url = new URL(`http://x${tourLink}`)
  const cat = url.searchParams.get('category')
  const search = url.searchParams.get('search')?.toLowerCase()
  return tourPackages.filter(t => {
    if (cat && t.category !== cat) return false
    if (search) {
      return (
        t.title.toLowerCase().includes(search) ||
        t.tagline.toLowerCase().includes(search) ||
        (t.code || '').toLowerCase().includes(search) ||
        t.highlights.some(h => h.toLowerCase().includes(search))
      )
    }
    return true
  }).length
}

// Gene - Dec, 25, 2026: sync tour counts to active tours and hide Mactan/Bantayan cards with no active packages
export const destinations: Destination[] = [
  {
    id: 'oslob',
    name: 'Oslob',
    tag: 'Whale Shark Haven',
    description: 'Home to Tan-awan whale shark watching (butanding) and the misty curtain cascades of Tumalog Falls in Southern Cebu.',
    image: '/images/destinations/oslob.jpg',
    // tourCount: 5,
    // tourCount: 7,
    tourCount: countToursForLink('/tours?search=Oslob'),
    tourLink: '/tours?search=Oslob'
  },
  {
    id: 'badian',
    name: 'Badian & Kawasan',
    tag: 'Canyoneering & Waterfalls',
    description: 'Three-tiered turquoise waterfalls, jungle canyon treks, and cliff jumps along the Matutinao and Kanlaob river gorges.',
    image: '/images/destinations/badian.jpg',
    // tourCount: 4,
    // tourCount: 5,
    tourCount: countToursForLink('/tours?search=Kawasan'),
    tourLink: '/tours?search=Kawasan'
  },
  {
    id: 'sumilon',
    name: 'Sumilon Island',
    tag: 'Shifting White Sandbar',
    description: 'A 24-hectare coral island and the first Philippine marine sanctuary (1974), known for its shifting white sandbar and clear lagoons.',
    image: '/images/destinations/sumilon.jpg',
    // tourCount: 3,
    // tourCount: 4,
    tourCount: countToursForLink('/tours?search=Sumilon'),
    tourLink: '/tours?search=Sumilon'
  },
  // Gene - Dec, 25, 2026: hide Mactan Island Hopping card while no active Mactan boat package is listed
  // {
  //   id: 'mactan',
  //   name: 'Mactan Islands',
  //   tag: 'Island Hopping & Reefs',
  //   description: 'Caohagan, Hilutungan, and Nalusuan marine sanctuaries just off Lapu-Lapu City for easy snorkeling and island picnics.',
  //   image: '/images/destinations/mactan.jpg',
  //   tourCount: 2,
  //   tourLink: '/tours?search=Mactan'
  // },
  {
    id: 'moalboal',
    name: 'Moalboal & Pescador',
    tag: 'Marine Safari',
    description: 'Vibrant reef walls around Pescador Island, millions of sardines near Panagsama Beach, and sea turtles at Talisay Point.',
    image: '/images/destinations/moalboal.jpg',
    // tourCount: 1,
    // tourLink: '/tours?search=Pescador'
    // tourCount: 7,
    tourCount: countToursForLink('/tours?search=Moalboal'),
    tourLink: '/tours?search=Moalboal'
  },
  {
    id: 'cebu-city',
    name: 'Cebu City Heritage',
    tag: 'Historic & Highland Spots',
    description: "Magellan's Cross, Basilica del Sto. Nino, Fort San Pedro, Taoist Temple, Temple of Leah, Sirao Flower Farm, and 10,000 Roses.",
    // Gene - Dec, 25, 2026: swap watermarked cebu-city photo for clean Fort San Pedro shot
    // image: '/images/destinations/cebu-city.jpg',
    image: '/images/tours/fort-san-pedro-2026.jpg',
    // tourCount: 2,
    // tourLink: '/tours?search=Twin%20City'
    // tourCount: 8,
    tourCount: countToursForLink('/tours?search=Cebu%20City'),
    tourLink: '/tours?search=Cebu%20City'
  },
  {
    id: 'simala',
    name: 'Simala Shrine',
    tag: 'Pilgrimage & Architecture',
    description: 'The castle-like Monastery of the Holy Eucharist in Marian Hills, Sibonga, visited by pilgrims and travelers from across the country.',
    image: '/images/destinations/simala.jpg',
    // tourCount: 1,
    // tourCount: 2,
    tourCount: countToursForLink('/tours?search=Simala'),
    tourLink: '/tours?search=Simala'
  },
  {
    id: 'bohol',
    name: 'Bohol & Panglao',
    tag: 'Countryside & Beaches',
    description: 'Over 1,200 Chocolate Hills in Carmen, Philippine tarsiers, Loboc River buffet cruise, Baclayon Church, and Panglao shores.',
    image: '/images/destinations/bohol.jpg',
    // tourCount: 2,
    tourCount: countToursForLink('/tours?category=bohol'),
    tourLink: '/tours?category=bohol'
  },
  // Gene - Dec, 25, 2026: hide Bantayan card since no active Bantayan package exists
  // {
  //   id: 'bantayan',
  //   name: 'Bantayan Island',
  //   tag: 'Tropical Beaches',
  //   description: 'Powdery white sandbars at Kota Beach, Virgin Island boat trips, Ogtong Cave, and quiet northern Cebu island life.',
  //   image: '/images/destinations/bantayan.jpg',
  //   tourCount: 1,
  //   tourLink: '/tours?category=island-hopping'
  // },
  // Gene - Dec, 24, 2026: link Negros and Siquijor cards to their new filtered tour categories
  // Gene - Dec, 24, 2026: limit Negros destination card to Dumaguete and Sipalay (Dumaguete-based van)
  /*
  {
    id: 'negros-siquijor',
    name: 'Negros & Dumaguete',
    tag: 'Neighboring Island',
    description: 'Custom trips to Manjuyod White Sand Bar, Apo Island sea turtles, Dumaguete City, and Valencia waterfalls.',
    image: '/images/destinations/negros.jpg',
    tourCount: 2,
    tourLink: '/tours?category=negros'
  },
  */
  {
    id: 'negros-siquijor',
    name: 'Dumaguete & Sipalay',
    tag: 'Southern Negros',
    description: 'Private Dumaguete-based van tours covering Dumaguete City, Valencia waterfalls, Apo Island, and Sipalay beaches & Perth Paradise.',
    // Gene - Dec, 25, 2026: use new Sipalay Perth Paradise photo for the Negros card
    // image: '/images/blog/valencia-pulang-bato.jpg',
    image: '/images/destinations/sipalay-perth-paradise-2026.jpg',
    // tourCount: 2,
    tourCount: countToursForLink('/tours?category=negros'),
    tourLink: '/tours?category=negros'
  },
  // Gene - Dec, 24, 2026: add dedicated Siquijor Island card with stops from live siquijor.html
  {
    id: 'siquijor',
    name: 'Siquijor Island',
    tag: 'Beaches & Waterfalls',
    description: 'Custom day routes to Paliton Beach, Cambugahay Falls, Cangbangag Falls, and the historic Lazi Convent. Ask us for a quote.',
    image: '/images/destinations/siquijor-paliton.jpg',
    // tourCount: 2,
    tourCount: countToursForLink('/tours?category=siquijor'),
    tourLink: '/tours?category=siquijor'
  }
]

export const regionalGuides: RegionalGuide[] = [
  {
    id: 'cebu-guide',
    title: 'About Cebu',
    summary:
      'Cebu is a province in Central Visayas made up of Cebu Island and over 150 smaller surrounding islands and islets. Its capital, Cebu City, keeps landmarks from the 16th century including the Basilica Minore del Santo Nino and triangular Fort San Pedro, while Mt. Busay overlooks the city from above.',
    // Gene - Dec, 25, 2026: swap watermarked cebu-city photo for clean Fort San Pedro shot
    // image: '/images/destinations/cebu-city.jpg',
    image: '/images/tours/fort-san-pedro-2026.jpg',
    links: [
      { label: 'Cebu Travel Guide', url: 'https://wikitravel.org/en/Cebu_Island' },
      { label: 'Cebu Popular Spots', url: 'https://thecebuano.com/2015/11/16/35-beautiful-spots-to-visit-on-your-next-south-cebu-road-trip/' },
      { label: 'Cebu Hotels', url: 'https://www.booking.com/region/ph/cebu-island.en.html' },
      { label: 'Cebu Flights', url: 'https://www.cheapoair.com/flights/booknow/destinations/city?city-code=ceb' }
    ]
  },
  {
    id: 'bohol-guide',
    title: 'About Bohol',
    summary:
      'Bohol sits next to Cebu in Central Visayas and includes Panglao plus many smaller islands. It is known for coral reefs and the Chocolate Hills near Carmen, around 1,200 symmetrical limestone mounds that turn cocoa-brown during the dry season against green jungle scenery.',
    image: '/images/destinations/bohol.jpg',
    links: [
      { label: 'Bohol Travel Guide', url: 'https://wikitravel.org/en/Bohol' },
      { label: 'Bohol Popular Spots', url: 'https://www.bohol-philippines.com/bohol-attractions.html' },
      { label: 'Bohol Hotels', url: 'https://www.booking.com/region/ph/bohol.en-gb.html' },
      { label: 'Bohol Flights', url: 'https://www.cheapoair.com/flights/booknow/destinations/city?city-code=tag' }
    ]
  },
  // Gene - Dec, 24, 2026: add Negros and Siquijor regional travel guides
  // Gene - Dec, 24, 2026: focus Negros regional guide on Dumaguete and Sipalay routes
  /*
  {
    id: 'negros-guide',
    title: 'About Negros',
    summary:
      'Negros sits west of Cebu across Tañon Strait. On the Oriental side, travelers base in Dumaguete City for Bais Bay dolphin watching, Manjuyod White Sand Bar, sea turtle snorkeling at Apo Island, and Pulangbato Falls in Valencia. Across the island, Negros Occidental offers heritage mansions and sugar-estate towns.',
    image: '/images/blog/manjuyod-sandbar.jpg',
    links: [
      { label: 'Dumaguete & Negros Guide', url: 'https://wikitravel.org/en/Dumaguete' },
      { label: 'Negros Oriental Hotels', url: 'https://www.booking.com/region/ph/negros-oriental.en.html' },
      { label: 'Dumaguete Flights (DGT)', url: 'https://www.cheapoair.com/flights/booknow/destinations/city?city-code=dgt' }
    ]
  },
  */
  {
    id: 'negros-guide',
    title: 'About Negros (Dumaguete & Sipalay)',
    summary:
      'Our private van in Negros is based in Dumaguete, so our Negros routes focus on Dumaguete and Sipalay. From Dumaguete City, explore Rizal Boulevard, Valencia waterfalls like Pulangbato Falls, and optional Apo Island sea turtle snorkeling, or head along the southern coast to Sipalay for Sugar Beach, Perth Paradise viewpoints, and Tinagong Dagat coves.',
    // Gene - Dec, 25, 2026: use new Dumaguete Rizal Boulevard photo for the Negros guide
    // image: '/images/blog/valencia-pulang-bato.jpg',
    image: '/images/destinations/dumaguete-boulevard-2026.jpg',
    links: [
      { label: 'Dumaguete & Negros Guide', url: 'https://wikitravel.org/en/Dumaguete' },
      { label: 'Negros Oriental Hotels', url: 'https://www.booking.com/region/ph/negros-oriental.en.html' },
      { label: 'Dumaguete Flights (DGT)', url: 'https://www.cheapoair.com/flights/booknow/destinations/city?city-code=dgt' }
    ]
  },
  {
    id: 'siquijor-guide',
    title: 'About Siquijor',
    summary:
      'Siquijor is a compact island province south of Cebu and east of Dumaguete known for quiet white-sand beaches and clear freshwater falls. Popular day stops include Paliton Beach in San Juan, the three-tiered pools of Cambugahay Falls, Cangbangag Falls, Salagdoong Beach, and the 19th-century Lazi Convent.',
    image: '/images/destinations/siquijor-paliton.jpg',
    links: [
      { label: 'Siquijor Travel Guide', url: 'https://wikitravel.org/en/Siquijor' },
      { label: 'Siquijor Hotels', url: 'https://www.booking.com/region/ph/siquijor.en.html' }
    ]
  }
]

export const popularSpotVideos: SpotVideo[] = [
  {
    id: 'canyoneering',
    title: 'Canyoneering',
    subtitle: 'Badian River Gorge Adventure',
    url: 'https://www.youtube.com/watch?v=_nvUAhodqK8',
    // Gene - Dec, 25, 2026: add local poster images so video cards load crisp without black letterboxes
    poster: '/images/tours/canyoneering-action.jpg'
  },
  {
    id: 'sumilon',
    title: 'Sumilon Island',
    subtitle: 'White Sandbar & Sanctuary',
    url: 'https://www.youtube.com/watch?v=m3hzilWxDbA',
    poster: '/images/tours/sumilon-sandbar.jpg'
  },
  {
    id: 'oslob',
    title: 'Oslob Whale Shark',
    subtitle: 'Tan-awan Gentle Giants',
    url: 'https://www.youtube.com/watch?v=ZsFw2xf7vhI',
    poster: '/images/tours/whale-shark.jpg'
  },
  {
    id: 'kawasan',
    title: 'Kawasan Falls',
    subtitle: 'Turquoise Cascades in Badian',
    url: 'https://www.youtube.com/watch?v=K2U0RdILSPw',
    poster: '/images/tours/kawasan-lagoon-2026.jpg'
  },
  {
    id: 'beaches',
    title: 'White Sand Beaches',
    subtitle: 'Crystal Blue Visayas Waters',
    url: 'https://www.youtube.com/watch?v=ScjZOQBpz-0',
    poster: '/images/destinations/siquijor-paliton.jpg'
  },
  {
    id: 'tumalog',
    title: 'Tumalog Falls',
    subtitle: 'Misty Curtain Falls, Oslob',
    url: 'https://www.youtube.com/watch?v=58JmxsXsYv4',
    poster: '/images/tours/tumalog-falls.jpg'
  },
  // Gene - Dec, 25, 2026: swap hidden Mactan video for Valencia & Pulangbato Falls near Dumaguete
  // {
  //   id: 'mactan-hopping',
  //   title: 'Mactan Island Hopping',
  //   subtitle: 'Caohagan, Hilutungan & Nalusuan',
  //   url: 'https://www.youtube.com/watch?v=SAKo9swkHLI'
  // },
  {
    id: 'valencia-pulangbato',
    title: 'Valencia & Pulangbato Falls',
    subtitle: 'Red-Rock Falls near Dumaguete',
    url: 'https://www.youtube.com/watch?v=4A-dXsN2fcE',
    poster: '/images/blog/valencia-pulang-bato.jpg'
  },
  {
    id: 'bohol-day-tour',
    title: 'Bohol Day Tour',
    subtitle: 'Countryside Highlights',
    url: 'https://www.youtube.com/watch?v=t6JtkErvREg',
    poster: '/images/tours/loboc-river.jpg'
  },
  {
    id: 'simala',
    title: 'Simala Church',
    subtitle: 'Monastery of the Holy Eucharist',
    url: 'https://vimeo.com/183166769',
    poster: '/images/tours/simala-shrine.jpg'
  },
  {
    id: 'chocolate-hills',
    title: 'Chocolate Hills',
    subtitle: 'Carmen, Bohol Panorama',
    url: 'https://www.youtube.com/watch?v=mM_aYhGllCY',
    poster: '/images/tours/chocolate-hills.jpg'
  }
]

// Gene - Dec, 25, 2026: balanced 24-photo gallery across Cebu, Bohol, Negros, and Siquijor (dropped hidden Mactan boat shots and low-res photos)
export const spotGalleryPhotos: GalleryPhoto[] = [
  { src: '/images/tours/whale-shark.jpg', title: 'Oslob Whale Shark Watching', location: 'Tan-awan, Oslob' },
  // { src: '/images/tours/whale-shark-2.jpg', title: 'Gentle Giants Up Close', location: 'Oslob, Cebu' },
  { src: '/images/tours/kawasan-falls.jpg', title: 'Kawasan Falls Main Basin', location: 'Badian, Cebu' },
  { src: '/images/tours/canyoneering-action.jpg', title: 'Badian Canyoneering', location: 'Kanlaob River, Badian' },
  { src: '/images/tours/kawasan-lagoon-2026.jpg', title: 'Kawasan Canyon Lagoon', location: 'Badian, Cebu' },
  { src: '/images/tours/tumalog-falls.jpg', title: 'Tumalog Falls Curtain', location: 'Oslob, Cebu' },
  // { src: '/images/tours/tumalog-falls-2.jpg', title: 'Mist at Tumalog Falls', location: 'Oslob, Cebu' },
  { src: '/images/tours/sumilon-sandbar.jpg', title: 'Sumilon Island Sandbar', location: 'Oslob, Cebu' },
  { src: '/images/tours/moalboal-snorkeling.jpg', title: 'Moalboal Sardine Run', location: 'Panagsama, Moalboal' },
  { src: '/images/tours/pescador-reef.jpg', title: 'Pescador Coral Reef', location: 'Moalboal, Cebu' },
  // { src: '/images/tours/mactan-island-hopping.jpg', title: 'Mactan Island Hopping', location: 'Cordova / Mactan' },
  // { src: '/images/tours/mactan-snorkeling-1.jpg', title: 'Hilutungan Coral Reef', location: 'Mactan Marine Sanctuary' },
  { src: '/images/tours/simala-shrine.jpg', title: 'Simala Shrine Courtyard', location: 'Sibonga, Cebu' },
  // { src: '/images/tours/fort-san-pedro.jpg', title: 'Fort San Pedro', location: 'Cebu City' },
  { src: '/images/tours/fort-san-pedro-2026.jpg', title: 'Fort San Pedro', location: 'Cebu City' },
  { src: '/images/tours/mactan-shrine.jpg', title: 'Lapu-Lapu / Mactan Shrine', location: 'Lapu-Lapu City' },
  { src: '/images/tours/chocolate-hills.jpg', title: 'Chocolate Hills Complex', location: 'Carmen, Bohol' },
  { src: '/images/tours/tarsier.jpg', title: 'Philippine Tarsier', location: 'Corella, Bohol' },
  { src: '/images/tours/loboc-river.jpg', title: 'Loboc River Cruise', location: 'Loboc, Bohol' },
  { src: '/images/tours/man-made-forest.jpg', title: 'Bilar Man-Made Forest', location: 'Bilar, Bohol' },
  { src: '/images/destinations/dumaguete-boulevard-2026.jpg', title: 'Rizal Boulevard', location: 'Dumaguete City, Negros' },
  { src: '/images/blog/valencia-pulang-bato.jpg', title: 'Pulangbato Falls', location: 'Valencia, Negros' },
  { src: '/images/blog/apo-island.jpg', title: 'Apo Island Turtle Sanctuary', location: 'Dauin, Negros' },
  { src: '/images/destinations/sipalay-perth-paradise-2026.jpg', title: 'Perth Paradise Lagoon', location: 'Sipalay, Negros' },
  { src: '/images/destinations/sipalay-sugar-beach-2026.jpg', title: 'Sugar Beach', location: 'Sipalay, Negros' },
  // Gene - Dec, 24, 2026: add Siquijor photos from live site
  { src: '/images/destinations/siquijor-paliton.jpg', title: 'Paliton Beach', location: 'Siquijor Island' },
  { src: '/images/destinations/siquijor-cambugahay.jpg', title: 'Cambugahay Falls', location: 'Siquijor Island' },
  { src: '/images/destinations/siquijor-salagdoong-2026.jpg', title: 'Salagdoong Beach', location: 'Maria, Siquijor' },
  { src: '/images/destinations/siquijor-lazi-convent-2026.jpg', title: 'Lazi Convent', location: 'Lazi, Siquijor' }
]
