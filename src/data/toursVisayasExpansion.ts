// Gene - Dec, 31, 2026: 10 Visayas expansion packages (GTP27-GTP36) across Dumaguete, Siquijor, Panglao, Mactan, Bantayan, and multi-island loops
import type { TourPackage } from './tours'

export const visayasExpansionTours: TourPackage[] = [
  {
    id: 'apo-island-turtle-snorkeling-day-tour',
    slug: 'apo-island-turtle-snorkeling-day-tour',
    code: 'GTP27',
    title: 'Apo Island Sea Turtle Snorkeling Day Tour from Dumaguete',
    category: 'negros',
    badge: 'Best Seller',
    isEstimatedRate: true,
    defaultPartnerId: 'dumaguete-ground-partner',
    hubSlugs: ['dumaguete-tours', 'apo-island-tours'],
    tagline:
      'Private Dumaguete hotel or airport pickup to Malatapay Wharf with outrigger boat crossing, marine sanctuary fees, and guided sea turtle coral garden snorkeling.',
    duration: 'Full Day (7-8 Hours)',
    pickupLocation: 'Dumaguete City Hotels, Sibulan Airport (DGT), Sibulan Port, or Dauin Resorts',
    priceFrom: 2688,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 4988 },
      { pax: '3 persons', pricePerPax: 3988 },
      { pax: '4 persons', pricePerPax: 3488 },
      { pax: '5 persons', pricePerPax: 3188 },
      { pax: '6-7 persons', pricePerPax: 2988 },
      { pax: '8-9 persons', pricePerPax: 2788 },
      { pax: '10-12 persons', pricePerPax: 2688 }
    ],
    rateNote:
      'Estimated starting private-group benchmark. Final partner rate for your exact travel date and Dumaguete or Dauin pickup resort is confirmed on inquiry.',
    highlights: [
      'Snorkel beside resident green and hawksbill sea turtles in shallow seagrass reefs',
      'Explore Apo Island vibrant clownfish and soft-coral marine sanctuary zones',
      'Private air-conditioned car or van roundtrip between Dumaguete and Malatapay Wharf',
      'Motorized outrigger boat charter with accredited Barangay Apo reef snorkel guides',
      'Optional stop at Malatapay coastal market or Rizal Boulevard upon return'
    ],
    inclusions: [
      'Private air-conditioned car or van transfer (Dumaguete / Dauin to Malatapay roundtrip)',
      'Private outrigger boat crossing to and from Apo Island',
      'Apo Island Marine Sanctuary environmental and turtle-zone fees',
      'Accredited local marine sanctuary snorkel guide, life vest, and mask/snorkel'
    ],
    exclusions: [
      'Island lunch and bottled drinks on Apo Island',
      'Fins or underwater action camera rental (available on-site)',
      'Ferry tickets if connecting from Cebu or Siquijor'
    ],
    itinerary: [
      {
        time: '07:00 AM',
        activity: 'Dumaguete or Dauin Pickup',
        notes: 'Meet your private driver at your hotel, Sibulan Port, or DGT Airport.'
      },
      {
        time: '07:40 AM',
        activity: 'Malatapay Wharf Boat Boarding',
        notes: 'Board your outrigger boat while morning channel waters are calm.'
      },
      {
        time: '08:30 AM',
        activity: 'Apo Island Turtle Point Snorkeling',
        notes: 'Float with your sanctuary guide above shallow seagrass and coral walls.'
      },
      {
        time: '11:30 AM',
        activity: 'Island Lunch & Village Walk',
        notes: 'Relax at Chapel Point beachfront eateries or stroll toward the lighthouse view.'
      },
      {
        time: '01:30 PM',
        activity: 'Second Coral Garden Session & Return Boat',
        notes: 'Optional second reef swim before crossing back to Malatapay.'
      },
      {
        time: '03:30 PM',
        activity: 'Dumaguete Hotel or Port Drop-off',
        notes: 'Arrive back in time for late-afternoon Siquijor ferries or Rizal Boulevard coffee.'
      }
    ],
    images: {
      hero: '/images/blog/apo-island.jpg',
      gallery: [
        '/images/blog/apo-island.jpg',
        '/images/destinations/dumaguete-boulevard-2026.jpg',
        '/images/tours/moalboal-snorkeling.jpg'
      ]
    },
    featured: false
  },
  {
    id: 'manjuyod-sandbar-bais-dolphin-watching-tour',
    slug: 'manjuyod-sandbar-bais-dolphin-watching-tour',
    code: 'GTP28',
    title: 'Manjuyod White Sandbar & Bais Dolphin Watching Private Tour',
    category: 'negros',
    badge: 'Popular',
    isEstimatedRate: true,
    defaultPartnerId: 'dumaguete-ground-partner',
    hubSlugs: ['dumaguete-tours'],
    tagline:
      'Early morning private cruise across Tanon Strait to spot wild spinner dolphins in Bais Bay and wade across the tidal white sands of Manjuyod Sandbar.',
    duration: 'Full Day (8-9 Hours)',
    pickupLocation: 'Dumaguete City Hotels, Sibulan Port, or Sibulan Airport (DGT)',
    priceFrom: 2788,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 5388 },
      { pax: '3 persons', pricePerPax: 4288 },
      { pax: '4 persons', pricePerPax: 3688 },
      { pax: '5 persons', pricePerPax: 3388 },
      { pax: '6-7 persons', pricePerPax: 3088 },
      { pax: '8-9 persons', pricePerPax: 2888 },
      { pax: '10-12 persons', pricePerPax: 2788 }
    ],
    rateNote:
      'Estimated starting private-group benchmark. Manjuyod Sandbar exposure depends on daily low-tide tables; we confirm tide windows and final partner rate on inquiry.',
    highlights: [
      'Morning Tanon Strait boat cruise watching wild spinner and bottlenose dolphins',
      'Walk and swim along the 7-kilometer tidal Manjuyod White Sandbar',
      'Visit Bird Island mangrove boardwalk or Talabong Mangrove Marine Reserve',
      'Private air-conditioned Dumaguete-to-Bais Wharf roundtrip vehicle and driver',
      'Tide-checked departure schedule advised before confirmation'
    ],
    inclusions: [
      'Private air-conditioned car or van roundtrip between Dumaguete and Bais / Canibol Wharf',
      'Private motorized boat charter for Bais dolphin grounds and Manjuyod Sandbar',
      'Wharf registration, environmental fees, and life vests',
      'Local boat crew and flexible return timing to Dumaguete'
    ],
    exclusions: [
      'Seafood lunch and fresh coconut vendors on the sandbar',
      'Wooden stilt cottage rental on Manjuyod (optional, subject to LGU availability)',
      'Personal snorkeling masks and towels'
    ],
    itinerary: [
      {
        time: '05:15 AM',
        activity: 'Early Dumaguete Hotel Pickup',
        notes: 'Drive 1 hour north along the Negros Oriental coast to Bais Wharf.'
      },
      {
        time: '06:30 AM',
        activity: 'Tanon Strait Dolphin Watching',
        notes: 'Cruise calm offshore waters when pods of spinner dolphins surface.'
      },
      {
        time: '08:45 AM',
        activity: 'Manjuyod White Sandbar',
        notes: 'Anchor on the shallow turquoise sandbank for swimming and photos.'
      },
      {
        time: '11:30 AM',
        activity: 'Talabong Mangrove View & Boat Lunch Break',
        notes: 'Cruise past protected mangroves before returning to Bais Wharf.'
      },
      {
        time: '02:00 PM',
        activity: 'Return Drive & Dumaguete Drop-off',
        notes: 'Optional pasalubong stop at Sans Rival Bistro along Rizal Boulevard.'
      }
    ],
    images: {
      hero: '/images/blog/manjuyod-sandbar.jpg',
      gallery: [
        '/images/blog/manjuyod-sandbar.jpg',
        '/images/destinations/dumaguete-boulevard-2026.jpg',
        '/images/tours/sumilon-sandbar.jpg'
      ]
    },
    featured: false
  },
  {
    id: 'valencia-highlands-pulangbato-falls-tour',
    slug: 'valencia-highlands-pulangbato-falls-tour',
    code: 'GTP29',
    title: 'Valencia Highlands, Pulangbato Falls & Dumaguete Heritage Tour',
    category: 'negros',
    badge: 'Relaxing',
    isEstimatedRate: true,
    defaultPartnerId: 'dumaguete-ground-partner',
    hubSlugs: ['dumaguete-tours'],
    tagline:
      'Cool mountain waterfalls at Pulangbato, natural geothermal dipping pools at Red Rock Hot Spring, Tierra Alta views, and Dumaguete historic waterfront.',
    duration: 'Full Day (7-8 Hours)',
    pickupLocation: 'Dumaguete City, Sibulan Port, DGT Airport, or Valencia / Dauin Resorts',
    priceFrom: 1888,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 3488 },
      { pax: '3 persons', pricePerPax: 2788 },
      { pax: '4 persons', pricePerPax: 2388 },
      { pax: '5 persons', pricePerPax: 2188 },
      { pax: '6-7 persons', pricePerPax: 2048 },
      { pax: '8-9 persons', pricePerPax: 1948 },
      { pax: '10-12 persons', pricePerPax: 1888 }
    ],
    rateNote:
      'Estimated starting private-group benchmark. Works smoothly on arrival day at DGT Airport or right after crossing from Oslob via Liloan-Sibulan ferry.',
    highlights: [
      'Swim beneath the iron-rich red rock cliffs of Pulangbato Falls in Valencia',
      'Soak in the warm mineral waters of Red Rock Hot Spring nearby',
      'Photo stops at Sulfur Vents, Tierra Alta ridge, and Forest Camp river pools',
      'Heritage loop past Silliman University Hall, Belfry Tower, and Rizal Boulevard',
      'Easy no-boat itinerary suitable for seniors, kids, and arrival or departure days'
    ],
    inclusions: [
      'Private air-conditioned car, SUV, or van with local Dumaguete driver',
      'Fuel, parking, and pickup at Dumaguete hotels, DGT Airport, or Sibulan Port',
      'Standard entrance tickets to Pulangbato Falls and Red Rock Hot Spring',
      'Flexible pacing for lunch and pasalubong stops'
    ],
    exclusions: [
      'Meals and cafe refreshments at Tierra Alta or Rizal Boulevard',
      'Optional zipline or cottage table rentals',
      'Inter-island ferry tickets'
    ],
    itinerary: [
      {
        time: '08:30 AM',
        activity: 'Pickup & Dumaguete Heritage Landmarks',
        notes: 'Visit Rizal Boulevard, Silliman campus view, and Dumaguete Cathedral Belfry.'
      },
      {
        time: '10:00 AM',
        activity: 'Sulfur Vents & Pulangbato Falls',
        notes: 'Head into Mount Talinis foothills for cool waterfall swimming.'
      },
      {
        time: '12:00 PM',
        activity: 'Mountain Lunch & Tierra Alta Viewpoint',
        notes: 'Lunch stop overlooking Negros Oriental and Cebu Strait.'
      },
      {
        time: '01:45 PM',
        activity: 'Red Rock Hot Spring Dip',
        notes: 'Unwind in warm natural spring pools surrounded by tropical trees.'
      },
      {
        time: '04:00 PM',
        activity: 'Sans Rival Pasalubong & Hotel Drop-off',
        notes: 'Return to your Dumaguete hotel, Sibulan Port, or DGT Airport.'
      }
    ],
    images: {
      hero: '/images/blog/valencia-pulang-bato.jpg',
      gallery: [
        '/images/blog/valencia-pulang-bato.jpg',
        '/images/destinations/dumaguete-boulevard-2026.jpg',
        '/images/tours/tumalog-falls.jpg'
      ]
    },
    featured: false
  },
  {
    id: 'panglao-balicasag-island-hopping-bohol',
    slug: 'panglao-balicasag-island-hopping-bohol',
    code: 'GTP30',
    title: 'Panglao & Balicasag Island Hopping Private Boat Tour (Bohol)',
    category: 'bohol',
    badge: 'Popular',
    isEstimatedRate: true,
    defaultPartnerId: 'cebu-bohol-adventure',
    hubSlugs: ['bohol-tours', 'panglao-tours'],
    tagline:
      'Sunrise private boat tour from Panglao for offshore dolphin watching, Balicasag Marine Sanctuary coral gardens and sea turtles, plus optional Hinagdanan Cave.',
    duration: 'Half to Full Day (6-7 Hours)',
    pickupLocation: 'Panglao Resorts (Alona, Dumaluan, Momo) or Tagbilaran City Hotels',
    priceFrom: 2188,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 4188 },
      { pax: '3 persons', pricePerPax: 3388 },
      { pax: '4 persons', pricePerPax: 2888 },
      { pax: '5 persons', pricePerPax: 2588 },
      { pax: '6-7 persons', pricePerPax: 2388 },
      { pax: '8-9 persons', pricePerPax: 2288 },
      { pax: '10-12 persons', pricePerPax: 2188 }
    ],
    rateNote:
      'Estimated starting private-group rate from Panglao or Tagbilaran. Advance booking secures daily Balicasag Marine Sanctuary snorkeling quota slots.',
    highlights: [
      'Early sunrise cruise across Bohol Sea dolphin-watching channels',
      'Guided coral wall and sea turtle snorkeling at Balicasag Marine Sanctuary',
      'Shallow turquoise lagoon stop near Panglao offshore sandbar area (tide permitting)',
      'Private resort pickup and private motorized outrigger boat for your group only',
      'Optional post-boat stop at Hinagdanan Cave and Bohol Bee Farm lunch'
    ],
    inclusions: [
      'Private air-conditioned resort transfer within Panglao or Tagbilaran to boat dock',
      'Private motorized outrigger boat charter with licensed local boat crew',
      'Balicasag Marine Sanctuary environmental fees, paddle boat guide, life vest, and mask',
      'Return drop-off at your Panglao or Tagbilaran hotel'
    ],
    exclusions: [
      'Meals and grilled seafood lunch on Balicasag or Bohol Bee Farm',
      'Cebu-Tagbilaran ferry tickets (for Cebu-based guests, see GTP06 or GTP13)',
      'Underwater GoPro rental'
    ],
    itinerary: [
      {
        time: '05:45 AM',
        activity: 'Panglao or Tagbilaran Resort Pickup',
        notes: 'Short transfer to Alona / Panglao boat boarding beach.'
      },
      {
        time: '06:15 AM',
        activity: 'Sunrise Dolphin Spotting',
        notes: 'Watch wild dolphins moving along the deep Panglao-Pamilacan channel.'
      },
      {
        time: '07:45 AM',
        activity: 'Balicasag Island Coral Garden & Sea Turtles',
        notes: 'Transfer to local sanctuary paddle boats with accredited reef guides.'
      },
      {
        time: '10:30 AM',
        activity: 'Shallow Lagoon Swim & Return Boat',
        notes: 'Relax in clear turquoise water before cruising back to Panglao.'
      },
      {
        time: '12:00 PM',
        activity: 'Resort Drop-off or Optional Hinagdanan Cave Stop',
        notes: 'Back at your resort by midday with the afternoon free.'
      }
    ],
    images: {
      hero: '/images/destinations/bohol.jpg',
      gallery: [
        '/images/destinations/bohol.jpg',
        '/images/tours/chocolate-hills.jpg',
        '/images/tours/pescador-dive.jpg'
      ]
    },
    featured: false
  },
  {
    id: 'mactan-island-hopping-marine-sanctuary-tour',
    slug: 'mactan-island-hopping-marine-sanctuary-tour',
    code: 'GTP31',
    title: 'Mactan Island Hopping: Hilutungan, Nalusuan & Caohagan Private Boat',
    category: 'island-hopping',
    badge: 'Relaxing',
    isEstimatedRate: true,
    defaultPartnerId: 'cebu-bohol-adventure',
    hubSlugs: ['cebu-tours'],
    tagline:
      'Zero long highway drives: private hotel transfer to Maribago / Cordova wharf and a private outrigger boat across Mactan top three coral sanctuaries and sandbars.',
    duration: 'Full Day (6-7 Hours)',
    pickupLocation: 'Mactan / Lapu-Lapu Resorts, Cebu City, or Mandaue Hotels',
    priceFrom: 2488,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 4888 },
      { pax: '3 persons', pricePerPax: 3888 },
      { pax: '4 persons', pricePerPax: 3288 },
      { pax: '5 persons', pricePerPax: 2988 },
      { pax: '6-7 persons', pricePerPax: 2748 },
      { pax: '8-9 persons', pricePerPax: 2588 },
      { pax: '10-12 persons', pricePerPax: 2488 }
    ],
    rateNote:
      'Estimated starting private boat and hotel transfer benchmark. Ideal for families, seniors, and short-stay Mactan resort guests who want reef snorkeling without a 3-hour drive.',
    highlights: [
      'Snorkel teeming tropical fish sanctuaries at Hilutungan Marine Reserve',
      'Walk the iconic wooden boardwalk and turquoise shallows of Nalusuan Island',
      'Visit laid-back Caohagan Island village sandbar across Olango Channel',
      'Short 15 to 45 minute hotel transfer instead of early-morning highway travel',
      '100% private motorized outrigger boat and dedicated hotel car or van'
    ],
    inclusions: [
      'Private air-conditioned hotel pickup and drop-off (Mactan, Cebu City, or Mandaue)',
      'Private motorized outrigger boat charter with boat captain and crew',
      'Marine sanctuary snorkeling and island landing fees for Hilutungan and Nalusuan',
      'Life vests, snorkel masks, and onboard cooler with drinking water'
    ],
    exclusions: [
      'Lunch (choose beachfront buffet on Nalusuan or fresh seafood stalls on Caohagan)',
      'Towels, fins, and optional jet-ski or banana boat water sports'
    ],
    itinerary: [
      {
        time: '08:00 AM',
        activity: 'Hotel Pickup in Cebu City or Mactan',
        notes: 'Comfortable morning departure without a 3:00 AM wake-up call.'
      },
      {
        time: '09:00 AM',
        activity: 'Hilutungan Marine Sanctuary Snorkeling',
        notes: 'Feed and photograph dense schools of reef fish in clear protected water.'
      },
      {
        time: '11:00 AM',
        activity: 'Nalusuan Island Sandbar & Lunch Stop',
        notes: 'Snorkel the pier drop-off and enjoy seaside lunch.'
      },
      {
        time: '01:30 PM',
        activity: 'Caohagan Island Visit',
        notes: 'Wading, coconut breaks, and quiet island sandbar views.'
      },
      {
        time: '03:30 PM',
        activity: 'Wharf Return & Hotel Drop-off',
        notes: 'Arrive back at your Mactan or Cebu City hotel by late afternoon.'
      }
    ],
    images: {
      hero: '/images/tours/mactan-snorkeling-1.jpg',
      gallery: [
        '/images/tours/mactan-snorkeling-1.jpg',
        '/images/tours/mactan-snorkeling-2.jpg',
        '/images/tours/mactan-shrine.jpg'
      ]
    },
    featured: false
  },
  {
    id: 'bantayan-island-2d1n-private-beach-escape',
    slug: 'bantayan-island-2d1n-private-beach-escape',
    code: 'GTP32',
    title: '2D1N Bantayan Island Private Beach, Kota Sandbar & Virgin Island Tour',
    category: 'cebu',
    badge: 'Relaxing',
    isEstimatedRate: true,
    defaultPartnerId: 'cebu-bohol-adventure',
    hubSlugs: ['cebu-tours', 'bantayan-island-tours'],
    tagline:
      'Overnight North Cebu island getaway with private van transfer to Hagnaya Port, RoRo ferry to Santa Fe, land tour of Ogtong Cave and Kota Sandbar, plus Virgin Island hopping.',
    duration: '2 Days / 1 Night',
    pickupLocation: 'Mactan-Cebu Airport (CEB), Cebu City, Mandaue, or Mactan Hotels',
    priceFrom: 5488,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 9888 },
      { pax: '3 persons', pricePerPax: 7988 },
      { pax: '4 persons', pricePerPax: 6888 },
      { pax: '5 persons', pricePerPax: 6388 },
      { pax: '6-7 persons', pricePerPax: 5988 },
      { pax: '8-9 persons', pricePerPax: 5688 },
      { pax: '10-12 persons', pricePerPax: 5488 }
    ],
    rateNote:
      'Estimated starting 2D1N transport, ferry, land-tour, and Virgin Island boat benchmark (hotel room quoted separately or bundled to match your preferred Santa Fe resort tier).',
    highlights: [
      'Powder-white shoreline and curving tidal sandbar at Kota Beach in Santa Fe',
      'Private boat hopping to Virgin Island turquoise lagoon and coral reef',
      'Land tour covering Ogtong Cave pool, Obo-ob Mangrove Eco-Park, and The Ruins cliff',
      'Door-to-door private Cebu vehicle to Hagnaya Port plus coordinated RoRo tickets',
      'Easy option to extend to 3D2N or add Cebu Safari in Carmen along the return drive'
    ],
    inclusions: [
      'Private air-conditioned car or van roundtrip between Metro Cebu / CEB and Hagnaya Port',
      'Roundtrip Hagnaya to Santa Fe RoRo ferry passenger tickets and terminal fees',
      'Private Bantayan land tour transport (Kota Sandbar, Ogtong Cave, Mangrove Camp, Ruins)',
      'Private outrigger boat charter and entrance fees for Virgin Island hopping'
    ],
    exclusions: [
      '1-night Santa Fe resort accommodation (we can bundle beachfront rooms on request)',
      'Meals and optional cliff-jump or kayak rentals'
    ],
    itinerary: [
      {
        time: 'Day 1 · 05:00 AM',
        activity: 'Metro Cebu Pickup & Hagnaya Ferry to Santa Fe',
        notes: 'Drive north in a private vehicle and catch the morning ferry to Bantayan Island.'
      },
      {
        time: 'Day 1 · 10:30 AM',
        activity: 'Bantayan Land Tour: Mangrove Eco-Park, Ogtong Cave & The Ruins',
        notes: 'Explore Santa Fe highlights, check in at your resort, and watch sunset at Kota Sandbar.'
      },
      {
        time: 'Day 2 · 08:00 AM',
        activity: 'Virgin Island Boat Hopping & Reef Snorkeling',
        notes: 'Morning private boat cruise across crystalline waters before checkout.'
      },
      {
        time: 'Day 2 · 01:30 PM',
        activity: 'Afternoon Ferry to Hagnaya & Return Drive to Cebu City / CEB',
        notes: 'Meet your private vehicle at Hagnaya Port for evening drop-off.'
      }
    ],
    images: {
      hero: '/images/tours/bantayan-island.jpg',
      gallery: [
        '/images/tours/bantayan-island.jpg',
        '/images/destinations/bantayan.jpg',
        '/images/tours/sumilon-sandbar.jpg'
      ]
    },
    featured: false
  },
  {
    id: '2d1n-dumaguete-apo-island-siquijor-combo',
    slug: '2d1n-dumaguete-apo-island-siquijor-combo',
    code: 'GTP33',
    title: '2D1N Dumaguete, Apo Island Sea Turtles & Siquijor Highlights Combo',
    category: 'combo',
    badge: 'Best Seller',
    isEstimatedRate: true,
    defaultPartnerId: 'dumaguete-ground-partner',
    hubSlugs: ['dumaguete-tours', 'apo-island-tours', 'siquijor-tours'],
    tagline:
      'Two bucket-list islands from one easy base: swim with Apo Island sea turtles on Day 1 and ride the 45-minute fastcraft for a private full-day Siquijor coastal loop on Day 2.',
    duration: '2 Days / 1 Night',
    pickupLocation: 'Dumaguete Hotels, Sibulan Airport (DGT), or Sibulan Port',
    priceFrom: 5688,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 9688 },
      { pax: '3 persons', pricePerPax: 7988 },
      { pax: '4 persons', pricePerPax: 6988 },
      { pax: '5 persons', pricePerPax: 6488 },
      { pax: '6-7 persons', pricePerPax: 6088 },
      { pax: '8-9 persons', pricePerPax: 5888 },
      { pax: '10-12 persons', pricePerPax: 5688 }
    ],
    rateNote:
      'Estimated starting 2D1N private tour + ferry package benchmark (accommodation optional so you can stay in Dumaguete or overnight in San Juan, Siquijor).',
    highlights: [
      'Day 1 guided sea turtle and coral sanctuary snorkeling at Apo Island',
      'Day 2 fastcraft crossing + private air-conditioned Siquijor coastal loop',
      'Cambugahay Falls, Lazi Convent, Enchanted Balete Tree, Salagdoong, and Paliton Beach',
      'All port transfers, boat charters, and island drivers coordinated under one reference',
      'Option to finish in Siquijor, return to Dumaguete (DGT), or ferry onward to Bohol'
    ],
    inclusions: [
      'Day 1 private Dumaguete-Malatapay transfers, Apo Island boat, sanctuary fees & snorkel gear',
      'Roundtrip (or one-way onward) Dumaguete-Siquijor fastcraft ferry tickets',
      'Day 2 private air-conditioned car or van and local driver for the full Siquijor loop',
      'Standard entrance fees for Balete Tree, Lazi Convent, Cambugahay Falls, and Salagdoong'
    ],
    exclusions: [
      'Overnight hotel room (can be bundled on request in Dumaguete or San Juan, Siquijor)',
      'Meals, optional bamboo raft/swing tips, and flights'
    ],
    itinerary: [
      {
        time: 'Day 1 · 07:00 AM',
        activity: 'Dumaguete Pickup & Apo Island Sea Turtle Snorkeling',
        notes: 'Morning boat from Malatapay Wharf, turtle sanctuary snorkeling, and afternoon Rizal Boulevard stroll.'
      },
      {
        time: 'Day 2 · 07:00 AM',
        activity: 'Fast Ferry to Siquijor & Full-Day Private Island Tour',
        notes: 'Meet your Siquijor driver at the pier for Balete Tree, Lazi Convent, Cambugahay Falls, Salagdoong, and Paliton Beach.'
      },
      {
        time: 'Day 2 · 04:30 PM',
        activity: 'Siquijor Resort Drop-off or Return Fast Ferry to Dumaguete',
        notes: 'Stay on in San Juan or catch the late-afternoon boat back to Dumaguete.'
      }
    ],
    images: {
      hero: '/images/destinations/siquijor-cambugahay.jpg',
      gallery: [
        '/images/destinations/siquijor-cambugahay.jpg',
        '/images/blog/apo-island.jpg',
        '/images/destinations/siquijor-paliton.jpg',
        '/images/destinations/dumaguete-boulevard-2026.jpg'
      ]
    },
    featured: false
  },
  {
    id: '2d1n-bohol-siquijor-twin-island-tour',
    slug: '2d1n-bohol-siquijor-twin-island-tour',
    code: 'GTP34',
    title: '2D1N Bohol Countryside & Siquijor Island Twin-Island Private Tour',
    category: 'combo',
    badge: 'Popular',
    isEstimatedRate: true,
    defaultPartnerId: 'cebu-bohol-adventure',
    hubSlugs: ['bohol-tours', 'panglao-tours', 'siquijor-tours'],
    tagline:
      'Pair Bohol Chocolate Hills, Tarsier Sanctuary, and Loboc River Cruise on Day 1 with a direct Tagbilaran-to-Siquijor fastcraft and private Siquijor waterfall & beach loop on Day 2.',
    duration: '2 Days / 1 Night',
    pickupLocation: 'Panglao / Tagbilaran Hotels, TAG Airport, or Cebu Pier 1 (early ferry)',
    priceFrom: 6488,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 10988 },
      { pax: '3 persons', pricePerPax: 8988 },
      { pax: '4 persons', pricePerPax: 7888 },
      { pax: '5 persons', pricePerPax: 7288 },
      { pax: '6-7 persons', pricePerPax: 6888 },
      { pax: '8-9 persons', pricePerPax: 6688 },
      { pax: '10-12 persons', pricePerPax: 6488 }
    ],
    rateNote:
      'Estimated starting 2D1N Bohol + Siquijor transport, Loboc Cruise, and Tagbilaran-Siquijor ferry benchmark (add Cebu Pier 1 ferry leg or hotel rooms on request).',
    highlights: [
      'Full Bohol Countryside Day 1: Chocolate Hills, Tarsiers, Mahogany Forest & Loboc Buffet Cruise',
      'Direct fastcraft crossing between Tagbilaran (Bohol) and Siquijor Island',
      'Full Siquijor Day 2: Cambugahay Falls, Lazi Heritage Convent, Balete Tree & Paliton Beach',
      'Dedicated private air-conditioned vehicles waiting at both island ports',
      'Flexible end point in Siquijor, Dumaguete (DGT), Bohol (TAG), or Cebu'
    ],
    inclusions: [
      'Day 1 private Bohol vehicle, driver, Chocolate Hills & Tarsier entries, and Loboc River buffet lunch',
      'Tagbilaran to Siquijor fastcraft ferry ticket coordination and port transfers',
      'Day 2 private Siquijor air-conditioned vehicle, driver, and standard coastal spot entries'
    ],
    exclusions: [
      '1-night hotel accommodation in Bohol or Siquijor (quoted by preferred resort star level)',
      'Day 2 lunch, dinners, and optional Cebu-Tagbilaran ferry if starting from Cebu'
    ],
    itinerary: [
      {
        time: 'Day 1 · 08:00 AM',
        activity: 'Bohol Countryside Tour & Loboc River Cruise',
        notes: 'Blood Compact, Baclayon area, Loboc floating buffet, Tarsier Sanctuary, Mahogany Forest, and Chocolate Hills.'
      },
      {
        time: 'Day 2 · 08:30 AM',
        activity: 'Fast Ferry to Siquijor & Full Coastal Loop',
        notes: 'Cross to Siquijor and tour Enchanted Balete, Lazi Convent, Cambugahay Falls, Salagdoong, and Paliton Beach.'
      },
      {
        time: 'Day 2 · 05:00 PM',
        activity: 'Siquijor Resort Drop-off or Onward Ferry Transfer',
        notes: 'Finish at your San Juan resort or connect onward to Dumaguete / Tagbilaran.'
      }
    ],
    images: {
      hero: '/images/destinations/siquijor-paliton.jpg',
      gallery: [
        '/images/destinations/siquijor-paliton.jpg',
        '/images/tours/chocolate-hills.jpg',
        '/images/destinations/siquijor-cambugahay.jpg',
        '/images/tours/tarsier.jpg'
      ]
    },
    featured: false
  },
  {
    id: '3d2n-dumaguete-siquijor-manjuyod-tour',
    slug: '3d2n-dumaguete-siquijor-manjuyod-tour',
    code: 'GTP35',
    title: '3D2N Dumaguete, Apo Island, Manjuyod Sandbar & Siquijor Grand Tour',
    category: 'combo',
    badge: 'Adventure',
    isEstimatedRate: true,
    defaultPartnerId: 'dumaguete-ground-partner',
    hubSlugs: ['dumaguete-tours', 'apo-island-tours', 'siquijor-tours'],
    tagline:
      'Complete 3-day Negros Oriental and Siquijor trilogy combining Apo Island sea turtles, Bais dolphins with Manjuyod White Sandbar, Valencia waterfalls, and Siquijor Island.',
    duration: '3 Days / 2 Nights',
    pickupLocation: 'Dumaguete-Sibulan Airport (DGT), Sibulan Port, or Dumaguete Hotels',
    priceFrom: 8288,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 14488 },
      { pax: '3 persons', pricePerPax: 11688 },
      { pax: '4 persons', pricePerPax: 9988 },
      { pax: '5 persons', pricePerPax: 9288 },
      { pax: '6-7 persons', pricePerPax: 8788 },
      { pax: '8-9 persons', pricePerPax: 8488 },
      { pax: '10-12 persons', pricePerPax: 8288 }
    ],
    rateNote:
      'Estimated starting 3D2N private land + boat + ferry tour benchmark (we order the 3 days around Manjuyod low-tide times and your DGT flight schedule).',
    highlights: [
      'Apo Island Marine Sanctuary turtle snorkeling + afternoon Valencia Hot Spring option',
      'Bais Bay wild dolphin cruise and tidal Manjuyod White Sandbar sandbank',
      'Fast ferry to Siquijor for Cambugahay Falls, Lazi Convent, Salagdoong & Paliton Beach',
      'Day sequence automatically optimized around daily Bais low-tide tables',
      'Private air-conditioned vehicles and private boat charters throughout'
    ],
    inclusions: [
      'Private air-conditioned Dumaguete & Siquijor vehicles with airport/port/hotel transfers',
      'Private Apo Island boat charter, marine sanctuary fees, snorkel guide & gear',
      'Private Bais dolphin watching and Manjuyod Sandbar boat charter & wharf fees',
      'Roundtrip Dumaguete-Siquijor fastcraft ferry tickets and Siquijor spot entries'
    ],
    exclusions: [
      '2 nights hotel accommodation (Dumaguete or split Dumaguete + San Juan, Siquijor)',
      'Daily meals and airfare'
    ],
    itinerary: [
      {
        time: 'Day 1 · 07:30 AM',
        activity: 'Apo Island Turtle Snorkeling & Rizal Boulevard Sunset',
        notes: 'Airport or hotel pickup, Malatapay boat to Apo Island, and relaxed evening along Dumaguete waterfront.'
      },
      {
        time: 'Day 2 · 05:30 AM',
        activity: 'Bais Dolphin Watching, Manjuyod Sandbar & Valencia Stop',
        notes: 'Morning Tanon Strait dolphin & sandbar cruise with optional Red Rock Hot Spring dip.'
      },
      {
        time: 'Day 3 · 07:00 AM',
        activity: 'Siquijor Fastcraft & Full-Day Island Highlights + DGT Drop-off',
        notes: 'Circle Siquijor beaches and waterfalls before returning to Dumaguete or staying on in Siquijor.'
      }
    ],
    images: {
      hero: '/images/blog/manjuyod-sandbar.jpg',
      gallery: [
        '/images/blog/manjuyod-sandbar.jpg',
        '/images/blog/apo-island.jpg',
        '/images/destinations/siquijor-salagdoong-2026.jpg',
        '/images/destinations/dumaguete-boulevard-2026.jpg'
      ]
    },
    featured: false
  },
  {
    id: '4d3n-cebu-bohol-siquijor-visayas-loop',
    slug: '4d3n-cebu-bohol-siquijor-visayas-loop',
    code: 'GTP36',
    title: '4D3N Cebu, Bohol & Siquijor Central Visayas Loop (Private Tour)',
    category: 'combo',
    badge: 'Best Seller',
    isEstimatedRate: true,
    defaultPartnerId: 'cebu-bohol-adventure',
    hubSlugs: ['cebu-tours', 'oslob-tours', 'moalboal-tours', 'bohol-tours', 'siquijor-tours', 'dumaguete-tours'],
    tagline:
      'Our signature multi-island Central Visayas loop: Moalboal sardines and Kawasan canyoneering, Oslob whale sharks, Bohol Chocolate Hills, and Siquijor Cambugahay & Paliton Beach without backtracking.',
    duration: '4 Days / 3 Nights',
    pickupLocation: 'Mactan-Cebu International Airport (CEB) or Metro Cebu / Mactan Hotels',
    priceFrom: 12488,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 21888 },
      { pax: '3 persons', pricePerPax: 17488 },
      { pax: '4 persons', pricePerPax: 15288 },
      { pax: '5 persons', pricePerPax: 14188 },
      { pax: '6-7 persons', pricePerPax: 13488 },
      { pax: '8-9 persons', pricePerPax: 12888 },
      { pax: '10-12 persons', pricePerPax: 12488 }
    ],
    rateNote:
      'Estimated starting 4D3N multi-island private transport, activity, and fast-ferry benchmark (can run clockwise Cebu -> Bohol -> Siquijor -> Dumaguete/Oslob -> CEB or reverse based on your flights).',
    highlights: [
      'Day 1 Southwest Cebu: Moalboal Sardine Run, Sea Turtles & Kawasan Canyoneering',
      'Day 2 South Cebu & Ferry: Oslob Whale Sharks, Tumalog Falls & crossing to Dumaguete/Siquijor',
      'Day 3 Siquijor Island: Cambugahay Falls, Lazi Convent, Balete Tree, Salagdoong & Paliton Beach',
      'Day 4 Bohol Countryside: Tagbilaran ferry, Chocolate Hills, Tarsiers, Loboc Buffet & return to Cebu',
      'Zero wasted backtracking across four Visayas waterways with private island vehicles at every port'
    ],
    inclusions: [
      'Private air-conditioned vehicles and local drivers on Cebu, Siquijor, and Bohol',
      'Moalboal snorkeling boat/gear, Kawasan guided canyoneering, and Oslob whale shark + Tumalog entries',
      'Inter-island ferry tickets connecting South Cebu / Dumaguete, Siquijor, Bohol, and Cebu Pier 1',
      'Bohol Countryside entries and Loboc River floating restaurant buffet lunch'
    ],
    exclusions: [
      '3 nights hotel accommodation (Moalboal/Oslob, Siquijor, and Bohol/Cebu; custom hotel bundle available)',
      'Meals outside Loboc River Cruise lunch, plus +PHP 500/pax Oslob foreign guest municipal surcharge'
    ],
    itinerary: [
      {
        time: 'Day 1 · 05:00 AM',
        activity: 'Cebu Pickup -> Moalboal Sardine Run & Badian Kawasan Canyoneering',
        notes: 'Snorkel Panagsama reef and complete guided Kawasan canyoneering before overnighting in South Cebu.'
      },
      {
        time: 'Day 2 · 05:30 AM',
        activity: 'Oslob Whale Sharks, Tumalog Falls & Ferry to Siquijor (via Liloan/Dumaguete)',
        notes: 'Early Tan-awan whale shark swim and Tumalog Falls, then hop the short strait ferries into Siquijor.'
      },
      {
        time: 'Day 3 · 08:30 AM',
        activity: 'Full-Day Siquijor Coastal & Waterfalls Private Loop',
        notes: 'Enchanted Balete Tree, Lazi Convent, Cambugahay Falls, Salagdoong Cliff, and sunset at Paliton Beach.'
      },
      {
        time: 'Day 4 · 07:00 AM',
        activity: 'Fastcraft to Bohol -> Chocolate Hills, Tarsiers, Loboc Cruise -> Evening Ferry to Cebu / TAG',
        notes: 'Complete Bohol highlights and either fly out of Panglao (TAG) or ride the evening fastcraft to Cebu Pier 1.'
      }
    ],
    images: {
      hero: '/images/tours/kawasan-lagoon-2026.jpg',
      gallery: [
        '/images/tours/kawasan-lagoon-2026.jpg',
        '/images/tours/chocolate-hills.jpg',
        '/images/destinations/siquijor-cambugahay.jpg',
        '/images/destinations/oslob.jpg'
      ]
    },
    featured: false
  }
]
