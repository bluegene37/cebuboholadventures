// Gene - Dec, 24, 2026: keep the previous tour schema and 8 packages commented out below and restore TP01-TP10 from WP
/*
export interface PricingTier {
  pax: string;
  pricePerPax: number;
}

export interface ItineraryItem {
  time: string;
  activity: string;
  notes?: string;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  category: 'cebu' | 'bohol' | 'combo' | 'island-hopping';
  badge?: 'Best Seller' | 'Adventure' | 'Popular' | 'Relaxing';
  tagline: string;
  duration: string;
  pickupLocation: string;
  priceFrom: number;
  pricingTiers: PricingTier[];
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryItem[];
  images: {
    hero: string;
    gallery: string[];
  };
  featured: boolean;
}

export const baseTourPackages: TourPackage[] = [
  {
    id: 'oslob-whale-shark-tumalog-falls',
    slug: 'oslob-whale-shark-tumalog-falls',
    title: 'Oslob Whale Shark Swimming & Tumalog Falls',
    category: 'cebu',
    badge: 'Popular',
    tagline: 'Encounter gentle ocean giants up-close and marvel at the cascading misty curtain of Tumalog Falls.',
    duration: '10 - 12 Hours',
    pickupLocation: 'Cebu City, Mandaue, Lapu-Lapu / Mactan Hotels or Airport',
    priceFrom: 2450,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 3850 },
      { pax: '3-4 persons', pricePerPax: 3100 },
      { pax: '5-7 persons', pricePerPax: 2650 },
      { pax: '8-10+ persons', pricePerPax: 2450 }
    ],
    highlights: [
      'Close-up snorkeling encounter with majestic whale sharks (gentle giants)',
      'Visit the enchanting misty veil of Tumalog Falls',
      'Scenic coastal drive along Southern Cebu countryside',
      'Historical photo stop at Spanish-era Cuartel ruins and heritage church'
    ],
    inclusions: [
      'Private air-conditioned transportation with dedicated driver-guide',
      'Whale Shark swimming & snorkeling boat fees with local boatmen',
      'Snorkeling gear, life jacket, and mandatory safety orientation',
      'Tumalog Falls entrance fee and local motorbike transfer',
      'Fuel, toll fees, and municipal tourism eco-environmental fees',
      'Complimentary bottled water'
    ],
    exclusions: [
      'Meals and personal snacks (driver can recommend authentic local eateries)',
      'Underwater camera rental (GoPro available on-site for PHP 550)',
      'Foreign guest environmental surcharge (PHP 500 per person mandated by Oslob LGU)',
      'Gratuities / tips for local boatmen and driver'
    ],
    itinerary: [
      { time: '04:00 AM', activity: 'Hotel Pick-up', notes: 'Private pickup from Cebu City or Mactan Resort; travel south along coastal highway.' },
      { time: '06:30 AM', activity: 'Arrival in Oslob & Breakfast Stop', notes: 'Quick breakfast stop at local seaside bakery/diner; queue registration.' },
      { time: '07:30 AM', activity: 'Whale Shark Safety Briefing & Swimming', notes: '30-minute magical swimming encounter with gentle whale sharks.' },
      { time: '09:00 AM', activity: 'Tumalog Falls Exploration', notes: 'Scenic motorcycle ride down to the misty turquoise falls; refreshing swim.' },
      { time: '11:30 AM', activity: 'Lunch at Local Seaside Restaurant', notes: 'Enjoy fresh Cebu lechon and grilled seafood (at own expense).' },
      { time: '01:00 PM', activity: 'Oslob Heritage Park & Cuartel Ruins', notes: 'Photo stop by the historical Spanish-era coral stone barracks and church.' },
      { time: '02:00 PM', activity: 'Departure back to Cebu City', notes: 'Relaxing air-conditioned trip back.' },
      { time: '05:30 PM', activity: 'Hotel Drop-off', notes: 'Estimated arrival at your hotel.' }
    ],
    images: {
      hero: '/images/tours/whale-shark.jpg',
      gallery: [
        '/images/tours/whale-shark.jpg',
        '/images/tours/tumalog-falls.jpg'
      ]
    },
    featured: false
  },
  {
    id: 'kawasan-falls-canyoneering',
    slug: 'kawasan-falls-canyoneering',
    title: 'Kawasan Falls Canyoneering Adventure',
    category: 'cebu',
    badge: 'Adventure',
    tagline: 'Leap into crystal-clear turquoise waters and hike through majestic limestone river gorges in Badian.',
    duration: '10 - 12 Hours',
    pickupLocation: 'Cebu City, Mandaue, Lapu-Lapu / Mactan Hotels or Airport',
    priceFrom: 2600,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 4100 },
      { pax: '3-4 persons', pricePerPax: 3350 },
      { pax: '5-7 persons', pricePerPax: 2850 },
      { pax: '8-10+ persons', pricePerPax: 2600 }
    ],
    highlights: [
      'Thrilling cliff jumps ranging from 2 meters to 12 meters (optional jumps available)',
      'Natural water slides, rock scrambling, and canyon floating down Badian river',
      'Swimming in the breathtaking turquoise pools of Kawasan Falls',
      'Hearty local buffet lunch included at base camp after the trek'
    ],
    inclusions: [
      'Private air-conditioned transportation (Roundtrip Cebu City/Mactan - Badian)',
      'Professional DOT-accredited canyoneering guide (1 guide per 3-4 guests)',
      'Complete safety gear: impact-tested helmet, high-grade life vest, and canyon trek shoes',
      'Zipline ride to river entry point (or scenic mountain hike)',
      'Sumptuous hot recovery buffet lunch at finish line',
      'All government, barangay, and tourism environmental fees',
      'Complimentary bottled water'
    ],
    exclusions: [
      'Dry bag and waterproof phone case (available for rent/purchase on site)',
      'Action camera rental (GoPro hire available with guide)',
      'Gratuities / tips for canyon guides and driver'
    ],
    itinerary: [
      { time: '05:00 AM', activity: 'Hotel Pick-up in Cebu City / Mactan', notes: 'Travel scenic mountain and coastal roads heading toward southwestern Cebu.' },
      { time: '08:00 AM', activity: 'Arrival in Badian & Base Camp Briefing', notes: 'Fitting of safety vest, helmet, safety orientation, and gear check.' },
      { time: '08:45 AM', activity: 'Zipline Flight to Canyon Entry', notes: 'Scenic 1km zipline glide over treetops directly into the gorge start point.' },
      { time: '09:15 AM', activity: 'Canyon Descent & River Trekking', notes: 'Cliff jumps (3m to 10m), turquoise river swimming, natural rock slides.' },
      { time: '01:00 PM', activity: 'Arrival at Kawasan Falls Level 1', notes: 'Relax and swim under the world-famous turquoise waterfall cascade.' },
      { time: '01:45 PM', activity: 'Full Recovery Buffet Lunch', notes: 'Enjoy traditional Filipino barbecue, grilled pork, chicken, rice, and fresh fruit.' },
      { time: '03:00 PM', activity: 'Departure back to Cebu City', notes: 'Comfortable van transfer with rest stop.' },
      { time: '06:30 PM', activity: 'Drop-off at Hotel', notes: 'Safe return to hotel or airport.' }
    ],
    images: {
      hero: '/images/tours/kawasan-falls.jpg',
      gallery: [
        '/images/tours/kawasan-falls.jpg'
      ]
    },
    featured: false
  },
  {
    id: 'oslob-whale-shark-kawasan-canyoneering',
    slug: 'oslob-whale-shark-kawasan-canyoneering',
    title: 'Oslob Whale Shark & Kawasan Canyoneering Combo',
    category: 'combo',
    badge: 'Best Seller',
    tagline: 'The ultimate #1 full-day adventure combining giant whale sharks, Tumalog Falls, and adrenaline-pumping canyoneering.',
    duration: '14 - 16 Hours',
    pickupLocation: 'Cebu City, Mandaue, Lapu-Lapu / Mactan Hotels or Airport',
    priceFrom: 3700,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 5400 },
      { pax: '3-4 persons', pricePerPax: 4400 },
      { pax: '5-7 persons', pricePerPax: 3950 },
      { pax: '8-10+ persons', pricePerPax: 3700 }
    ],
    highlights: [
      'Snorkel alongside gentle whale sharks in Oslob in the early morning',
      'Visit the fairytale mist of Tumalog Falls',
      'Full Badian Canyoneering adventure with cliff jumps and natural waterslides',
      'Complimentary hot recovery lunch buffet at Badian basecamp',
      'Experience South Cebu’s two biggest attractions in one seamless day'
    ],
    inclusions: [
      'Exclusive private roundtrip van transportation with driver & fuel',
      'Whale shark watching ticket, boat ride, gear, and life vest',
      'Tumalog Falls entry pass and motorbike transfer',
      'Full Canyoneering package: certified guides, safety helmet, life jacket',
      'Zipline pass at Badian canyoneering',
      'Full Filipino buffet lunch after canyoneering',
      'All government conservation and municipal tourism fees',
      'Complimentary bottled water and cold towels'
    ],
    exclusions: [
      'Breakfast (stopover provided)',
      'Foreign national Oslob environmental fee (+PHP 500/pax)',
      'GoPro camera rental',
      'Driver and guide tips'
    ],
    itinerary: [
      { time: '03:30 AM', activity: 'Early Pick-up from Hotel', notes: 'Private air-conditioned van pickup to beat southern highway traffic.' },
      { time: '06:00 AM', activity: 'Arrival in Oslob & Breakfast Stop', notes: 'Light morning refreshments while queue numbers are secured.' },
      { time: '07:00 AM', activity: 'Whale Shark Snorkeling Encounter', notes: '30-minute exhilarating swim alongside gentle whale sharks.' },
      { time: '08:30 AM', activity: 'Tumalog Falls Visit', notes: 'Cool down in the natural pool and capture postcard photographs.' },
      { time: '10:00 AM', activity: 'Transfer across South Ridge to Badian', notes: 'Scenic 1.5-hour mountain-and-coast transition drive.' },
      { time: '11:30 AM', activity: 'Canyoneering Safety Gear & Zipline', notes: 'Orientation, equipment fitting, and zipline flight into the canyon.' },
      { time: '12:00 PM', activity: 'Downstream Canyoneering Adventure', notes: 'Jumping, sliding, and swimming down river rapids to Kawasan Falls.' },
      { time: '03:30 PM', activity: 'Hearty Recovery Lunch', notes: 'Warm Filipino lunch buffet served at Badian basecamp.' },
      { time: '04:30 PM', activity: 'Journey back to Metro Cebu', notes: 'Relax and nap in the comfortable air-conditioned van.' },
      { time: '07:30 PM', activity: 'Arrival & Hotel Drop-off', notes: 'Drop-off at your hotel or Cebu airport.' }
    ],
    images: {
      hero: '/images/tours/whale-shark.jpg',
      gallery: [
        '/images/tours/whale-shark.jpg',
        '/images/tours/kawasan-falls.jpg',
        '/images/tours/tumalog-falls.jpg'
      ]
    },
    featured: true
  },
  {
    id: 'moalboal-sardine-run-turtle-snorkeling',
    slug: 'moalboal-sardine-run-turtle-snorkeling',
    title: 'Moalboal Sardine Run & Sea Turtle Snorkeling',
    category: 'island-hopping',
    badge: 'Popular',
    tagline: 'Witness millions of glittering sardines swirling along the coral reef drop-off and swim with wild sea turtles at Panagsama Beach.',
    duration: '9 - 11 Hours',
    pickupLocation: 'Cebu City, Mandaue, Lapu-Lapu / Mactan Hotels or Airport',
    priceFrom: 2350,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 3750 },
      { pax: '3-4 persons', pricePerPax: 2950 },
      { pax: '5-7 persons', pricePerPax: 2550 },
      { pax: '8-10+ persons', pricePerPax: 2350 }
    ],
    highlights: [
      'Spectacular million-sardine ball vortex just meters off Panagsama shoreline',
      'Snorkel alongside resident green sea turtles grazing on sea grass',
      'Explore Pescador Island vibrant marine sanctuary and coral gardens',
      'Dolphin watching opportunistically in Tañon Strait (weather permitting)'
    ],
    inclusions: [
      'Private roundtrip air-conditioned van transfer',
      'Private chartered motorized outrigger boat for island hopping',
      'Licensed local snorkel guide and boat crew',
      'Snorkeling mask, snorkel pipe, and flotation life vest',
      'Pescador Island marine park conservation fee',
      'Municipal tourism and environmental fees',
      'Complimentary bottled water'
    ],
    exclusions: [
      'Lunch and personal beverages at Panagsama beachfront cafes',
      'Fins rental (available at dive shops for PHP 150)',
      'Underwater camera rental',
      'Gratuities / tips'
    ],
    itinerary: [
      { time: '05:30 AM', activity: 'Hotel Pick-up in Cebu / Mactan', notes: 'Convenient early pickup to ensure calm morning seas.' },
      { time: '08:30 AM', activity: 'Arrival at Panagsama Beach, Moalboal', notes: 'Briefing by dive master and boarding of private outrigger boat.' },
      { time: '09:00 AM', activity: 'Pescador Island Marine Sanctuary', notes: 'Snorkel deep drop-offs teeming with colorful reef fish and sponges.' },
      { time: '10:30 AM', activity: 'Panagsama Sardine Run Ball', notes: 'Immerse yourself within the swirling bait ball of millions of sardines.' },
      { time: '11:45 AM', activity: 'Turtles Sanctuary Snorkeling', notes: 'Spot graceful wild sea turtles in their natural habitat.' },
      { time: '12:45 PM', activity: 'Seaside Lunch at Beachfront Cafe', notes: 'Dine overlooking Tañon Strait with views of Negros Island.' },
      { time: '02:00 PM', activity: 'Departure back to Cebu City', notes: 'Scenic drive north through Carcar with optional pasalubong stop.' },
      { time: '05:00 PM', activity: 'Hotel Drop-off', notes: 'Return to hotel or airport.' }
    ],
    images: {
      hero: '/images/tours/moalboal-snorkeling.jpg',
      gallery: [
        '/images/tours/moalboal-snorkeling.jpg'
      ]
    },
    featured: false
  },
  {
    id: 'bohol-countryside-tour',
    slug: 'bohol-countryside-tour',
    title: 'Bohol Countryside Tour',
    category: 'bohol',
    badge: 'Popular',
    tagline: 'Experience the iconic Chocolate Hills, Philippine Tarsier Sanctuary, and a relaxing Loboc River buffet cruise.',
    duration: '8 - 10 Hours (Day Tour)',
    pickupLocation: 'Tagbilaran Seaport, Panglao Resort, or Cebu City Hotel (via Fastcraft)',
    priceFrom: 2450,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 4250 },
      { pax: '3-4 persons', pricePerPax: 3200 },
      { pax: '5-7 persons', pricePerPax: 2750 },
      { pax: '8-10+ persons', pricePerPax: 2450 }
    ],
    highlights: [
      'Panoramic view of over 1,200 conical limestone Chocolate Hills in Carmen',
      'Encounter the world’s smallest primates at the Philippine Tarsier Sanctuary',
      'Floating restaurant buffet lunch with live acoustic music cruising down Loboc River',
      'Walk under the emerald canopy of the Bilar Man-Made Mahogany Forest',
      'Visit the historic Baclayon Coral Stone Church and Blood Compact Shrine'
    ],
    inclusions: [
      'Exclusive private air-conditioned van with professional local driver-guide',
      'All entrance passes (Chocolate Hills, Tarsier Sanctuary, Butterfly Garden)',
      'Loboc River Floating Restaurant Cruise with full Filipino buffet lunch',
      'Blood Compact Monument (Sandugo) and Baclayon Church stops',
      'Driver meals, parking fees, and local municipal toll fees',
      'Complimentary cold bottled water'
    ],
    exclusions: [
      'Roundtrip OceanJet Fastcraft ferry tickets Cebu-Tagbilaran-Cebu (can be pre-booked on request)',
      'Personal souvenir purchases (calamay, peanut kisses)',
      'ATV rental at Chocolate Hills base (optional PHP 1,000/hr)',
      'Driver and cruise crew gratuities'
    ],
    itinerary: [
      { time: '08:00 AM', activity: 'Meet & Greet at Tagbilaran Port or Panglao Resort', notes: 'Private van waiting with driver holding guest name sign.' },
      { time: '08:30 AM', activity: 'Blood Compact Shrine & Baclayon Church', notes: 'Explore Spanish colonial history and 16th-century stone architecture.' },
      { time: '10:00 AM', activity: 'Corella Tarsier Sanctuary', notes: 'Quiet walk through the jungle sanctuary to view tiny nocturnal tarsiers.' },
      { time: '11:15 AM', activity: 'Bilar Man-Made Mahogany Forest', notes: 'Iconic photo stop along the shaded 2-kilometer canopy highway.' },
      { time: '12:00 PM', activity: 'Loboc River Cruise & Buffet Lunch', notes: 'Cruising through lush tropical scenery while enjoying Filipino dishes and cultural dance.' },
      { time: '01:45 PM', activity: 'Chocolate Hills Viewing Complex in Carmen', notes: 'Climb 214 steps to the observatory deck for 360-degree vistas.' },
      { time: '03:15 PM', activity: 'Butterfly Habitat & Souvenir Shopping', notes: 'Interactive butterfly garden and authentic Bohol delicacy shops.' },
      { time: '04:30 PM', activity: 'Transfer to Tagbilaran Port or Panglao Resort', notes: 'Arrive in time for evening ferry or hotel check-in.' }
    ],
    images: {
      hero: '/images/tours/chocolate-hills.jpg',
      gallery: [
        '/images/tours/chocolate-hills.jpg',
        '/images/tours/tarsier.jpg'
      ]
    },
    featured: true
  },
  {
    id: '3d2n-cebu-bohol-twin-island-tour',
    slug: '3d2n-cebu-bohol-twin-island-tour',
    title: '3D2N Cebu & Bohol Twin Island Grand Vacation',
    category: 'combo',
    badge: 'Best Seller',
    tagline: 'The supreme multi-day island adventure: Whale sharks, Kawasan canyoneering, and the wonders of Bohol.',
    duration: '3 Days / 2 Nights',
    pickupLocation: 'Mactan-Cebu International Airport (CEB) or Cebu City Hotel',
    priceFrom: 7950,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 12900 },
      { pax: '3-4 persons', pricePerPax: 9800 },
      { pax: '5-7 persons', pricePerPax: 8600 },
      { pax: '8-10+ persons', pricePerPax: 7950 }
    ],
    highlights: [
      'Day 1: Oslob Whale Shark swim, Tumalog Falls & Kawasan Canyoneering',
      'Day 2: Fastcraft to Bohol, Chocolate Hills, Loboc River Cruise & Tarsiers',
      'Day 3: Panglao Island beach morning & Cebu City historical heritage landmarks',
      'Seamless transfers between islands including fast ferry bookings'
    ],
    inclusions: [
      '3 full days of dedicated private air-conditioned vehicle transfers',
      'OceanJet Fastcraft tourist class roundtrip ferry tickets (Cebu - Bohol - Cebu)',
      'All tour activity tickets: Whale Shark snorkeling, Tumalog Falls, Kawasan Canyoneering',
      'Canyoneering safety equipment, guide, and hot recovery lunch',
      'Loboc River floating restaurant buffet lunch',
      'All Bohol countryside entrance fees (Chocolate Hills, Tarsiers, Baclayon)',
      'Port terminal luggage handling fees and environmental taxes',
      '24/7 dedicated travel concierge coordinator'
    ],
    exclusions: [
      'Hotel accommodations in Cebu / Panglao (can be bundled upon request)',
      'Dinners and personal incidental expenses',
      'Foreign guest environmental surcharge for whale sharks (+PHP 500)',
      'Driver and tour guide tips'
    ],
    itinerary: [
      { time: 'Day 1 - 04:00 AM', activity: 'South Cebu High Adrenaline Adventure', notes: 'Hotel pickup, Oslob Whale Shark snorkeling, Tumalog Falls, and full Badian Canyoneering with lunch. Return to Cebu City hotel by 7 PM.' },
      { time: 'Day 2 - 07:00 AM', activity: 'Ferry Crossing & Bohol Countryside Tour', notes: 'Transfer to Cebu Pier 1, OceanJet ferry to Tagbilaran. Full day tour: Blood Compact, Tarsier Sanctuary, Loboc River Buffet Cruise, Bilar Forest, and Chocolate Hills. Drop-off at Panglao hotel.' },
      { time: 'Day 3 - 09:00 AM', activity: 'Panglao Coastal Highlights & Return to Cebu', notes: 'Relaxed morning at Alona Beach, visit Hinagdanan Cave, afternoon fastcraft back to Cebu City. Tour Magellan’s Cross and Fort San Pedro before airport transfer.' }
    ],
    images: {
      hero: '/images/tours/chocolate-hills.jpg',
      gallery: [
        '/images/tours/chocolate-hills.jpg',
        '/images/tours/whale-shark.jpg',
        '/images/tours/kawasan-falls.jpg',
        '/images/tours/tarsier.jpg'
      ]
    },
    featured: true
  },
  {
    id: 'simala-shrine-carcar-heritage-tour',
    slug: 'simala-shrine-carcar-heritage-tour',
    title: 'Simala Shrine & Carcar Heritage Tour',
    category: 'cebu',
    badge: 'Relaxing',
    tagline: 'A tranquil spiritual and cultural pilgrimage to the miraculous castle-like Monastery of the Holy Eucharist in Sibonga and colonial Carcar City.',
    duration: '6 - 8 Hours',
    pickupLocation: 'Cebu City, Mandaue, Lapu-Lapu / Mactan Hotels or Airport',
    priceFrom: 1650,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 2750 },
      { pax: '3-4 persons', pricePerPax: 2150 },
      { pax: '5-7 persons', pricePerPax: 1850 },
      { pax: '8-10+ persons', pricePerPax: 1650 }
    ],
    highlights: [
      'Visit the awe-inspiring castle-like Monastery of the Holy Eucharist (Simala Shrine)',
      'Light petition candles and view the hall of answered prayers and crutches',
      'Taste authentic Carcar Special Lechon, crispy Chicharon, and ampao',
      'Admire Spanish-colonial heritage houses and the century-old Carcar Church'
    ],
    inclusions: [
      'Private air-conditioned vehicle with fuel and professional driver',
      'Simala Shrine entrance and parking access',
      'Carcar Heritage Plaza and Rotunda cultural walking tour',
      'Stop at famous Carcar public market for lechon tasting & chicharon shopping',
      'Toll fees and fuel',
      'Bottled mineral water'
    ],
    exclusions: [
      'Meals and personal pasalubong purchases',
      'Petition candles and donation items at the shrine',
      'Driver gratuities'
    ],
    itinerary: [
      { time: '08:00 AM', activity: 'Pick-up from Hotel in Metro Cebu', notes: 'Relaxing morning drive south through Talisay and Naga.' },
      { time: '10:00 AM', activity: 'Arrival at Simala Shrine, Sibonga', notes: 'Reflect and explore the magnificent castle architecture, climb prayer ramp, and visit prayer altar (modest dress code required).' },
      { time: '12:30 PM', activity: 'Carcar Heritage City & Famous Lechon Lunch', notes: 'Savor world-renowned roasted suckling pig (lechon) and freshly made hot chicharon.' },
      { time: '02:00 PM', activity: 'St. Catherine of Alexandria Church & Heritage Mansions', notes: 'Photowalk among preserved Spanish and American era colonial villas and shoe expo.' },
      { time: '03:00 PM', activity: 'Scenic Drive back to Cebu City', notes: 'Comfortable afternoon return trip.' },
      { time: '04:30 PM', activity: 'Hotel Drop-off', notes: 'Safe drop-off at your hotel or Cebu airport.' }
    ],
    images: {
      hero: '/images/tours/simala-shrine.jpg',
      gallery: [
        '/images/tours/simala-shrine.jpg'
      ]
    },
    featured: false
  },
  {
    id: 'bantayan-island-tropical-escape',
    slug: 'bantayan-island-tropical-escape',
    title: 'Bantayan Island Tropical Escape',
    category: 'island-hopping',
    badge: 'Relaxing',
    tagline: 'Unwind on powdery white sand beaches, azure lagoons, and laid-back island vibes in northern Cebu.',
    duration: '2 Days / 1 Night',
    pickupLocation: 'Cebu City, Mandaue, or Lapu-Lapu Hotel / Airport',
    priceFrom: 3900,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 6200 },
      { pax: '3-4 persons', pricePerPax: 4800 },
      { pax: '5-7 persons', pricePerPax: 4200 },
      { pax: '8-10+ persons', pricePerPax: 3900 }
    ],
    highlights: [
      'Kota Beach sandbar with crystal-clear turquoise waters and gentle tides',
      'Virgin Island day excursion with cliff jumping and coral reef snorkeling',
      'Explore Ogtong Cave freshwater subterranean pool',
      'Visit the historic Sts. Peter and Paul Parish Church built from coral stone in 1863',
      'Mangrove eco-park boardwalk walk at Omagieca Obo-ob'
    ],
    inclusions: [
      'Private roundtrip van transport Cebu City to Hagnaya Port',
      'Public RoRo ferry tickets Hagnaya - Santa Fe, Bantayan',
      'Private island transport (tricycle or air-conditioned multicab)',
      'Virgin Island motorized boat charter and snorkeling fees',
      'Entrance passes: Kota Beach, Ogtong Cave, and Obo-ob Mangrove Eco-Park',
      'Municipal eco-tourism and environmental entrance fees'
    ],
    exclusions: [
      'Overnight hotel accommodation (recommended in Santa Fe beachfront)',
      'Personal meals, drinks, and evening nightlife expenses',
      'Snorkel gear rental for Virgin Island',
      'Gratuities / tips'
    ],
    itinerary: [
      { time: '04:30 AM', activity: 'Hotel Departure from Cebu City', notes: 'Morning drive through scenic Northern Cebu countryside towards Hagnaya Port.' },
      { time: '07:30 AM', activity: 'RoRo Ferry Crossing to Bantayan Island', notes: 'Relaxing 1-hour sea crossing to Santa Fe Port.' },
      { time: '09:00 AM', activity: 'Island Land Highlights Tour', notes: 'Explore Omagieca Mangrove boardwalk, Ogtong Cave, and historic 19th-century church.' },
      { time: '11:30 AM', activity: 'Seafood Lunch at Santa Fe Beachfront', notes: 'Freshly grilled fish, calamari, scallops, and fresh young coconut juice.' },
      { time: '01:00 PM', activity: 'Virgin Island Boat Charter & Snorkeling', notes: 'Swim in crystal turquoise waters, relax on powder-soft sandbars, and optional cliff jump.' },
      { time: '03:30 PM', activity: 'Sunset Stroll at Kota Beach Sandbar', notes: 'Iconic wide sand spit made famous by Philippine romantic films.' },
      { time: '05:00 PM', activity: 'Check-in at Beachfront Resort / Ferry Return', notes: 'Settle in for an island sunset dinner or depart on evening RoRo.' }
    ],
    images: {
      hero: '/images/tours/bantayan-island.jpg',
      gallery: [
        '/images/tours/bantayan-island.jpg'
      ]
    },
    featured: false
  }
]
*/

// Gene - Dec, 24, 2026: previous 12-tour list kept commented out before switching to the full 2026 catalog
/*
export interface PricingTier {
  pax: string
  pricePerPax: number
}

export interface PricingVariant {
  id: string
  label: string
  tiers: PricingTier[]
}

export interface TourVideo {
  title: string
  url: string
}

export interface ItineraryItem {
  time: string
  activity: string
  notes?: string
}

export interface TourPackage {
  id: string
  slug: string
  code?: string
  legacySlugs?: string[]
  title: string
  category: 'cebu' | 'bohol' | 'combo' | 'island-hopping'
  badge?: 'Best Seller' | 'Adventure' | 'Popular' | 'Relaxing'
  tagline: string
  duration: string
  pickupLocation: string
  priceFrom: number
  pricingTiers: PricingTier[]
  pricingVariants?: PricingVariant[]
  kidsPricing?: string[]
  addOnFees?: string[]
  checklist?: string[]
  videos?: TourVideo[]
  overtimeNote?: string
  highlights: string[]
  inclusions: string[]
  exclusions: string[]
  itinerary: ItineraryItem[]
  images: {
    hero: string
    gallery: string[]
  }
  featured: boolean
}

export const baseTourPackages: TourPackage[] = [
  {
    id: 'oslob-whale-shark-tumalog-falls',
    slug: 'oslob-whale-shark-tumalog-falls',
    code: 'TP01',
    legacySlugs: ['cebu-tour-package-oslob-whale-sumilon-island-tumalog-falls'],
    title: 'Oslob Whale Shark Watching + Tumalog Falls + Sumilon Island Sandbar',
    category: 'cebu',
    badge: 'Best Seller',
    tagline: 'Swim with the gentle giants in Tan-awan, cool off under Tumalog Falls, and relax on the shifting white sandbar of Sumilon Island.',
    duration: '12 - 15 Hours',
    pickupLocation: 'Cebu City, Mandaue, or Lapu-Lapu / Mactan Hotels & Airport',
    priceFrom: 1750,
    pricingTiers: [
      { pax: '1 person', pricePerPax: 7450 },
      { pax: '2 persons', pricePerPax: 4850 },
      { pax: '3 persons', pricePerPax: 4000 },
      { pax: '4 persons', pricePerPax: 3500 },
      { pax: '5 persons', pricePerPax: 3300 },
      { pax: '6 persons', pricePerPax: 3150 },
      { pax: '7 persons', pricePerPax: 2450 },
      { pax: '8 persons', pricePerPax: 2150 },
      { pax: '9 persons', pricePerPax: 1950 },
      { pax: '10 persons', pricePerPax: 1750 }
    ],
    kidsPricing: [
      'Child below 2 years old: Free',
      'Child 3 to 5 years old: Less PHP 1,000',
      'Child above 5 years old: Full charge'
    ],
    addOnFees: [
      'PHP 500/head for foreign guests snorkeling with whale sharks (Oslob municipal ordinance, applies even with own gear)',
      'PHP 500/head for Sumilon Island day tour on weekends or holidays'
    ],
    overtimeNote: 'Tour duration is up to 15 hours. Side trips upon return to Cebu City are charged PHP 300/hour.',
    videos: [
      { title: 'Oslob Whale Shark Watching', url: 'https://www.youtube.com/watch?v=ZsFw2xf7vhI' },
      { title: 'Tumalog Falls', url: 'https://youtu.be/58JmxsXsYv4' },
      { title: 'Sumilon Island Sandbar', url: 'https://youtu.be/m3hzilWxDbA' }
    ],
    highlights: [
      'Whale shark watching and snorkeling with the gentle giants (butanding) in Tan-awan, Oslob',
      'Boat ride to Sumilon Island sandbar and crystal-clear marine sanctuary',
      'Grand curtain waterfalls and misty shallow pool at Tumalog Falls',
      'Optional afternoon side stop at Simala Church on the return drive'
    ],
    inclusions: [
      'Private air-conditioned Toyota Innova (under 7 pax) or Hi-Ace van (7 - 12 pax)',
      'Whale shark watching, snorkeling, boat ride, and venue entrance fees',
      'Snorkel and life jacket gear for whale shark watching and Sumilon Island',
      'Boat ride and entrance fees for Sumilon Island sandbar and sanctuary',
      'Round-trip motorbike ride fare for Tumalog Falls',
      'Tumalog Falls entrance fee and parking fee'
    ],
    exclusions: [
      'Underwater camera rental',
      'Meals and personal drinks',
      'Foreign guest Oslob environmental fee (+PHP 500/head)',
      'Weekend/holiday surcharge for Sumilon Island (+PHP 500/head)'
    ],
    itinerary: [
      { time: '04:00 AM', activity: 'Hotel Pick-up', notes: 'Recommended pickup between 3:00 AM and 4:00 AM from any hotel in Cebu City or Lapu-Lapu City.' },
      { time: '07:00 AM', activity: 'Arrival in Oslob Whale Shark Venue', notes: 'Registration and briefing in Brgy. Tan-awan.' },
      { time: '07:30 AM', activity: 'Whale Shark Watching & Snorkeling', notes: '30-minute close-up boat and snorkeling session.' },
      { time: '08:30 AM', activity: 'Breakfast Break', notes: 'Meals are not included in the package.' },
      { time: '09:30 AM', activity: 'Sumilon Island Sanctuary & Sandbar', notes: 'Boat ride, snorkeling, and swimming along the shifting white sandbar.' },
      { time: '11:00 AM', activity: 'Departure from Sumilon Island', notes: 'Head back to mainland Oslob.' },
      { time: '12:00 PM', activity: 'Lunch Break', notes: 'Seaside lunch stop (own expense).' },
      { time: '12:30 PM', activity: 'Tumalog Falls', notes: 'Motorbike ride up to the falls and swimming time in the cool basin.' },
      { time: '03:00 PM', activity: 'Depart for Simala Church (optional)', notes: 'Afternoon stop at Sibonga shrine before returning north.' },
      { time: '04:30 PM', activity: 'Arrival at Simala Church', notes: 'One-hour visit and photo stop.' },
      { time: '05:30 PM', activity: 'Return Drive to Metro Cebu', notes: 'Estimated arrival around 7:15 PM.' }
    ],
    images: {
      hero: '/images/tours/whale-shark.jpg',
      gallery: [
        '/images/tours/whale-shark.jpg',
        '/images/tours/tumalog-falls.jpg',
        '/images/tours/sumilon-sandbar.jpg',
        '/images/tours/whale-shark-2.jpg'
      ]
    },
    featured: true
  },
  {
    id: 'oslob-whale-shark-kawasan-canyoneering',
    slug: 'oslob-whale-shark-kawasan-canyoneering',
    code: 'TP02',
    legacySlugs: ['cebu-tour-package-canyoneering-tumalog-kawasan'],
    title: 'Kawasan Falls + Badian Canyoneering + Oslob Whale Shark + Tumalog Falls',
    category: 'combo',
    badge: 'Best Seller',
    tagline: 'Combine Oslob whale shark watching and Tumalog Falls with cliff jumps, river swims, and Kawasan Falls canyoneering in Badian.',
    duration: '12 - 15 Hours',
    pickupLocation: 'Cebu City, Mandaue, or Lapu-Lapu / Mactan Hotels & Airport',
    priceFrom: 2900,
    pricingTiers: [
      { pax: '1 person', pricePerPax: 7500 },
      { pax: '2 persons', pricePerPax: 5350 },
      { pax: '3 persons', pricePerPax: 4700 },
      { pax: '4 persons', pricePerPax: 4000 },
      { pax: '5 persons', pricePerPax: 3900 },
      { pax: '6 persons', pricePerPax: 3700 },
      { pax: '7 persons', pricePerPax: 3500 },
      { pax: '8 persons', pricePerPax: 3300 },
      { pax: '9 persons', pricePerPax: 3100 },
      { pax: '10 persons', pricePerPax: 2900 }
    ],
    kidsPricing: [
      'Children below 12 years old are not allowed on canyoneering runs'
    ],
    addOnFees: [
      'PHP 500/head for foreign guests snorkeling with whale sharks (Oslob municipal ordinance)',
      'Optional Kawasan Falls bamboo raft rental: PHP 300 (free for 4 pax and up)',
      'Optional Kawasan Falls cottage/table: PHP 300'
    ],
    checklist: [
      'Must be 12 years old and above',
      'Knows how to swim',
      'Bring extra shorts and shirts',
      'Sturdy sandals or water boots',
      'Extra bottled water',
      'Travel insurance recommended'
    ],
    videos: [
      { title: 'Kawasan Falls', url: 'https://www.youtube.com/watch?v=K2U0RdILSPw' },
      { title: 'Badian Canyoneering', url: 'https://www.youtube.com/watch?v=_nvUAhodqK8' },
      { title: 'Oslob Whale Shark', url: 'https://www.youtube.com/watch?v=ZsFw2xf7vhI' },
      { title: 'Tumalog Falls', url: 'https://www.youtube.com/watch?v=58JmxsXsYv4' }
    ],
    highlights: [
      'Swim alongside whale sharks in Tan-awan, Oslob in the early morning',
      'Three-tiered turquoise cascades at Kawasan Falls along the Matutinao River',
      'Full downstream Badian canyoneering with accredited local guides',
      'Recovery set meal after canyoneering and free bamboo raft for groups of 4+'
    ],
    inclusions: [
      'Private air-conditioned Toyota Innova (under 7 pax) or Hi-Ace van (7 - 12 pax)',
      'Venue entrance fees for all stops',
      'Whale shark watching boat ride, life jacket, and snorkel',
      'Canyoneering venue fees, guide fee, life jacket, and headgear',
      'Motorbike pickup from Kawasan',
      'Recovery set meal after canyoneering',
      'Bamboo rafting at Kawasan Falls (free for 4 pax and above)'
    ],
    exclusions: [
      'Underwater camera (available to rent from locals on site)',
      'Breakfast, snacks, and other meals outside the recovery meal',
      'Bamboo raft rental (PHP 300) for groups under 4 pax',
      'Cottage/table rental (PHP 300) at Kawasan Falls'
    ],
    itinerary: [
      { time: '04:00 AM', activity: 'Hotel / Airport Pick-up', notes: 'Pickup anywhere in Metro Cebu or Lapu-Lapu City.' },
      { time: '07:00 AM', activity: 'Arrival at Tan-awan, Oslob', notes: 'Queue registration and safety briefing.' },
      { time: '07:30 AM', activity: 'Whale Shark Watching & Snorkeling', notes: '30-minute water session.' },
      { time: '08:00 AM', activity: 'Light Breakfast & Depart for Badian', notes: 'Head across South Cebu toward the canyoneering site.' },
      { time: '09:00 AM', activity: 'Arrival in Badian', notes: 'Short rest before gear fitting.' },
      { time: '09:45 AM', activity: 'Gear Preparation & Briefing', notes: 'Helmet, life vest, and guide orientation.' },
      { time: '10:00 AM', activity: 'Start of Badian Canyoneering', notes: 'Hike rocky trails, swim the river, jump cascades, and climb boulders.' },
      { time: '02:00 PM', activity: 'Finish at Kawasan Falls', notes: 'Swim in the turquoise basin and enjoy the recovery set meal.' },
      { time: '03:30 PM', activity: 'Departure for Cebu City', notes: 'Relaxing van transfer back to your hotel.' }
    ],
    images: {
      hero: '/images/tours/whale-shark.jpg',
      gallery: [
        '/images/tours/whale-shark.jpg',
        '/images/tours/canyoneering-action.jpg',
        '/images/tours/kawasan-falls.jpg',
        '/images/tours/tumalog-falls.jpg'
      ]
    },
    featured: true
  },
  {
    id: 'mactan-island-hopping-day-tour',
    slug: 'mactan-island-hopping-day-tour',
    code: 'TP03',
    legacySlugs: ['cebu-tour-package-mactan-island-hopping'],
    title: 'Mactan Island Hopping Adventure Day Tour',
    category: 'island-hopping',
    badge: 'Popular',
    tagline: 'Hop across Caohagan, Hilutungan, and Nalusuan marine sanctuaries off Mactan with snorkeling and beach lunch.',
    duration: '6 - 8 Hours',
    pickupLocation: 'Metro Cebu, Mandaue, or Lapu-Lapu / Mactan Hotels',
    priceFrom: 1600,
    pricingTiers: [
      { pax: '1 person', pricePerPax: 5500 },
      { pax: '2 persons', pricePerPax: 3500 },
      { pax: '3 persons', pricePerPax: 2800 },
      { pax: '4 persons', pricePerPax: 2600 },
      { pax: '5 persons', pricePerPax: 2400 },
      { pax: '6 persons', pricePerPax: 2300 },
      { pax: '7 persons', pricePerPax: 2100 },
      { pax: '8 persons', pricePerPax: 2000 },
      { pax: '9 persons', pricePerPax: 1900 },
      { pax: '10 persons', pricePerPax: 1800 },
      { pax: '11-15 persons', pricePerPax: 1600 }
    ],
    kidsPricing: [
      'Child below 2 years old: Free (not included in meal headcount)',
      'Child 3 to 5 years old: Less 20%',
      'Child above 5 years old: Full charge'
    ],
    addOnFees: [
      'No mandatory add-on fees (rates subject to change without prior notice)'
    ],
    checklist: [
      'Extra shorts and shirts',
      'Sandals or aqua boots',
      'Extra bottled water',
      'Camera or underwater camera',
      'Own snorkeling gear if preferred'
    ],
    videos: [
      { title: 'Mactan Island Hopping', url: 'https://www.youtube.com/watch?v=SAKo9swkHLI' },
      { title: 'Nalusuan Island', url: 'https://youtu.be/kutGi1_ZIIM' },
      { title: 'Island Hopping Highlights', url: 'https://www.youtube.com/watch?v=SYmYy6rCOQY' }
    ],
    highlights: [
      'Caohagan Island Marine Sanctuary with clear shallow reef waters',
      'Hilutungan (Gilutongan) Island, one of the oldest fish sanctuaries in Cebu',
      'Nalusuan Island sandbar, reef drop-off, and picnic lunch by the beach',
      'Easy morning drive from Cebu City or Mactan hotels to Cordova docks'
    ],
    inclusions: [
      'Private air-conditioned Innova (under 7 pax) or Hi-Ace van (7 - 12 pax)',
      'Motorized outrigger boat service with crew',
      'Entrance fees to all 3 island destinations',
      'Lunch at Nalusuan Island'
    ],
    exclusions: [
      'Underwater camera rental',
      'Personal snacks and drinks outside included lunch',
      'Optional scuba/water sports rentals on site'
    ],
    itinerary: [
      { time: '07:00 AM', activity: 'Hotel Pick-up', notes: 'Recommended pickup between 6:00 AM and 9:00 AM in Metro Cebu, Mandaue, or Lapu-Lapu.' },
      { time: '08:00 AM', activity: 'Arrive at Mactan / Cordova Dock', notes: 'Board your boat and head out into Hilutungan Channel.' },
      { time: '08:30 AM', activity: 'Caohagan Island', notes: 'Swim and snorkel around the 3-kilometer marine reservation.' },
      { time: '10:30 AM', activity: 'Hilutungan (Gilutongan) Island', notes: 'Snorkel alongside colorful corals, clownfish, parrotfish, and batfish.' },
      { time: '12:00 PM', activity: 'Nalusuan Island & Beach Lunch', notes: 'Picnic lunch at the resort and free time around the sandbar.' }
    ],
    images: {
      hero: '/images/tours/mactan-island-hopping.jpg',
      gallery: [
        '/images/tours/mactan-island-hopping.jpg',
        '/images/tours/mactan-snorkeling-1.jpg',
        '/images/tours/mactan-snorkeling-2.jpg',
        '/images/tours/mactan-island-3.jpg'
      ]
    },
    featured: true
  },
  {
    id: 'simala-shrine-oslob-whale-shark-tumalog-falls',
    slug: 'simala-shrine-oslob-whale-shark-tumalog-falls',
    code: 'TP04',
    legacySlugs: [
      'cebu-tour-package-simala-church-oslob-whale-shark-tumlog-falls',
      'simala-shrine-carcar-heritage-tour'
    ],
    title: 'Simala Church + Oslob Whale Shark Watching + Tumalog Falls',
    category: 'cebu',
    badge: 'Relaxing',
    tagline: 'Pair Oslob whale sharks and Tumalog Falls with a pilgrimage visit to the castle-like Monastery of the Holy Eucharist in Sibonga.',
    duration: '10 Hours',
    pickupLocation: 'Cebu City or Lapu-Lapu / Mactan Hotels',
    priceFrom: 1600,
    pricingTiers: [
      { pax: '1 person', pricePerPax: 4900 },
      { pax: '2 persons', pricePerPax: 3200 },
      { pax: '3 persons', pricePerPax: 2700 },
      { pax: '4 persons', pricePerPax: 2200 },
      { pax: '5 persons', pricePerPax: 2000 },
      { pax: '6 persons', pricePerPax: 1800 },
      { pax: '7 persons', pricePerPax: 1700 },
      { pax: '8-10 persons', pricePerPax: 1600 }
    ],
    kidsPricing: [
      'Child below 2 years old: Free',
      'Child 3 to 5 years old: Less PHP 400',
      'Child above 5 years old: Full charge'
    ],
    addOnFees: [
      'PHP 500/head for foreign nationals joining whale shark watching (Oslob municipal ordinance)'
    ],
    overtimeNote: 'Tour duration is 10 hours maximum. Side trips are charged PHP 300/hour.',
    videos: [
      { title: 'Oslob Whale Shark', url: 'https://www.youtube.com/watch?v=ZsFw2xf7vhI' },
      { title: 'Tumalog Falls', url: 'https://www.youtube.com/watch?v=58JmxsXsYv4' },
      { title: 'Simala Church', url: 'https://vimeo.com/183166769' }
    ],
    highlights: [
      'Early morning whale shark watching and snorkeling in Oslob',
      'Refreshing dip at the misty curtain pool of Tumalog Falls',
      'Visit the Marian monastery in Simala, Sibonga (Mama Maria sa Lindogon)',
      'See the wishing well replica, painted ceilings, and prayer halls'
    ],
    inclusions: [
      'Private air-conditioned Innova (under 7 pax) or Hi-Ace van (7 - 12 pax)',
      'Whale shark watching fee, boat ride, snorkeling gear, and life jacket',
      'Tumalog Falls entrance fee and round-trip motorcycle ride'
    ],
    exclusions: [
      'Underwater camera rental',
      'Meals and personal snacks',
      'Foreign guest Oslob environmental fee (+PHP 500/head)',
      'Devotional candles or donations at Simala'
    ],
    itinerary: [
      { time: '05:00 AM', activity: 'Hotel Pick-up', notes: 'Recommended pickup between 4:00 AM and 5:30 AM in Cebu City or Lapu-Lapu City.' },
      { time: '07:30 AM', activity: 'Arrival in Oslob Whale Shark Venue', notes: 'Registration and briefing.' },
      { time: '08:00 AM', activity: 'Whale Shark Watching & Snorkeling', notes: 'Boat ride and swim with the gentle giants.' },
      { time: '09:00 AM', activity: 'Breakfast Break', notes: 'Meals are at your own expense.' },
      { time: '09:30 AM', activity: 'Tumalog Falls', notes: 'Motorcycle transfer down to the falls and cool off.' },
      { time: '11:00 AM', activity: 'Visit Simala Church, Sibonga', notes: 'Explore the Monastery of the Holy Eucharist (modest dress advised).' },
      { time: '01:00 PM', activity: 'Return to Cebu City', notes: 'Estimated drop-off time.' }
    ],
    images: {
      hero: '/images/tours/simala-shrine.jpg',
      gallery: [
        '/images/tours/simala-shrine.jpg',
        '/images/tours/simala-shrine-2.jpg',
        '/images/tours/whale-shark-3.jpg',
        '/images/tours/tumalog-falls-2.jpg'
      ]
    },
    featured: false
  },
  {
    id: 'sumilon-bluewater-island-whale-shark-tumalog',
    slug: 'sumilon-bluewater-island-whale-shark-tumalog',
    code: 'TP05',
    legacySlugs: ['cebu-tour-package-sumilon-bluewater-island-day-tour'],
    title: 'Sumilon Bluewater Island Resort Day Tour + Whale Shark + Tumalog Falls',
    category: 'island-hopping',
    badge: 'Relaxing',
    tagline: 'Spend the day using Bluewater Sumilon Island Resort facilities after morning whale shark watching in Oslob.',
    duration: '12 - 14 Hours',
    pickupLocation: 'Cebu City or Lapu-Lapu / Mactan Hotels',
    priceFrom: 3700,
    pricingTiers: [
      { pax: '1 person', pricePerPax: 7700 },
      { pax: '2 persons', pricePerPax: 5850 },
      { pax: '3 persons', pricePerPax: 5200 },
      { pax: '4 persons', pricePerPax: 4800 },
      { pax: '5 persons', pricePerPax: 4600 },
      { pax: '6 persons', pricePerPax: 4400 },
      { pax: '7 persons', pricePerPax: 4200 },
      { pax: '8 persons', pricePerPax: 4000 },
      { pax: '9 persons', pricePerPax: 3800 },
      { pax: '10 persons', pricePerPax: 3700 }
    ],
    kidsPricing: [
      'Child below 2 years old: Free (not included in meal headcount)',
      'Child 3 to 5 years old: Less 20%',
      'Child above 5 years old: Full charge'
    ],
    addOnFees: [
      'PHP 500/head for foreign nationals joining whale shark watching (Oslob municipal ordinance)',
      'PHP 1,000/head weekend add-on at Sumilon Island Bluewater Resort'
    ],
    videos: [
      { title: 'Sumilon Bluewater Island', url: 'https://www.youtube.com/watch?v=m3hzilWxDbA' },
      { title: 'Oslob Whale Shark Watching', url: 'https://www.youtube.com/watch?v=ZsFw2xf7vhI' },
      { title: 'Tumalog Falls', url: 'https://www.youtube.com/watch?v=58JmxsXsYv4' }
    ],
    highlights: [
      'Full day-use access to Bluewater Sumilon Island Resort amenities',
      'Shifting white sandbar, mangrove lagoon, caves, lighthouse, and watchtower',
      'First Philippine marine protected area (established 1974)',
      'Morning whale shark watching and snorkeling in Tan-awan, Oslob'
    ],
    inclusions: [
      'Private air-conditioned Innova (under 7 pax) or Hi-Ace van (7 - 12 pax)',
      'Whale shark watching and snorkeling venue entrance fees',
      'Whale shark boat ride, snorkel, and life jacket',
      'Free use of Bluewater Sumilon Island Resort day-use facilities'
    ],
    exclusions: [
      'Breakfast and personal drinks',
      'Underwater camera rental',
      'Foreign guest Oslob environmental fee (+PHP 500/head)',
      'Weekend surcharge at Sumilon Bluewater Resort (+PHP 1,000/head)'
    ],
    itinerary: [
      { time: '04:00 AM', activity: 'Hotel Pick-up', notes: 'Recommended pickup between 4:00 AM and 6:00 AM in Cebu City or Lapu-Lapu City.' },
      { time: '07:00 AM', activity: 'Arrival in Oslob Whale Shark Venue', notes: 'Registration and briefing.' },
      { time: '07:30 AM', activity: 'Whale Shark Watching & Snorkeling', notes: '30-minute ocean encounter.' },
      { time: '08:30 AM', activity: 'Breakfast Break', notes: 'Own expense.' },
      { time: '09:30 AM', activity: 'Transfer to Sumilon Bluewater Port', notes: 'Quick ride to the resort shuttle boat.' },
      { time: '10:00 AM', activity: 'Sumilon Bluewater Island Day Use', notes: 'Enjoy the infinity pool, sandbar, snorkeling reefs, and trails.' }
    ],
    images: {
      hero: '/images/tours/sumilon-resort.jpg',
      gallery: [
        '/images/tours/sumilon-resort.jpg',
        '/images/tours/sumilon-sandbar.jpg',
        '/images/tours/whale-shark-2.jpg',
        '/images/tours/tumalog-falls.jpg'
      ]
    },
    featured: false
  },
  {
    id: 'bohol-countryside-tour',
    slug: 'bohol-countryside-tour',
    code: 'TP06',
    legacySlugs: ['bohol-tour-package-bohol-day-tour'],
    title: 'Bohol Countryside Day Tour',
    category: 'bohol',
    badge: 'Popular',
    tagline: 'See the Chocolate Hills, Philippine tarsiers, Bilar Mahogany Forest, Baclayon Church, and cruise down the Loboc River with buffet lunch.',
    duration: '10 - 12 Hours',
    pickupLocation: 'Cebu City / Lapu-Lapu Hotels or Tagbilaran Wharf',
    priceFrom: 2500,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 4100 },
      { pax: '3 persons', pricePerPax: 3750 },
      { pax: '4 persons', pricePerPax: 3550 },
      { pax: '5 persons', pricePerPax: 3350 },
      { pax: '6 persons', pricePerPax: 3250 },
      { pax: '7 persons', pricePerPax: 3150 },
      { pax: '8 persons', pricePerPax: 2950 },
      { pax: '9 persons', pricePerPax: 2800 },
      { pax: '10 persons', pricePerPax: 2700 },
      { pax: '11-15 persons', pricePerPax: 2500 }
    ],
    kidsPricing: [
      'Child below 2 years old: Free (not included in meal headcount)',
      'Child 3 to 5 years old: Less PHP 400',
      'Child above 5 years old: Full charge'
    ],
    addOnFees: [
      'Optional add-on: Panglao Island (Hinagdanan Cave, Bohol Bee Farm, Shell Museum, and beaches)'
    ],
    videos: [
      { title: 'Beautiful Bohol', url: 'https://www.youtube.com/watch?v=t6JtkErvREg' },
      { title: 'Bohol Philippines', url: 'https://www.youtube.com/watch?v=lO9qtqCo3hw' }
    ],
    highlights: [
      'Chocolate Hills landmark views in Carmen',
      'Philippine Tarsier viewing and Bohol Biggest Python (Albur)',
      'Bilar Mahogany Man-Made Forest canopy drive',
      'Loboc River Cruise with buffet lunch on board',
      'Blood Compact Shrine, Baclayon Church, St. Peter Ruins, Butterfly Garden, and Hanging Bridge'
    ],
    inclusions: [
      'Private air-conditioned Innova (under 7 pax) or Hi-Ace van (7 - 12 pax)',
      'Buffet lunch on board the Loboc River Cruise',
      'Entrance fees to all listed countryside destinations'
    ],
    exclusions: [
      'Ferry tickets if not bundled on quote (ask our team for current OceanJet rates)',
      'Personal souvenirs and optional activities',
      'Panglao Island extension (available on request)'
    ],
    itinerary: [
      { time: '07:00 AM', activity: 'Hotel Pick-up', notes: 'Recommended pickup between 6:00 AM and 7:00 AM in Cebu City or Lapu-Lapu City.' },
      { time: '09:00 AM', activity: 'Arrival at Tagbilaran Wharf', notes: 'Meet driver and start the Bohol countryside circuit.' },
      { time: '09:30 AM', activity: 'Chocolate Hills & Tarsier Viewing', notes: 'Visit the iconic hills, tarsier sanctuary, python stop, and Bilar Man-Made Forest.' },
      { time: '11:30 AM', activity: 'Loboc River Cruise w/ Lunch', notes: 'Floating restaurant buffet lunch with local acoustic music.' },
      { time: '01:30 PM', activity: 'Heritage & Nature Stops', notes: 'Blood Compact Shrine, Baclayon Church, St. Peter Ruins Church, Butterfly Garden, and Hanging Bridge.' },
      { time: '03:30 PM', activity: 'Return to Tagbilaran Wharf', notes: 'Check in for the fast ferry back to Cebu.' },
      { time: '04:20 PM', activity: 'Depart Tagbilaran for Cebu', notes: 'Estimated arrival in Cebu at 6:20 PM.' }
    ],
    images: {
      hero: '/images/tours/chocolate-hills.jpg',
      gallery: [
        '/images/tours/chocolate-hills.jpg',
        '/images/tours/tarsier.jpg',
        '/images/tours/loboc-river.jpg',
        '/images/tours/man-made-forest.jpg'
      ]
    },
    featured: true
  },
  {
    id: 'kawasan-falls-canyoneering',
    slug: 'kawasan-falls-canyoneering',
    code: 'TP07',
    legacySlugs: ['cebu-tour-package-kawasan-falls-canyoneering'],
    title: 'Badian Canyoneering + Kawasan Falls Day Tour',
    category: 'cebu',
    badge: 'Adventure',
    tagline: 'Trek, scramble, swim, and jump down the turquoise Kanlaob/Matutinao River all the way to Kawasan Falls.',
    duration: '10 Hours',
    pickupLocation: 'Cebu City or Lapu-Lapu / Mactan Hotels',
    priceFrom: 2200,
    pricingTiers: [
      { pax: '1 person', pricePerPax: 5900 },
      { pax: '2 persons', pricePerPax: 3900 },
      { pax: '3 persons', pricePerPax: 3400 },
      { pax: '4 persons', pricePerPax: 2800 },
      { pax: '5 persons', pricePerPax: 2700 },
      { pax: '6 persons', pricePerPax: 2600 },
      { pax: '7 persons', pricePerPax: 2500 },
      { pax: '8 persons', pricePerPax: 2400 },
      { pax: '9 persons', pricePerPax: 2300 },
      { pax: '10 persons', pricePerPax: 2200 }
    ],
    kidsPricing: [
      'Children below 12 years old are not allowed in Canyoneering'
    ],
    addOnFees: [
      'Discount: Less PHP 1,500/head for guests skipping canyoneering and going directly to Kawasan Falls',
      'Optional bamboo raft rental: PHP 300 - PHP 600 (free for 4 pax and up)',
      'Optional bamboo shed / cottage rental: PHP 300'
    ],
    overtimeNote: 'Tour duration is 10 hours maximum. Side trips upon return to Cebu City are charged PHP 300/hour.',
    checklist: [
      'Must be 12 years old and above',
      'Knows how to swim',
      'Bring extra shorts and shirts',
      'Sandals or aqua boots',
      'Extra bottled water',
      'Travel insurance recommended'
    ],
    videos: [
      { title: 'Canyoneering Cebu', url: 'https://www.youtube.com/watch?v=_nvUAhodqK8' },
      { title: 'Kawasan Falls', url: 'https://www.youtube.com/watch?v=K2U0RdILSPw' }
    ],
    highlights: [
      'Downstream canyoneering from Brgy. Sulsogan, Badian through the Kanlaob River',
      'Accompanied by accredited local canyoneering guides',
      'Cool turquoise pools and three-tiered cascades at Kawasan Falls',
      'Recovery set meal included and free bamboo raft for groups of 4+'
    ],
    inclusions: [
      'Private air-conditioned Innova (under 7 pax) or Hi-Ace van (7 - 12 pax)',
      'Motorbike ride to jump-off point',
      'Canyoneering gear: life jacket, helmet, waterproof bag, and shoes',
      'Canyoneering guide fees and venue entrance fees',
      'Kawasan Falls entrance fee',
      'Recovery set meal after canyoneering',
      'Bamboo rafting at Kawasan Falls (free for 4 pax and up)'
    ],
    exclusions: [
      'Underwater camera (available for rent on site)',
      'Breakfast, snacks, and other meals outside recovery set meal',
      'Bamboo raft rental for small groups and optional cottage/shed rental'
    ],
    itinerary: [
      { time: '05:00 AM', activity: 'Hotel Pick-up', notes: 'Recommended pickup between 4:00 AM and 6:00 AM in Cebu City or Lapu-Lapu City.' },
      { time: '07:30 AM', activity: 'Arrival in Badian & Breakfast', notes: 'Breakfast is not included in the package.' },
      { time: '08:15 AM', activity: 'Motorbike to Jump-Off Point', notes: 'Gear fitting and safety briefing before entering the canyon.' },
      { time: '12:00 PM', activity: 'End of Canyoneering at Kawasan Falls', notes: 'Cool off and swim in the turquoise basin until 1:30 PM.' },
      { time: '01:45 PM', activity: 'Depart from Badian', notes: 'Estimated arrival back in Metro Cebu around 4:30 PM.' }
    ],
    images: {
      hero: '/images/tours/kawasan-falls.jpg',
      gallery: [
        '/images/tours/kawasan-falls.jpg',
        '/images/tours/canyoneering-action.jpg',
        '/images/tours/kawasan-falls-2.jpg',
        '/images/tours/kawasan-falls-3.jpg'
      ]
    },
    featured: false
  },
  {
    id: 'cebu-mactan-twin-city-tour',
    slug: 'cebu-mactan-twin-city-tour',
    code: 'TP08',
    legacySlugs: ['cebu-tour-package-cebu-mactan-twin-city-tour'],
    title: 'Cebu & Mactan Twin City Tour',
    category: 'cebu',
    badge: 'Popular',
    tagline: "Explore 10 heritage, highland, and Mactan landmarks including Magellan's Cross, Fort San Pedro, Temple of Leah, Sirao Flower Farm, and 10,000 Roses.",
    duration: '8 - 10 Hours',
    pickupLocation: 'Any Hotel in Cebu City or Mactan Island',
    priceFrom: 800,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 2400 },
      { pax: '3 persons', pricePerPax: 1850 },
      { pax: '4 persons', pricePerPax: 1550 },
      { pax: '5 persons', pricePerPax: 1350 },
      { pax: '6 persons', pricePerPax: 1300 },
      { pax: '7 persons', pricePerPax: 1200 },
      { pax: '8 persons', pricePerPax: 1100 },
      { pax: '9 persons', pricePerPax: 1050 },
      { pax: '10 persons', pricePerPax: 900 },
      { pax: '11-14 persons', pricePerPax: 800 }
    ],
    pricingVariants: [
      {
        id: 'no-lunch',
        label: 'Tour Only (Without Lunch)',
        tiers: [
          { pax: '2 persons', pricePerPax: 2400 },
          { pax: '3 persons', pricePerPax: 1850 },
          { pax: '4 persons', pricePerPax: 1550 },
          { pax: '5 persons', pricePerPax: 1350 },
          { pax: '6 persons', pricePerPax: 1300 },
          { pax: '7 persons', pricePerPax: 1200 },
          { pax: '8 persons', pricePerPax: 1100 },
          { pax: '9 persons', pricePerPax: 1050 },
          { pax: '10 persons', pricePerPax: 900 },
          { pax: '11-14 persons', pricePerPax: 800 }
        ]
      },
      {
        id: 'with-lunch',
        label: "With Buffet Lunch (Joven's Grill & Seafood)",
        tiers: [
          { pax: '2 persons', pricePerPax: 2800 },
          { pax: '3 persons', pricePerPax: 2250 },
          { pax: '4 persons', pricePerPax: 1950 },
          { pax: '5 persons', pricePerPax: 1750 },
          { pax: '6 persons', pricePerPax: 1700 },
          { pax: '7 persons', pricePerPax: 1600 },
          { pax: '8 persons', pricePerPax: 1500 },
          { pax: '9 persons', pricePerPax: 1400 },
          { pax: '10 persons', pricePerPax: 1300 },
          { pax: '11-14 persons', pricePerPax: 1200 }
        ]
      }
    ],
    kidsPricing: [
      'Children below 5 years old: Free on tour (not included in lunch buffet)'
    ],
    overtimeNote: 'Flexible pickup time (note most stops close at 5:00 PM). Maximum 8 - 10 hours; excess is PHP 300/hour.',
    videos: [
      { title: 'Cebu City Tour', url: 'https://vimeo.com/145240322' },
      { title: 'Mactan Island', url: 'https://vimeo.com/59055306' },
      { title: 'Cebu City & Mactan Highlights', url: 'https://www.youtube.com/watch?v=Ndy1t0jxoAc' }
    ],
    highlights: [
      'Yap-San Diego House, Casa Gorordo, Fort San Pedro, and Heritage of Cebu Monument',
      "Basilica Minore del Santo Nino and Magellan's Cross",
      'Taoist Temple, Temple of Leah, and Sirao Flower Farm in Busay',
      'Mactan Shrine (Lapu-Lapu monument), guitar factories, and 10,000 Roses cafe'
    ],
    inclusions: [
      'Private air-conditioned vehicle with driver and fuel',
      'Hotel pickup and drop-off in Mactan or Cebu City',
      'Entrance fees to all listed itinerary stops',
      "Buffet lunch at Joven's Grill and Seafood (when lunch option is selected)",
      'Tour guide available upon request'
    ],
    exclusions: [
      'Meals when booking the Tour Only variant',
      'Personal souvenirs and cafe orders at 10,000 Roses'
    ],
    itinerary: [
      { time: 'Flexible AM', activity: 'Hotel Pick-up', notes: 'No fixed pickup time, though most heritage sites close at 5:00 PM.' },
      { time: 'Morning', activity: 'Downtown Cebu Heritage Stops', notes: "Magellan's Cross, Basilica del Sto. Nino, Fort San Pedro, Yap-San Diego House, and Casa Gorordo." },
      { time: 'Midday', activity: "Lunch Break (Optional Joven's Grill Buffet)", notes: 'Available with the buffet lunch package option.' },
      { time: 'Afternoon', activity: 'Uptown & Highland Sites', notes: 'Taoist Temple, Temple of Leah, and Sirao Flower Farm.' },
      { time: 'Late Afternoon', activity: 'Mactan Island Highlights', notes: 'Mactan Shrine (66-ft Lapu-Lapu statue), guitar factory, and 10,000 Roses at dusk.' }
    ],
    images: {
      hero: '/images/tours/cebu-twin-city.jpg',
      gallery: [
        '/images/tours/cebu-twin-city.jpg',
        '/images/tours/fort-san-pedro.jpg',
        '/images/tours/heritage-monument.jpg',
        '/images/tours/mactan-shrine.jpg'
      ]
    },
    featured: false
  },
  {
    id: 'moalboal-sardine-run-turtle-snorkeling',
    slug: 'moalboal-sardine-run-turtle-snorkeling',
    code: 'TP09',
    legacySlugs: ['cebu-tour-pescador-island-hopping'],
    title: 'Pescador Island + Moalboal Sardine Run & Sea Turtles + Kawasan Falls',
    category: 'island-hopping',
    badge: 'Popular',
    tagline: 'Snorkel Pescador Island reefs, swim through the Moalboal sardine run, spot sea turtles at Talisay Point, and finish at Kawasan Falls.',
    duration: '10 - 14 Hours',
    pickupLocation: 'Cebu City or Mactan Hotels',
    priceFrom: 1450,
    pricingTiers: [
      { pax: '1 person', pricePerPax: 7800 },
      { pax: '2 persons', pricePerPax: 4300 },
      { pax: '3 persons', pricePerPax: 3000 },
      { pax: '4 persons', pricePerPax: 2650 },
      { pax: '5 persons', pricePerPax: 2200 },
      { pax: '6 persons', pricePerPax: 1900 },
      { pax: '7 persons', pricePerPax: 1850 },
      { pax: '8 persons', pricePerPax: 1700 },
      { pax: '9 persons', pricePerPax: 1550 },
      { pax: '10 persons', pricePerPax: 1450 }
    ],
    kidsPricing: [
      'Child below 2 years old: Free (not included in meal headcount)',
      'Child 3 to 5 years old: Less 20%',
      'Child above 5 years old: Full charge'
    ],
    overtimeNote: 'Private van good for 10 hours (14 hours with Kawasan Falls). Excess hours are charged extra per hour.',
    videos: [
      { title: 'Moalboal Sardine Run', url: 'https://www.youtube.com/watch?v=V5up0yaYz9E' },
      { title: 'Pescador Island Drone Footage', url: 'https://www.youtube.com/watch?v=9utm-WgUzpU' },
      { title: 'Pescador Island Moalboal', url: 'https://www.youtube.com/watch?v=CtKUQJrbjN0' }
    ],
    highlights: [
      'Private boat trip to Pescador Island marine park in Tanon Strait',
      'Snorkeling inside the Moalboal sardine run ball',
      'Sea turtle sighting at Talisay Point marine sanctuary',
      'Dolphin watching (weather and sea condition permitting) and Kawasan Falls swim'
    ],
    inclusions: [
      'Private air-conditioned car/van transportation with Cebu City or Mactan pickup',
      'Private boat for Pescador Island sightseeing (3 - 4 hours)',
      'Life vest, snorkel gear, and boatman crew guide',
      'Snorkeling and fish feeding in Pescador Island marine sanctuary',
      'Sardine run, Talisay Point sea turtles, and weather-permitting dolphin watching',
      'Swimming in Kawasan Falls with local guide (when Kawasan add-on is availed)'
    ],
    exclusions: [
      'Lunch and personal meals (driver can stop at local cafes)',
      'Underwater camera rental',
      'Optional fins or dive shop rentals'
    ],
    itinerary: [
      { time: '05:00 AM', activity: 'Hotel Pick-up', notes: 'Take-out breakfast on the way is recommended.' },
      { time: '07:30 AM', activity: 'Estimated Arrival in Moalboal', notes: 'Prepare snorkel gear at Panagsama Beach.' },
      { time: '08:00 AM', activity: 'Depart for Pescador Island', notes: 'Short boat ride across Tanon Strait.' },
      { time: '08:30 AM', activity: 'Pescador Reef, Sardine Run & Turtles', notes: 'Snorkel coral walls, swirling sardines, and sea turtles at Talisay Point.' },
      { time: '11:30 AM', activity: 'Head to Kawasan Falls', notes: 'End of boat tour and transfer south to Badian.' },
      { time: '12:30 PM', activity: 'Lunch & Swim at Kawasan Falls', notes: 'Lunch at own expense and cool swim in the falls.' },
      { time: '03:00 PM', activity: 'Departure Back to City', notes: 'Estimated return to your hotel around 7:00 PM.' }
    ],
    images: {
      hero: '/images/tours/moalboal-snorkeling.jpg',
      gallery: [
        '/images/tours/moalboal-snorkeling.jpg',
        '/images/tours/pescador-reef.jpg',
        '/images/tours/pescador-dive.jpg',
        '/images/tours/kawasan-falls-2.jpg'
      ]
    },
    featured: false
  },
  {
    id: 'oslob-whale-shark-sumilon-kawasan-falls',
    slug: 'oslob-whale-shark-sumilon-kawasan-falls',
    code: 'TP10',
    legacySlugs: ['oslob-whale-sumilon-kawasan-falls'],
    title: 'Oslob Whale Shark Watching + Sumilon Island Sandbar + Kawasan Falls',
    category: 'combo',
    badge: 'Adventure',
    tagline: 'Tick off three of South Cebu’s best spots in one day: Tan-awan whale sharks, Sumilon white sandbar, and Kawasan Falls.',
    duration: '12 - 15 Hours',
    pickupLocation: 'Cebu City or Lapu-Lapu / Mactan Hotels',
    priceFrom: 1700,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 4950 },
      { pax: '3 persons', pricePerPax: 4250 },
      { pax: '4 persons', pricePerPax: 4000 },
      { pax: '5 persons', pricePerPax: 3550 },
      { pax: '6 persons', pricePerPax: 3400 },
      { pax: '7 persons', pricePerPax: 2700 },
      { pax: '8 persons', pricePerPax: 2400 },
      { pax: '9 persons', pricePerPax: 2200 },
      { pax: '10 persons', pricePerPax: 2000 },
      { pax: '11-14 persons', pricePerPax: 1700 }
    ],
    kidsPricing: [
      'Child below 2 years old: Free',
      'Child 3 to 5 years old: Less PHP 1,000',
      'Child above 5 years old: Full charge'
    ],
    addOnFees: [
      'PHP 500/head for foreign guests snorkeling with whale sharks (Oslob municipal ordinance)',
      'PHP 500/head for Sumilon Island day tour on weekends or holidays'
    ],
    overtimeNote: 'Tour duration is up to 15 hours. Side trips upon return to Cebu City are charged PHP 300/hour.',
    videos: [
      { title: 'Oslob Whale Shark Watching', url: 'https://www.youtube.com/watch?v=ZsFw2xf7vhI' },
      { title: 'Kawasan Falls', url: 'https://youtu.be/K2U0RdILSPw' },
      { title: 'Sumilon Island Sandbar', url: 'https://youtu.be/m3hzilWxDbA' }
    ],
    highlights: [
      'Whale shark watching and snorkeling in Brgy. Tan-awan, Oslob',
      'Boat ride and beach time at Sumilon Island shifting white sandbar',
      'Afternoon swim at Kawasan Falls in Badian',
      'Full private Innova or Hi-Ace van charter with hotel pickup'
    ],
    inclusions: [
      'Private air-conditioned Innova (under 7 pax) or Hi-Ace van (7 - 12 pax)',
      'Whale shark watching boat ride, entrance fees, snorkel, and life jacket',
      'Boat ride, entrance fees, snorkel, and life jacket for Sumilon Island sandbar',
      'Kawasan Falls entrance fee and parking fee'
    ],
    exclusions: [
      'Underwater camera rental',
      'Meals and personal drinks',
      'Foreign guest Oslob environmental fee (+PHP 500/head)',
      'Weekend/holiday surcharge for Sumilon Island (+PHP 500/head)'
    ],
    itinerary: [
      { time: '04:00 AM', activity: 'Hotel Pick-up', notes: 'Recommended pickup between 3:00 AM and 4:00 AM in Cebu City or Lapu-Lapu City.' },
      { time: '07:00 AM', activity: 'Arrival in Oslob Whale Shark Venue', notes: 'Queue registration and orientation.' },
      { time: '07:30 AM', activity: 'Whale Shark Watching & Snorkeling', notes: '30-minute ocean encounter.' },
      { time: '08:30 AM', activity: 'Breakfast Break', notes: 'Not included in the package.' },
      { time: '09:30 AM', activity: 'Sumilon Island Sanctuary & Sandbar', notes: 'Boat ride, swimming, and snorkeling.' },
      { time: '12:00 PM', activity: 'Lunch Break', notes: 'Own expense.' },
      { time: '12:30 PM', activity: 'Depart for Kawasan Falls', notes: 'Scenic cross-island drive to Badian and afternoon waterfall swim.' },
      { time: '05:30 PM', activity: 'Departure to Cebu City', notes: 'Estimated arrival in Metro Cebu at 7:15 PM.' }
    ],
    images: {
      hero: '/images/tours/whale-shark-3.jpg',
      gallery: [
        '/images/tours/whale-shark-3.jpg',
        '/images/tours/sumilon-sandbar.jpg',
        '/images/tours/kawasan-falls.jpg',
        '/images/tours/kawasan-falls-3.jpg'
      ]
    },
    featured: false
  },
  {
    id: '3d2n-cebu-bohol-twin-island-tour',
    slug: '3d2n-cebu-bohol-twin-island-tour',
    title: '3D2N Cebu & Bohol Twin Island Grand Vacation',
    category: 'combo',
    badge: 'Best Seller',
    tagline: 'Multi-day twin island trip covering South Cebu whale sharks, Kawasan canyoneering, Bohol Countryside, and Panglao highlights.',
    duration: '3 Days / 2 Nights',
    pickupLocation: 'Mactan-Cebu International Airport (CEB) or Cebu City Hotel',
    priceFrom: 7950,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 12900 },
      { pax: '3-4 persons', pricePerPax: 9800 },
      { pax: '5-7 persons', pricePerPax: 8600 },
      { pax: '8-10+ persons', pricePerPax: 7950 }
    ],
    highlights: [
      'Day 1: Oslob Whale Shark swim, Tumalog Falls & Kawasan Canyoneering',
      'Day 2: Fastcraft to Bohol, Chocolate Hills, Loboc River Cruise & Tarsiers',
      'Day 3: Panglao Island morning & Cebu City heritage stops',
      'Private vehicle transfers and fast ferry coordination across both islands'
    ],
    inclusions: [
      '3 full days of private air-conditioned vehicle transfers',
      'Round-trip OceanJet tourist class ferry tickets (Cebu - Bohol - Cebu)',
      'Whale shark watching, Tumalog Falls, and Kawasan canyoneering tickets',
      'Canyoneering safety gear, guide, and recovery lunch',
      'Loboc River floating restaurant buffet lunch',
      'Bohol countryside entrance fees'
    ],
    exclusions: [
      'Hotel accommodations in Cebu or Panglao (can be quoted separately)',
      'Dinners and personal expenses',
      'Foreign guest whale shark surcharge (+PHP 500)',
      'Driver and guide tips'
    ],
    itinerary: [
      { time: 'Day 1 - 04:00 AM', activity: 'South Cebu Adventure', notes: 'Oslob Whale Shark snorkeling, Tumalog Falls, and Badian Canyoneering with recovery lunch.' },
      { time: 'Day 2 - 07:00 AM', activity: 'Ferry Crossing & Bohol Countryside Tour', notes: 'Pier 1 OceanJet ferry to Tagbilaran, Chocolate Hills, Tarsiers, Bilar Forest, and Loboc River lunch cruise.' },
      { time: 'Day 3 - 09:00 AM', activity: 'Panglao & Return to Cebu', notes: "Alona Beach and Hinagdanan Cave, return ferry, then Magellan's Cross and Fort San Pedro before drop-off." }
    ],
    images: {
      hero: '/images/tours/chocolate-hills.jpg',
      gallery: [
        '/images/tours/chocolate-hills.jpg',
        '/images/tours/whale-shark.jpg',
        '/images/tours/kawasan-falls.jpg',
        '/images/tours/tarsier.jpg'
      ]
    },
    featured: false
  },
  {
    id: 'bantayan-island-tropical-escape',
    slug: 'bantayan-island-tropical-escape',
    title: 'Bantayan Island Tropical Escape',
    category: 'island-hopping',
    badge: 'Relaxing',
    tagline: 'Unwind on powdery white sandbars, azure lagoons, and quiet northern Cebu island roads.',
    duration: '2 Days / 1 Night',
    pickupLocation: 'Cebu City, Mandaue, or Lapu-Lapu Hotel / Airport',
    priceFrom: 3900,
    pricingTiers: [
      { pax: '2 persons', pricePerPax: 6200 },
      { pax: '3-4 persons', pricePerPax: 4800 },
      { pax: '5-7 persons', pricePerPax: 4200 },
      { pax: '8-10+ persons', pricePerPax: 3900 }
    ],
    highlights: [
      'Kota Beach sandbar with clear shallow water',
      'Virgin Island boat trip with snorkeling and cliff jumping',
      'Ogtong Cave freshwater pool',
      'Historic Sts. Peter and Paul Parish Church and Obo-ob mangrove boardwalk'
    ],
    inclusions: [
      'Private round-trip van transport Cebu City to Hagnaya Port',
      'RoRo ferry tickets Hagnaya - Santa Fe, Bantayan',
      'Private island transport',
      'Virgin Island boat charter and snorkeling fees',
      'Entrance passes: Kota Beach, Ogtong Cave, and Obo-ob Mangrove Eco-Park'
    ],
    exclusions: [
      'Overnight resort accommodation',
      'Personal meals and drinks',
      'Snorkel gear rental for Virgin Island'
    ],
    itinerary: [
      { time: '04:30 AM', activity: 'Departure from Cebu City', notes: 'Drive north toward Hagnaya Port.' },
      { time: '07:30 AM', activity: 'RoRo Ferry to Santa Fe', notes: '1-hour sea crossing to Bantayan Island.' },
      { time: '09:00 AM', activity: 'Island Land Tour', notes: 'Omagieca mangrove boardwalk, Ogtong Cave, and historic parish church.' },
      { time: '11:30 AM', activity: 'Seafood Lunch', notes: 'Santa Fe beachfront eateries (own expense).' },
      { time: '01:00 PM', activity: 'Virgin Island Boat Trip', notes: 'Swimming, snorkeling, and sandbar time.' },
      { time: '03:30 PM', activity: 'Kota Beach Sandbar', notes: 'Sunset stroll before resort check-in or evening ferry.' }
    ],
    images: {
      hero: '/images/tours/bantayan-island.jpg',
      gallery: [
        '/images/tours/bantayan-island.jpg'
      ]
    },
    featured: false
  }
]
*/

// Gene - Dec, 24, 2026: updated full 2026 tour catalog from cebuboholadventure.com (Oct 2026 packages, live Cebu/Bohol tours, and classic TP01-TP10)
export interface PricingTier {
  pax: string
  pricePerPax: number
}

export interface PricingVariant {
  id: string
  label: string
  tiers: PricingTier[]
}

export interface TourVideo {
  title: string
  url: string
}

export interface ItineraryItem {
  time: string
  activity: string
  notes?: string
}

export interface TourPackage {
  id: string
  slug: string
  code?: string
  legacySlugs?: string[]
  title: string
  // Gene - Dec, 24, 2026: add negros/siquijor categories and quoteOnly flag for custom-quoted trips
  // category: 'cebu' | 'bohol' | 'combo' | 'island-hopping'
  category: 'cebu' | 'bohol' | 'negros' | 'siquijor' | 'combo' | 'island-hopping'
  quoteOnly?: boolean
  // Gene - Dec, 31, 2026: mark benchmark partner starting rates, hub mappings, and default partner routing
  isEstimatedRate?: boolean
  hubSlugs?: string[]
  defaultPartnerId?: string
  badge?: 'Best Seller' | 'Adventure' | 'Popular' | 'Relaxing'
  tagline: string
  duration: string
  pickupLocation: string
  priceFrom: number
  pricingTiers: PricingTier[]
  pricingVariants?: PricingVariant[]
  rateNote?: string
  kidsPricing?: string[]
  addOnFees?: string[]
  checklist?: string[]
  videos?: TourVideo[]
  overtimeNote?: string
  highlights: string[]
  inclusions: string[]
  exclusions: string[]
  itinerary: ItineraryItem[]
  images: {
    hero: string
    gallery: string[]
  }
  featured: boolean
}

export const baseTourPackages: TourPackage[] = [
  {
    "id": "1-day-cebu-city-unli-lechon",
    "slug": "1-day-cebu-city-unli-lechon",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "PKG-1D",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP11",
    "code": "GTP11",
    "legacySlugs": [
      "tp-city"
    ],
    "title": "1 Day Cebu City Tour (UNLI Lechon Lunch)",
    "category": "cebu",
    "badge": "Best Seller",
    "tagline": "Private Cebu City and Busay highlands tour with UNLI Lechon lunch, Sirao Garden, Temple of Leah, Tops, CCLEX, and 10K Roses.",
    "duration": "10 Hours",
    "pickupLocation": "Cebu City, Mandaue, Lapu-Lapu / Mactan Hotels or Airport",
    "priceFrom": 1988,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 7398
      },
      {
        "pax": "2 persons",
        "pricePerPax": 4478
      },
      {
        "pax": "3 persons",
        "pricePerPax": 3388
      },
      {
        "pax": "4 persons",
        "pricePerPax": 2988
      },
      {
        "pax": "5 persons",
        "pricePerPax": 2788
      },
      {
        "pax": "6 persons",
        "pricePerPax": 2688
      },
      {
        "pax": "7 persons",
        "pricePerPax": 2588
      },
      {
        "pax": "8 persons",
        "pricePerPax": 2488
      },
      {
        "pax": "9 persons",
        "pricePerPax": 2388
      },
      {
        "pax": "10 persons",
        "pricePerPax": 2288
      },
      {
        "pax": "11 persons",
        "pricePerPax": 2188
      },
      {
        "pax": "12 persons",
        "pricePerPax": 1988
      }
    ],
    // Gene - Dec, 25, 2026: replace internal monthly add-on wording with plain guest note
    // "rateNote": "Rates from the 22 October 2026 list (monthly add-on +PHP 180/pax). Office confirms today's rate before any deposit.",
    "rateNote": "Reference 2026 rates. Our team confirms today's final rate and availability before any deposit.",
    "addOnFees": [
      // "Monthly add-on: +PHP 180/pax",
      // Gene - Dec, 25, 2026: align Buwakan entrance fee with multi-day packages (PHP 380/pax)
      // "Optional (guest expense): La Vie Parisienne (PHP 100/pax), Ancestral House (PHP 100/pax), Buwakan ni Alejandra (PHP 250/pax)"
      "Optional (guest expense): La Vie Parisienne (PHP 100/pax), Ancestral House (PHP 100/pax), Buwakan ni Alejandra (PHP 380/pax)"
    ],
    "highlights": [
      "Temple of Leah, Sirao Flower Garden, Tops of Cebu, and Taoist Temple",
      "Heritage stops: Cebu Heritage Monument, Magellan's Cross, and Basilica del Sto. Nino",
      "CCLEX bridge scenic drive, 10K Roses, and Pasalubong Center",
      // Gene - Dec, 25, 2026: hide unconfirmed travel kit perk
      // "UNLI LECHON lunch, daily bottled water, and travel kit included"
      "UNLI LECHON lunch and daily bottled water included"
    ],
    "inclusions": [
      "Private air-conditioned transportation with hotel, airport, or seaport pickup",
      "Guiding fee and listed venue entrance fees",
      "Lunch (UNLI LECHON)",
      // Gene - Dec, 25, 2026: hide unconfirmed travel kit perk
      // "Daily bottled water and travel kit"
      "Daily bottled water"
    ],
    "exclusions": [
      "Optional stops (La Vie Parisienne, Ancestral House, Buwakan ni Alejandra)",
      "Airfare and personal expenses"
    ],
    "itinerary": [
      {
        "time": "08:30 AM",
        "activity": "Pickup & Tour Start",
        "notes": "Hotel, airport, or seaport pickup around Cebu City or Mactan."
      },
      {
        "time": "09:30 AM",
        "activity": "Temple of Leah & Sirao Garden",
        "notes": "Flower fields, giant hand sculpture, and mountain overlooks."
      },
      {
        "time": "11:30 AM",
        "activity": "Tops of Cebu & Taoist Temple",
        "notes": "Panoramic city views and hilltop temple stop."
      },
      {
        "time": "01:00 PM",
        "activity": "UNLI Lechon Lunch",
        "notes": "Included lunch stop."
      },
      {
        "time": "02:30 PM",
        "activity": "Heritage Stops & Pasalubong",
        "notes": "Cebu Heritage Monument, Magellan's Cross, Sto. Nino Church, and local treats."
      },
      {
        "time": "05:00 PM",
        "activity": "CCLEX & 10K Roses",
        "notes": "Sunset photo stop along Cordova."
      },
      {
        "time": "06:30 PM",
        "activity": "Drop-off",
        "notes": "Return to hotel, airport, or pier."
      }
    ],
    "images": {
      "hero": "/images/tours/cebu-sirao.webp",
      "gallery": [
        "/images/tours/cebu-sirao.webp",
        // Gene - Dec, 25, 2026: drop watermarked cebu-twin-city image from gallery
        // "/images/tours/cebu-twin-city.jpg",
        // Gene - Dec, 25, 2026: use higher-res Fort San Pedro photo
        // "/images/tours/fort-san-pedro.jpg",
        "/images/tours/fort-san-pedro-2026.jpg",
        "/images/tours/heritage-monument.jpg",
        "/images/tours/mactan-shrine.jpg"
      ]
    },
    "featured": true
  },
  {
    "id": "oslob-whale-shark-tumalog-falls",
    "slug": "oslob-whale-shark-tumalog-falls",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "TP01",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP01",
    "code": "GTP01",
    "legacySlugs": [
      "cebu-tour-package-oslob-whale-sumilon-island-tumalog-falls",
      "package-oslob-whaleshark",
      "tp-oslob"
    ],
    "title": "Oslob Whale Shark Watching + Sumilon Sandbar + Tumalog Falls",
    "category": "cebu",
    "badge": "Best Seller",
    "tagline": "Swim with gentle whale sharks in Tan-awan, visit Tumalog Falls, and unwind on Sumilon Island sandbar with private pickup.",
    "duration": "12 - 15 Hours",
    "pickupLocation": "Cebu City, Mandaue, or Lapu-Lapu / Mactan Hotels & Airport",
    // Gene - Dec, 24, 2026: default to latest Oct 2026 Oslob + Sumilon + Lunch rate table
    // "priceFrom": 1650,
    "priceFrom": 2388,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 8988
      },
      {
        "pax": "2 persons",
        "pricePerPax": 4888
      },
      {
        "pax": "3 persons",
        "pricePerPax": 3988
      },
      {
        "pax": "4 persons",
        "pricePerPax": 3688
      },
      {
        "pax": "5 persons",
        "pricePerPax": 3288
      },
      {
        "pax": "6 persons",
        "pricePerPax": 2998
      },
      {
        "pax": "7 persons",
        "pricePerPax": 2888
      },
      {
        "pax": "8 persons",
        "pricePerPax": 2788
      },
      {
        "pax": "9 persons",
        "pricePerPax": 2688
      },
      {
        "pax": "10 persons",
        "pricePerPax": 2588
      },
      {
        "pax": "11 persons",
        "pricePerPax": 2488
      },
      {
        "pax": "12 persons",
        "pricePerPax": 2388
      }
    ],
    "pricingVariants": [
      {
        "id": "oslob-oct-2026",
        "label": "1 Day Oslob + Sumilon Sandbar + Lunch (Oct 2026)",
        "tiers": [
          {
            "pax": "1 person",
            "pricePerPax": 8988
          },
          {
            "pax": "2 persons",
            "pricePerPax": 4888
          },
          {
            "pax": "3 persons",
            "pricePerPax": 3988
          },
          {
            "pax": "4 persons",
            "pricePerPax": 3688
          },
          {
            "pax": "5 persons",
            "pricePerPax": 3288
          },
          {
            "pax": "6 persons",
            "pricePerPax": 2998
          },
          {
            "pax": "7 persons",
            "pricePerPax": 2888
          },
          {
            "pax": "8 persons",
            "pricePerPax": 2788
          },
          {
            "pax": "9 persons",
            "pricePerPax": 2688
          },
          {
            "pax": "10 persons",
            "pricePerPax": 2588
          },
          {
            "pax": "11 persons",
            "pricePerPax": 2488
          },
          {
            "pax": "12 persons",
            "pricePerPax": 2388
          }
        ]
      },
      {
        "id": "oslob-tumalog-2026",
        "label": "Oslob Whale Shark + Tumalog Falls (2026)",
        "tiers": [
          {
            "pax": "1 person",
            "pricePerPax": 7700
          },
          {
            "pax": "2 persons",
            "pricePerPax": 3850
          },
          {
            "pax": "3 persons",
            "pricePerPax": 3000
          },
          {
            "pax": "4 persons",
            "pricePerPax": 2600
          },
          {
            "pax": "5 persons",
            "pricePerPax": 2500
          },
          {
            "pax": "6 persons",
            "pricePerPax": 2350
          },
          {
            "pax": "7 persons",
            "pricePerPax": 2200
          },
          {
            "pax": "8 persons",
            "pricePerPax": 2050
          },
          {
            "pax": "9 persons",
            "pricePerPax": 1950
          },
          {
            "pax": "10 persons",
            "pricePerPax": 1900
          },
          {
            "pax": "11 persons",
            "pricePerPax": 1800
          },
          {
            "pax": "12 persons",
            "pricePerPax": 1750
          },
          {
            "pax": "13 persons",
            "pricePerPax": 1700
          },
          {
            "pax": "14 persons",
            "pricePerPax": 1650
          }
        ]
      }
    ],
    // Gene - Dec, 25, 2026: hide unconfirmed GoPro promo note
    // "rateNote": "Oct 2026 Oslob + Sumilon option includes GoPro and Nins Larangan lunch (monthly add-on +PHP 180/pax); whale shark fee paid on site.",
    // Gene - Dec, 25, 2026: replace internal monthly add-on wording with plain guest note
    // "rateNote": "Oct 2026 Oslob + Sumilon option includes Nins Larangan lunch (monthly add-on +PHP 180/pax); whale shark fee paid on site.",
    "rateNote": "Reference 2026 rates. Oslob + Sumilon option includes Nins Larangan lunch; whale shark fee paid on site. Final rate confirmed before deposit.",
    "kidsPricing": [
      "Child below 2 years old: Free",
      "Child 3 to 5 years old: Less PHP 1,000 (classic Sumilon option)",
      // Gene - Dec, 30, 2026: add live named-package child policy and overtime note from partner catalog
      // "Child 6 years old and above: Full rate"
      "Child 6 years old and above: Full rate (named 2026 day packages apply Kids 4 to 10 at 10% off and Infants under 4 free; confirmed at quote)"
    ],
    "overtimeNote": "Extra stops or hours after returning to Metro Cebu are PHP 300/hour per vehicle.",
    "addOnFees": [
      "Whale shark fee: PHP 500/pax local, PHP 1,000/pax foreign guest (Oslob municipal ordinance)",
      "Side trip after return to Cebu City: PHP 300/hour"
    ],
    "videos": [
      {
        "title": "Oslob Whale Shark Watching",
        "url": "https://www.youtube.com/watch?v=ZsFw2xf7vhI"
      },
      {
        "title": "Tumalog Falls",
        "url": "https://youtu.be/58JmxsXsYv4"
      },
      {
        "title": "Sumilon Island Sandbar",
        "url": "https://youtu.be/m3hzilWxDbA"
      }
    ],
    "highlights": [
      "Close-up whale shark watching and snorkeling in Tan-awan, Oslob",
      "Optional Sumilon Island shifting white sandbar and marine sanctuary",
      "Misty curtain waterfalls and shallow basin at Tumalog Falls",
      // Gene - Dec, 25, 2026: hide GoPro and travel kit promo lines and keep camera rental in exclusions
      // "Optional GoPro and Nins Larangan lunch on the Oct 2026 Sumilon option"
      "Nins Larangan lunch included on the Oct 2026 Sumilon option"
    ],
    "inclusions": [
      "Private air-conditioned transport with hotel or airport pickup",
      "Driver-guide, parking, and listed entrance fees",
      "Whale shark boat ride, snorkel, and life jacket (on whale shark option)",
      "Motorbike transfer and entrance fee at Tumalog Falls",
      // Gene - Dec, 30, 2026: list included lunch for both Oslob 2026 options
      "Lunch included (Nins Larangan on Oct 2026 Sumilon option; local lunch on Whale Shark + Tumalog option)",
      // "Daily bottled water and travel kit (Oct 2026 option)"
      "Daily bottled water (Oct 2026 option)"
    ],
    "exclusions": [
      // Gene - Dec, 30, 2026: clarify breakfast and optional monkey viewing exclusion from live page
      // "Airfare and personal snacks",
      "Airfare, breakfast, and personal snacks",
      "Optional monkey viewing and feeding",
      "Whale shark local/foreign fee when selecting the Oct 2026 Sumilon-only option",
      // "Underwater camera rental when not on the GoPro-included option"
      "Underwater camera / GoPro rental"
    ],
    "itinerary": [
      {
        "time": "04:00 AM",
        "activity": "Hotel Pickup",
        "notes": "Early departure from Cebu City, Mandaue, or Lapu-Lapu / Mactan."
      },
      {
        "time": "07:00 AM",
        "activity": "Oslob Whale Shark Briefing & Snorkeling",
        "notes": "About 30 to 45 minutes in the water with local boatmen."
      },
      {
        "time": "09:30 AM",
        "activity": "Sumilon Island Sandbar (optional)",
        "notes": "Boat ride, snorkeling, and white sandbar swim."
      },
      {
        "time": "12:00 PM",
        "activity": "Lunch Stop",
        "notes": "Nins Larangan lunch included on Oct 2026 Oslob option."
      },
      {
        "time": "01:00 PM",
        "activity": "Tumalog Falls",
        "notes": "Motorbike transfer and cool dip under the curtain falls."
      },
      {
        "time": "07:00 PM",
        "activity": "Return Drop-off",
        "notes": "Estimated arrival back in Metro Cebu."
      }
    ],
    "images": {
      "hero": "/images/tours/whale-shark.jpg",
      "gallery": [
        "/images/tours/whale-shark.jpg",
        "/images/tours/tumalog-falls.jpg",
        "/images/tours/sumilon-sandbar.jpg",
        // Gene - Dec, 25, 2026: swap 300x225 whale-shark-2.jpg for 1024x768 whale-shark-3.jpg
        // "/images/tours/whale-shark-2.jpg"
        "/images/tours/whale-shark-3.jpg"
      ]
    },
    "featured": true
  },
  {
    "id": "kawasan-falls-canyoneering",
    "slug": "kawasan-falls-canyoneering",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "TP07",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP07",
    "code": "GTP07",
    "legacySlugs": [
      "cebu-tour-package-kawasan-falls-canyoneering",
      "package-south-cebu-island-tour"
    ],
    "title": "Kawasan Falls with Badian Canyoneering Day Tour",
    "category": "cebu",
    "badge": "Adventure",
    "tagline": "Follow a local guide down the Kanlaob river gorge with walks, swims, optional cliff jumps, and Kawasan Falls pools.",
    "duration": "10 - 12 Hours",
    "pickupLocation": "Cebu City, Mactan, or Moalboal Hotels",
    "priceFrom": 3000,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 9988
      },
      {
        "pax": "2 persons",
        "pricePerPax": 6488
      },
      {
        "pax": "3 persons",
        "pricePerPax": 5488
      },
      {
        "pax": "4 persons",
        "pricePerPax": 4588
      },
      {
        "pax": "5 persons",
        "pricePerPax": 4288
      },
      {
        "pax": "6 persons",
        "pricePerPax": 3988
      },
      {
        "pax": "7 persons",
        "pricePerPax": 3988
      },
      {
        "pax": "8 persons",
        "pricePerPax": 3888
      },
      {
        "pax": "9 persons",
        "pricePerPax": 3688
      },
      {
        "pax": "10 persons",
        "pricePerPax": 3488
      },
      {
        "pax": "11 persons",
        "pricePerPax": 3388
      },
      {
        "pax": "12 persons",
        "pricePerPax": 3288
      },
      {
        "pax": "13 persons",
        "pricePerPax": 3200
      },
      {
        "pax": "14 persons",
        "pricePerPax": 3100
      },
      {
        "pax": "15 persons",
        "pricePerPax": 3000
      }
    ],
    "rateNote": "Current 2026 live rates for 1 to 15 guests. Final quote confirmed by our office before deposit.",
    "kidsPricing": [
      "Guests must be at least 12 years old and able to swim for canyoneering"
    ],
    // Gene - Dec, 30, 2026: add live city overtime rate and falls-only reference adjustment
    "overtimeNote": "Extra hours or city side trips beyond the tour window are PHP 300/hour per vehicle.",
    "addOnFees": [
      "Optional Sea Turtles and Sardines snorkeling on request",
      // "Skip canyoneering (falls only) option available on quote"
      "Skip canyoneering (falls only) option available on quote (reference -PHP 1,500/pax)"
    ],
    "videos": [
      {
        "title": "Badian Canyoneering",
        "url": "https://www.youtube.com/watch?v=_nvUAhodqK8"
      },
      {
        "title": "Kawasan Falls",
        "url": "https://www.youtube.com/watch?v=K2U0RdILSPw"
      }
    ],
    "highlights": [
      "Guided Badian canyoneering route with river swims and optional jumps",
      "Three-tiered turquoise cascades at Kawasan Falls",
      // Gene - Dec, 25, 2026: hide unconfirmed energy bar and dry bag perks
      // "Recovery meal, bottled water, and energy bar included",
      "Recovery meal and bottled water included",
      "Carcar famous lechon and pasalubong stop for Cebu City / Mactan guests"
    ],
    "inclusions": [
      "Exclusive private air-conditioned transportation with professional tour driver",
      "Hotel pickup and drop-off within Cebu City, Mactan, and Moalboal",
      "Entrance, parking, and permit fees",
      "Professional local canyoneering guide",
      // "Vest, aqua shoes, dry bag, and safety gear",
      "Life vest, aqua shoes, and safety gear",
      // "Recovery meal after canyoneering, bottled water, and energy bar"
      "Recovery meal after canyoneering and bottled water"
    ],
    "exclusions": [
      "Optional meals and drinks beyond recovery meal",
      "Underwater camera rental",
      "Tips for guides and boatmen"
    ],
    "itinerary": [
      {
        "time": "05:00 AM",
        "activity": "Flexible Pickup (5:00 - 9:00 AM)",
        "notes": "Guest preferred start time from Cebu City, Mactan, or Moalboal."
      },
      {
        "time": "08:30 AM",
        "activity": "Sardines & Turtles (on request)",
        "notes": "Optional morning snorkeling add-on."
      },
      {
        "time": "09:30 AM",
        "activity": "Badian Canyoneering",
        "notes": "Guided river trek, limestone canyons, and optional cliff jumps."
      },
      {
        "time": "01:00 PM",
        "activity": "Kawasan Falls & Recovery Meal",
        "notes": "Relax in the turquoise basin and enjoy included meal."
      },
      {
        "time": "03:00 PM",
        "activity": "Carcar Lechon & Pasalubong Stop",
        "notes": "For guests returning to Cebu City or Mactan."
      },
      {
        "time": "06:00 PM",
        "activity": "Hotel Drop-off",
        "notes": "Estimated arrival back at your hotel."
      }
    ],
    "images": {
      "hero": "/images/tours/canyoneering-action.jpg",
      "gallery": [
        "/images/tours/canyoneering-action.jpg",
        "/images/tours/kawasan-falls.jpg",
        // Gene - Dec, 25, 2026: replace two low-res Kawasan shots with 960x600 canyon lagoon photo
        // "/images/tours/kawasan-falls-2.jpg",
        // "/images/tours/kawasan-falls-3.jpg"
        "/images/tours/kawasan-lagoon-2026.jpg"
      ]
    },
    "featured": true
  },
  {
    "id": "moalboal-sardine-run-turtle-snorkeling",
    "slug": "moalboal-sardine-run-turtle-snorkeling",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "TP09",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP09",
    "code": "GTP09",
    "legacySlugs": [
      "cebu-tour-pescador-island-hopping",
      "package-moalboal-pescador-turtles-sardines",
      "package-moalboal-turtles-sardines-mantayupan",
      "tp-moalboal"
    ],
    "title": "Moalboal Sardine Run, Sea Turtles & Pescador Island",
    "category": "island-hopping",
    "badge": "Popular",
    // Gene - Dec, 25, 2026: hide unconfirmed GoPro promo mention
    // "tagline": "Snorkel with millions of sardines and wild sea turtles in Moalboal, with options for Pescador Island, Mantayupan Falls, and GoPro use.",
    "tagline": "Snorkel with millions of sardines and wild sea turtles in Moalboal, with options for Pescador Island and Mantayupan Falls.",
    "duration": "12 Hours",
    // Gene - Dec, 30, 2026: include CEB airport and seaport pickup from live Moalboal package pages
    // "pickupLocation": "Cebu City, Mandaue, or Lapu-Lapu / Mactan Hotels",
    "pickupLocation": "Cebu City, Mandaue, Lapu-Lapu / Mactan Hotels, Airport, or Seaport",
    // Gene - Dec, 24, 2026: default to latest Oct 2026 Moalboal + GoPro + Lechon Lunch rates
    // "priceFrom": 1780,
    "priceFrom": 2288,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 7288
      },
      {
        "pax": "2 persons",
        "pricePerPax": 4988
      },
      {
        "pax": "3 persons",
        "pricePerPax": 3988
      },
      {
        "pax": "4 persons",
        "pricePerPax": 3688
      },
      {
        "pax": "5 persons",
        "pricePerPax": 3288
      },
      {
        "pax": "6 persons",
        "pricePerPax": 2988
      },
      {
        "pax": "7 persons",
        "pricePerPax": 2888
      },
      {
        "pax": "8 persons",
        "pricePerPax": 2788
      },
      {
        "pax": "9 persons",
        "pricePerPax": 2688
      },
      {
        "pax": "10 persons",
        "pricePerPax": 2488
      },
      {
        "pax": "11 persons",
        "pricePerPax": 2388
      },
      {
        "pax": "12 persons",
        "pricePerPax": 2288
      }
    ],
    "pricingVariants": [
      {
        "id": "moalboal-oct-2026",
        // Gene - Dec, 25, 2026: remove GoPro from variant label
        // "label": "1 Day Moalboal + GoPro + Lechon Lunch (Oct 2026)",
        "label": "1 Day Moalboal + Lechon Lunch (Oct 2026)",
        "tiers": [
          {
            "pax": "1 person",
            "pricePerPax": 7288
          },
          {
            "pax": "2 persons",
            "pricePerPax": 4988
          },
          {
            "pax": "3 persons",
            "pricePerPax": 3988
          },
          {
            "pax": "4 persons",
            "pricePerPax": 3688
          },
          {
            "pax": "5 persons",
            "pricePerPax": 3288
          },
          {
            "pax": "6 persons",
            "pricePerPax": 2988
          },
          {
            "pax": "7 persons",
            "pricePerPax": 2888
          },
          {
            "pax": "8 persons",
            "pricePerPax": 2788
          },
          {
            "pax": "9 persons",
            "pricePerPax": 2688
          },
          {
            "pax": "10 persons",
            "pricePerPax": 2488
          },
          {
            "pax": "11 persons",
            "pricePerPax": 2388
          },
          {
            "pax": "12 persons",
            "pricePerPax": 2288
          }
        ]
      },
      {
        "id": "moalboal-mantayupan",
        "label": "Moalboal Turtles, Sardines & Mantayupan Falls",
        "tiers": [
          {
            "pax": "1 person",
            "pricePerPax": 7800
          },
          {
            "pax": "2 persons",
            "pricePerPax": 3900
          },
          {
            "pax": "3 persons",
            "pricePerPax": 3000
          },
          {
            "pax": "4 persons",
            "pricePerPax": 2200
          },
          {
            "pax": "5 persons",
            "pricePerPax": 2200
          },
          {
            "pax": "6 persons",
            "pricePerPax": 2200
          },
          {
            "pax": "7 persons",
            "pricePerPax": 2150
          },
          {
            "pax": "8 persons",
            "pricePerPax": 2050
          },
          {
            "pax": "9 persons",
            "pricePerPax": 1950
          },
          {
            "pax": "10 persons",
            "pricePerPax": 1850
          },
          {
            "pax": "11 persons",
            "pricePerPax": 1800
          },
          {
            "pax": "12 persons",
            "pricePerPax": 1780
          }
        ]
      },
      {
        "id": "moalboal-pescador",
        "label": "Moalboal with Pescador Island + Mantayupan Falls",
        "tiers": [
          {
            "pax": "1 person",
            "pricePerPax": 10000
          },
          {
            "pax": "2 persons",
            "pricePerPax": 5000
          },
          {
            "pax": "3 persons",
            "pricePerPax": 3650
          },
          {
            "pax": "4 persons",
            "pricePerPax": 3075
          },
          {
            "pax": "5 persons",
            "pricePerPax": 2610
          },
          {
            "pax": "6 persons",
            "pricePerPax": 2420
          },
          {
            "pax": "7 persons",
            "pricePerPax": 2230
          },
          {
            "pax": "8 persons",
            "pricePerPax": 2200
          },
          {
            "pax": "9 persons",
            "pricePerPax": 2100
          },
          {
            "pax": "10 persons",
            "pricePerPax": 1950
          },
          {
            "pax": "11 persons",
            "pricePerPax": 1900
          },
          {
            "pax": "12 persons",
            "pricePerPax": 1880
          }
        ]
      }
    ],
    // Gene - Dec, 25, 2026: hide GoPro and travel kit promo lines, list camera rental under exclusions
    // "rateNote": "Oct 2026 Moalboal option adds +PHP 180/pax monthly add-on and includes GoPro use and lechon lunch.",
    // Gene - Dec, 25, 2026: replace internal monthly add-on wording with plain guest note
    // "rateNote": "Oct 2026 Moalboal option adds +PHP 180/pax monthly add-on and includes lechon lunch.",
    "rateNote": "Reference 2026 rates. Oct 2026 Moalboal option includes lechon lunch. Final rate confirmed before deposit.",
    // Gene - Dec, 30, 2026: add live Moalboal child rate note, water gear inclusions, and optional stop exclusions
    "kidsPricing": [
      "Infants under 4: Free on land transport (boat/water safety rules confirmed at quote)",
      "Kids 4 to 10: 10% off on named Moalboal day packages (Mantayupan text notes published rate starts at age 5+; confirmed at quote)",
      "Adults 11 and above: Full rate"
    ],
    "addOnFees": [
      // Gene - Dec, 25, 2026: use consistent PHP 1,800-2,000 canyoneering add-on range across tours
      // "Optional (guest expense): Canyoneering (PHP 2,000/pax with food), Zipline (PHP 700/pax)"
      "Optional (guest expense): Canyoneering (PHP 1,800-2,000/pax with food, confirmed before trip), Zipline (PHP 700/pax)"
    ],
    "highlights": [
      "World-famous Moalboal sardine run and coastal sea turtle sanctuary",
      "Optional Pescador Island reef boat hopping",
      "Mantayupan Falls or Kawasan Falls viewpoint depending on option",
      // "Included lunch, bottled water, and GoPro use on Oct 2026 option"
      "Included lechon lunch and bottled water on Oct 2026 option"
    ],
    "inclusions": [
      "Private air-conditioned van for the full day",
      "Guiding fee and entrance fees",
      "Snorkel set, life vest, and local water guide (on Mantayupan & Pescador options)",
      // "Lunch (lechon on Oct 2026 option)",
      "Lunch (lechon on Oct 2026 option; local lunch on Mantayupan & Pescador options)",
      // "Daily bottled water and travel kit (Oct 2026 option)"
      "Daily bottled water (Oct 2026 option)"
    ],
    "exclusions": [
      // "Breakfast and optional canyoneering / zipline add-ons",
      "Breakfast (including Carcar breakfast stop) and optional canyoneering / zipline add-ons",
      "Optional Barili Milk Station stop (guest account)",
      "Underwater camera / GoPro rental",
      "Airfare and personal expenses"
    ],
    "itinerary": [
      {
        "time": "05:00 AM",
        "activity": "Hotel Pickup",
        "notes": "Drive south from Cebu City or Mactan."
      },
      {
        "time": "08:00 AM",
        "activity": "Moalboal Sardine Run & Turtles",
        "notes": "Snorkel along Panagsama and Talisay Point; optional Pescador boat."
      },
      {
        "time": "12:00 PM",
        "activity": "Lunch Stop",
        "notes": "Included lunch."
      },
      {
        "time": "01:30 PM",
        "activity": "Mantayupan Falls / Kawasan Viewpoint",
        "notes": "Stop varies by chosen option."
      },
      {
        "time": "03:30 PM",
        "activity": "Carcar Lechon Stop",
        "notes": "Optional quick pasalubong break on the way back."
      },
      {
        "time": "06:30 PM",
        "activity": "Hotel Drop-off",
        "notes": "Return to Metro Cebu."
      }
    ],
    "images": {
      "hero": "/images/tours/moalboal-snorkeling.jpg",
      "gallery": [
        "/images/tours/moalboal-snorkeling.jpg",
        "/images/tours/pescador-reef.jpg",
        "/images/tours/pescador-dive.jpg"
      ]
    },
    "featured": true
  },
  {
    "id": "bohol-countryside-tour",
    "slug": "bohol-countryside-tour",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "TP06",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP06",
    "code": "GTP06",
    "legacySlugs": [
      "bohol-tour-package-bohol-day-tour",
      "package-bohol-fullday",
      "tp-bohol"
    ],
    "title": "Bohol Countryside Day Tour from Cebu",
    "category": "bohol",
    "badge": "Best Seller",
    "tagline": "Cross by ferry to see the Chocolate Hills, Philippine tarsiers, Bilar Man-Made Forest, heritage churches, and optional Loboc River cruise lunch.",
    "duration": "14 Hours",
    "pickupLocation": "Cebu City, Mandaue, Mactan Hotels & Tagbilaran Seaport",
    "priceFrom": 3488,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 10388
      },
      {
        "pax": "2 persons",
        "pricePerPax": 6488
      },
      {
        "pax": "3 persons",
        "pricePerPax": 5288
      },
      {
        "pax": "4 persons",
        "pricePerPax": 4788
      },
      {
        "pax": "5 persons",
        "pricePerPax": 4388
      },
      {
        "pax": "6 persons",
        "pricePerPax": 4288
      },
      {
        "pax": "7 persons",
        "pricePerPax": 4188
      },
      {
        "pax": "8 persons",
        "pricePerPax": 4088
      },
      {
        "pax": "9 persons",
        "pricePerPax": 3888
      },
      {
        "pax": "10 persons",
        "pricePerPax": 3788
      },
      {
        "pax": "11 persons",
        "pricePerPax": 3588
      },
      {
        "pax": "12 persons",
        "pricePerPax": 3488
      }
    ],
    "pricingVariants": [
      {
        "id": "bohol-oct-2026",
        "label": "1 Day Bohol Countryside + Ferry (Oct 2026)",
        "tiers": [
          {
            "pax": "1 person",
            "pricePerPax": 10388
          },
          {
            "pax": "2 persons",
            "pricePerPax": 6488
          },
          {
            "pax": "3 persons",
            "pricePerPax": 5288
          },
          {
            "pax": "4 persons",
            "pricePerPax": 4788
          },
          {
            "pax": "5 persons",
            "pricePerPax": 4388
          },
          {
            "pax": "6 persons",
            "pricePerPax": 4288
          },
          {
            "pax": "7 persons",
            "pricePerPax": 4188
          },
          {
            "pax": "8 persons",
            "pricePerPax": 4088
          },
          {
            "pax": "9 persons",
            "pricePerPax": 3888
          },
          {
            "pax": "10 persons",
            "pricePerPax": 3788
          },
          {
            "pax": "11 persons",
            "pricePerPax": 3588
          },
          {
            "pax": "12 persons",
            "pricePerPax": 3488
          }
        ]
      },
      {
        "id": "bohol-loboc-fullday",
        "label": "Bohol Full Day with Loboc River Cruise Lunch",
        "tiers": [
          {
            "pax": "1 person",
            "pricePerPax": 11099
          },
          {
            "pax": "2 persons",
            "pricePerPax": 7499
          },
          {
            "pax": "3 persons",
            "pricePerPax": 6499
          },
          {
            "pax": "4 persons",
            "pricePerPax": 5799
          },
          {
            "pax": "5 persons",
            "pricePerPax": 5799
          },
          {
            "pax": "6 persons",
            "pricePerPax": 5599
          },
          {
            "pax": "7 persons",
            "pricePerPax": 5399
          },
          {
            "pax": "8 persons",
            "pricePerPax": 5299
          },
          {
            "pax": "9 persons",
            "pricePerPax": 5099
          },
          {
            "pax": "10 persons",
            "pricePerPax": 4899
          },
          {
            "pax": "11 persons",
            "pricePerPax": 4799
          },
          {
            "pax": "12 persons",
            "pricePerPax": 4699
          },
          {
            "pax": "13 persons",
            "pricePerPax": 4500
          }
        ]
      }
    ],
    // Gene - Dec, 25, 2026: replace internal monthly add-on wording with plain guest note
    // "rateNote": "Oct 2026 option includes round-trip ferry (food/Loboc optional; +PHP 180/pax monthly add-on). Full-day option includes Loboc River buffet lunch.",
    "rateNote": "Reference 2026 rates. Oct 2026 option includes round-trip ferry (food/Loboc optional). Full-day option includes Loboc River buffet lunch. Final rate confirmed before deposit.",
    // Gene - Dec, 30, 2026: add live Bohol child rate policy and exact adventure add-on fees
    "kidsPricing": [
      "Infants under 4: Free on land transport (ferry seat terms confirmed at quote)",
      "Kids 4 to 10: 10% off on named Bohol full-day packages",
      "Adults 11 and above: Full rate"
    ],
    "addOnFees": [
      "Port terminal fees (PHP 25/pax in Cebu; PHP 30/pax in Bohol)",
      // "Optional ATV Ride (PHP 700-1,500/pax), Loboc River Cruise (PHP 1,200/pax on Oct 2026 option), Zipline/Cable Car (PHP 400-500)"
      "Optional ATV Ride (PHP 700 for 30 min / PHP 1,500 extended), Loboc River Cruise (PHP 1,200/pax on Oct 2026 option), Zipline (PHP 500), Cable Car or Cable Biking (PHP 400), Combo (PHP 500), Bilar Man-Made Forest environmental fee"
    ],
    "videos": [
      {
        "title": "Bohol Day Tour",
        "url": "https://www.youtube.com/watch?v=t6JtkErvREg"
      },
      {
        "title": "Chocolate Hills",
        "url": "https://www.youtube.com/watch?v=mM_aYhGllCY"
      }
    ],
    "highlights": [
      "Iconic Chocolate Hills viewing deck in Carmen, Bohol",
      "Philippine tarsier conservation area and Bilar Man-Made Forest",
      "Blood Compact Shrine, Baclayon Church, and Butterfly Garden",
      "Round-trip Cebu-Bohol ferry tickets and Tagbilaran pier transfers"
    ],
    "inclusions": [
      "Private air-conditioned transportation in Cebu and Bohol",
      "Round-trip ferry fare (tourist class)",
      "Hotel and Tagbilaran seaport pickup and drop-off",
      "Driver-guide, entrance fees, and daily bottled water",
      "Loboc River floating restaurant lunch (on Full Day Loboc option)"
    ],
    "exclusions": [
      "Breakfast and port terminal fees",
      "Optional ATV, zipline, cable car, and DOT licensed guide surcharge",
      "Loboc River cruise lunch when selecting the Oct 2026 ferry-only option"
    ],
    "itinerary": [
      {
        "time": "04:00 AM",
        "activity": "Hotel Pickup",
        "notes": "Mactan/Mandaue around 4:00 AM; Cebu City around 5:00-5:30 AM."
      },
      {
        "time": "06:00 AM",
        "activity": "Ferry to Tagbilaran",
        "notes": "2-hour sea crossing; arrive around 8:00 AM."
      },
      {
        "time": "08:30 AM",
        "activity": "Chocolate Hills & Adventure Park",
        "notes": "Viewing deck plus optional ATV, zipline, or cable car."
      },
      {
        "time": "10:30 AM",
        "activity": "Tarsier Area & Man-Made Forest",
        "notes": "Quiet conservation visit and mahogany forest stop."
      },
      {
        "time": "12:00 PM",
        "activity": "Loboc River Cruise Lunch",
        "notes": "Included on the Full Day Loboc option or optional on Oct 2026 option."
      },
      {
        "time": "02:30 PM",
        "activity": "Heritage Stops",
        "notes": "Blood Compact Shrine, Baclayon Church, and Butterfly Garden."
      },
      {
        "time": "05:30 PM",
        "activity": "Return Ferry & Hotel Drop-off",
        "notes": "Evening arrival back in Cebu."
      }
    ],
    "images": {
      "hero": "/images/tours/chocolate-hills.jpg",
      "gallery": [
        "/images/tours/chocolate-hills.jpg",
        "/images/tours/tarsier.jpg",
        "/images/tours/loboc-river.jpg",
        "/images/tours/man-made-forest.jpg"
      ]
    },
    "featured": true
  },
  {
    "id": "cebu-mactan-twin-city-tour",
    "slug": "cebu-mactan-twin-city-tour",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "TP08",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP08",
    "code": "GTP08",
    "legacySlugs": [
      "cebu-tour-package-cebu-mactan-twin-city-tour",
      "package-cebu-city-mountain-tour",
      "package-cebu-city-sirao-temple-tour"
    ],
    "title": "Cebu & Mactan Twin City, Sirao & Mountain Tour",
    "category": "cebu",
    "badge": "Popular",
    "tagline": "Explore Cebu City's heritage landmarks alongside Sirao Flower Garden, Temple of Leah, and Taoist Temple.",
    "duration": "8 - 10 Hours",
    // Gene - Dec, 30, 2026: include CEB airport and seaport pickup from live city tour pages
    // "pickupLocation": "Cebu City, Mandaue, or Lapu-Lapu / Mactan Hotels",
    "pickupLocation": "Cebu City, Mandaue, Lapu-Lapu / Mactan Hotels, Airport, or Seaport",
    "priceFrom": 1000,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 6000
      },
      {
        "pax": "2 persons",
        "pricePerPax": 2600
      },
      {
        "pax": "3 persons",
        "pricePerPax": 1950
      },
      {
        "pax": "4 persons",
        "pricePerPax": 1700
      },
      {
        "pax": "5 persons",
        "pricePerPax": 1560
      },
      {
        "pax": "6 persons",
        "pricePerPax": 1400
      },
      {
        "pax": "7 persons",
        "pricePerPax": 1300
      },
      {
        "pax": "8 persons",
        "pricePerPax": 1200
      },
      {
        "pax": "9 persons",
        "pricePerPax": 1100
      },
      {
        "pax": "10 persons",
        "pricePerPax": 1050
      },
      {
        "pax": "11 persons",
        "pricePerPax": 1050
      },
      {
        "pax": "12 persons",
        "pricePerPax": 1000
      }
    ],
    "pricingVariants": [
      {
        "id": "cebu-sirao-2026",
        "label": "Sirao, Temple of Leah & Cebu City Heritage",
        "tiers": [
          {
            "pax": "1 person",
            "pricePerPax": 6000
          },
          {
            "pax": "2 persons",
            "pricePerPax": 2600
          },
          {
            "pax": "3 persons",
            "pricePerPax": 1950
          },
          {
            "pax": "4 persons",
            "pricePerPax": 1700
          },
          {
            "pax": "5 persons",
            "pricePerPax": 1560
          },
          {
            "pax": "6 persons",
            "pricePerPax": 1400
          },
          {
            "pax": "7 persons",
            "pricePerPax": 1300
          },
          {
            "pax": "8 persons",
            "pricePerPax": 1200
          },
          {
            "pax": "9 persons",
            "pricePerPax": 1100
          },
          {
            "pax": "10 persons",
            "pricePerPax": 1050
          },
          {
            "pax": "11 persons",
            "pricePerPax": 1050
          },
          {
            "pax": "12 persons",
            "pricePerPax": 1000
          }
        ]
      },
      {
        "id": "cebu-mountain-2026",
        "label": "Cebu City & Mountain Tour (2026)",
        "tiers": [
          {
            "pax": "1 person",
            "pricePerPax": 6288
          },
          {
            "pax": "2 persons",
            "pricePerPax": 3788
          },
          {
            "pax": "3 persons",
            "pricePerPax": 2988
          },
          {
            "pax": "4 persons",
            "pricePerPax": 2488
          },
          {
            "pax": "5 persons",
            "pricePerPax": 2200
          },
          {
            "pax": "6 persons",
            "pricePerPax": 1988
          },
          {
            "pax": "7 persons",
            "pricePerPax": 1788
          },
          {
            "pax": "8 persons",
            "pricePerPax": 1688
          },
          {
            "pax": "9 persons",
            "pricePerPax": 1588
          },
          {
            "pax": "10 persons",
            // Gene - Dec, 25, 2026: fix 1-peso typo on 10-pax rate to match 9-pax tier
            // "pricePerPax": 1587
            "pricePerPax": 1588
          },
          {
            "pax": "11 persons",
            "pricePerPax": 1488
          },
          {
            "pax": "12 persons",
            "pricePerPax": 1488
          },
          {
            "pax": "13 persons",
            "pricePerPax": 1488
          },
          {
            "pax": "14 persons",
            "pricePerPax": 1488
          }
        ]
      }
    ],
    "rateNote": "Current 2026 live rates. Extra vehicle hours beyond the tour window are charged per hour.",
    // Gene - Dec, 30, 2026: add live child pricing, PHP 300/hr overtime, and option differences
    "kidsPricing": [
      "Infants under 4: Free",
      "Kids 4 to 10: 10% off on named day packages",
      "Adults 11 and above: Full rate"
    ],
    "overtimeNote": "Private vehicle covers 8 to 10 hours (flexible start 6:00 AM - 11:00 AM). Extra hours are PHP 300/hour per vehicle.",
    "addOnFees": [
      "Optional La Vie House of Wine (guest account)",
      "10,000 Roses, CCLEX, Shamrock Pasalubong, and Tabuan Market included on Cebu City & Mountain Tour option (10,000 Roses optional on Sirao Heritage option)"
    ],
    "highlights": [
      "Sirao Flower Garden and Temple of Leah in the Busay highlands",
      "Taoist Temple, Magellan's Cross, and Basilica del Sto. Nino",
      "Fort San Pedro, Cebu Heritage Monument, and Mactan Shrine",
      "Flexible pickup time with private air-conditioned vehicle"
    ],
    "inclusions": [
      "Private air-conditioned transportation with hotel pickup",
      "Driver-guide, parking, and fuel",
      "Listed city and mountain venue entrance fees"
    ],
    "exclusions": [
      "Meals and personal drinks",
      "Optional wine house and shopping expenses"
    ],
    "itinerary": [
      {
        "time": "08:30 AM",
        "activity": "Hotel Pickup",
        "notes": "Flexible morning start from Cebu City or Mactan."
      },
      {
        "time": "09:30 AM",
        "activity": "Sirao Flower Garden & Temple of Leah",
        "notes": "Mountain gardens and city skyline overlooks."
      },
      {
        "time": "11:50 AM",
        "activity": "La Vie & Lunch Break",
        "notes": "Guest account stop for wine/snacks or local lunch."
      },
      {
        "time": "01:30 PM",
        "activity": "Taoist Temple",
        "notes": "Hilltop temple views."
      },
      {
        "time": "02:30 PM",
        "activity": "Heritage Core",
        "notes": "Magellan's Cross, Sto. Nino Church, Fort San Pedro, Heritage Monument."
      },
      {
        "time": "04:30 PM",
        "activity": "Drop-off",
        "notes": "Back at hotel or airport."
      }
    ],
    "images": {
      // Gene - Dec, 25, 2026: replace watermarked cebu-twin-city hero with clean Fort San Pedro shot
      // "hero": "/images/tours/cebu-twin-city.jpg",
      "hero": "/images/tours/fort-san-pedro-2026.jpg",
      "gallery": [
        // "/images/tours/cebu-twin-city.jpg",
        // Gene - Dec, 25, 2026: use higher-res Fort San Pedro photo
        // "/images/tours/fort-san-pedro.jpg",
        "/images/tours/fort-san-pedro-2026.jpg",
        "/images/tours/cebu-sirao.webp",
        "/images/tours/heritage-monument.jpg",
        "/images/tours/mactan-shrine.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "cebu-safari-adventure-park",
    "slug": "cebu-safari-adventure-park",
    // Gene - Dec, 24, 2026: add standardized GENE-TP package code
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP12",
    "code": "GTP12",
    "legacySlugs": [
      "package-cebu-safari-adventure-park"
    ],
    "title": "Cebu Safari & Adventure Park Day Tour",
    "category": "cebu",
    "badge": "Popular",
    "tagline": "Visit the animal exhibits, African savanna, white lions, bird show, and botanical gardens in Carmen, north Cebu.",
    "duration": "8 Hours",
    // Gene - Dec, 30, 2026: include CEB airport and seaport pickup from live Cebu Safari page
    // "pickupLocation": "Cebu City or Mactan Hotels",
    "pickupLocation": "Cebu City or Mactan Hotels, Airport, or Seaport",
    "priceFrom": 1990,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 6900
      },
      {
        "pax": "2 persons",
        "pricePerPax": 3450
      },
      {
        "pax": "3 persons",
        "pricePerPax": 2850
      },
      {
        "pax": "4 persons",
        "pricePerPax": 2650
      },
      {
        "pax": "5 persons",
        "pricePerPax": 2550
      },
      {
        "pax": "6 persons",
        "pricePerPax": 2470
      },
      {
        "pax": "7 persons",
        "pricePerPax": 2380
      },
      {
        "pax": "8 persons",
        "pricePerPax": 2300
      },
      {
        "pax": "9 persons",
        "pricePerPax": 2150
      },
      {
        "pax": "10 persons",
        "pricePerPax": 2100
      },
      {
        "pax": "11 persons",
        "pricePerPax": 2070
      },
      {
        "pax": "12 persons",
        "pricePerPax": 2040
      },
      {
        "pax": "13 persons",
        "pricePerPax": 2020
      },
      {
        "pax": "14 persons",
        "pricePerPax": 1990
      }
    ],
    "rateNote": "Park is closed Monday and Tuesday. Weekends and holidays add PHP 200/guest.",
    // Gene - Dec, 30, 2026: add live child pricing note and complete driver/parking inclusions
    "kidsPricing": [
      "Infants under 4: Free on transport (park height/age entry rules confirmed at quote)",
      "Kids 4 to 10: 10% off on named day packages",
      "Adults 11 and above: Full rate"
    ],
    "overtimeNote": "Private van covers about 8 hours. Time after 6:00 PM is PHP 350/hour for the vehicle.",
    "addOnFees": [
      "Weekends and holidays: +PHP 200 per guest",
      "Van overtime after 6:00 PM: PHP 350/hour (per vehicle)"
    ],
    "highlights": [
      "Full park admission covering animal exhibits and botanical gardens",
      "African savanna ride, white lion area, and live bird show",
      "Private van transfer roughly 1 hour north to Carmen",
      "Family-friendly pace returning around 5:00 PM"
    ],
    "inclusions": [
      "Private air-conditioned van (~8 hours)",
      "Driver-guide, parking, and Cebu Safari park entry ticket",
      // "Cebu Safari park entry ticket",
      "Pickup and drop-off from Cebu City or Mactan (hotel, airport, or seaport)"
      // "Pickup and drop-off from Cebu City or Mactan"
    ],
    "exclusions": [
      "Meals, snacks, and optional park rides",
      "Weekend/holiday surcharge (+PHP 200/guest)"
    ],
    "itinerary": [
      {
        "time": "08:30 AM",
        "activity": "Hotel Pickup",
        "notes": "Drive north to Carmen (~1 hour)."
      },
      {
        "time": "09:30 AM",
        "activity": "Cebu Safari & Adventure Park",
        "notes": "African savanna, white lion enclosure, gardens, and bird show."
      },
      {
        "time": "12:30 PM",
        "activity": "Lunch Break",
        "notes": "Inside the park (own expense)."
      },
      {
        "time": "03:30 PM",
        "activity": "Return Drive",
        "notes": "Head back to Cebu City or Mactan."
      },
      {
        "time": "05:00 PM",
        "activity": "Hotel Drop-off",
        "notes": "Estimated return."
      }
    ],
    "images": {
      "hero": "/images/tours/cebu-safari.webp",
      "gallery": [
        "/images/tours/cebu-safari.webp",
        // Gene - Dec, 25, 2026: swap generic hero photo for two North/City Cebu shots
        // "/images/hero/cebu-hero.jpg"
        "/images/tours/cebu-sirao.webp",
        // Gene - Dec, 25, 2026: swap watermarked cebu-twin-city shot for Fort San Pedro photo
        // "/images/tours/cebu-twin-city.jpg"
        "/images/tours/fort-san-pedro-2026.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "3-day-bohol-countryside-island-hopping",
    "slug": "3-day-bohol-countryside-island-hopping",
    // Gene - Dec, 24, 2026: add standardized GENE-TP package code
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP13",
    "code": "GTP13",
    "legacySlugs": [
      "package-3-day-bohol-tour-countryside-island-hopping"
    ],
    "title": "3-Day Bohol Countryside & Island Hopping",
    "category": "bohol",
    "badge": "Relaxing",
    "tagline": "Three unhurried days in Bohol covering the Chocolate Hills, tarsiers, Loboc River, and island hopping across Panglao waters.",
    "duration": "3 Days",
    // Gene - Dec, 30, 2026: sync full Panglao/Tagbilaran pickup, inclusions, exclusions, and itinerary from live 3-day Bohol page
    // "pickupLocation": "Tagbilaran Seaport or Panglao Hotels",
    "pickupLocation": "Panglao Airport (TAG), Tagbilaran Seaport, or Panglao / Tagbilaran City Hotels",
    "priceFrom": 3850,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 12799
      },
      {
        "pax": "2 persons",
        "pricePerPax": 6280
      },
      {
        "pax": "3 persons",
        "pricePerPax": 5400
      },
      {
        "pax": "4 persons",
        "pricePerPax": 4820
      },
      {
        "pax": "5 persons",
        "pricePerPax": 4530
      },
      {
        "pax": "6 persons",
        "pricePerPax": 4300
      },
      {
        "pax": "7 persons",
        "pricePerPax": 4170
      },
      {
        "pax": "8 persons",
        "pricePerPax": 4000
      },
      {
        "pax": "9 persons",
        "pricePerPax": 3950
      },
      {
        "pax": "10 persons",
        "pricePerPax": 3850
      },
      {
        "pax": "11 persons",
        "pricePerPax": 3850
      },
      {
        "pax": "12 persons",
        "pricePerPax": 3850
      }
    ],
    "rateNote": "Current 2026 rates for 1 to 12 guests. Rates can change by season; office confirms before payment.",
    // Gene - Dec, 30, 2026: sync child rates, Loboc lunch, Balicasag boat/gear, and hotel/meal exclusions from live 3-day Bohol page
    "kidsPricing": [
      "Infants under 4: Free on land transport (boat and venue terms confirmed at quote)",
      "Kids 4 to 10: 10% off on named Bohol packages",
      "Adults 11 and above: Full rate"
    ],
    "highlights": [
      "Complete Bohol countryside route with Chocolate Hills, tarsiers, and Ship House photo stop",
      "Loboc River Cruise buffet lunch and heritage churches (Baclayon Church & Blood Compact Shrine)",
      "Balicasag Island hopping & dolphin watching from Alona Beach with sea turtle and fish sanctuary snorkeling",
      "Private air-conditioned transportation for 3 days with Panglao Airport (TAG) or Tagbilaran Port transfers"
      // "Complete Bohol countryside route with Chocolate Hills and tarsiers",
      // "Loboc River cruise scenery and heritage churches",
      // "Island hopping boat day with dolphin watching (weather permitting)",
      // "Private air-conditioned transportation for 3 days"
    ],
    "inclusions": [
      "Private air-conditioned transportation for 3 days",
      "Round-trip Panglao Airport (TAG) or Tagbilaran Seaport transfers and hotel pickup/drop-off",
      "Driver-guide, entrance, parking, and environmental fees",
      "Loboc River Cruise buffet lunch (Countryside day)",
      "Motorized boat and snorkeling gear for dolphin watching and Balicasag Island hopping"
      // "Driver-guide and listed countryside/island transfers"
    ],
    "exclusions": [
      "Hotel accommodation, airfare, and ferry tickets",
      "Breakfast, lunch during Balicasag Island hopping, and optional Chocolate Hills ATV adventure",
      "Extra pickup fee outside designated Panglao / Alona Beach / Tagbilaran City area",
      "Reef-safe sunscreen and personal expenses"
      // "Airfare, personal meals, and optional adventure rides",
      // "Reef-safe sunscreen and personal snorkel gear if preferred"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "activity": "Bohol Countryside Tour & Loboc Lunch",
        // "activity": "Arrival & Panglao Leisure",
        // "notes": "Transfer from Tagbilaran port/airport and settle in."
        "notes": "8:30 AM pickup from Panglao/Tagbilaran for Chocolate Hills, Ship House outside view, tarsiers, Bilar Mahogany Forest, Loboc River Cruise buffet lunch, Baclayon Church, Blood Compact Shrine, and souvenir stop."
      },
      {
        "time": "Day 2",
        "activity": "Dolphin Watching & Balicasag Island Hopping",
        // "activity": "Bohol Countryside Tour",
        // "notes": "Chocolate Hills, tarsiers, Bilar Forest, Loboc River, and churches."
        "notes": "Early boat departure from Alona Beach for dolphin watching (weather permitting) plus Balicasag Island sea turtle and fish sanctuary snorkeling."
      },
      {
        "time": "Day 3",
        "activity": "Panglao Leisure & Departure Transfer",
        // "activity": "Island Hopping & Departure",
        // "notes": "Morning snorkeling and dolphin spotting before return transfer."
        "notes": "Free morning at your resort followed by private transfer to Panglao Airport (TAG) or Tagbilaran Seaport (day order flexible to flight/ferry times)."
      }
    ],
    "images": {
      "hero": "/images/tours/bohol-3day.jpg",
      "gallery": [
        "/images/tours/bohol-3day.jpg",
        "/images/tours/chocolate-hills.jpg",
        "/images/tours/loboc-river.jpg",
        "/images/tours/tarsier.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "2d1n-cebu-city-moalboal",
    "slug": "2d1n-cebu-city-moalboal",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "2D1N",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP14",
    "code": "GTP14",
    "legacySlugs": [
      "tp-city-moalboal"
    ],
    "title": "2D1N Cebu City & Moalboal Private Tour",
    "category": "combo",
    "tagline": "Day 1 in Cebu City with lechon lunch, 1 hotel night included, then Day 2 south to Moalboal and Kawasan area.",
    "duration": "2 Days / 1 Night",
    "pickupLocation": "Cebu City, Mandaue, or Mactan Hotels & Airport",
    "priceFrom": 5077,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 16777
      },
      {
        "pax": "2 persons",
        "pricePerPax": 9888
      },
      {
        "pax": "3 persons",
        "pricePerPax": 7998
      },
      {
        "pax": "4 persons",
        "pricePerPax": 7388
      },
      {
        "pax": "5 persons",
        "pricePerPax": 6877
      },
      {
        "pax": "6 persons",
        "pricePerPax": 6677
      },
      {
        "pax": "7 persons",
        "pricePerPax": 6477
      },
      {
        "pax": "8 persons",
        "pricePerPax": 6077
      },
      {
        "pax": "9 persons",
        "pricePerPax": 5977
      },
      {
        "pax": "10 persons",
        "pricePerPax": 5677
      },
      {
        "pax": "11 persons",
        "pricePerPax": 5277
      },
      {
        "pax": "12 persons",
        "pricePerPax": 5077
      }
    ],
    // Gene - Dec, 25, 2026: hide GoPro, towel, and travel kit promo lines
    // "rateNote": "Oct 2026 rates (monthly add-on +PHP 550/pax). Includes 1 hotel night, GoPro, towel, and city lechon lunch.",
    // Gene - Dec, 25, 2026: replace internal monthly add-on wording with plain guest note
    // "rateNote": "Oct 2026 rates (monthly add-on +PHP 550/pax). Includes 1 hotel night and city lechon lunch.",
    "rateNote": "Reference 2026 rates. Includes 1 hotel night and city lechon lunch. Final rate confirmed before deposit.",
    "addOnFees": [
      "Optional (guest expense): La Vie Parisienne (PHP 100/pax), Ancestral House (PHP 100/pax), Buwakan ni Alejandra (PHP 380/pax)"
    ],
    "highlights": [
      "Cebu City landmarks: Temple of Leah, Sirao, and heritage stops",
      "1 night hotel accommodation included",
      "Moalboal coast and Kawasan Falls area",
      // "Use of GoPro, complimentary towel, bottled water, and travel kit"
      "Daily bottled water and private van pickup throughout"
    ],
    "inclusions": [
      "Private transportation, guiding fee, and entrance fees",
      "Hotel accommodation (1 night)",
      "Lunch (lechon during city tour)",
      // "Use of GoPro, complimentary towel, daily bottled water, and travel kit"
      "Daily bottled water"
    ],
    "exclusions": [
      // "Breakfast in Cebu, optional activities, and airfare"
      "Breakfast in Cebu, underwater camera / GoPro rental, optional activities, and airfare"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "activity": "Cebu City Tour & Lunch",
        "notes": "Temple of Leah, Sirao, heritage core, lechon lunch, and hotel check-in."
      },
      {
        "time": "Day 2",
        "activity": "Moalboal & Kawasan Area",
        "notes": "South Cebu coast and waterfall scenery before return drop-off."
      }
    ],
    "images": {
      "hero": "/images/tours/cebu-sirao.webp",
      "gallery": [
        "/images/tours/cebu-sirao.webp",
        "/images/tours/moalboal-snorkeling.jpg",
        "/images/tours/kawasan-falls.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "2d1n-cebu-city-oslob",
    "slug": "2d1n-cebu-city-oslob",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "2D1N",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP15",
    "code": "GTP15",
    "legacySlugs": [
      "tp-city-oslob"
    ],
    "title": "2D1N Cebu City & Oslob Private Tour",
    "category": "combo",
    // Gene - Dec, 25, 2026: hide GoPro and towel promo mention
    // "tagline": "Cebu City tour plus Oslob and Sumilon Island, with 1 hotel night, lunches both days, GoPro, and towel included.",
    "tagline": "Cebu City tour plus Oslob and Sumilon Island, with 1 hotel night and lunches on both days included.",
    "duration": "2 Days / 1 Night",
    "pickupLocation": "Cebu City, Mandaue, or Mactan Hotels & Airport",
    "priceFrom": 4888,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 16999
      },
      {
        "pax": "2 persons",
        "pricePerPax": 10388
      },
      {
        "pax": "3 persons",
        "pricePerPax": 8188
      },
      {
        "pax": "4 persons",
        "pricePerPax": 7288
      },
      {
        "pax": "5 persons",
        "pricePerPax": 6788
      },
      {
        "pax": "6 persons",
        "pricePerPax": 6288
      },
      {
        "pax": "7 persons",
        "pricePerPax": 5988
      },
      {
        "pax": "8 persons",
        "pricePerPax": 5788
      },
      {
        "pax": "9 persons",
        "pricePerPax": 5588
      },
      {
        "pax": "10 persons",
        "pricePerPax": 5388
      },
      {
        "pax": "11 persons",
        "pricePerPax": 5088
      },
      {
        "pax": "12 persons",
        "pricePerPax": 4888
      }
    ],
    // Gene - Dec, 25, 2026: replace internal monthly add-on wording with plain guest note
    // "rateNote": "Oct 2026 rates (monthly add-on +PHP 550/pax). Whale shark fees optional on site.",
    "rateNote": "Reference 2026 rates. Whale shark fees optional on site. Final rate confirmed before deposit.",
    "addOnFees": [
      "Optional (guest expense): La Vie Parisienne (PHP 100/pax), Ancestral House (PHP 100/pax), Buwakan ni Alejandra (PHP 380/pax), Whale shark (PHP 500 local / PHP 1,000 foreigner)"
    ],
    "highlights": [
      "Cebu City landmarks and lechon lunch",
      "Oslob coastline, Sumilon area, and optional whale sharks",
      // Gene - Dec, 25, 2026: hide GoPro, towel, and travel kit perks and trim promo wording
      // "1 hotel night and free lunch on Days 1 and 2",
      "1 hotel night and lunch on Days 1 and 2",
      // "GoPro use, complimentary towel, bottled water, and travel kit"
      "Daily bottled water and private van pickup throughout"
    ],
    "inclusions": [
      "Private transportation, guiding fee, and entrance fees",
      "Hotel accommodation (1 night)",
      // "Free lunch Day 1 & Day 2",
      "Lunch (Day 1 & Day 2)",
      // "Use of GoPro, complimentary towel, daily bottled water, and travel kit"
      "Daily bottled water"
    ],
    "exclusions": [
      // "Breakfast in Cebu, optional whale shark fee, optional stops, and airfare"
      "Breakfast in Cebu, optional whale shark fee, underwater camera / GoPro rental, optional stops, and airfare"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "activity": "Cebu City Tour & Lunch",
        "notes": "City landmarks, lechon lunch, and overnight hotel check-in."
      },
      {
        "time": "Day 2",
        "activity": "Oslob & Lunch",
        "notes": "Sumilon sandbar, optional whale sharks, lunch, and drop-off."
      }
    ],
    "images": {
      "hero": "/images/tours/whale-shark-3.jpg",
      "gallery": [
        "/images/tours/whale-shark-3.jpg",
        "/images/tours/sumilon-sandbar.jpg",
        // Gene - Dec, 25, 2026: swap watermarked cebu-twin-city shot for Fort San Pedro photo
        // "/images/tours/cebu-twin-city.jpg"
        "/images/tours/fort-san-pedro-2026.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "2d1n-cebu-city-bohol",
    "slug": "2d1n-cebu-city-bohol",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "2D1N",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP16",
    "code": "GTP16",
    "legacySlugs": [
      "tp-city-bohol"
    ],
    "title": "2D1N Cebu City & Bohol Countryside Tour",
    "category": "combo",
    // Gene - Dec, 25, 2026: hide souvenir T-shirt promo mention
    // "tagline": "Combine Cebu City landmarks with the Bohol countryside and Chocolate Hills, including 1 hotel night, ferry fare, and souvenir T-shirt.",
    "tagline": "Combine Cebu City landmarks with the Bohol countryside and Chocolate Hills, including 1 hotel night and round-trip ferry fare.",
    "duration": "2 Days / 1 Night",
    "pickupLocation": "Cebu City, Mandaue, or Mactan Hotels & Airport",
    "priceFrom": 6099,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 17999
      },
      {
        "pax": "2 persons",
        "pricePerPax": 10999
      },
      {
        "pax": "3 persons",
        "pricePerPax": 8888
      },
      {
        "pax": "4 persons",
        "pricePerPax": 8388
      },
      {
        "pax": "5 persons",
        "pricePerPax": 7599
      },
      {
        "pax": "6 persons",
        "pricePerPax": 7499
      },
      {
        "pax": "7 persons",
        "pricePerPax": 6999
      },
      {
        "pax": "8 persons",
        "pricePerPax": 6799
      },
      {
        "pax": "9 persons",
        "pricePerPax": 6499
      },
      {
        "pax": "10 persons",
        "pricePerPax": 6299
      },
      {
        "pax": "11 persons",
        "pricePerPax": 6199
      },
      {
        "pax": "12 persons",
        "pricePerPax": 6099
      }
    ],
    // Gene - Dec, 25, 2026: replace internal monthly add-on wording with plain guest note
    // "rateNote": "Oct 2026 rates (monthly add-on +PHP 550/pax). Ferry fare and 1 hotel night included.",
    "rateNote": "Reference 2026 rates. Ferry fare and 1 hotel night included. Final rate confirmed before deposit.",
    "addOnFees": [
      "Optional (guest expense): La Vie Parisienne (PHP 100), Ancestral House (PHP 100), Buwakan ni Alejandra (PHP 380), Lechon Lunch, ATV Ride (PHP 1,500), Loboc Cruiser (PHP 1,200)"
    ],
    "highlights": [
      "Cebu City landmarks and mountain stops",
      "1 hotel night plus round-trip Cebu-Bohol ferry fare",
      "Chocolate Hills and Bohol countryside route",
      // Gene - Dec, 25, 2026: hide souvenir T-shirt and travel kit perks
      // "Souvenir T-shirt, daily bottled water, and travel kit"
      "Daily bottled water and private transfers on both islands"
    ],
    "inclusions": [
      "Private transportation, guiding fee, and entrance fees",
      "Hotel accommodation (1 night) and round-trip ferry fare",
      // "Souvenir T-shirt, daily bottled water, and travel kit"
      "Daily bottled water"
    ],
    "exclusions": [
      "Meals, breakfast in Cebu, optional activities, and airfare"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "activity": "Cebu City Tour",
        "notes": "Heritage and highland spots, then overnight hotel."
      },
      {
        "time": "Day 2",
        "activity": "Ferry & Bohol Countryside",
        "notes": "Chocolate Hills, countryside tour, return ferry, and drop-off."
      }
    ],
    "images": {
      "hero": "/images/tours/chocolate-hills.jpg",
      "gallery": [
        "/images/tours/chocolate-hills.jpg",
        // Gene - Dec, 25, 2026: swap watermarked cebu-twin-city shot for Fort San Pedro photo
        // "/images/tours/cebu-twin-city.jpg",
        "/images/tours/fort-san-pedro-2026.jpg",
        "/images/tours/tarsier.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "2d1n-moalboal-oslob",
    "slug": "2d1n-moalboal-oslob",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "2D1N",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP17",
    "code": "GTP17",
    "legacySlugs": [
      "package-south-cebu-2-day-package",
      "tp-moalboal-oslob"
    ],
    "title": "2D1N Moalboal & Oslob South Cebu Tour",
    "category": "combo",
    "badge": "Adventure",
    "tagline": "Twin South Cebu highlights: Moalboal sardine run and turtles, then Oslob whale sharks, Tumalog Falls, and Simala.",
    "duration": "2 Days / 1 Night",
    "pickupLocation": "Cebu City, Mandaue, or Mactan Hotels & Airport",
    // Gene - Dec, 24, 2026: default to latest Oct 2026 2D1N Moalboal - Oslob rates
    // "priceFrom": 4600,
    // Gene - Dec, 25, 2026: match 12-pax minimum rate after fixing the 10-pax dip (5680 -> 5980)
    // "priceFrom": 5680,
    "priceFrom": 5833,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 16650
      },
      {
        "pax": "2 persons",
        "pricePerPax": 10250
      },
      {
        "pax": "3 persons",
        "pricePerPax": 8166
      },
      {
        "pax": "4 persons",
        "pricePerPax": 7525
      },
      {
        "pax": "5 persons",
        "pricePerPax": 6820
      },
      {
        "pax": "6 persons",
        "pricePerPax": 6716
      },
      {
        "pax": "7 persons",
        "pricePerPax": 6328
      },
      {
        "pax": "8 persons",
        "pricePerPax": 6182
      },
      {
        "pax": "9 persons",
        "pricePerPax": 6144
      },
      {
        "pax": "10 persons",
        // Gene - Dec, 25, 2026: fix 10-pax typo so it stays above 11-pax (5936) and 12-pax (5833)
        // "pricePerPax": 5680
        "pricePerPax": 5980
      },
      {
        "pax": "11 persons",
        "pricePerPax": 5936
      },
      {
        "pax": "12 persons",
        "pricePerPax": 5833
      }
    ],
    "pricingVariants": [
      {
        "id": "moalboal-oslob-oct-2026",
        // Gene - Dec, 25, 2026: remove GoPro from variant label
        // "label": "2D1N Moalboal - Oslob (1 Hotel Night & GoPro, Oct 2026)",
        "label": "2D1N Moalboal - Oslob (1 Hotel Night, Oct 2026)",
        "tiers": [
          {
            "pax": "1 person",
            "pricePerPax": 16650
          },
          {
            "pax": "2 persons",
            "pricePerPax": 10250
          },
          {
            "pax": "3 persons",
            "pricePerPax": 8166
          },
          {
            "pax": "4 persons",
            "pricePerPax": 7525
          },
          {
            "pax": "5 persons",
            "pricePerPax": 6820
          },
          {
            "pax": "6 persons",
            "pricePerPax": 6716
          },
          {
            "pax": "7 persons",
            "pricePerPax": 6328
          },
          {
            "pax": "8 persons",
            "pricePerPax": 6182
          },
          {
            "pax": "9 persons",
            "pricePerPax": 6144
          },
          {
            "pax": "10 persons",
            // Gene - Dec, 25, 2026: fix 10-pax typo to match default tiers (5980)
            // "pricePerPax": 5680
            "pricePerPax": 5980
          },
          {
            "pax": "11 persons",
            "pricePerPax": 5936
          },
          {
            "pax": "12 persons",
            "pricePerPax": 5833
          }
        ]
      },
      {
        "id": "south-cebu-2day",
        "label": "2-Day South Cebu Tour (Lunch Both Days, Own Room)",
        "tiers": [
          {
            "pax": "1 person",
            "pricePerPax": 16000
          },
          {
            "pax": "2 persons",
            "pricePerPax": 8700
          },
          {
            "pax": "3 persons",
            "pricePerPax": 6950
          },
          {
            "pax": "4 persons",
            "pricePerPax": 5800
          },
          {
            "pax": "5 persons",
            "pricePerPax": 5840
          },
          {
            "pax": "6 persons",
            "pricePerPax": 5550
          },
          {
            "pax": "7 persons",
            "pricePerPax": 5350
          },
          {
            "pax": "8 persons",
            "pricePerPax": 5150
          },
          {
            "pax": "9 persons",
            "pricePerPax": 4950
          },
          {
            "pax": "10 persons",
            "pricePerPax": 4770
          },
          {
            "pax": "11 persons",
            "pricePerPax": 4670
          },
          {
            "pax": "12 persons",
            "pricePerPax": 4600
          }
        ]
      }
    ],
    // Gene - Dec, 25, 2026: replace internal monthly add-on wording with plain guest note
    // "rateNote": "Oct 2026 hotel-included option adds +PHP 550/pax monthly add-on; food and optional activities separate.",
    "rateNote": "Reference 2026 rates. Hotel-included option excludes food and optional activities. Final rate confirmed before deposit.",
    "addOnFees": [
      // Gene - Dec, 25, 2026: use consistent PHP 1,800-2,000 canyoneering add-on range across tours
      // "Optional: Canyoneering (PHP 1,800/pax with food), Whale shark (PHP 500 local / PHP 1,000 foreigner), Lechon lunch"
      // Gene - Dec, 30, 2026: note Sumilon add-on and 2-Day South Cebu snorkel/lunch inclusions from live page
      // "Optional: Canyoneering (PHP 1,800-2,000/pax with food, confirmed before trip), Whale shark (PHP 500 local / PHP 1,000 foreigner), Lechon lunch"
      "Optional: Canyoneering (PHP 1,800-2,000/pax with food, confirmed before trip), Whale shark (PHP 500 local / PHP 1,000 foreigner), Sumilon Island sandbar (ask for add-on rate), Lechon lunch"
    ],
    "highlights": [
      "Moalboal sardine run, sea turtles, and Badian coast",
      "Oslob Sumilon area, optional whale sharks, Tumalog Falls, and Simala",
      "Choice of hotel-included Oct 2026 tier or 2-day lunch-included tier",
      // Gene - Dec, 25, 2026: hide GoPro, towel, souvenir T-shirt, and travel kit perks
      // "GoPro, towel, and souvenir T-shirt on Oct 2026 option"
      "Daily bottled water and private van for both days"
    ],
    "inclusions": [
      "Private air-conditioned van for 2 days",
      "Guiding fee and listed entrance fees",
      "Snorkel set, life vest, and local water guide in Moalboal (on 2-Day South Cebu option)",
      "Lunch on Day 1 and Day 2 (on 2-Day South Cebu option)",
      // "1 hotel night, GoPro, towel, souvenir T-shirt, water, and travel kit (Oct 2026 option)"
      "1 hotel night and daily bottled water (Oct 2026 option)"
    ],
    "exclusions": [
      // Gene - Dec, 25, 2026: match local/foreign Oslob municipal fee listed above
      // "Airfare, optional canyoneering, and Oslob foreign whale shark fee (+PHP 500)",
      "Airfare, optional canyoneering, and Oslob whale shark fee (PHP 500 local / PHP 1,000 foreign guest)",
      "Underwater camera / GoPro rental",
      "Overnight room on the lunch-included 2-Day South Cebu option"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "activity": "Moalboal & Badian",
        "notes": "Turtles, sardines, beach swim, and optional Kawasan canyoneering."
      },
      {
        "time": "Day 2",
        "activity": "Oslob, Tumalog & Simala",
        "notes": "Early whale shark option, Tumalog Falls, Oslob ruins, Simala, Carcar stop."
      }
    ],
    "images": {
      "hero": "/images/tours/pescador-reef.jpg",
      "gallery": [
        "/images/tours/pescador-reef.jpg",
        "/images/tours/whale-shark.jpg",
        "/images/tours/tumalog-falls.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "2d1n-moalboal-bohol",
    "slug": "2d1n-moalboal-bohol",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "2D1N",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP18",
    "code": "GTP18",
    "legacySlugs": [
      "tp-moalboal-bohol"
    ],
    "title": "2D1N Moalboal & Bohol Countryside Tour",
    "category": "combo",
    // Gene - Dec, 25, 2026: hide souvenir T-shirt promo mention
    // "tagline": "Pair South Cebu's Moalboal and Kawasan area with a ferry crossing to Bohol countryside, including 1 hotel night and souvenir T-shirt.",
    "tagline": "Pair South Cebu's Moalboal and Kawasan area with a ferry crossing to Bohol countryside, including 1 hotel night and ferry fare.",
    "duration": "2 Days / 1 Night",
    "pickupLocation": "Cebu City, Mandaue, or Mactan Hotels & Airport",
    "priceFrom": 6641,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 19600
      },
      {
        "pax": "2 persons",
        "pricePerPax": 12100
      },
      {
        "pax": "3 persons",
        "pricePerPax": 9766
      },
      {
        "pax": "4 persons",
        "pricePerPax": 8925
      },
      {
        "pax": "5 persons",
        "pricePerPax": 8360
      },
      {
        "pax": "6 persons",
        "pricePerPax": 8183
      },
      {
        "pax": "7 persons",
        "pricePerPax": 7742
      },
      {
        "pax": "8 persons",
        "pricePerPax": 7412
      },
      {
        "pax": "9 persons",
        "pricePerPax": 7155
      },
      {
        "pax": "10 persons",
        "pricePerPax": 6950
      },
      {
        "pax": "11 persons",
        "pricePerPax": 6781
      },
      {
        "pax": "12 persons",
        "pricePerPax": 6641
      }
    ],
    // Gene - Dec, 25, 2026: replace internal monthly add-on wording with plain guest note
    // "rateNote": "Oct 2026 rates (monthly add-on +PHP 550/pax). Ferry fare and 1 hotel night included.",
    "rateNote": "Reference 2026 rates. Ferry fare and 1 hotel night included. Final rate confirmed before deposit.",
    "addOnFees": [
      // Gene - Dec, 25, 2026: use consistent PHP 1,800-2,000 canyoneering add-on range across tours
      // "Optional (guest expense): Canyoneering (PHP 1,800/pax with food), ATV Ride (PHP 1,500), Loboc Cruiser (PHP 1,200)"
      "Optional (guest expense): Canyoneering (PHP 1,800-2,000/pax with food, confirmed before trip), ATV Ride (PHP 1,500), Loboc Cruiser (PHP 1,200)"
    ],
    "highlights": [
      "Moalboal coast and Kawasan area",
      "Bohol countryside with round-trip ferry included",
      // Gene - Dec, 25, 2026: hide GoPro, towel, souvenir T-shirt, and travel kit perks
      // "1 hotel night, GoPro use, complimentary towel, and souvenir T-shirt"
      "1 hotel night and daily bottled water included"
    ],
    "inclusions": [
      "Private transportation, guiding fee, and entrance fees",
      "Hotel accommodation (1 night) and round-trip ferry fare",
      // "GoPro use, towel, souvenir T-shirt, daily bottled water, and travel kit"
      "Daily bottled water"
    ],
    "exclusions": [
      // "Food, breakfast in Cebu, optional activities, and airfare"
      "Food, breakfast in Cebu, underwater camera / GoPro rental, optional activities, and airfare"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "activity": "Moalboal Day",
        "notes": "Sardines, turtles, Kawasan area, and overnight hotel."
      },
      {
        "time": "Day 2",
        "activity": "Ferry & Bohol Countryside",
        "notes": "Chocolate Hills and countryside route before return drop-off."
      }
    ],
    "images": {
      "hero": "/images/tours/loboc-river.jpg",
      "gallery": [
        "/images/tours/loboc-river.jpg",
        "/images/tours/moalboal-snorkeling.jpg",
        "/images/tours/chocolate-hills.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "2d1n-oslob-bohol",
    "slug": "2d1n-oslob-bohol",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "2D1N",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP19",
    "code": "GTP19",
    "legacySlugs": [
      "tp-oslob-bohol"
    ],
    "title": "2D1N Oslob & Bohol Countryside Tour",
    "category": "combo",
    // Gene - Dec, 25, 2026: replace "free lunch" promo wording
    // "tagline": "Oslob and Sumilon Island paired with Bohol countryside, including free lunch both days, 1 hotel night, and round-trip ferry.",
    "tagline": "Oslob and Sumilon Island paired with Bohol countryside, including lunch on both days, 1 hotel night, and round-trip ferry.",
    "duration": "2 Days / 1 Night",
    "pickupLocation": "Cebu City, Mandaue, or Mactan Hotels & Airport",
    "priceFrom": 6988,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 19888
      },
      {
        "pax": "2 persons",
        "pricePerPax": 11788
      },
      {
        "pax": "3 persons",
        "pricePerPax": 10188
      },
      {
        "pax": "4 persons",
        "pricePerPax": 8888
      },
      {
        "pax": "5 persons",
        "pricePerPax": 8788
      },
      {
        "pax": "6 persons",
        "pricePerPax": 7988
      },
      {
        "pax": "7 persons",
        "pricePerPax": 7788
      },
      {
        "pax": "8 persons",
        "pricePerPax": 7688
      },
      {
        "pax": "9 persons",
        "pricePerPax": 7588
      },
      {
        "pax": "10 persons",
        "pricePerPax": 7388
      },
      {
        "pax": "11 persons",
        "pricePerPax": 7188
      },
      {
        "pax": "12 persons",
        "pricePerPax": 6988
      }
    ],
    // Gene - Dec, 25, 2026: hide GoPro, towel, souvenir T-shirt, and travel kit perks and trim promo wording
    // "rateNote": "Oct 2026 rates (monthly add-on +PHP 550/pax). Free lunch Day 1 & Day 2 included.",
    // Gene - Dec, 25, 2026: replace internal monthly add-on wording with plain guest note
    // "rateNote": "Oct 2026 rates (monthly add-on +PHP 550/pax). Lunch on Day 1 & Day 2 included.",
    "rateNote": "Reference 2026 rates. Lunch on Day 1 & Day 2 included. Final rate confirmed before deposit.",
    "addOnFees": [
      "Optional (guest expense): Whale shark (PHP 500 local / PHP 1,000 foreigner), ATV Ride (PHP 1,500)"
    ],
    "highlights": [
      "Oslob sandbar and optional whale sharks",
      "Bohol countryside with round-trip ferry fare",
      // "Free lunch on both Day 1 and Day 2",
      "Lunch included on both Day 1 and Day 2",
      // "1 hotel night, GoPro, complimentary towel, and souvenir T-shirt"
      "1 hotel night and daily bottled water included"
    ],
    "inclusions": [
      "Private transportation, guiding fee, and entrance fees",
      "Hotel accommodation (1 night) and round-trip ferry fare",
      // "Free lunch (Day 1 & Day 2)",
      "Lunch (Day 1 & Day 2)",
      // "GoPro use, towel, souvenir T-shirt, daily bottled water, and travel kit"
      "Daily bottled water"
    ],
    "exclusions": [
      // "Breakfast in Cebu, optional whale shark / ATV fees, and airfare"
      "Breakfast in Cebu, optional whale shark / ATV fees, underwater camera / GoPro rental, and airfare"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "activity": "Oslob & Lunch",
        "notes": "Sumilon sandbar, optional whale sharks, lunch, and hotel night."
      },
      {
        "time": "Day 2",
        "activity": "Ferry, Bohol & Lunch",
        "notes": "Countryside route, lunch, return ferry, and drop-off."
      }
    ],
    "images": {
      "hero": "/images/tours/sumilon-sandbar.jpg",
      "gallery": [
        "/images/tours/sumilon-sandbar.jpg",
        "/images/tours/chocolate-hills.jpg",
        "/images/tours/whale-shark.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "3d2n-cebu-city-moalboal-oslob",
    "slug": "3d2n-cebu-city-moalboal-oslob",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "3D2N",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP20",
    "code": "GTP20",
    "legacySlugs": [
      "package-cebu-city-south-3-day-package",
      "tp-city-moalboal-oslob"
    ],
    "title": "3D2N Cebu City, Moalboal & Oslob Tour",
    "category": "combo",
    "badge": "Popular",
    "tagline": "Three private days across Cebu City highlands, Moalboal marine life, and Oslob whale sharks with Tumalog Falls and Simala.",
    "duration": "3 Days / 2 Nights",
    "pickupLocation": "Cebu City, Mandaue, or Mactan Hotels & Airport",
    // Gene - Dec, 24, 2026: default to latest Oct 2026 3D2N All-In rates
    // "priceFrom": 4990,
    "priceFrom": 7888,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 25888
      },
      {
        "pax": "2 persons",
        "pricePerPax": 14988
      },
      {
        "pax": "3 persons",
        "pricePerPax": 11588
      },
      {
        "pax": "4 persons",
        "pricePerPax": 10998
      },
      {
        "pax": "5 persons",
        "pricePerPax": 9888
      },
      {
        "pax": "6 persons",
        "pricePerPax": 9588
      },
      {
        "pax": "7 persons",
        "pricePerPax": 9288
      },
      {
        "pax": "8 persons",
        "pricePerPax": 8988
      },
      {
        "pax": "9 persons",
        "pricePerPax": 8788
      },
      {
        "pax": "10 persons",
        "pricePerPax": 8588
      },
      {
        "pax": "11 persons",
        "pricePerPax": 8288
      },
      {
        "pax": "12 persons",
        "pricePerPax": 7888
      }
    ],
    "pricingVariants": [
      {
        "id": "city-moalboal-oslob-oct-2026",
        "label": "3D2N All-In (2 Hotel Nights & 3 Days Lunch, Oct 2026)",
        "tiers": [
          {
            "pax": "1 person",
            "pricePerPax": 25888
          },
          {
            "pax": "2 persons",
            "pricePerPax": 14988
          },
          {
            "pax": "3 persons",
            "pricePerPax": 11588
          },
          {
            "pax": "4 persons",
            "pricePerPax": 10998
          },
          {
            "pax": "5 persons",
            "pricePerPax": 9888
          },
          {
            "pax": "6 persons",
            "pricePerPax": 9588
          },
          {
            "pax": "7 persons",
            "pricePerPax": 9288
          },
          {
            "pax": "8 persons",
            "pricePerPax": 8988
          },
          {
            "pax": "9 persons",
            "pricePerPax": 8788
          },
          {
            "pax": "10 persons",
            "pricePerPax": 8588
          },
          {
            "pax": "11 persons",
            "pricePerPax": 8288
          },
          {
            "pax": "12 persons",
            "pricePerPax": 7888
          }
        ]
      },
      {
        "id": "city-moalboal-oslob-tour-only",
        "label": "3D2N City, Moalboal + Oslob (Lunch Days 2-3, Own Room)",
        "tiers": [
          {
            "pax": "1 person",
            "pricePerPax": 22090
          },
          {
            "pax": "2 persons",
            "pricePerPax": 10590
          },
          {
            "pax": "3 persons",
            "pricePerPax": 8290
          },
          {
            "pax": "4 persons",
            "pricePerPax": 6720
          },
          {
            "pax": "5 persons",
            "pricePerPax": 6630
          },
          {
            "pax": "6 persons",
            "pricePerPax": 6340
          },
          {
            "pax": "7 persons",
            "pricePerPax": 6040
          },
          {
            "pax": "8 persons",
            "pricePerPax": 5700
          },
          {
            "pax": "9 persons",
            "pricePerPax": 5450
          },
          {
            "pax": "10 persons",
            "pricePerPax": 5310
          },
          {
            "pax": "11 persons",
            "pricePerPax": 5080
          },
          {
            "pax": "12 persons",
            "pricePerPax": 4990
          }
        ]
      }
    ],
    // Gene - Dec, 25, 2026: hide GoPro and souvenir T-shirt promo note
    // "rateNote": "Oct 2026 all-in option adds +PHP 750/pax monthly add-on and includes 2 hotel nights, 3 days lunch, GoPro, and souvenir T-shirt.",
    // Gene - Dec, 25, 2026: replace internal monthly add-on wording with plain guest note
    // "rateNote": "Oct 2026 all-in option adds +PHP 750/pax monthly add-on and includes 2 hotel nights and 3 days lunch.",
    "rateNote": "Reference 2026 rates. All-in option includes 2 hotel nights and 3 days lunch. Final rate confirmed before deposit.",
    "addOnFees": [
      // Gene - Dec, 25, 2026: use consistent PHP 1,800-2,000 canyoneering add-on range across tours
      // "Optional: La Vie Parisienne (PHP 100), Ancestral House (PHP 100), Buwakan ni Alejandra (PHP 380), Tops lookout (+PHP 100), Canyoneering (PHP 1,800 with food), Whale shark (PHP 500 local / PHP 1,000 foreigner)"
      // Gene - Dec, 30, 2026: note optional Sumilon add-on and Moalboal snorkel gear from live 3D2N page
      // "Optional: La Vie Parisienne (PHP 100), Ancestral House (PHP 100), Buwakan ni Alejandra (PHP 380), Tops lookout (+PHP 100), Canyoneering (PHP 1,800-2,000/pax with food, confirmed before trip), Whale shark (PHP 500 local / PHP 1,000 foreigner)"
      "Optional: La Vie Parisienne (PHP 100), Ancestral House (PHP 100), Buwakan ni Alejandra (PHP 380), Tops lookout (+PHP 100), Canyoneering (PHP 1,800-2,000/pax with food, confirmed before trip), Whale shark (PHP 500 local / PHP 1,000 foreigner), Sumilon Island (on request)"
    ],
    "highlights": [
      "Day 1: Sirao, Temple of Leah, Taoist Temple, and heritage stops",
      "Day 2: Moalboal turtles, sardines, and Mantayupan / Kawasan area",
      "Day 3: Oslob, Tumalog Falls, ruins, and Simala Shrine",
      "Available with or without hotel rooms included"
    ],
    "inclusions": [
      "Private air-conditioned van for 3 days",
      "Guiding fee and listed entrance fees",
      "Snorkel set, life vest, and local water guide in Moalboal (on tour-only option)",
      "Lunch included (Days 2-3 on tour-only; all 3 days on Oct 2026 all-in)",
      // Gene - Dec, 25, 2026: hide GoPro and souvenir T-shirt perks and list camera rental under exclusions
      // "2 hotel nights, GoPro, and souvenir T-shirt on Oct 2026 all-in option"
      "2 hotel nights on Oct 2026 all-in option"
    ],
    "exclusions": [
      "Airfare, breakfast in Cebu, and optional activities",
      "Underwater camera / GoPro rental",
      // Gene - Dec, 25, 2026: match local/foreign Oslob municipal fee listed above
      // "Oslob foreign whale shark fee (+PHP 500) where not included"
      "Oslob whale shark fee (PHP 500 local / PHP 1,000 foreign guest) where not included"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "activity": "Cebu City & Highlands",
        "notes": "Sirao, Temple of Leah, Taoist Temple, and heritage core."
      },
      {
        "time": "Day 2",
        "activity": "Moalboal & Falls",
        "notes": "Sardines, turtles, and Mantayupan or Kawasan area."
      },
      {
        "time": "Day 3",
        "activity": "Oslob, Tumalog & Simala",
        "notes": "Early Oslob run, Tumalog Falls, ruins, Simala, and drop-off."
      }
    ],
    "images": {
      "hero": "/images/tours/simala-shrine-2.jpg",
      "gallery": [
        "/images/tours/simala-shrine-2.jpg",
        "/images/tours/cebu-sirao.webp",
        "/images/tours/whale-shark.jpg",
        "/images/tours/moalboal-snorkeling.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "3d2n-cebu-bohol-twin-island-tour",
    "slug": "3d2n-cebu-bohol-twin-island-tour",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "3D2N",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP21",
    "code": "GTP21",
    "legacySlugs": [
      "tp-moalboal-oslob-bohol"
    ],
    "title": "3D2N Moalboal, Oslob & Bohol Countryside Tour",
    "category": "combo",
    "badge": "Best Seller",
    // Gene - Dec, 25, 2026: hide GoPro, towel, and souvenir T-shirt promo mention
    // "tagline": "South Cebu plus Bohol over three private days with 2 hotel nights, round-trip ferry, GoPro, towel, and souvenir T-shirt.",
    "tagline": "South Cebu plus Bohol over three private days with 2 hotel nights and round-trip ferry fare.",
    "duration": "3 Days / 2 Nights",
    "pickupLocation": "Cebu City, Mandaue, or Mactan Hotels & Airport",
    "priceFrom": 9488,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 21888
      },
      {
        "pax": "2 persons",
        "pricePerPax": 16998
      },
      {
        "pax": "3 persons",
        "pricePerPax": 15888
      },
      {
        "pax": "4 persons",
        "pricePerPax": 13888
      },
      {
        "pax": "5 persons",
        "pricePerPax": 11888
      },
      {
        "pax": "6 persons",
        "pricePerPax": 11488
      },
      {
        "pax": "7 persons",
        "pricePerPax": 10998
      },
      {
        "pax": "8 persons",
        "pricePerPax": 10788
      },
      {
        "pax": "9 persons",
        "pricePerPax": 10388
      },
      {
        "pax": "10 persons",
        "pricePerPax": 9888
      },
      {
        "pax": "11 persons",
        "pricePerPax": 9888
      },
      {
        "pax": "12 persons",
        "pricePerPax": 9488
      }
    ],
    // Gene - Dec, 25, 2026: replace internal monthly add-on wording with plain guest note
    // "rateNote": "Oct 2026 rates (monthly add-on +PHP 750/pax). Includes 2 hotel nights and ferry fare.",
    "rateNote": "Reference 2026 rates. Includes 2 hotel nights and ferry fare. Final rate confirmed before deposit.",
    "addOnFees": [
      // Gene - Dec, 25, 2026: use consistent PHP 1,800-2,000 canyoneering add-on range across tours
      // "Optional (guest expense): Canyoneering (PHP 1,800 with food), Whale shark (PHP 500 local / PHP 1,000 foreigner), Lechon Lunch, ATV Ride (PHP 1,500), Loboc Cruiser (PHP 1,200)"
      "Optional (guest expense): Canyoneering (PHP 1,800-2,000/pax with food, confirmed before trip), Whale shark (PHP 500 local / PHP 1,000 foreigner), Lechon Lunch, ATV Ride (PHP 1,500), Loboc Cruiser (PHP 1,200)"
    ],
    "highlights": [
      "Day 1 in Moalboal and Day 2 in Oslob",
      "Day 3 ferry to Bohol countryside and Chocolate Hills",
      // Gene - Dec, 25, 2026: hide GoPro, towel, souvenir T-shirt, and travel kit perks
      // "2 hotel nights, ferry fare, GoPro, towel, and souvenir T-shirt"
      "2 hotel nights, round-trip ferry fare, and daily bottled water"
    ],
    "inclusions": [
      "Private transport, guide fee, and entrance fees",
      "Hotel accommodation (2 nights) and ferry fare",
      // "Use of GoPro, complimentary towel, souvenir T-shirt, daily bottled water, and travel kit"
      "Daily bottled water"
    ],
    "exclusions": [
      // "Food, breakfast in Cebu, optional activities, and airfare"
      "Food, breakfast in Cebu, underwater camera / GoPro rental, optional activities, and airfare"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "activity": "Moalboal Tour",
        "notes": "Sardine run, turtles, and Night 1 hotel check-in."
      },
      {
        "time": "Day 2",
        "activity": "Oslob Tour",
        "notes": "Sumilon sandbar, optional whale sharks, and Night 2 hotel."
      },
      {
        "time": "Day 3",
        "activity": "Ferry & Bohol Countryside",
        "notes": "Chocolate Hills, countryside route, and drop-off."
      }
    ],
    "images": {
      "hero": "/images/tours/tarsier.jpg",
      "gallery": [
        "/images/tours/tarsier.jpg",
        "/images/tours/chocolate-hills.jpg",
        "/images/tours/whale-shark.jpg",
        "/images/tours/moalboal-snorkeling.jpg"
      ]
    },
    "featured": true
  },
  {
    "id": "4d3n-cebu-moalboal-oslob-bohol",
    "slug": "4d3n-cebu-moalboal-oslob-bohol",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "4D3N",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP22",
    "code": "GTP22",
    "legacySlugs": [
      "tp-full"
    ],
    "title": "4D3N Cebu City, Moalboal, Oslob & Bohol Grand Tour",
    "category": "combo",
    "badge": "Best Seller",
    // Gene - Dec, 25, 2026: hide GoPro, towel, and souvenir T-shirt promo mention
    // "tagline": "Complete private Cebu and Bohol circuit with 3 hotel nights, free lunch for 4 days, ferry fare, GoPro, towel, and souvenir T-shirt.",
    "tagline": "Complete private Cebu and Bohol circuit with 3 hotel nights, 4 days lunch, and round-trip ferry fare.",
    "duration": "4 Days / 3 Nights",
    "pickupLocation": "Cebu City, Mandaue, or Mactan Hotels & Airport",
    "priceFrom": 11999,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 33888
      },
      {
        "pax": "2 persons",
        "pricePerPax": 21888
      },
      {
        "pax": "3 persons",
        "pricePerPax": 16999
      },
      {
        "pax": "4 persons",
        "pricePerPax": 15999
      },
      {
        "pax": "5 persons",
        "pricePerPax": 14999
      },
      {
        "pax": "6 persons",
        "pricePerPax": 14599
      },
      {
        "pax": "7 persons",
        "pricePerPax": 13999
      },
      {
        "pax": "8 persons",
        "pricePerPax": 13499
      },
      {
        "pax": "9 persons",
        "pricePerPax": 13099
      },
      {
        "pax": "10 persons",
        "pricePerPax": 12888
      },
      {
        "pax": "11 persons",
        "pricePerPax": 12288
      },
      {
        "pax": "12 persons",
        "pricePerPax": 11999
      }
    ],
    // Gene - Dec, 25, 2026: replace internal monthly add-on wording with plain guest note
    // "rateNote": "Oct 2026 rates (monthly add-on +PHP 950/pax). Includes 3 hotel nights, ferry, and lunch for all 4 days.",
    "rateNote": "Reference 2026 rates. Includes 3 hotel nights, ferry, and lunch for all 4 days. Final rate confirmed before deposit.",
    "addOnFees": [
      // Gene - Dec, 25, 2026: use consistent PHP 1,800-2,000 canyoneering add-on range across tours
      // "Optional (guest expense): La Vie Parisienne (PHP 100), Ancestral House (PHP 100), Buwakan ni Alejandra (PHP 380), Canyoneering (PHP 1,800 with food), Whale shark (PHP 500 local / PHP 1,000 foreigner), ATV Ride (PHP 1,500), Loboc Cruiser (PHP 1,200)"
      "Optional (guest expense): La Vie Parisienne (PHP 100), Ancestral House (PHP 100), Buwakan ni Alejandra (PHP 380), Canyoneering (PHP 1,800-2,000/pax with food, confirmed before trip), Whale shark (PHP 500 local / PHP 1,000 foreigner), ATV Ride (PHP 1,500), Loboc Cruiser (PHP 1,200)"
    ],
    "highlights": [
      "Full 4-day circuit: Cebu City, Moalboal, Oslob, and Bohol",
      // Gene - Dec, 25, 2026: hide GoPro, towel, souvenir T-shirt, and travel kit perks and trim promo wording
      // "3 hotel nights and free lunch for all 4 days",
      "3 hotel nights and lunch included for all 4 days",
      "Round-trip ferry fare included",
      // "GoPro use, complimentary towel, souvenir T-shirt, bottled water, and travel kit"
      "Daily bottled water and private transfers across Cebu and Bohol"
    ],
    "inclusions": [
      "Private transportation, guiding fee, and entrance fees",
      "Hotel accommodation (3 nights) and ferry fare",
      "Lunch (4 days)",
      // "Use of GoPro, complimentary towel, souvenir T-shirt, daily bottled water, and travel kit"
      "Daily bottled water"
    ],
    "exclusions": [
      // "Breakfast in Cebu, optional activities, and airfare"
      "Breakfast in Cebu, underwater camera / GoPro rental, optional activities, and airfare"
    ],
    "itinerary": [
      {
        "time": "Day 1",
        "activity": "Cebu City + Lunch",
        "notes": "Heritage and mountain stops, then Night 1 hotel."
      },
      {
        "time": "Day 2",
        "activity": "Moalboal + Lunch",
        "notes": "Sardines, turtles, coast, then Night 2 hotel."
      },
      {
        "time": "Day 3",
        "activity": "Oslob + Lunch",
        "notes": "Sumilon sandbar, optional whale sharks, then Night 3 hotel."
      },
      {
        "time": "Day 4",
        "activity": "Ferry + Bohol + Lunch",
        "notes": "Chocolate Hills, countryside stops, return ferry, and drop-off."
      }
    ],
    "images": {
      "hero": "/images/tours/man-made-forest.jpg",
      "gallery": [
        "/images/tours/man-made-forest.jpg",
        "/images/tours/chocolate-hills.jpg",
        "/images/tours/whale-shark.jpg",
        "/images/tours/cebu-sirao.webp"
      ]
    },
    // Gene - Dec, 25, 2026: keep 6 featured tours so homepage Signature Adventures forms two full 3-card rows
    // "featured": true
    "featured": false
  },
  // Gene - Dec, 24, 2026: hide 5 old Feb 2021 classic tours not in the 2026 website lineup
  /*
  {
    "id": "oslob-whale-shark-kawasan-canyoneering",
    "slug": "oslob-whale-shark-kawasan-canyoneering",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "TP02",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP02",
    "code": "GTP02",
    "legacySlugs": [
      "cebu-tour-package-canyoneering-tumalog-kawasan"
    ],
    "title": "Kawasan Falls + Badian Canyoneering + Oslob Whale Shark + Tumalog Falls",
    "category": "cebu",
    "badge": "Adventure",
    "tagline": "Cebu's biggest adventure combo: morning whale sharks in Oslob, Tumalog Falls, and full Badian canyoneering finishing at Kawasan.",
    "duration": "12 - 14 Hours",
    "pickupLocation": "Cebu City, Mandaue, or Lapu-Lapu / Mactan Hotels & Airport",
    "priceFrom": 2900,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 7500
      },
      {
        "pax": "2 persons",
        "pricePerPax": 5350
      },
      {
        "pax": "3 persons",
        "pricePerPax": 4700
      },
      {
        "pax": "4 persons",
        "pricePerPax": 4000
      },
      {
        "pax": "5 persons",
        "pricePerPax": 3900
      },
      {
        "pax": "6 persons",
        "pricePerPax": 3700
      },
      {
        "pax": "7 persons",
        "pricePerPax": 3500
      },
      {
        "pax": "8 persons",
        "pricePerPax": 3300
      },
      {
        "pax": "9 persons",
        "pricePerPax": 3100
      },
      {
        "pax": "10 persons",
        "pricePerPax": 2900
      }
    ],
    "rateNote": "Sample group rate from our classic list. Ask us to confirm today's price before you pay.",
    "kidsPricing": [
      "Children are not allowed on the canyoneering portion"
    ],
    "addOnFees": [
      "Foreign guests add PHP 500/person for whale shark snorkeling (includes snorkel gear)"
    ],
    "videos": [
      {
        "title": "Badian Canyoneering",
        "url": "https://www.youtube.com/watch?v=_nvUAhodqK8"
      },
      {
        "title": "Kawasan Falls",
        "url": "https://www.youtube.com/watch?v=K2U0RdILSPw"
      }
    ],
    "highlights": [
      "Whale shark encounter in Oslob plus Tumalog Falls",
      "Guided Badian canyoneering trek finishing at Kawasan Falls",
      "Recovery meal included after canyoneering",
      "Bamboo rafting at Kawasan for groups of 4 or more"
    ],
    "inclusions": [
      "Private air-conditioned transport (Innova under 7 pax, Hi-Ace 7-12 pax)",
      "Entrance fees, life jacket, and canyoneering guide",
      "Recovery meal after canyoneering"
    ],
    "exclusions": [
      "Foreign guest whale shark fee (+PHP 500/person)",
      "Underwater camera rental and personal snacks"
    ],
    "itinerary": [
      {
        "time": "03:30 AM",
        "activity": "Hotel Pickup",
        "notes": "Early pickup in Cebu City or Lapu-Lapu."
      },
      {
        "time": "06:30 AM",
        "activity": "Oslob Whale Shark & Tumalog Falls",
        "notes": "Morning swim followed by Tumalog Falls."
      },
      {
        "time": "10:30 AM",
        "activity": "Badian Canyoneering",
        "notes": "Guided river trek finishing at Kawasan Falls."
      },
      {
        "time": "03:00 PM",
        "activity": "Recovery Meal & Return",
        "notes": "Drive back to Metro Cebu."
      }
    ],
    "images": {
      "hero": "/images/tours/kawasan-falls.jpg",
      "gallery": [
        "/images/tours/kawasan-falls.jpg",
        "/images/tours/canyoneering-action.jpg",
        "/images/tours/whale-shark.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "mactan-island-hopping-day-tour",
    "slug": "mactan-island-hopping-day-tour",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "TP03",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP03",
    "code": "GTP03",
    "legacySlugs": [
      "cebu-tour-package-mactan-island-hopping"
    ],
    "title": "Mactan Island Hopping Adventure Day Tour",
    "category": "island-hopping",
    "badge": "Relaxing",
    "tagline": "Private outrigger boat across Caohagan, Hilutungan, and Nalusuan marine sanctuaries right off Lapu-Lapu City.",
    "duration": "6 - 8 Hours",
    "pickupLocation": "Cebu City, Mandaue, or Lapu-Lapu / Mactan Hotels",
    "priceFrom": 1600,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 5500
      },
      {
        "pax": "2 persons",
        "pricePerPax": 3500
      },
      {
        "pax": "3 persons",
        "pricePerPax": 2800
      },
      {
        "pax": "4 persons",
        "pricePerPax": 2600
      },
      {
        "pax": "5 persons",
        "pricePerPax": 2400
      },
      {
        "pax": "6 persons",
        "pricePerPax": 2300
      },
      {
        "pax": "7 persons",
        "pricePerPax": 2100
      },
      {
        "pax": "8 persons",
        "pricePerPax": 2000
      },
      {
        "pax": "9 persons",
        "pricePerPax": 1900
      },
      {
        "pax": "10 persons",
        "pricePerPax": 1800
      },
      {
        "pax": "11-15 persons",
        "pricePerPax": 1600
      }
    ],
    "rateNote": "Sample group rate from our classic list. Ask us to confirm today's price before you pay.",
    "kidsPricing": [
      "Children under 2: Free (not counted in meal headcount)",
      "Ages 3 to 5: 20% discount",
      "Ages 6 and above: Full rate"
    ],
    "videos": [
      {
        "title": "Mactan Island Hopping",
        "url": "https://www.youtube.com/watch?v=SAKo9swkHLI"
      }
    ],
    "highlights": [
      "Caohagan Island beach stop and local seafood lunch",
      "Hilutungan and Nalusuan coral reef snorkeling",
      "Private outrigger boat charter with boatman"
    ],
    "inclusions": [
      "Private Innova (under 7 pax) or Hi-Ace van (7-12 pax)",
      "Private motorized banca boat and life jackets",
      "Island entrance and marine sanctuary fees"
    ],
    "exclusions": [
      "Optional underwater camera rental and tips"
    ],
    "itinerary": [
      {
        "time": "08:00 AM",
        "activity": "Hotel Pickup",
        "notes": "Transfer to Mactan / Cordova wharf."
      },
      {
        "time": "09:00 AM",
        "activity": "Hilutungan Sanctuary",
        "notes": "Coral reef snorkeling."
      },
      {
        "time": "11:00 AM",
        "activity": "Caohagan Island & Lunch",
        "notes": "Beach break and lunch stop."
      },
      {
        "time": "01:30 PM",
        "activity": "Nalusuan Island",
        "notes": "Sandbar walk and snorkeling."
      },
      {
        "time": "03:30 PM",
        "activity": "Return to Wharf & Hotel",
        "notes": "Short drive back to hotel."
      }
    ],
    "images": {
      "hero": "/images/tours/mactan-island-hopping.jpg",
      "gallery": [
        "/images/tours/mactan-island-hopping.jpg",
        "/images/tours/mactan-snorkeling-1.jpg",
        "/images/tours/mactan-snorkeling-2.jpg",
        "/images/tours/mactan-island-3.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "simala-shrine-oslob-whale-shark-tumalog-falls",
    "slug": "simala-shrine-oslob-whale-shark-tumalog-falls",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "TP04",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP04",
    "code": "GTP04",
    "legacySlugs": [
      "cebu-tour-package-simala-church-oslob-whale-shark-tumlog-falls"
    ],
    "title": "Simala Church + Oslob Whale Shark Watching + Tumalog Falls",
    "category": "cebu",
    "tagline": "Visit the castle-like Simala Shrine in Sibonga alongside Oslob whale shark watching and Tumalog Falls.",
    "duration": "About 10 Hours",
    "pickupLocation": "Cebu City or Lapu-Lapu / Mactan Hotels",
    "priceFrom": 1600,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 4900
      },
      {
        "pax": "2 persons",
        "pricePerPax": 3200
      },
      {
        "pax": "3 persons",
        "pricePerPax": 2700
      },
      {
        "pax": "4 persons",
        "pricePerPax": 2200
      },
      {
        "pax": "5 persons",
        "pricePerPax": 2000
      },
      {
        "pax": "6 persons",
        "pricePerPax": 1800
      },
      {
        "pax": "7 persons",
        "pricePerPax": 1700
      },
      {
        "pax": "8-10 persons",
        "pricePerPax": 1600
      }
    ],
    "rateNote": "Sample group rate from our classic list. Ask us to confirm today's price before you pay.",
    "kidsPricing": [
      "Children under 2: Free",
      "Ages 3 to 5: PHP 400 less",
      "Ages 6 and above: Full rate"
    ],
    "addOnFees": [
      "Foreign guests add PHP 500/person for whale shark watching",
      "Extra hours after 10 hours: PHP 300/hour"
    ],
    "videos": [
      {
        "title": "Simala Church",
        "url": "https://vimeo.com/183166769"
      }
    ],
    "highlights": [
      "Monastery of the Holy Eucharist (Simala Shrine) in Sibonga",
      "Whale shark watching in Tan-awan, Oslob",
      "Tumalog Falls misty curtain cascade"
    ],
    "inclusions": [
      "Private air-conditioned Innova (under 7 pax) or Hi-Ace van (7-12 pax)",
      "Whale shark watching boat, gear, and entrance fees",
      "Tumalog Falls motorbike transfer and entrance fee"
    ],
    "exclusions": [
      "Meals, underwater camera rental, and foreign guest Oslob fee (+PHP 500)"
    ],
    "itinerary": [
      {
        "time": "04:30 AM",
        "activity": "Hotel Pickup",
        "notes": "Flexible between 4:00 AM and 5:30 AM."
      },
      {
        "time": "07:30 AM",
        "activity": "Oslob Whale Shark Watching",
        "notes": "Snorkeling session and safety briefing."
      },
      {
        "time": "09:30 AM",
        "activity": "Tumalog Falls",
        "notes": "Motorbike ride and falls visit."
      },
      {
        "time": "01:00 PM",
        "activity": "Simala Shrine",
        "notes": "Church grounds, courtyard, and candles."
      },
      {
        "time": "04:00 PM",
        "activity": "Return Drop-off",
        "notes": "Drive back to Metro Cebu."
      }
    ],
    "images": {
      "hero": "/images/tours/simala-shrine.jpg",
      "gallery": [
        "/images/tours/simala-shrine.jpg",
        "/images/tours/simala-shrine-2.jpg",
        "/images/tours/whale-shark.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "sumilon-bluewater-island-whale-shark-tumalog",
    "slug": "sumilon-bluewater-island-whale-shark-tumalog",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "TP05",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP05",
    "code": "GTP05",
    "legacySlugs": [
      "cebu-tour-package-sumilon-bluewater-island-day-tour"
    ],
    "title": "Sumilon Bluewater Island Resort Day Tour + Whale Shark + Tumalog Falls",
    "category": "island-hopping",
    "badge": "Relaxing",
    "tagline": "Upgrade your Oslob day with Bluewater Sumilon Island Resort facilities, shifting sandbar, whale sharks, and Tumalog Falls.",
    "duration": "12 - 14 Hours",
    "pickupLocation": "Cebu City or Lapu-Lapu / Mactan Hotels",
    "priceFrom": 3700,
    "pricingTiers": [
      {
        "pax": "1 person",
        "pricePerPax": 7700
      },
      {
        "pax": "2 persons",
        "pricePerPax": 5850
      },
      {
        "pax": "3 persons",
        "pricePerPax": 5200
      },
      {
        "pax": "4 persons",
        "pricePerPax": 4800
      },
      {
        "pax": "5 persons",
        "pricePerPax": 4600
      },
      {
        "pax": "6 persons",
        "pricePerPax": 4400
      },
      {
        "pax": "7 persons",
        "pricePerPax": 4200
      },
      {
        "pax": "8 persons",
        "pricePerPax": 4000
      },
      {
        "pax": "9 persons",
        "pricePerPax": 3800
      },
      {
        "pax": "10 persons",
        "pricePerPax": 3700
      }
    ],
    "rateNote": "Sample group rate from our classic list. Ask us to confirm today's price before you pay.",
    "kidsPricing": [
      "Children under 2: Free (not counted in meal headcount)",
      "Ages 3 to 5: 20% less",
      "Ages 6 and above: Full rate"
    ],
    "addOnFees": [
      "Foreign guests add PHP 500/person for whale shark watching"
    ],
    "highlights": [
      "Bluewater Sumilon Island Resort day pass and facilities",
      "Shifting white sandbar and marine sanctuary",
      "Oslob whale shark watching and Tumalog Falls"
    ],
    "inclusions": [
      "Private air-conditioned Innova (under 7 pax) or Hi-Ace van (7-12 pax)",
      "Sumilon resort day-use access and boat transfers",
      "Whale shark watching and Tumalog Falls fees"
    ],
    "exclusions": [
      "Foreign guest whale shark fee (+PHP 500) and underwater camera rental"
    ],
    "itinerary": [
      {
        "time": "04:00 AM",
        "activity": "Hotel Pickup",
        "notes": "Early coastal drive south to Oslob."
      },
      {
        "time": "07:00 AM",
        "activity": "Whale Shark Watching",
        "notes": "Snorkeling session at Tan-awan."
      },
      {
        "time": "09:00 AM",
        "activity": "Bluewater Sumilon Island Resort",
        "notes": "Resort lagoon, pool, and sandbar access."
      },
      {
        "time": "02:30 PM",
        "activity": "Tumalog Falls",
        "notes": "Afternoon stop before heading north."
      },
      {
        "time": "07:00 PM",
        "activity": "Hotel Drop-off",
        "notes": "Return to Metro Cebu."
      }
    ],
    "images": {
      "hero": "/images/tours/sumilon-resort.jpg",
      "gallery": [
        "/images/tours/sumilon-resort.jpg",
        "/images/tours/sumilon-sandbar.jpg",
        "/images/tours/tumalog-falls-2.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "oslob-whale-shark-sumilon-kawasan-falls",
    "slug": "oslob-whale-shark-sumilon-kawasan-falls",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "TP10",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP10",
    "code": "GTP10",
    "legacySlugs": [
      "oslob-whale-sumilon-kawasan-falls"
    ],
    "title": "Oslob Whale Shark Watching + Sumilon Island Sandbar + Kawasan Falls",
    "category": "cebu",
    "tagline": "Hit three Southern Cebu favorites in one full day: Tan-awan whale sharks, Sumilon sandbar, and the pools of Kawasan Falls.",
    "duration": "Up to 15 Hours",
    "pickupLocation": "Cebu City or Lapu-Lapu / Mactan Hotels",
    "priceFrom": 1700,
    "pricingTiers": [
      {
        "pax": "2 persons",
        "pricePerPax": 4950
      },
      {
        "pax": "3 persons",
        "pricePerPax": 4250
      },
      {
        "pax": "4 persons",
        "pricePerPax": 4000
      },
      {
        "pax": "5 persons",
        "pricePerPax": 3550
      },
      {
        "pax": "6 persons",
        "pricePerPax": 3400
      },
      {
        "pax": "7 persons",
        "pricePerPax": 2700
      },
      {
        "pax": "8 persons",
        "pricePerPax": 2400
      },
      {
        "pax": "9 persons",
        "pricePerPax": 2200
      },
      {
        "pax": "10 persons",
        "pricePerPax": 2000
      },
      {
        "pax": "11-14 persons",
        "pricePerPax": 1700
      }
    ],
    "rateNote": "Sample group rate from our classic list (confirm 10-guest quote before booking). Office confirms today's rate before deposit.",
    "kidsPricing": [
      "Children under 2: Free",
      "Ages 3 to 5: PHP 1,000 less",
      "Ages 6 and above: Full rate"
    ],
    "addOnFees": [
      "Foreign guests add PHP 500/person for whale shark watching",
      "Side trip after return to Cebu City: PHP 300/hour"
    ],
    "highlights": [
      "Oslob whale shark watching and snorkeling",
      "Sumilon Island shifting sandbar boat trip",
      "Cool turquoise pools of Kawasan Falls in Badian"
    ],
    "inclusions": [
      "Private air-conditioned Innova (under 7 pax) or Hi-Ace van (7-12 pax)",
      "Boat ride and venue fees for Oslob whale sharks and Sumilon sandbar",
      "Kawasan Falls entrance fee"
    ],
    "exclusions": [
      "Meals, underwater camera rental, and foreign guest Oslob fee (+PHP 500)"
    ],
    "itinerary": [
      {
        "time": "03:30 AM",
        "activity": "Hotel Pickup",
        "notes": "Early drive south."
      },
      {
        "time": "06:30 AM",
        "activity": "Oslob Whale Shark Watching",
        "notes": "Morning snorkeling session."
      },
      {
        "time": "09:00 AM",
        "activity": "Sumilon Island Sandbar",
        "notes": "Sandbar swim and snorkeling."
      },
      {
        "time": "01:00 PM",
        "activity": "Kawasan Falls",
        "notes": "Swimming at the falls in Badian."
      },
      {
        "time": "07:00 PM",
        "activity": "Return Drop-off",
        "notes": "Back in Metro Cebu."
      }
    ],
    "images": {
      "hero": "/images/tours/whale-shark-2.jpg",
      "gallery": [
        "/images/tours/whale-shark-2.jpg",
        "/images/tours/sumilon-sandbar.jpg",
        "/images/tours/kawasan-falls-2.jpg"
      ]
    },
    "featured": false
  },
  */
  // Gene - Dec, 24, 2026: keep only Dumaguete and Sipalay tours for Negros (Dumaguete-based van)
  /*
  // Gene - Dec, 24, 2026: add 4 quote-based Negros and Siquijor packages without hardcoded prices
  {
    "id": "negros-bais-manjuyod-sandbar-dolphin-watching",
    "slug": "negros-bais-manjuyod-sandbar-dolphin-watching",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "NEG-01",
    "code": "GENE-TP23",
    "title": "Bais Dolphin Watching & Manjuyod White Sand Bar Tour",
    "category": "negros",
    "badge": "Popular",
    "quoteOnly": true,
    "tagline": "Private Negros Oriental boat trip to Bais Bay dolphin watching, the sweeping Manjuyod White Sand Bar, and coastal heritage stops.",
    "duration": "Full Day (10-12 Hours)",
    "pickupLocation": "Dumaguete City, Sibulan Port, or South Cebu Ferry Transfer",
    "priceFrom": 0,
    "pricingTiers": [],
    "rateNote": "Custom private island rate. Tell us your travel dates, pickup island, and group size for today's quote before paying.",
    "highlights": [
      "Morning dolphin watching cruise across Tañon Strait",
      "Stroll and swim on Manjuyod White Sand Bar at low tide",
      "Scenic boat ride past wooden stilt cottages over turquoise flats",
      "Optional stop in Dumaguete City or Silay heritage landmarks",
      "Flexible private transport timed to ferry and hotel schedules"
    ],
    "inclusions": [
      "Private air-conditioned land transfer from Dumaguete City or Sibulan Port",
      "Private boat charter for Bais Bay dolphin watching and Manjuyod Sand Bar",
      "Environmental and wharf docking fees",
      "Local boat crew and trip coordination"
    ],
    "exclusions": [
      "Meals, cottage rentals on the sandbar, and snorkel gear",
      "Round-trip ferry tickets if connecting from Cebu",
      "Personal expenses and optional heritage stops"
    ],
    "itinerary": [
      {
        "time": "05:30 AM",
        "activity": "Hotel or Port Pickup",
        "notes": "Meet your driver in Dumaguete City or Sibulan Port and drive north to Bais."
      },
      {
        "time": "07:00 AM",
        "activity": "Bais Bay Dolphin Watching",
        "notes": "Cruise into Tañon Strait during calmer morning water to spot wild dolphins."
      },
      {
        "time": "09:00 AM",
        "activity": "Manjuyod White Sand Bar",
        "notes": "Free time to swim, relax, and take photos along the shallow white sandbar."
      },
      {
        "time": "12:00 PM",
        "activity": "Lunch Break",
        "notes": "Optional seafood lunch on the boat or at a restaurant on the way back."
      },
      {
        "time": "02:00 PM",
        "activity": "Coastal Drive & Dumaguete Stop",
        "notes": "Return toward Dumaguete with optional stop at Rizal Boulevard or heritage spots."
      },
      {
        "time": "04:30 PM",
        "activity": "Return Drop-off",
        "notes": "Drop-off at your hotel or port for your next island transfer."
      }
    ],
    "images": {
      "hero": "/images/blog/manjuyod-sandbar.jpg",
      "gallery": [
        "/images/blog/manjuyod-sandbar.jpg",
        "/images/destinations/negros.jpg",
        "/images/blog/balay-negrense.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "negros-apo-island-valencia-dumaguete",
    "slug": "negros-apo-island-valencia-dumaguete",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "NEG-02",
    "code": "GENE-TP24",
    "title": "Apo Island Sea Turtles, Valencia Falls & Dumaguete Tour",
    "category": "negros",
    "badge": "Adventure",
    "quoteOnly": true,
    "tagline": "Snorkel beside sea turtles at Apo Island Marine Sanctuary, cool off at Valencia waterfalls, and explore Dumaguete at your own pace.",
    "duration": "Full Day (10-12 Hours)",
    "pickupLocation": "Dumaguete City, Dauin Resorts, or Sibulan Port",
    "priceFrom": 0,
    "pricingTiers": [],
    "rateNote": "Custom private island rate. Tell us your travel dates, pickup island, and group size for today's quote before paying.",
    "highlights": [
      "Guided snorkeling with sea turtles at Apo Island Marine Sanctuary",
      "Coral garden reefs around a protected volcanic island",
      "Refresh at Pulangbato Falls and Valencia highland viewpoints",
      "Easy add-on stop along Dumaguete Rizal Boulevard",
      "Private vehicle and boat charter coordinated for your group"
    ],
    "inclusions": [
      "Private air-conditioned transfer between Dumaguete, Malatapay Port, and Valencia",
      "Private boat transfer to and from Apo Island",
      "Apo Island sanctuary entrance and mandatory local turtle guide fees",
      "Trip coordination with your driver and boat crew"
    ],
    "exclusions": [
      "Meals, snorkel mask/fins rental, and underwater camera rental",
      "Hot spring or optional park side-trip fees in Valencia",
      "Round-trip ferry tickets if connecting from Cebu or Siquijor"
    ],
    "itinerary": [
      {
        "time": "06:30 AM",
        "activity": "Hotel or Port Pickup",
        "notes": "Drive south from Dumaguete City or Dauin toward Malatapay Port."
      },
      {
        "time": "07:30 AM",
        "activity": "Boat Crossing to Apo Island",
        "notes": "Short outrigger ride across to the marine sanctuary beach."
      },
      {
        "time": "08:30 AM",
        "activity": "Sea Turtle & Reef Snorkeling",
        "notes": "Swim with green sea turtles along the shallow reef with a local spotter."
      },
      {
        "time": "12:00 PM",
        "activity": "Return to Mainland & Lunch",
        "notes": "Head back to Malatapay and break for lunch near Dauin or Dumaguete."
      },
      {
        "time": "02:00 PM",
        "activity": "Valencia & Pulangbato Falls",
        "notes": "Visit the red-rock waterfall and nearby mountain road viewpoints."
      },
      {
        "time": "05:00 PM",
        "activity": "Dumaguete Drop-off",
        "notes": "Back at your hotel, resort, or port."
      }
    ],
    "images": {
      "hero": "/images/blog/apo-island.jpg",
      "gallery": [
        "/images/blog/apo-island.jpg",
        "/images/blog/valencia-pulang-bato.jpg",
        "/images/blog/manjuyod-sandbar.jpg"
      ]
    },
    "featured": false
  },
  */
  {
    "id": "negros-dumaguete-tour",
    "slug": "negros-dumaguete-tour",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP23",
    "code": "GTP23",
    "legacySlugs": [
      "negros-apo-island-valencia-dumaguete"
    ],
    "title": "Dumaguete City, Valencia Falls & Apo Island Private Tour",
    "category": "negros",
    "badge": "Popular",
    // Gene - Dec, 31, 2026: add estimated starting PHP group tiers so Google indexes rich AggregateOffer pricing
    // "quoteOnly": true,
    "quoteOnly": false,
    "isEstimatedRate": true,
    "defaultPartnerId": "dumaguete-ground-partner",
    "hubSlugs": ["dumaguete-tours", "apo-island-tours"],
    "tagline": "Explore Dumaguete City landmarks, Pulangbato Falls in Valencia, and optional Apo Island sea turtle snorkeling with our private Dumaguete-based van.",
    "duration": "Full Day (8-10 Hours)",
    "pickupLocation": "Dumaguete City, Sibulan Airport (DGT), Sibulan Port, or Dauin Resorts",
    // "priceFrom": 0,
    // "pricingTiers": [],
    "priceFrom": 2188,
    "pricingTiers": [
      { "pax": "2 persons", "pricePerPax": 3988 },
      { "pax": "3 persons", "pricePerPax": 3188 },
      { "pax": "4 persons", "pricePerPax": 2788 },
      { "pax": "5 persons", "pricePerPax": 2588 },
      { "pax": "6-7 persons", "pricePerPax": 2388 },
      { "pax": "8-9 persons", "pricePerPax": 2288 },
      { "pax": "10-12 persons", "pricePerPax": 2188 }
    ],
    "rateNote": "Estimated starting private-van benchmark. Tell us your dates, pickup point, and whether you want to include the Apo Island boat crossing so we can confirm your exact partner rate.",
    "highlights": [
      "Rizal Boulevard, Silliman University, and Dumaguete City highlights",
      "Valencia highland drive to Pulangbato Falls and Tierra Alta",
      "Optional Apo Island sea turtle snorkeling via Malatapay or Dauin",
      "Dedicated Dumaguete-based air-conditioned van for your group",
      "Flexible pacing timed around airport arrivals or ferry schedules"
    ],
    "inclusions": [
      "Private air-conditioned Dumaguete-based van and driver",
      "Fuel, parking, and pickup from Dumaguete City, Sibulan Port, DGT Airport, or Dauin",
      "Flexible route timing across Dumaguete and Valencia stops",
      "Optional boat transfer coordination for Apo Island side trips"
    ],
    "exclusions": [
      "Meals, entrance tickets, and optional Apo Island boat/sanctuary fees",
      "Snorkel gear and underwater camera rental",
      "Round-trip ferry tickets if connecting from Cebu or Siquijor"
    ],
    "itinerary": [
      {
        "time": "07:30 AM",
        "activity": "Hotel, Airport, or Port Pickup",
        "notes": "Meet your Dumaguete-based van driver in Dumaguete City, Sibulan, or Dauin."
      },
      {
        "time": "08:00 AM",
        "activity": "Dumaguete City Highlights",
        "notes": "Stop along Rizal Boulevard, Silliman University, and nearby city landmarks."
      },
      {
        "time": "09:30 AM",
        "activity": "Valencia & Pulangbato Falls",
        "notes": "Drive up the cool Valencia hills to the red-rock waterfall and Forest Camp area."
      },
      {
        "time": "12:00 PM",
        "activity": "Lunch Break",
        "notes": "Local dining stop in Valencia or back down toward Dumaguete."
      },
      {
        "time": "01:30 PM",
        "activity": "Tierra Alta or Optional Apo Island",
        "notes": "Visit Tierra Alta viewpoint or swap in an earlier Apo Island snorkeling boat trip."
      },
      {
        "time": "04:30 PM",
        "activity": "Return Drop-off",
        "notes": "Drop-off at your Dumaguete hotel, resort, airport, or ferry port."
      }
    ],
    // Gene - Dec, 25, 2026: add dedicated Dumaguete Boulevard hero and 3-photo gallery
    "images": {
      // "hero": "/images/blog/valencia-pulang-bato.jpg",
      "hero": "/images/destinations/dumaguete-boulevard-2026.jpg",
      "gallery": [
        "/images/destinations/dumaguete-boulevard-2026.jpg",
        "/images/blog/valencia-pulang-bato.jpg",
        "/images/blog/apo-island.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "negros-sipalay-tour",
    "slug": "negros-sipalay-tour",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP24",
    "code": "GTP24",
    "title": "Sipalay Beach, Perth Paradise & Tinagong Dagat Tour",
    "category": "negros",
    "badge": "Relaxing",
    // Gene - Dec, 31, 2026: add estimated starting PHP group tiers for Sipalay private road trip
    // "quoteOnly": true,
    "quoteOnly": false,
    "isEstimatedRate": true,
    "defaultPartnerId": "dumaguete-ground-partner",
    "hubSlugs": ["dumaguete-tours", "sipalay-tours"],
    "tagline": "Private southern Negros road trip from Dumaguete to Sipalay covering Sugar Beach, Perth Paradise viewpoints, and Tinagong Dagat coves.",
    "duration": "Full Day or 2D1N Private Trip",
    "pickupLocation": "Dumaguete City, Sibulan Airport (DGT), Sibulan Port, or Dauin Resorts",
    // "priceFrom": 0,
    // "pricingTiers": [],
    "priceFrom": 2888,
    "pricingTiers": [
      { "pax": "2 persons", "pricePerPax": 5888 },
      { "pax": "3 persons", "pricePerPax": 4588 },
      { "pax": "4 persons", "pricePerPax": 3888 },
      { "pax": "5 persons", "pricePerPax": 3488 },
      { "pax": "6-7 persons", "pricePerPax": 3188 },
      { "pax": "8-9 persons", "pricePerPax": 2988 },
      { "pax": "10-12 persons", "pricePerPax": 2888 }
    ],
    "rateNote": "Estimated starting private-van day-trip benchmark from Dumaguete. Tell us your dates, day-trip or 2D1N plan, and group size to confirm your exact partner rate.",
    "highlights": [
      "Scenic coastal drive from Dumaguete to Sipalay in a private van",
      "Panoramic lagoon and islet views at Perth Paradise",
      "Golden coastline swimming and relaxation at Sugar Beach",
      "Turquoise rocky coves at Tinagong Dagat and Punta Ballo",
      "Flexible day-tour or 2D1N pacing with resort drop-off"
    ],
    "inclusions": [
      "Private air-conditioned Dumaguete-based van and driver",
      "Fuel and pickup from Dumaguete City, Sibulan Port, DGT Airport, or Dauin",
      "Flexible itinerary stops across Sipalay viewpoints and beaches",
      "Support for day-tour return or overnight 2D1N resort drop-off"
    ],
    "exclusions": [
      "Meals, resort day-use fees, and overnight accommodation",
      "Optional boat rides around Sugar Beach, Tinagong Dagat, or coves",
      "Personal expenses and ferry/flight tickets"
    ],
    "itinerary": [
      {
        "time": "05:30 AM",
        "activity": "Early Pickup in Dumaguete",
        "notes": "Depart Dumaguete City, Sibulan, or Dauin with your private van."
      },
      {
        "time": "09:30 AM",
        "activity": "Perth Paradise Viewpoint",
        "notes": "Take in the panoramic green islets and turquoise lagoon views in Sipalay."
      },
      {
        "time": "11:30 AM",
        "activity": "Sugar Beach & Lunch",
        "notes": "Relax along the wide shoreline and break for beachfront lunch."
      },
      {
        "time": "01:30 PM",
        "activity": "Tinagong Dagat & Punta Ballo",
        "notes": "Swim and take photos around the sheltered rocky coves."
      },
      {
        "time": "03:30 PM",
        "activity": "Resort Drop-off or Return Drive",
        "notes": "Check in for a 2D1N stay or head back along the southern coast."
      },
      {
        "time": "07:30 PM",
        "activity": "Dumaguete Drop-off (Day Trip)",
        "notes": "Return to your hotel or port in Dumaguete City."
      }
    ],
    // Gene - Dec, 25, 2026: replace Cebu hero with authentic Sipalay photos
    "images": {
      // "hero": "/images/hero/cebu-hero.jpg",
      "hero": "/images/destinations/sipalay-perth-paradise-2026.jpg",
      "gallery": [
        // "/images/hero/cebu-hero.jpg",
        // "/images/blog/apo-island.jpg"
        "/images/destinations/sipalay-perth-paradise-2026.jpg",
        "/images/destinations/sipalay-sugar-beach-2026.jpg",
        "/images/destinations/dumaguete-boulevard-2026.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "siquijor-island-highlights-day-tour",
    "slug": "siquijor-island-highlights-day-tour",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "SIQ-01",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP25",
    "code": "GTP25",
    "title": "Siquijor Island Day Tour: Paliton Beach, Cambugahay Falls & Lazi Convent",
    "category": "siquijor",
    "badge": "Popular",
    // Gene - Dec, 31, 2026: add estimated starting PHP group tiers for Siquijor Highlights day tour
    // "quoteOnly": true,
    "quoteOnly": false,
    "isEstimatedRate": true,
    "defaultPartnerId": "siquijor-ground-partner",
    "hubSlugs": ["siquijor-tours"],
    "tagline": "Private coastal loop covering Siquijor's best white beach, turquoise waterfall tiers, century-old Balete tree, and Spanish-era Lazi Convent.",
    "duration": "Full Day (8-10 Hours)",
    "pickupLocation": "Siquijor Port, Larena Port, or San Juan Resorts",
    // "priceFrom": 0,
    // "pricingTiers": [],
    "priceFrom": 1988,
    "pricingTiers": [
      { "pax": "2 persons", "pricePerPax": 3688 },
      { "pax": "3 persons", "pricePerPax": 2988 },
      { "pax": "4 persons", "pricePerPax": 2588 },
      { "pax": "5 persons", "pricePerPax": 2388 },
      { "pax": "6-7 persons", "pricePerPax": 2188 },
      { "pax": "8-9 persons", "pricePerPax": 2088 },
      { "pax": "10-12 persons", "pricePerPax": 1988 }
    ],
    "rateNote": "Estimated starting on-island private car/van benchmark. Tell us your travel date, resort or ferry arrival port, and group size to confirm your exact partner rate.",
    "highlights": [
      "White sand and palm-lined sunset shore at Paliton Beach",
      "Three-tiered turquoise swimming pools at Cambugahay Falls",
      "Historic San Isidro Labrador Church and Lazi Convent",
      "Photo stop at the 400-year-old Enchanted Balete Tree",
      "Private vehicle with flexible pacing around ferry arrival times"
    ],
    "inclusions": [
      "Private air-conditioned car or van with local Siquijor driver",
      "Fuel and parking fees around the coastal loop",
      "Port or San Juan resort pickup and drop-off",
      "Flexible itinerary pacing for your group"
    ],
    "exclusions": [
      "Ferry tickets to and from Siquijor or Larena Port",
      "Meals, rope swing fees, and individual spot entrance tickets",
      "Tour guide fee if requested separately"
    ],
    "itinerary": [
      {
        "time": "08:30 AM",
        "activity": "Port or Resort Pickup",
        "notes": "Meet your driver upon ferry arrival or at your San Juan accommodation."
      },
      {
        "time": "09:15 AM",
        "activity": "Old Enchanted Balete Tree",
        "notes": "Quick heritage stop and fish spa pond along the Lazi road."
      },
      {
        "time": "10:00 AM",
        "activity": "Lazi Church & Convent",
        "notes": "Walk through one of the largest heritage convents in the Philippines."
      },
      {
        "time": "11:00 AM",
        "activity": "Cambugahay Falls",
        "notes": "Swim and enjoy the multi-tier pools and optional bamboo rope swings."
      },
      {
        "time": "01:00 PM",
        "activity": "Coastal Lunch Break",
        "notes": "Stop at a San Juan beachfront cafe or local eatery."
      },
      {
        "time": "03:00 PM",
        "activity": "Paliton Beach & Return Drop-off",
        "notes": "Unwind by the water before heading back to your resort or port."
      }
    ],
    // Gene - Dec, 25, 2026: expand Siquijor highlights gallery to 4 local photos
    "images": {
      "hero": "/images/destinations/siquijor-paliton.jpg",
      "gallery": [
        "/images/destinations/siquijor-paliton.jpg",
        "/images/destinations/siquijor-cambugahay.jpg",
        "/images/destinations/siquijor-lazi-convent-2026.jpg",
        "/images/destinations/siquijor-salagdoong-2026.jpg"
      ]
    },
    "featured": false
  },
  {
    "id": "siquijor-waterfalls-coastal-escape",
    "slug": "siquijor-waterfalls-coastal-escape",
    // Gene - Dec, 24, 2026: standardize tour code with GENE-TP prefix
    // "code": "SIQ-02",
    // Gene - Dec, 24, 2026: shorten package code prefix to GTP
    // "code": "GENE-TP26",
    "code": "GTP26",
    "title": "Siquijor Waterfalls, Salagdoong Beach & Coastal Heritage Tour",
    "category": "siquijor",
    "badge": "Relaxing",
    // Gene - Dec, 31, 2026: add estimated starting PHP group tiers for Siquijor Waterfalls & Salagdoong tour
    // "quoteOnly": true,
    "quoteOnly": false,
    "isEstimatedRate": true,
    "defaultPartnerId": "siquijor-ground-partner",
    "hubSlugs": ["siquijor-tours"],
    "tagline": "Chasing Siquijor's quieter inland cascades, rocky turquoise coves, Salagdoong Beach, and scenic coastal viewpoints at an unhurried pace.",
    "duration": "Full Day (8-10 Hours)",
    "pickupLocation": "Siquijor Port, Larena Port, or San Juan Resorts",
    // "priceFrom": 0,
    // "pricingTiers": [],
    "priceFrom": 2088,
    "pricingTiers": [
      { "pax": "2 persons", "pricePerPax": 3788 },
      { "pax": "3 persons", "pricePerPax": 3088 },
      { "pax": "4 persons", "pricePerPax": 2688 },
      { "pax": "5 persons", "pricePerPax": 2488 },
      { "pax": "6-7 persons", "pricePerPax": 2288 },
      { "pax": "8-9 persons", "pricePerPax": 2188 },
      { "pax": "10-12 persons", "pricePerPax": 2088 }
    ],
    "rateNote": "Estimated starting on-island private car/van benchmark. Tell us your travel date, resort or ferry arrival port, and group size to confirm your exact partner rate.",
    "highlights": [
      "Morning swim at Cambugahay Falls and quieter Cangbangag Falls",
      "Cliffside coastal views and turquoise cove at Salagdoong Beach",
      "Drive beneath the tree canopy of the Salagdoong Man-Made Forest",
      "Chill afternoon stretch along Paliton Beach in San Juan",
      "100% private driver route with no rushed group stops"
    ],
    "inclusions": [
      "Private air-conditioned car or van with local driver",
      "Fuel and coastal loop parking fees",
      "Pickup and drop-off at Siquijor Port, Larena Port, or San Juan",
      "Route adjustments based on weather and ferry timing"
    ],
    "exclusions": [
      "Ferry tickets and terminal fees",
      "Spot entrance tickets, cliff-dive platform fees, and meals",
      "Personal expenses and optional activities"
    ],
    "itinerary": [
      {
        "time": "08:00 AM",
        "activity": "Pickup & Coastal Drive",
        "notes": "Start early to beat midday crowds at the waterfalls."
      },
      {
        "time": "09:00 AM",
        "activity": "Cambugahay Falls",
        "notes": "Relaxing morning dip across the turquoise cascade pools."
      },
      {
        "time": "10:45 AM",
        "activity": "Cangbangag Falls",
        "notes": "Quieter inland waterfall stop surrounded by forest greenery."
      },
      {
        "time": "12:15 PM",
        "activity": "Lunch & Salagdoong Forest Drive",
        "notes": "Eat in Maria or Lazi, then pass the shaded mahogany forest road."
      },
      {
        "time": "01:30 PM",
        "activity": "Salagdoong Beach",
        "notes": "Swim in the clear rocky cove and take in the ocean cliffs."
      },
      {
        "time": "04:00 PM",
        "activity": "Paliton Beach & Drop-off",
        "notes": "Easy afternoon wind-down before returning to your resort or port."
      }
    ],
    // Gene - Dec, 25, 2026: lead with Salagdoong Beach photo and include all 4 Siquijor shots
    "images": {
      // "hero": "/images/destinations/siquijor-cambugahay.jpg",
      "hero": "/images/destinations/siquijor-salagdoong-2026.jpg",
      "gallery": [
        "/images/destinations/siquijor-salagdoong-2026.jpg",
        "/images/destinations/siquijor-cambugahay.jpg",
        "/images/destinations/siquijor-paliton.jpg",
        "/images/destinations/siquijor-lazi-convent-2026.jpg"
      ]
    },
    "featured": false
  }
]

// Gene - Dec, 31, 2026: merge 21 core tours with 10 Visayas expansion packages and default partner assignments
import { visayasExpansionTours } from './toursVisayasExpansion'

export const tourPackages: TourPackage[] = [
  ...baseTourPackages.map(t => ({
    ...t,
    defaultPartnerId: t.defaultPartnerId || 'cebu-bohol-adventure'
  })),
  ...visayasExpansionTours
]
