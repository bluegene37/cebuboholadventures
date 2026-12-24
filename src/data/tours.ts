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

export const tourPackages: TourPackage[] = [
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

export const tourPackages: TourPackage[] = [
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
