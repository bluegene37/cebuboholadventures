// Gene - Dec, 24, 2026: team members, fleet totals, and vehicle specs from the old WordPress About page
export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  // Gene - Dec, 24, 2026: make team photo optional so members without a photo yet can use an avatar card
  // image: string
  image?: string
  link?: string
  // Gene - Dec, 24, 2026: support website links alongside Facebook links
  linkLabel?: string
  linkType?: 'facebook' | 'website'
  // Gene - Dec, 24, 2026: optional full name and specialty tags for team cards
  fullName?: string
  highlights?: string[]
}

// Gene - Dec, 25, 2026: keep partner leads separate from Genexis Travel team
export interface PartnerLeader {
  id: string
  partnerId: string
  name: string
  role: string
  // Gene - Dec, 25, 2026: allow partner leads without a photo to fall back to an initial badge
  // image: string
  image?: string
}

export interface FleetCategory {
  label: string
  models: string
  // Gene - Dec, 25, 2026: make unverified unit counts optional
  // units: number
  units?: number
  capacity: string
}

export interface FleetVehicle {
  id: string
  name: string
  brandType: string
  yearModel: string
  mileage: string
  transmission: string
  features: string
  fullDayRental?: number
  image: string
}

/*
// Gene - Dec, 24, 2026: previous teamMembers kept here before syncing with live about.html
export const teamMembers: TeamMember[] = [
  {
    id: 'ely',
    name: 'Ely',
    role: 'Manages our Fleet',
    bio: 'Founder of Cebu Bohol Adventure and ES-Happy Tours. Started driving a taxi in the early 2000s before building our private fleet in 2016.',
    image: '/images/team/ely.jpg',
    link: 'https://www.facebook.com/elyboy.sumaya.3'
  },
  {
    id: 'rosa',
    name: 'Rosa',
    role: 'Tour Specialist',
    bio: 'Handles tour quotes, bookings, ferry schedules, and custom day-by-day itineraries for local and visiting groups.',
    image: '/images/team/rosa.jpg',
    link: 'https://www.facebook.com/rosalie.b.flores'
  },
  {
    id: 'gene',
    name: 'Gene',
    role: 'Manages our Website',
    bio: 'Keeps the site, booking forms, and online guides running smoothly so travelers can check rates and reach us quickly.',
    image: '/images/team/gene.jpg'
  }
]
*/

// Gene - Dec, 25, 2026: move Ely and Rose under partnerTeam so teamMembers stays Gene and Bry only
export const partnerTeam: PartnerLeader[] = [
  {
    id: 'ely',
    partnerId: 'cebu-bohol-adventure',
    name: 'Ely',
    role: 'Tour Operator & Fleet Partner',
    image: '/images/team/ely.jpg'
  },
  {
    id: 'rose',
    partnerId: 'cebu-bohol-adventure',
    name: 'Rose',
    role: 'Tour Coordinator & Guest Safety',
    image: '/images/team/rosa.jpg'
  },
  // Gene - Dec, 25, 2026: add Ely under E.S. Happy Tours and Ramon under Travel Star Tours
  // Gene - Dec, 30, 2026: hide Ramon while Travel Star Tours is paused
  {
    id: 'ely-es-happy',
    partnerId: 'es-happy-tours',
    name: 'Ely',
    role: 'Founder & Transport Operator',
    image: '/images/team/ely.jpg'
  }
  /*
  ,
  {
    id: 'ramon',
    partnerId: 'travel-star-tours',
    name: 'Ramon',
    role: 'Negros Tour Partner'
  }
  */
]

// Gene - Dec, 24, 2026: update founders bios to match live about.html
export const teamMembers: TeamMember[] = [
  // Gene - Dec, 25, 2026: moved Ely and Rose to partnerTeam (under Cebu Bohol Adventure)
  // {
  //   id: 'ely',
  //   name: 'Ely',
  //   role: 'Tour Operator & Car Rental Owner',
  //   bio: 'A local who knew every road, hidden waterfall, and best lechon spot in Cebu and Bohol. Founder of E.S. Happy Tours and Transport Services.',
  //   highlights: ['50-Unit Fleet', 'Cebu & Bohol', 'E.S. Happy Tours', 'Private Vans'],
  //   image: '/images/team/ely.jpg'
  // },
  // {
  //   id: 'rose',
  //   name: 'Rose',
  //   role: 'Tourist Police Officer & Tour Specialist',
  //   bio: 'Her heart was to protect, guide, and make every traveler feel safe, even far from home, while coordinating smooth itineraries across Cebu and Bohol.',
  //   highlights: ['Tourist Police', 'Guest Safety', 'Tour Planning', 'Local Guide'],
  //   image: '/images/team/rosa.jpg'
  // },
  // Gene - Dec, 25, 2026: restore Ely and Rose team cards with their photos and descriptions
  {
    id: 'ely',
    name: 'Ely',
    role: 'Tour Operator & Car Rental Owner',
    bio: 'A local who knew every road, hidden waterfall, and best lechon spot in Cebu and Bohol. Founder of E.S. Happy Tours and Transport Services.',
    highlights: ['Private Fleet', 'Cebu & Bohol', 'E.S. Happy Tours', 'Private Vans'],
    image: '/images/team/ely.jpg'
  },
  {
    id: 'rose',
    name: 'Rose',
    role: 'Tourist Police Officer & Tour Specialist',
    bio: 'Her heart was to protect, guide, and make every traveler feel safe, even far from home, while coordinating smooth itineraries across Cebu and Bohol.',
    highlights: ['Tourist Police', 'Guest Safety', 'Tour Planning', 'Local Guide'],
    image: '/images/team/rosa.jpg'
  },
  /*
  {
    id: 'pastor-gene',
    name: 'Pastor Gene',
    role: 'Computer Programmer & Website Founder',
    // Gene - Dec, 24, 2026: rebrand founder bio to Genexis Travel
    // bio: 'When he learned about the mission to give travelers safe tours and local drivers steady work, he offered his skills to build Cebu Bohol Adventure.',
    bio: 'When he learned about the mission to give travelers safe tours and local drivers steady work, he offered his skills to build Genexis Travel.',
    image: '/images/team/gene.jpg'
  }
  */
  // Gene - Dec, 24, 2026: drop Pastor title, add Bry as website manager, and link personal websites
  {
    id: 'gene',
    name: 'Gene',
    role: 'Computer Programmer & Website Founder',
    // Gene - Dec, 24, 2026: rebrand founder bio to Genexis Travel
    // bio: 'When he learned about the mission to give travelers safe tours and local drivers steady work, he offered his skills to build Cebu Bohol Adventure.',
    bio: 'When he learned about the mission to give travelers safe tours and local drivers steady work, he offered his skills to build Genexis Travel.',
    // Gene - Dec, 24, 2026: add specialty tags to match all team cards
    highlights: ['Web Founder', 'Full-Stack Dev', 'Booking Flow', 'Site Systems'],
    image: '/images/team/gene.jpg',
    link: 'http://genexis.dev/',
    linkLabel: 'Visit genexis.dev',
    linkType: 'website'
  },
  {
    id: 'bry',
    name: 'Bry',
    // Gene - Dec, 24, 2026: add Bry details from bimwebsite.vercel.app and harmonyitc.dev
    // role: 'Website Manager',
    // bio: 'Manages website updates, tour listings, and online inquiries so travelers always see current itineraries and get timely replies.',
    fullName: 'Blaine Ivory M. Medel, RPm',
    role: 'Website Manager · UI/UX & QA Lead',
    // Gene - Dec, 24, 2026: tighten bio and keep 4 tags so card height matches the rest of the team
    // bio: 'UI/UX designer, QA & UAT lead, technical writer, and Licensed Psychometrician (RPm) with 6+ years in human-centered programs and IT operations. She handles site updates, booking flows, tour guides, and online inquiries.',
    // highlights: ['UI/UX Design', 'QA & UAT', 'Technical Writing', 'Operations & SOPs', 'Licensed RPm'],
    bio: 'UI/UX designer, QA & UAT lead, technical writer, and Licensed Psychometrician (RPm) with 6+ years in human-centered programs and IT operations. Keeps our site updates, booking flows, and online inquiries clear.',
    highlights: ['UI/UX Design', 'QA & UAT', 'Technical Writing', 'Licensed RPm'],
    // Gene - Dec, 24, 2026: add Bry photo from harmonyitc.dev
    image: '/images/team/bry.jpg',
    link: 'https://bimwebsite.vercel.app/',
    // linkLabel: 'Visit Website',
    linkLabel: 'Visit bimwebsite.vercel.app',
    linkType: 'website'
  }
]

// Gene - Dec, 25, 2026: remove unverified old unit counts and stale PHP 3,700 day rate
export const fleetCategories: FleetCategory[] = [
  {
    label: 'Vans',
    models: 'Toyota Hi-Ace Commuter & Grandia',
    // units: 28,
    capacity: '7 - 12 pax'
  },
  {
    label: 'SUV / AUV',
    models: 'Innova, Fortuner, Montero',
    // units: 10,
    capacity: '4 - 7 pax'
  },
  {
    label: 'Sedans',
    models: 'Toyota Vios, Hyundai Accent',
    // units: 10,
    capacity: '1 - 3 pax'
  },
  {
    label: 'Mini-Bus',
    models: 'Coaster',
    // units: 2,
    capacity: '15 - 25 pax'
  }
]

// export const totalFleetUnits = fleetCategories.reduce((sum, item) => sum + item.units, 0)
export const totalFleetUnits = fleetCategories.reduce((sum, item) => sum + (item.units ?? 0), 0)

export const fleetVehicles: FleetVehicle[] = [
  {
    id: 'hiace-grandia',
    name: 'Toyota Hi-Ace Grandia',
    brandType: 'Toyota Van',
    // Gene - Dec, 24, 2026: update fleet vehicle year models to 2019 - 2022
    // yearModel: '2014+',
    yearModel: '2019 - 2022',
    mileage: 'Regularly serviced, low mileage',
    transmission: 'Manual',
    features: 'Fully air-conditioned, spacious cabin for groups and luggage',
    // fullDayRental: 3700,
    // Gene - Dec, 25, 2026: swap old 250x136 H200 thumbnail for 2021-2022 H300 Grandia photo
    // image: '/images/fleet/grandia.jpg'
    image: '/images/fleet/grandia-2022.jpg'
  },
  {
    id: 'toyota-innova',
    name: 'Toyota Innova',
    brandType: 'Toyota AUV / SUV',
    // Gene - Dec, 24, 2026: update fleet vehicle year models to 2019 - 2022
    // yearModel: '2014+',
    yearModel: '2019 - 2022',
    mileage: 'Regularly serviced, low mileage',
    transmission: 'Manual',
    features: 'Fully air-conditioned, comfortable ride for families under 7 pax',
    // Gene - Dec, 25, 2026: swap old 250x136 1st-gen thumbnail for 2021-2022 Innova photo
    // image: '/images/fleet/innova.jpg'
    image: '/images/fleet/innova-2022.jpg'
  },
  {
    id: 'hiace-commuter',
    name: 'Toyota Hi-Ace Commuter',
    brandType: 'Toyota Van',
    // Gene - Dec, 24, 2026: update fleet vehicle year models to 2019 - 2022
    // yearModel: '2014+',
    yearModel: '2019 - 2022',
    mileage: 'Regularly serviced, low mileage',
    transmission: 'Manual',
    features: 'Fully air-conditioned, ideal for 7 - 12 passengers on long road trips',
    // fullDayRental: 3700,
    // Gene - Dec, 25, 2026: swap old 250x136 H200 thumbnail for 2021-2022 H300 Commuter photo
    // image: '/images/fleet/commuter.jpg'
    image: '/images/fleet/commuter-2022.jpg'
  }
]
