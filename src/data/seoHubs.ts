// Gene - Dec, 31, 2026: dedicated SEO pillar hub definitions for Central Visayas islands and high-intent sub-hubs
import type { TourPackage } from './tours'

export interface SeoHubQuickFact {
  label: string
  value: string
}

export interface SeoHubLogisticsBlock {
  title: string
  detail: string
}

export interface SeoHubFaq {
  question: string
  answer: string
}

export interface SeoHubConfig {
  slug: string
  shortName: string
  destinationName: string
  islandKey: 'cebu' | 'bohol' | 'siquijor' | 'negros'
  isPrimaryIsland: boolean
  eyebrow: string
  h1: string
  metaTitle: string
  metaDescription: string
  heroImage: string
  heroImageAlt: string
  introSummary: string
  matchCategories?: TourPackage['category'][]
  matchKeywords: string[]
  quickFacts: SeoHubQuickFact[]
  logisticsGuide: SeoHubLogisticsBlock[]
  faqs: SeoHubFaq[]
  relatedHubSlugs: string[]
  relatedBlogSlugs: string[]
}

export const seoHubs: SeoHubConfig[] = [
  {
    slug: 'cebu-tours',
    shortName: 'Cebu Tours',
    destinationName: 'Cebu Island, Philippines',
    islandKey: 'cebu',
    isPrimaryIsland: true,
    eyebrow: 'Private Cebu Day Trips & Multi-Day Packages',
    h1: 'Cebu Tours & Private Island Packages (2026-2027 Rates)',
    metaTitle: 'Cebu Tours & Private Day Packages (2026-2027 Rates) | Genexis Travel',
    metaDescription:
      'Book private Cebu tours with dedicated air-conditioned vehicles and local drivers. Oslob whale sharks, Kawasan canyoneering, Moalboal sardines, Cebu City highlands, and multi-day combos.',
    heroImage: '/images/hero/cebu-hero.jpg',
    heroImageAlt: 'Private Cebu tours across Oslob, Kawasan Falls, Moalboal, and Cebu City highlands',
    introSummary:
      'Explore North, Metro, and South Cebu in a private air-conditioned sedan, SUV, or van with hotel or Mactan-Cebu International Airport (CEB) pickup. Compare per-person group pricing across day trips and multi-island itineraries coordinated with DOT-accredited local transport partners.',
    matchCategories: ['cebu', 'island-hopping'],
    matchKeywords: ['cebu', 'oslob', 'kawasan', 'moalboal', 'mactan', 'bantayan', 'safari'],
    quickFacts: [
      { label: 'Main Arrival Gateway', value: 'Mactan-Cebu Airport (CEB) & Cebu Pier 1' },
      { label: 'Pickup Areas', value: 'Cebu City, Mandaue, Mactan / Lapu-Lapu hotels' },
      { label: 'Private Vehicles', value: 'Toyota Innova SUV, Hi-Ace Van & Coaster' },
      { label: 'Best Dry Months', value: 'December to May (year-round marine tours)' }
    ],
    logisticsGuide: [
      {
        title: 'Airport & Hotel Pickup Timing',
        detail:
          'South Cebu day tours (Oslob whale sharks, Sumilon sandbar, and Kawasan canyoneering) depart between 3:00 AM and 4:00 AM from Cebu City or Mactan hotels so your group beats coastal highway traffic and early boat queues. Cebu City and Busay highlands tours start comfortably at 8:00 AM or 9:00 AM.'
      },
      {
        title: 'Pairing Cebu with Bohol, Dumaguete & Siquijor',
        detail:
          'Cebu Pier 1 connects directly to Tagbilaran Port in Bohol in 2 hours via OceanJet fastcraft, while South Cebu connects across Tanon Strait via Liloan-Sibulan ferries to Dumaguete and onward to Siquijor.'
      }
    ],
    faqs: [
      {
        question: 'Are all Cebu tours on Genexis Travel private or joiner tours?',
        answer:
          'Every Cebu package is 100% private for your group. You are never mixed with strangers, and your driver adjusts photo and meal stops around your pace.'
      },
      {
        question: 'Can our driver pick us up directly at Mactan-Cebu International Airport (CEB)?',
        answer:
          'Yes. Morning flight arrivals can start a Cebu City tour, Cebu Safari trip, or South Cebu transfer straight from the CEB arrival terminal with luggage stored inside your private vehicle.'
      },
      {
        question: 'How does per-person pricing work for Cebu private tours?',
        answer:
          'Rates scale down as your group size grows because private vehicle and fuel costs are shared across more passengers. Solo and couple travelers get a dedicated sedan or SUV, while groups of 7 to 12 ride in a spacious commuter or Grandia van.'
      },
      {
        question: 'Can we combine Moalboal sardine run and Kawasan canyoneering in one day?',
        answer:
          'Yes. Moalboal Panagsama reef and Badian Kawasan canyoneering sit 35 minutes apart in Southwest Cebu, making them one of our smoothest full-day private routes.'
      },
      {
        question: 'Do we pay anything online just to check Cebu tour availability?',
        answer:
          'No upfront card payment is required to inquire. Send your preferred date, hotel, and group count first so we can verify vehicle and partner availability and send your written rate breakdown.'
      }
    ],
    relatedHubSlugs: ['oslob-tours', 'moalboal-tours', 'bantayan-island-tours', 'bohol-tours', 'siquijor-tours'],
    relatedBlogSlugs: [
      'moalboal-vs-oslob-south-cebu-tour-guide',
      'cebu-airport-to-oslob-moalboal-bohol-transfer-guide',
      'moalboal-sardine-run-kawasan-canyoneering-guide',
      'private-van-with-driver-cebu-bohol-rates-guide'
    ]
  },
  {
    slug: 'bohol-tours',
    shortName: 'Bohol Tours',
    destinationName: 'Bohol Island, Philippines',
    islandKey: 'bohol',
    isPrimaryIsland: true,
    eyebrow: 'Bohol Countryside, Panglao Reefs & Cebu-Bohol Ferry Day Trips',
    h1: 'Bohol Tours, Countryside Day Trips & Panglao Packages',
    metaTitle: 'Bohol Tours, Countryside Day Trips & Ferry Combos | Genexis Travel',
    metaDescription:
      'Private Bohol tours from Cebu (roundtrip fast ferry included) or Panglao/Tagbilaran hotels. Chocolate Hills, Tarsier Sanctuary, Loboc River Cruise lunch, and Balicasag island hopping.',
    heroImage: '/images/destinations/bohol.jpg',
    heroImageAlt: 'Chocolate Hills and Loboc River on a private Bohol countryside tour',
    introSummary:
      'Visit the Chocolate Hills, Philippine Tarsier Sanctuary, Loboc River floating restaurant, Man-Made Mahogany Forest, and Panglao marine sanctuaries with a dedicated Bohol driver. Start either as a same-day OceanJet fast-ferry excursion from Cebu City or with direct hotel pickup in Panglao and Tagbilaran.',
    matchCategories: ['bohol'],
    matchKeywords: ['bohol', 'panglao', 'balicasag', 'chocolate hills', 'tagbilaran'],
    quickFacts: [
      { label: 'Arrival Gateways', value: 'Panglao Airport (TAG) & Tagbilaran Fastcraft Port' },
      { label: 'Cebu Ferry Crossing', value: '2 hours each way via OceanJet from Cebu Pier 1' },
      { label: 'Top Highlights', value: 'Chocolate Hills, Tarsiers, Loboc Cruise & Balicasag' },
      { label: 'Multi-Island Links', value: 'Direct ferries to Cebu, Siquijor & Dumaguete' }
    ],
    logisticsGuide: [
      {
        title: 'Day Trip from Cebu vs Staying Overnight in Panglao',
        detail:
          'Travelers short on vacation days can take an early morning Cebu Pier 1 fastcraft to Tagbilaran, complete the full Bohol Countryside circuit with Loboc River buffet lunch, and return to Cebu the same evening. Guests with 2 or 3 days can stay in Panglao to add early-morning Balicasag turtle snorkeling.'
      },
      {
        title: 'Onward Ferry Connections to Siquijor & Dumaguete',
        detail:
          'Tagbilaran Port offers daily fast-ferry crossings directly to Siquijor (Larena or Siquijor Pier) and Dumaguete City, making Bohol the natural middle stop on a Central Visayas multi-island loop.'
      }
    ],
    faqs: [
      {
        question: 'Can I do a Bohol countryside tour as a day trip starting from Cebu City?',
        answer:
          'Yes. Our Cebu-origin Bohol day tour coordinates Cebu Pier 1 transfers, roundtrip fastcraft tickets to Tagbilaran, a private air-conditioned Bohol vehicle at the port, entrance fees, and the Loboc River buffet lunch.'
      },
      {
        question: 'Do you also offer Bohol tours if our hotel is already in Panglao or Tagbilaran?',
        answer:
          'Yes. If you fly straight into Bohol-Panglao International Airport (TAG) or stay at Alona Beach, we dispatch a private Bohol car or van directly to your resort without the Cebu ferry leg.'
      },
      {
        question: 'Is the Loboc River floating restaurant lunch included in the Bohol countryside package?',
        answer:
          'Yes, our standard Bohol Countryside package includes the scenic Loboc River buffet cruise with live local music alongside Chocolate Hills and Tarsier Sanctuary entry.'
      },
      {
        question: 'Can we add ATV riding at Chocolate Hills or ziplining at Loboc Eco-Adventure Park?',
        answer:
          'Yes. Because your vehicle is private, your driver can pause at the Chocolate Hills ATV base or Loboc Zipline while keeping an eye on your return ferry or dinner schedule.'
      },
      {
        question: 'How early do Balicasag and Panglao island hopping boats depart?',
        answer:
          'Panglao island hopping boats leave around 6:00 AM to catch playful offshore dolphins before visiting Balicasag Marine Sanctuary for sea turtle and coral wall snorkeling.'
      }
    ],
    relatedHubSlugs: ['panglao-tours', 'cebu-tours', 'siquijor-tours', 'dumaguete-tours'],
    relatedBlogSlugs: [
      'panglao-balicasag-island-hopping-complete-guide',
      'oceanjet-cebu-to-bohol-ferry-guide-2026',
      'bohol-countryside-ferry-day-trip-guide',
      'cebu-bohol-siquijor-4-day-private-itinerary-cost-2026'
    ]
  },
  {
    slug: 'siquijor-tours',
    shortName: 'Siquijor Tours',
    destinationName: 'Siquijor Island, Philippines',
    islandKey: 'siquijor',
    isPrimaryIsland: true,
    eyebrow: 'Cambugahay Falls, Paliton Beach, Lazi Heritage & Salagdoong Cliff Jumps',
    h1: 'Siquijor Tours, Private Coastal Loops & Multi-Island Packages',
    metaTitle: 'Siquijor Tours & Private Day Packages (From Dumaguete, Bohol or On-Island) | Genexis Travel',
    metaDescription:
      'Book private Siquijor tours with air-conditioned cars and vans. Cambugahay Falls, Paliton Beach sunset, Lazi Church & Convent, Old Enchanted Balete Tree, and Salagdoong cliff diving.',
    heroImage: '/images/destinations/siquijor-cambugahay.jpg',
    heroImageAlt: 'Turquoise tiers of Cambugahay Falls on a private Siquijor island tour',
    introSummary:
      'Circle Siquijor comfortably in a private air-conditioned vehicle instead of navigating steep coastal roads on scooters under midday sun. We coordinate on-island pickups in San Juan, Siquijor Pier, and Larena Port, as well as day trips and multi-day loops arriving by fast ferry from Dumaguete or Tagbilaran (Bohol).',
    matchCategories: ['siquijor'],
    matchKeywords: ['siquijor', 'cambugahay', 'paliton', 'salagdoong', 'lazi'],
    quickFacts: [
      { label: 'Ferry Ports Covered', value: 'Siquijor Town Pier & Larena Seaport' },
      { label: 'Ferry from Dumaguete', value: '45 to 60 minutes by fastcraft' },
      { label: 'Ferry from Bohol', value: '1 hr 30 mins to 2 hrs from Tagbilaran Port' },
      { label: 'Full Island Circumference', value: '72 km paved coastal ring road' }
    ],
    logisticsGuide: [
      {
        title: 'Day Trip from Dumaguete vs Staying in San Juan, Siquijor',
        detail:
          'Dumaguete sits under an hour away by fast ferry, making a full-day Siquijor highlights tour easy to run between the morning arrival boat and late-afternoon return crossing. Overnight guests in San Juan can slow down for sunset at Paliton Beach and morning swims at Cambugahay Falls.'
      },
      {
        title: 'Connecting Bohol, Siquijor & Dumaguete in One Trip',
        detail:
          'Instead of backtracking to Cebu each night, follow a clean triangle: Cebu Pier 1 to Bohol, Tagbilaran fast ferry to Siquijor, and Siquijor short ferry to Dumaguete Airport (DGT) or Sibulan-Liloan back to South Cebu.'
      }
    ],
    faqs: [
      {
        question: 'Can we book a private air-conditioned car or van in Siquijor instead of a tricycle?',
        answer:
          'Yes. While tricycles are common for short hops, families, groups, and travelers carrying luggage or camera gear prefer an air-conditioned private car or van for the full 72 km island ring road.'
      },
      {
        question: 'Is a Siquijor day tour doable starting from Dumaguete City?',
        answer:
          'Yes. Fastcraft ferries cross from Dumaguete Port to Siquijor Pier in roughly 45 to 60 minutes. Your private Siquijor driver meets you right outside the arrival gate and drops you back in time for the afternoon return boat.'
      },
      {
        question: 'What are the top stops on a classic 1-day Siquijor tour?',
        answer:
          'Our signature loop covers the 400-year-old Enchanted Balete Tree fish spa, Lazi Church and Lazi Convent, multi-tiered Cambugahay Falls in Lazi, Salagdoong Beach cliff viewpoint in Maria, and white-sand Paliton Beach in San Juan.'
      },
      {
        question: 'How are Siquijor tour prices confirmed?',
        answer:
          'Each Siquijor tour page shows realistic starting per-person PHP tiers by group size. Once you send your travel date, guest count, and port or resort pickup point, we confirm the exact partner vehicle rate before you commit.'
      },
      {
        question: 'Can we combine Cebu, Bohol, and Siquijor into one coordinated multi-day package?',
        answer:
          'Yes. Our 2D1N Bohol-Siquijor, 2D1N Dumaguete-Siquijor, and 4D3N Cebu-Bohol-Siquijor packages line up every port transfer and island driver under one reference code.'
      }
    ],
    relatedHubSlugs: ['dumaguete-tours', 'bohol-tours', 'apo-island-tours', 'cebu-tours'],
    relatedBlogSlugs: [
      'dumaguete-to-siquijor-ferry-day-trip-guide',
      'siquijor-island-day-trip-guide',
      'cebu-bohol-siquijor-4-day-private-itinerary-cost-2026'
    ]
  },
  {
    slug: 'dumaguete-tours',
    shortName: 'Dumaguete Tours',
    destinationName: 'Dumaguete & Negros Oriental, Philippines',
    islandKey: 'negros',
    isPrimaryIsland: true,
    eyebrow: 'Apo Island Turtles, Manjuyod Sandbar, Valencia Waterfalls & Heritage City',
    h1: 'Dumaguete Tours, Apo Island, Manjuyod & Negros Private Packages',
    metaTitle: 'Dumaguete Tours, Apo Island, Manjuyod & Valencia Packages | Genexis Travel',
    metaDescription:
      'Private Dumaguete and Negros Oriental tours with local drivers. Apo Island turtle snorkeling, Manjuyod Sandbar & Bais dolphins, Valencia Pulangbato Falls, Sipalay, and Siquijor combos.',
    heroImage: '/images/destinations/dumaguete-boulevard-2026.jpg',
    heroImageAlt: 'Rizal Boulevard waterfront and private tours in Dumaguete City, Negros Oriental',
    introSummary:
      'Use Dumaguete City as your relaxed gateway to Negros Oriental and Siquijor. Book private van and car tours to Apo Island sea turtle sanctuaries, Bais Bay dolphins and the shifting Manjuyod White Sandbar, Valencia mountain waterfalls and hot springs, and coastal road trips west to Sipalay.',
    matchCategories: ['negros'],
    matchKeywords: ['dumaguete', 'negros', 'apo island', 'manjuyod', 'bais', 'valencia', 'sipalay'],
    quickFacts: [
      { label: 'Arrival Gateways', value: 'Dumaguete-Sibulan Airport (DGT) & Dumaguete Port' },
      { label: 'South Cebu Crossing', value: '25-min Liloan (Santander) to Sibulan ferry' },
      { label: 'Marine Highlights', value: 'Apo Island Sea Turtles & Bais/Manjuyod Dolphins' },
      { label: 'Neighboring Islands', value: '45-min fast ferry to Siquijor; direct ferry to Bohol' }
    ],
    logisticsGuide: [
      {
        title: 'Arriving via Dumaguete Airport (DGT) or From Oslob, South Cebu',
        detail:
          'Direct flights from Manila and Cebu land at Sibulan Airport (DGT), just 10 minutes from Rizal Boulevard. If you are finishing an Oslob whale shark morning in South Cebu, Liloan Port sits 20 minutes south of Oslob with frequent ferries straight to Sibulan Port in Dumaguete.'
      },
      {
        title: 'Timing Manjuyod Sandbar Tides & Apo Island Morning Boats',
        detail:
          'Manjuyod White Sandbar reveals its ankle-deep sandbank during low tide and pairs with early morning spinner and bottlenose dolphin watching in Bais Bay, while Apo Island snorkeling boats depart from Malatapay (Dauin) 30 minutes south of Dumaguete.'
      }
    ],
    faqs: [
      {
        question: 'What are the most popular day tours starting from Dumaguete City?',
        answer:
          'The top three day trips from Dumaguete are Apo Island Sea Turtle Snorkeling, Manjuyod White Sandbar with Bais Dolphin Watching, and the Dumaguete Heritage plus Valencia Highlands (Pulangbato Falls and Red Rock Hot Spring) tour, followed closely by a fast-ferry day trip to Siquijor.'
      },
      {
        question: 'Can your team pick us up at Sibulan Port if we cross over from Oslob, Cebu?',
        answer:
          'Yes. Many guests finish Oslob whale shark watching in South Cebu around late morning, ride the 25-minute Liloan to Sibulan ferry, and meet their private Negros driver at Sibulan Port for lunch along Rizal Boulevard and an afternoon Valencia highlands tour.'
      },
      {
        question: 'Are snorkel vests, masks, and local marine sanctuary guides included for Apo Island?',
        answer:
          'Yes. Our Apo Island day package coordinates private Dumaguete-to-Malatapay transfers, motorized outrigger boat crossing, marine sanctuary fees, accredited turtle-zone snorkel guides, life vests, and snorkel gear.'
      },
      {
        question: 'Do you arrange private van transfers and multi-day tours from Dumaguete to Sipalay?',
        answer:
          'Yes. Sipalay (Tinagong Dagat, Perth Paradise viewpoint, and Sugar Beach) is a scenic 4 to 4.5 hour drive across southern Negros from Dumaguete, ideal for a private SUV or van tour.'
      },
      {
        question: 'Can we combine Dumaguete, Apo Island, and Siquijor in a 2-day or 3-day trip?',
        answer:
          'Yes. Dumaguete Port has multiple daily fast ferries to Siquijor, making 2D1N and 3D2N Dumaguete + Apo Island + Siquijor combos smooth and affordable for couples, families, and small groups.'
      }
    ],
    relatedHubSlugs: ['apo-island-tours', 'sipalay-tours', 'siquijor-tours', 'cebu-tours'],
    relatedBlogSlugs: [
      'dumaguete-to-apo-island-turtle-snorkeling-guide',
      'manjuyod-sandbar-bais-dolphin-watching-tide-guide',
      'dumaguete-sipalay-road-trip-guide',
      'natures-wonders-valencia'
    ]
  },
  {
    slug: 'oslob-tours',
    shortName: 'Oslob Tours',
    destinationName: 'Oslob & Southern Cebu, Philippines',
    islandKey: 'cebu',
    isPrimaryIsland: false,
    eyebrow: 'Whale Shark Watching, Tumalog Falls & Sumilon Sandbar',
    h1: 'Oslob Whale Shark Tours, Tumalog Falls & South Cebu Combos',
    metaTitle: 'Oslob Whale Shark Tours, Sumilon Sandbar & Tumalog Packages | Genexis Travel',
    metaDescription:
      'Private Oslob whale shark tours from Cebu City, Mactan, or Moalboal. Combine Tan-awan whale sharks with Tumalog Falls, Sumilon Island sandbar, Kawasan canyoneering, or Bohol.',
    heroImage: '/images/destinations/oslob.jpg',
    heroImageAlt: 'Whale shark snorkeling and turquoise waters in Oslob, Southern Cebu',
    introSummary:
      'Beat the morning Tan-awan queue with an early private hotel pickup from Cebu City, Mactan, or Moalboal. Pair Oslob whale shark snorkeling with misty Tumalog Falls, the shifting white sandbar of Sumilon Island, Simala Shrine, or multi-day South Cebu and Bohol circuits.',
    matchKeywords: ['oslob', 'whale shark', 'tumalog', 'sumilon'],
    quickFacts: [
      { label: 'Drive from Cebu City', value: 'Approx. 3 to 3.5 hours south via coastal highway' },
      { label: 'Recommended Pickup', value: '3:00 AM to 3:30 AM for early boat queue numbers' },
      { label: 'Top Add-On Stops', value: 'Tumalog Falls, Sumilon Sandbar & Cuartel Ruins' },
      { label: 'Closure Notice', value: 'Check local holiday and regular maintenance dates' }
    ],
    logisticsGuide: [
      {
        title: 'Why Early Private Departure Matters in Oslob',
        detail:
          'Whale shark interactions run strictly in the morning at Barangay Tan-awan. Departing in a private car or van at 3:00 AM gets your group an early briefing number so you finish swimming before big tour buses arrive and still enjoy Tumalog Falls and Sumilon Sandbar calmly.'
      },
      {
        title: 'Foreign Guest Ordinance Surcharge & Local Rules',
        detail:
          'Non-Filipino passport holders carry a municipal ordinance fee difference (+PHP 500/pax) at Oslob whale shark registration. Reef-safe no-sunscreen rules and strict 5-meter viewing distances apply to protect the whale sharks.'
      }
    ],
    faqs: [
      {
        question: 'What time is hotel pickup for an Oslob whale shark day tour from Cebu City or Mactan?',
        answer:
          'Standard pickup is between 3:00 AM and 3:30 AM. Leaving early helps secure an early boat number in Tan-awan so you spend less time waiting onshore.'
      },
      {
        question: 'Are whale shark boat fees and snorkel masks included in the Oslob package?',
        answer:
          'Yes, our Oslob packages include local registration, paddle boat ride, life vest, snorkel mask, and entrance fees as listed in each tour inclusion table, with any foreign guest municipal surcharge transparently noted.'
      },
      {
        question: 'Is Sumilon Island Sandbar included in GTP01?',
        answer:
          'Yes. GTP01 pairs Oslob whale shark watching with Tumalog Falls and the boat crossing to Sumilon Island shifting white sandbar in one private day trip.'
      },
      {
        question: 'Can non-swimmers still join the Oslob whale shark tour?',
        answer:
          'Yes. Every guest receives a fitted life vest and can either hold onto the outrigger float alongside the boatmen or watch clearly from inside the boat.'
      },
      {
        question: 'Can our Oslob driver drop us at Liloan Port afterward to cross to Dumaguete?',
        answer:
          'Yes. Because your vehicle is private, we can arrange luggage transfer and drop-off at Liloan Port (20 minutes south of Oslob) if you are continuing to Dumaguete or Siquijor.'
      }
    ],
    relatedHubSlugs: ['cebu-tours', 'moalboal-tours', 'dumaguete-tours', 'bohol-tours'],
    relatedBlogSlugs: [
      'moalboal-vs-oslob-south-cebu-tour-guide',
      'cebu-airport-to-oslob-moalboal-bohol-transfer-guide',
      'oslob-whale-shark-watching',
      'sumilon-island-paradise-cebu'
    ]
  },
  {
    slug: 'moalboal-tours',
    shortName: 'Moalboal Tours',
    destinationName: 'Moalboal & Badian, Southwest Cebu',
    islandKey: 'cebu',
    isPrimaryIsland: false,
    eyebrow: 'Sardine Run, Sea Turtles, Pescador Island & Kawasan Canyoneering',
    h1: 'Moalboal Tours, Sardine Run & Kawasan Canyoneering Packages',
    metaTitle: 'Moalboal Tours, Sardine Run & Kawasan Canyoneering | Genexis Travel',
    metaDescription:
      'Book private Moalboal and Badian tours from Cebu City or Mactan. Swim through the Panagsama Sardine Run, spot sea turtles, snorkel Pescador Island, and jump Kawasan Falls canyons.',
    heroImage: '/images/destinations/moalboal.jpg',
    heroImageAlt: 'Swirling sardine baitballs and coral reef snorkeling in Moalboal, Cebu',
    introSummary:
      'Swim alongside millions of sardines just off Panagsama Beach, spot green sea turtles over shallow seagrass beds, explore Pescador Island coral walls, and pair your reef morning with Badian Kawasan Falls canyoneering just 35 minutes down the coast.',
    matchKeywords: ['moalboal', 'sardine', 'pescador', 'kawasan', 'canyoneering', 'badian'],
    quickFacts: [
      { label: 'Drive from Cebu City', value: 'Approx. 2.5 to 3 hours southwest via Carcar' },
      { label: 'Marine Highlights', value: 'Year-round Sardine Run, Sea Turtles & Pescador Reef' },
      { label: 'Adventure Pairing', value: '35 mins from Badian Kawasan Canyoneering' },
      { label: 'Best Multi-Day Split', value: '2D1N Moalboal + Oslob or 3D2N Cebu-Bohol' }
    ],
    logisticsGuide: [
      {
        title: 'Shore Entry vs Private Boat Island Hopping in Moalboal',
        detail:
          'Private outrigger boats let you visit Pescador Island cathedral reef first, then drift effortlessly over the Panagsama sardine wall and Talisay Point turtle zone with local spotters and life vests.'
      },
      {
        title: 'Combining Moalboal Snorkeling with Kawasan Canyoneering',
        detail:
          'Start in Moalboal around 7:30 AM for calm morning water visibility, enjoy lunch, and head 35 minutes south to Badian for guided afternoon canyoneering ending at the turquoise pools of Kawasan Falls.'
      }
    ],
    faqs: [
      {
        question: 'Is the Moalboal sardine run seasonal or available all year?',
        answer:
          'The Moalboal sardine baitballs stay along the Panagsama drop-off year-round, so you can snorkel with them in any month when coastal sea conditions are calm.'
      },
      {
        question: 'Are cliff jumps mandatory during Kawasan Falls canyoneering?',
        answer:
          'No. Every jump along the Badian canyon route has a walk-around trail or river scramble option, and accredited local canyon guides stay right beside you with helmets and vests.'
      },
      {
        question: 'Can we add the Kawasan canyoneering zipline to skip the entry trek?',
        answer:
          'Yes. You can opt for the canyon entry zipline on-site to fly over the jungle gorge and cut roughly 35 to 45 minutes of uphill walking before starting the river jumps.'
      },
      {
        question: 'What is the minimum age for Kawasan canyoneering?',
        answer:
          'Children aged 7 and up may join with a parent or guardian (ages 7 to 11 are typically paired one-on-one with a dedicated guide for safety, while ages 12+ can do full jumps).'
      },
      {
        question: 'Should we do Moalboal and Oslob in 1 day or 2D1N?',
        answer:
          'If you want relaxed reef time plus canyoneering AND Oslob whale sharks, our 2D1N Moalboal + Oslob package (GTP17) avoids rushing and cuts highway backtracking.'
      }
    ],
    relatedHubSlugs: ['cebu-tours', 'oslob-tours', 'bohol-tours', 'siquijor-tours'],
    relatedBlogSlugs: [
      'moalboal-sardine-run-kawasan-canyoneering-guide',
      'moalboal-vs-oslob-south-cebu-tour-guide',
      'cebu-airport-to-oslob-moalboal-bohol-transfer-guide'
    ]
  },
  {
    slug: 'panglao-tours',
    shortName: 'Panglao Tours',
    destinationName: 'Panglao & Balicasag Island, Bohol',
    islandKey: 'bohol',
    isPrimaryIsland: false,
    eyebrow: 'Balicasag Turtle Sanctuary, Dolphin Watching & Panglao Pickups',
    h1: 'Panglao Tours, Balicasag Island Hopping & Bohol Packages',
    metaTitle: 'Panglao Tours, Balicasag Island Hopping & Bohol Pickups | Genexis Travel',
    metaDescription:
      'Private Panglao and Balicasag Island hopping tours in Bohol. Morning dolphin watching, Balicasag marine sanctuary sea turtles, Hinagdanan Cave, and Bohol countryside pickups.',
    heroImage: '/images/tours/chocolate-hills.jpg',
    heroImageAlt: 'Private Bohol and Panglao tours including Balicasag Island and Chocolate Hills',
    introSummary:
      'Staying near Alona Beach, Dumaluan, or flying straight into Bohol-Panglao International Airport (TAG)? Book private Balicasag Island turtle snorkeling boats and private Panglao-origin Bohol Countryside tours tailored to your resort schedule.',
    matchCategories: ['bohol'],
    matchKeywords: ['panglao', 'balicasag', 'bohol'],
    quickFacts: [
      { label: 'Airport Distance', value: '10 to 15 mins from Panglao Airport (TAG) to resorts' },
      { label: 'Boat Departure', value: '5:45 AM to 6:15 AM from Panglao for dolphins' },
      { label: 'Key Reef Stop', value: 'Balicasag Marine Sanctuary coral wall & sea turtles' },
      { label: 'Best Combo', value: '3-Day Bohol Countryside + Panglao Island Hopping' }
    ],
    logisticsGuide: [
      {
        title: 'Balicasag Reef Quota & Early Registration',
        detail:
          'Balicasag Island enforces daily marine sanctuary snorkeling quotas to protect its coral walls and resident sea turtles. Confirming your private boat ahead of your travel date guarantees sanctuary slots and licensed local paddlers.'
      },
      {
        title: 'Airport-to-Countryside Same-Day Option',
        detail:
          'Morning arrivals at Panglao Airport (TAG) can load suitcases into a private van, tour Chocolate Hills, Tarsier Sanctuary, and Loboc River Cruise right away, and check into their Panglao resort late afternoon.'
      }
    ],
    faqs: [
      {
        question: 'Can your driver pick us up directly from our Alona Beach or Panglao resort?',
        answer:
          'Yes. All Panglao and Bohol private packages include door-to-door resort or Bohol-Panglao Airport (TAG) pickup and drop-off.'
      },
      {
        question: 'What will we see on a Panglao and Balicasag island hopping morning?',
        answer:
          'Trips begin with offshore dolphin spotting at sunrise, continue to Balicasag Island for guided coral garden and sea turtle snorkeling, and finish at nearby shallow sandbar waters when tide and coast guard rules allow.'
      },
      {
        question: 'Is a 3-day Bohol package better than a 1-day ferry trip?',
        answer:
          'If you want both the inland Chocolate Hills countryside tour AND early-morning Balicasag island hopping without rushing, our 3-Day Bohol Countryside + Island Hopping package is the ideal choice.'
      },
      {
        question: 'Are marine sanctuary fees and snorkel gear coordinated in advance?',
        answer:
          'Yes. Each package clearly lists included private boat charter, municipal environmental permits, life vests, and snorkel masks so there are no surprise dock hassles.'
      },
      {
        question: 'Can we take a ferry straight from Bohol to Siquijor after staying in Panglao?',
        answer:
          'Yes. Tagbilaran Port sits 25 to 30 minutes from Panglao resorts and runs direct daily fastcraft ferries to Siquijor and Dumaguete.'
      }
    ],
    relatedHubSlugs: ['bohol-tours', 'siquijor-tours', 'cebu-tours', 'apo-island-tours'],
    relatedBlogSlugs: [
      'panglao-balicasag-island-hopping-complete-guide',
      'oceanjet-cebu-to-bohol-ferry-guide-2026',
      'bohol-countryside-ferry-day-trip-guide',
      'cebu-bohol-siquijor-4-day-private-itinerary-cost-2026'
    ]
  },
  {
    slug: 'apo-island-tours',
    shortName: 'Apo Island Tours',
    destinationName: 'Apo Island Marine Sanctuary, Negros Oriental',
    islandKey: 'negros',
    isPrimaryIsland: false,
    eyebrow: 'World-Famous Sea Turtle Sanctuary & Coral Gardens off Dauin',
    h1: 'Apo Island Tours & Sea Turtle Snorkeling from Dumaguete',
    metaTitle: 'Apo Island Tours & Turtle Snorkeling from Dumaguete | Genexis Travel',
    metaDescription:
      'Private Apo Island day tours from Dumaguete City and Dauin resorts. Includes private hotel transfer to Malatapay wharf, boat crossing, marine sanctuary fees, and turtle snorkel guides.',
    heroImage: '/images/blog/apo-island.jpg',
    heroImageAlt: 'Green sea turtle swimming over coral reef at Apo Island Marine Sanctuary',
    introSummary:
      'Snorkel one of the Philippines oldest community-protected marine sanctuaries just 30 minutes by boat off Malatapay, Dauin. Swim beside wild green and hawksbill sea turtles in clear shallow water with accredited local sanctuary guides and private roundtrip Dumaguete transfers.',
    matchCategories: ['negros'],
    matchKeywords: ['apo island', 'dumaguete', 'turtle'],
    quickFacts: [
      { label: 'Pickup Hub', value: 'Dumaguete City hotels, DGT Airport, or Dauin resorts' },
      { label: 'Wharf & Crossing', value: '30-min drive to Malatapay + 30-40 min outrigger boat' },
      { label: 'Marine Highlight', value: 'Resident green sea turtles & clownfish coral walls' },
      { label: 'Best Pairing', value: '2D1N Dumaguete + Apo Island + Siquijor Combo' }
    ],
    logisticsGuide: [
      {
        title: 'Morning Sea Crossings from Malatapay Wharf',
        detail:
          'Channel winds between Dauin and Apo Island are calmest between 7:30 AM and early afternoon. Leaving Dumaguete around 7:00 AM gives your group glassy morning snorkeling and plenty of time for grilled island lunch before returning.'
      },
      {
        title: 'Respectful Sea Turtle Viewing Guidelines',
        detail:
          'Local Barangay Apo reef wardens accompany every small group in the water. Touching or chasing turtles is prohibited, and buoyancy vests are provided so beginners can float comfortably above shallow coral gardens.'
      }
    ],
    faqs: [
      {
        question: 'How reliable are sea turtle sightings at Apo Island?',
        answer:
          'Apo Island has protected its resident green sea turtle population since the 1980s, making shallow feeding-ground turtle sightings a near-daily highlight throughout the year.'
      },
      {
        question: 'Do I need to be a scuba diver to enjoy Apo Island?',
        answer:
          'Not at all. Sea turtles graze on seagrass and shallow reefs just meters from Chapel Point beach in waist-to-chest-deep water, making Apo Island ideal for snorkelers and families.'
      },
      {
        question: 'What happens if the Coast Guard suspends Malatapay boats due to rough waves?',
        answer:
          'Guest safety always comes first. If Coast Guard advisories pause Apo Island crossings, we pivot your private vehicle seamlessly to Valencia Highlands (Pulangbato Falls and Red Rock Hot Spring) or reschedule to a calmer morning.'
      },
      {
        question: 'What should we pack for an Apo Island day trip?',
        answer:
          'Bring a rash guard or UV swim shirt (sunscreen is restricted inside turtle zones), aqua shoes, a dry bag for phones, towels, and dry clothes for the air-conditioned drive back to Dumaguete.'
      },
      {
        question: 'Can we visit Apo Island on Day 1 and Siquijor on Day 2?',
        answer:
          'Yes. Staying in Dumaguete lets you do Apo Island on Day 1 and take the 45-minute morning fast ferry to Siquijor on Day 2 without changing hotels if you prefer one base.'
      }
    ],
    relatedHubSlugs: ['dumaguete-tours', 'siquijor-tours', 'moalboal-tours', 'panglao-tours'],
    relatedBlogSlugs: [
      'dumaguete-to-apo-island-turtle-snorkeling-guide',
      'dancing-waves-apo-island-sea-turtle',
      'siquijor-island-day-trip-guide'
    ]
  },
  {
    slug: 'bantayan-island-tours',
    shortName: 'Bantayan Island Tours',
    destinationName: 'Bantayan Island, Northern Cebu',
    islandKey: 'cebu',
    isPrimaryIsland: false,
    eyebrow: 'Kota Beach Sandbar, Virgin Island, Ogtong Cave & North Cebu Transfers',
    h1: 'Bantayan Island Tours & Private North Cebu Beach Packages',
    metaTitle: 'Bantayan Island Tours & Private Cebu-Hagnaya Packages | Genexis Travel',
    metaDescription:
      'Private Bantayan Island tour packages from Cebu City and Mactan Airport. Private van to Hagnaya Port, RoRo ferry crossing, Santa Fe Kota Sandbar, Ogtong Cave, and Virgin Island hopping.',
    heroImage: '/images/destinations/bantayan.jpg',
    heroImageAlt: 'White sandbar and clear turquoise sea on Bantayan Island, Northern Cebu',
    introSummary:
      'Trade city traffic for powder-white sandbars and laid-back island towns off Cebu northern tip. We arrange private air-conditioned transfers from Cebu City or Mactan Airport (CEB) to Hagnaya Port, RoRo ferry tickets to Santa Fe, land tours to Ogtong Cave and Mangrove Camp, and Virgin Island boat hopping.',
    matchCategories: ['cebu', 'island-hopping'],
    matchKeywords: ['bantayan', 'santa fe', 'virgin island', 'north cebu', 'cebu'],
    quickFacts: [
      { label: 'Land Drive to Hagnaya', value: 'Approx. 3 to 3.5 hours north from Cebu City / CEB' },
      { label: 'Hagnaya-Santa Fe Ferry', value: '75 to 90 minutes via Island Shipping / Super Shuttle' },
      { label: 'Ideal Trip Length', value: '2D1N or 3D2N overnight Santa Fe beach stay' },
      { label: 'Signature Spots', value: 'Kota Sandbar, Virgin Island, Ogtong Cave & Ruins' }
    ],
    logisticsGuide: [
      {
        title: 'Why 2D1N Beat Same-Day Trips for Bantayan Island',
        detail:
          'Because Hagnaya Port sits 3+ hours north of Metro Cebu plus a 75-minute ferry crossing each way, an overnight 2D1N or 3D2N private package gives you unhurried beach time at Kota Sandbar and a full morning boat hop to Virgin Island.'
      },
      {
        title: 'Seamless Private Van + Ferry Coordination',
        detail:
          'Instead of hauling luggage onto North Bus Terminal coaches and trikes, your private vehicle meets you at CEB Airport or your hotel and lines up directly with Hagnaya RoRo departure times.'
      }
    ],
    faqs: [
      {
        question: 'How long does it take to travel from Cebu Airport (CEB) to Bantayan Island?',
        answer:
          'Plan roughly 4.5 to 5 hours door-to-door: 3 to 3.5 hours by private car or van north to San Remigio Hagnaya Port, followed by a 75 to 90 minute ferry ride into Santa Fe Port.'
      },
      {
        question: 'What are the best attractions on Bantayan Island?',
        answer:
          'Guests love walking the curving Kota Beach sandbar, swimming inside Ogtong Cave resort grounds, strolling the Obo-ob Mangrove Eco-Park boardwalk, cliff jumping at The Ruins, and island hopping to Virgin Island.'
      },
      {
        question: 'Can we book a private van just for Cebu Airport to Hagnaya Port transfers?',
        answer:
          'Yes. You can book either an all-in 2D1N Bantayan Island tour package or a private roundtrip charter van between Mactan/Cebu City and Hagnaya Port.'
      },
      {
        question: 'Is Bantayan Island suitable for young kids and seniors?',
        answer:
          'Yes. Santa Fe beaches have gentle, shallow white-sand slopes without steep climbs, making Bantayan one of Cebu easiest and most relaxing family beach escapes.'
      },
      {
        question: 'Can we pair Bantayan Island in North Cebu with Cebu Safari in Carmen?',
        answer:
          'Yes. Carmen (home to Cebu Safari and Adventure Park) sits right along the northern highway route between Cebu City and Hagnaya Port, making an effortless stop on your return day.'
      }
    ],
    relatedHubSlugs: ['cebu-tours', 'moalboal-tours', 'oslob-tours', 'bohol-tours'],
    relatedBlogSlugs: [
      'cebu-to-bantayan-island-private-van-ferry-guide',
      'private-van-with-driver-cebu-bohol-rates-guide',
      'top-5-cebu-spots'
    ]
  },
  {
    slug: 'sipalay-tours',
    shortName: 'Sipalay Tours',
    destinationName: 'Sipalay City, Negros Occidental',
    islandKey: 'negros',
    isPrimaryIsland: false,
    eyebrow: 'Tinagong Dagat Islets, Perth Paradise Viewpoint & Sugar Beach',
    h1: 'Sipalay Tours & Private Coastal Escapes from Dumaguete',
    metaTitle: 'Sipalay Tours & Private Van Packages from Dumaguete | Genexis Travel',
    metaDescription:
      'Book private Sipalay tours from Dumaguete or Bacolod. Visit Perth Paradise Resort islet viewpoint, Tinagong Dagat island hopping, Punta Ballo marine reefs, and Sugar Beach.',
    heroImage: '/images/destinations/sipalay-perth-paradise-2026.jpg',
    heroImageAlt: 'Emerald lagoon islets of Tinagong Dagat and Perth Paradise in Sipalay, Negros',
    introSummary:
      'Nicknamed the Jewel of Sugar Island, Sipalay rewards travelers with limestone lagoon islets at Tinagong Dagat, panoramic views at Perth Paradise, quiet sunsets along Sugar Beach, and uncrowded coral reefs at Punta Ballo, all accessible via private SUV or van from Dumaguete.',
    matchCategories: ['negros'],
    matchKeywords: ['sipalay', 'tinagong dagat', 'perth', 'sugar beach', 'negros'],
    quickFacts: [
      { label: 'Drive from Dumaguete', value: 'Approx. 4 to 4.5 hours via Bayawan coastal road' },
      { label: 'Drive from Bacolod', value: 'Approx. 3.5 to 4 hours south from BCD Airport' },
      { label: 'Signature View', value: 'Tinagong Dagat & Perth Paradise infinity viewpoint' },
      { label: 'Best Beach Areas', value: 'Sugar Beach (Langub) & Punta Ballo White Beach' }
    ],
    logisticsGuide: [
      {
        title: 'Day Excursion vs 2D1N Overnight Sipalay Road Trip',
        detail:
          'An early 5:00 AM departure from Dumaguete lets active groups cover Perth Paradise, a Tinagong Dagat boat cruise, and Sugar Beach in one long scenic day, while a 2D1N stay lets you enjoy sunset and morning reef snorkeling at Punta Ballo.'
      },
      {
        title: 'Point-to-Point Transfers Between Dumaguete and Bacolod',
        detail:
          'Travelers flying into Dumaguete (DGT) and flying out of Bacolod-Silay (BCD) can turn Sipalay into a scenic mid-journey stopover without retracing highway miles.'
      }
    ],
    faqs: [
      {
        question: 'How far is Sipalay from Dumaguete City?',
        answer:
          'Sipalay sits roughly 165 km west-northwest of Dumaguete via Santa Catalina and Bayawan City, taking around 4 to 4.5 hours in a private air-conditioned SUV or van.'
      },
      {
        question: 'What is included in the Tinagong Dagat and Perth Paradise tour?',
        answer:
          'Our Sipalay tour covers private air-conditioned vehicle and driver from Dumaguete, Perth Paradise viewpoint access coordination, optional Tinagong Dagat lagoon boat tour, and coastal stops at Sugar Beach or Punta Ballo.'
      },
      {
        question: 'Is the road from Dumaguete to Sipalay paved and comfortable?',
        answer:
          'Yes, the southern Negros coastal and mountain highway via Bayawan and Hinoba-an is paved and scenic, with plenty of clean rest and meal stops along the way.'
      },
      {
        question: 'Can we start in Dumaguete, tour Sipalay, and get dropped off in Bacolod?',
        answer:
          'Yes. Just note your Bacolod hotel or BCD Airport drop-off preference when inquiring so we can quote the one-way inter-city vehicle routing.'
      },
      {
        question: 'How many guests fit comfortably for the Dumaguete-Sipalay drive?',
        answer:
          'We recommend a Toyota Innova SUV for 1 to 5 guests with day bags, or a Toyota Hi-Ace Commuter/Grandia van for 6 to 12 guests so everyone has generous legroom.'
      }
    ],
    relatedHubSlugs: ['dumaguete-tours', 'apo-island-tours', 'siquijor-tours', 'cebu-tours'],
    relatedBlogSlugs: [
      'dumaguete-sipalay-road-trip-guide',
      'dumaguete-to-apo-island-turtle-snorkeling-guide'
    ]
  }
]

export const SEO_HUB_SLUG_PATTERN = seoHubs.map(h => h.slug).join('|')

export function getSeoHubBySlug(slug?: string | null): SeoHubConfig | undefined {
  if (!slug) return undefined
  const clean = slug.replace(/^\/+|\/+$/g, '').toLowerCase()
  return seoHubs.find(h => h.slug === clean)
}

export function getToursForSeoHub(hub: SeoHubConfig, allTours: TourPackage[]): TourPackage[] {
  const directMatches = allTours.filter(tour => {
    const ext = tour as TourPackage & { hubSlugs?: string[] }
    if (ext.hubSlugs?.includes(hub.slug)) return true

    if (hub.isPrimaryIsland && hub.matchCategories?.includes(tour.category)) {
      return true
    }

    const haystack = [
      tour.slug,
      tour.title,
      tour.tagline,
      tour.pickupLocation,
      ...tour.highlights
    ]
      .join(' ')
      .toLowerCase()

    if (!hub.isPrimaryIsland) {
      // Sub-hubs match specific sub-hub keywords first (excluding broad 'cebu' fallback unless nothing else matched)
      const specificKeywords = hub.matchKeywords.filter(k => k !== 'cebu')
      return specificKeywords.some(kw => haystack.includes(kw.toLowerCase()))
    }

    return hub.matchKeywords.some(kw => haystack.includes(kw.toLowerCase()))
  })

  if (directMatches.length > 0) {
    return directMatches
  }

  // Fallback to same-island packages when a sub-hub awaits dedicated tour entries
  return allTours.filter(t => t.category === hub.islandKey)
}
