// Gene - Dec, 24, 2026: keep the old 6-post blog array commented out below and load all 15 published posts from the WP backup
/*
// Gene - Oct 1, 2026: Authentic blog posts restored from WordPress backup database (post 309 'Blog, News & Guests Corner').
export interface BlogPost {
  id: number
  title: string
  slug: string
  date: string
  category: string
  author: string
  readTime: string
  image: string
  excerpt: string
  content: string
}

export const blogPosts: BlogPost[] = [
  {
    id: 1394,
    title: 'Sumilon Island - A Sanctuary Paradise of Southern Cebu',
    slug: 'sumilon-island-paradise-cebu',
    date: 'January 28, 2017',
    category: 'Island Hopping',
    author: 'Talia Salcedo',
    readTime: '4 min read',
    image: '/images/destinations/oslob.jpg',
    excerpt: 'Sumilon Island is a 24-hectare coral island off the coast of Oslob known for its shifting pristine white sandbar, crystal-clear turquoise waters, and thriving marine sanctuary.',
    content: `Sumilon Island is located off the southeastern tip of Cebu mainland in Oslob. Known as the first marine sanctuary in the Philippines created back in 1974, it boasts exceptional diving, snorkeling, and pristine beaches.\n\nThe famous sandbar changes shape and location depending on the season and ocean currents. Visitors on our Oslob + Sumilon island tour package enjoy complimentary boat transfers, lagoon kayaking, nature trekking along lighthouse trails, and snorkeling with colorful reef fish.`
  },
  {
    id: 1745,
    title: 'Tumalog Falls Tour - See the Enchanting Beauty of Tumalog Falls',
    slug: 'tumalog-falls-tour-package',
    date: 'April 4, 2017',
    category: 'Waterfalls & Nature',
    author: 'Cebu Bohol Adventure',
    readTime: '3 min read',
    image: '/images/destinations/badian.jpg',
    excerpt: 'Hidden amidst lush tropical jungle foliage in Oslob, Tumalog Falls features a soaring amphitheater cliff with cascading curtains of gentle turquoise rain mist.',
    content: `Also called the "Toslob Falls" or "Mag-ambak Falls", Tumalog is celebrated for its sheer scale and ethereal sheer drop. The delicate curtain of water splits into thousands of fine droplets as it glides over mossy limestone ledges into a pale blue shallow swimming basin.\n\nIt is an essential second stop immediately after swimming with the whale sharks in Tan-awan, Oslob.`
  },
  {
    id: 1775,
    title: 'Simala: The Monastery of the Holy Eucharist',
    slug: 'simala-monastery-holy-eucharist',
    date: 'April 15, 2017',
    category: 'Cultural & Pilgrimage',
    author: 'Talia Salcedo',
    readTime: '5 min read',
    image: '/images/destinations/moalboal.jpg',
    excerpt: 'Perched in the green hills of Sibonga, Cebu, the castle-like Monastery of the Holy Eucharist attracts thousands of devotees and travelers marveling at its architectural grandeur.',
    content: `Built by the Marian Monks of Eucharistic Adoration in 1998, the Simala Shrine looks like a European medieval castle with grand stone staircases, soaring spires, and peaceful prayer courtyards.\n\nVisitors come here to give thanks, light colored devotional candles (each representing blessings such as peace, good health, travels, and guidance), and marvel at the breathtaking scenery of southern Cebu.`
  },
  {
    id: 1923,
    title: 'Oslob - Whale Shark Watching Guide & Practical Tips',
    slug: 'oslob-whale-shark-watching',
    date: 'August 10, 2017',
    category: 'Wildlife & Marine',
    author: 'Cebu Bohol Adventure',
    readTime: '5 min read',
    image: '/images/slider/slide-3-whaleshark.jpg',
    excerpt: 'Everything you need to know about watching and snorkeling with the gentle giants (Butanding) in Tan-awan, Oslob, Cebu.',
    content: `Oslob whale shark interaction is one of the premier highlights of any Philippine vacation. Here are our top tips for a seamless experience:\n\n1. Early Morning Start: The sharks are active and fed between 6:00 AM and 11:30 AM. Our private packages pick you up from Cebu City/Mactan at 4:00 AM in air-conditioned comfort.\n2. Strictly eco-friendly: No physical touching, keep a 3-4 meter buffer, and refrain from toxic sunscreen lotions.\n3. Underwater cameras: GoPros and underwater gear are provided or can be rented on-site with assistance from local boatmen.`
  },
  {
    id: 3599,
    title: 'Cebu Bohol Adventure: A Legit Traveling Agency - Our History & Story',
    slug: 'cebu-bohol-adventure-know-your-agency-know-their-history',
    date: 'May 22, 2018',
    category: 'About Our Team',
    author: 'Gene Flores',
    readTime: '4 min read',
    image: '/images/logo-full.png',
    excerpt: 'Over 15 years of collective management experience delivering safe, dependable, and customizable private island tours across Cebu, Bohol, and neighboring regions.',
    content: `Starting as a local family-driven transport and travel service in Lapu-Lapu City, Cebu Bohol Adventure grew through word of mouth, personalized customer care, and relentless dedication to tourist safety.\n\nToday, we operate fully accredited private vans, private boat charters, and licensed DOT guides, ensuring every traveler leaves the Visayas with unforgettable memories.`
  },
  {
    id: 3769,
    title: 'Cebu Twin City Tour - The Best Historic & Cultural Itineraries',
    slug: 'cebu-twin-city-tour-the-best-itineraries',
    date: 'August 16, 2018',
    category: 'Heritage & City',
    author: 'Cebu Bohol Adventure',
    readTime: '4 min read',
    image: '/images/hero/cebu-hero.jpg',
    excerpt: 'Explore Magellan’s Cross, Basilica Minore del Santo Niño, Fort San Pedro, Temple of Leah, and Sirao Flower Garden in a single relaxing day.',
    content: `Cebu City is known as the "Queen City of the South" and the oldest Spanish settlement in the Philippines. Our Twin City Tour covers both historic downtown Cebu and the elevated mountain attractions of Busay.\n\nEnjoy panoramic views from Tops Lookout, visit the roman-inspired Temple of Leah, and take stunning photos at the Sirao Amsterdam Flower Garden.`
  }
]
*/

export interface BlogVideo {
  title: string
  url: string
}

// Gene - Dec, 31, 2026: import 4 topic-cluster planning guides for Siquijor, Manjuyod/Bais, Panglao, and Bantayan
import { visayasExpansionGuides } from './blogVisayasGuides'

export interface BlogPost {
  id: number
  title: string
  slug: string
  date: string
  category: string
  author: string
  readTime: string
  image: string
  excerpt: string
  content: string
  videos?: BlogVideo[]
  // Gene - Dec, 25, 2026: optional link to a matching tour package from the article modal
  relatedTourSlug?: string
  relatedTourLabel?: string
}

export const blogPosts: BlogPost[] = [
  // Gene - Dec, 30, 2026: add 3 more high-intent Visayas guides covering OceanJet ferries, Moalboal vs Oslob, and Dumaguete to Apo Island
  {
    "id": 4010,
    "title": "OceanJet Cebu to Bohol Ferry Guide (2026): Pier 1 Check-In, Luggage & Port Pickups",
    "slug": "oceanjet-cebu-to-bohol-ferry-guide-2026",
    "date": "December 30, 2026",
    "category": "Bohol Guides",
    "author": "Genexis Travel",
    "readTime": "5 min read",
    "image": "/images/tours/loboc-river.jpg",
    "excerpt": "Step-by-step Cebu Pier 1 boarding tips, check-in luggage fees, cabin class differences, and how to link your Tagbilaran arrival directly to a private Bohol tour.",
    "content": "Crossing from Cebu City to Tagbilaran Port in Bohol takes around 2 hours by OceanJet fast craft. The boat ride itself is straightforward, but travelers lose time at Cebu Pier 1 when they underestimate traffic, baggage check-in lines, and terminal fees.\n\nWhat to expect at Cebu Pier 1:\n\n1. Arrive 45 to 60 minutes early: Boarding gates close before departure, and peak morning boats (especially the 6:00 AM and 8:00 AM trips) fill up fast during weekends and holidays.\n2. Terminal fee and check-in counter: Bring small Philippine peso bills for the Pier 1 terminal fee. After security, check in your ticket to get a seat assignment.\n3. Luggage rules: Small backpacks and carry-on bags come with you to your seat, while rolling suitcases or larger bags are checked at the baggage counter for a small per-piece cash fee (usually PHP 50 to PHP 100 depending on bag size).\n4. Cabin choices: Tourist Class is air-conditioned indoor seating (bring a light jacket because the cabin gets chilly). Business Class sits on the upper deck with wider seats and faster boarding. Open Air sits at the back deck with sea breeze and no heavy AC.\n\nConnecting straight into a private Bohol tour:\n\nWhen you step off at Tagbilaran Seaport, dozens of freelance drivers crowd the exit gate. If you pre-arrange a private Bohol Countryside tour (GTP06) or a 2D1N/3D2N Cebu and Bohol combo, your driver waits outside the arrival gate with your name, loads your suitcases into the private sedan or Hi-Ace van, and starts the loop right away so you hit Baclayon Church, Corella Tarsier Sanctuary, Loboc River lunch, and Chocolate Hills without rushing.\n\nOn a day trip from Cebu, aim for the 6:00 AM outbound ferry and the 5:40 PM return boat so you have roughly 9 hours on the ground in Bohol. If you are staying overnight in Panglao, your driver drops you straight at your Alona Beach or Dauis resort after the Chocolate Hills stop. Message us your preferred travel date and headcount and we can bundle the round-trip ferry and private ground van into one clear quote.",
    "relatedTourSlug": "bohol-countryside-tour",
    "relatedTourLabel": "View Bohol Day Tour (GTP06)"
  },
  {
    "id": 4009,
    "title": "Moalboal vs. Oslob (2026): Which South Cebu Private Tour Fits Your Group?",
    "slug": "moalboal-vs-oslob-south-cebu-tour-guide",
    "date": "December 30, 2026",
    "category": "Cebu Guides",
    "author": "Genexis Travel",
    "readTime": "5 min read",
    "image": "/images/tours/moalboal-snorkeling.jpg",
    "excerpt": "Comparing drive times, wake-up hours, kid-friendliness, and 2026 private group costs for Moalboal sardines and Kawasan Falls versus Oslob whale sharks and Sumilon Island.",
    "content": "If you only have one or two days in South Cebu, the toughest decision is choosing between the west coast (Moalboal sardine run, sea turtles, and Kawasan Falls canyoneering) and the southeast coast (Oslob whale shark watching, Tumalog Falls, and Sumilon Island sandbar). Both sit 3 to 4 hours from Cebu City, but they feel very different on the ground.\n\nPick Moalboal + Kawasan (West Coast) if:\n\n- You want active water time: Snorkeling with millions of sardines right off Panagsama Beach plus sea turtles at Talisay Point, paired with trekking and waterfall jumps in Badian.\n- You prefer a slightly later start: Standard Cebu City pickup for Moalboal or Kawasan is around 5:00 AM to 6:00 AM instead of the pre-dawn Oslob rush.\n- Your group loves adventure or teens: Kawasan canyoneering is open to swimmers aged 12 and up; families with younger kids or seniors can swap canyoneering for a relaxed falls visit and Moalboal snorkeling.\n- Budget check: Our private Moalboal Sardine Run and Pescador package (GTP09) starts at PHP 2,288 per person for 12 guests (PHP 4,988 per person for 2 guests).\n\nPick Oslob + Sumilon + Tumalog (Southeast Coast) if:\n\n- You want the iconic whale shark boat encounter and white-sand Sumilon sandbar in one day.\n- You are traveling with non-swimmers, younger kids, or seniors who still want an easy boat experience without long river treks.\n- You do not mind an early 3:30 AM to 4:00 AM pickup from Cebu City or Mactan so you reach Tan-awan early before queues peak.\n- Budget check: Our private Oslob Whale Shark and Sumilon day tour (GTP01) starts at PHP 2,388 per person for 12 guests (PHP 4,888 per person for 2 guests), plus the standard Oslob foreign guest whale shark differential if applicable.\n\nCan you do both? Yes, and sleeping one night in South Cebu is much smarter than squeezing both coasts into one exhausting 16-hour day. Our 2D1N Moalboal and Oslob private package (GTP17, starting from PHP 5,833 per person for 12 pax) splits the driving cleanly so you actually enjoy both sides.",
    "relatedTourSlug": "2d1n-moalboal-oslob",
    "relatedTourLabel": "View 2D1N Moalboal & Oslob (GTP17)"
  },
  {
    "id": 4008,
    "title": "Dumaguete to Apo Island Turtle Snorkeling Guide (2026): Boats & Private Transfers",
    "slug": "dumaguete-to-apo-island-turtle-snorkeling-guide",
    "date": "December 30, 2026",
    "category": "Negros & Neighboring Islands",
    "author": "Genexis Travel",
    "readTime": "5 min read",
    "image": "/images/destinations/dumaguete-boulevard-2026.jpg",
    "excerpt": "How to pair Dumaguete City, Dauin, and Valencia with a smooth morning boat out from Malatapay to snorkel with green sea turtles at Apo Island.",
    "content": "Apo Island is one of the easiest places in the Philippines to swim beside wild green sea turtles right off a shallow volcanic shore. Because it sits just off the southern coast of Negros Oriental, Dumaguete City and Dauin make the cleanest base for a stress-free day trip.\n\nHow the day runs from Dumaguete:\n\n1. Private van pickup (around 6:30 AM to 7:00 AM): Our local ground team arranges private pickup from Dumaguete City hotels, Sibulan Airport (DGT), or Sibulan Port (right off the 25-minute RoRo from Liloan, South Cebu) and drives 40 minutes south to Malatapay Wharf in Zamboanguita.\n2. Outrigger boat crossing (30 to 40 minutes): Boats depart Malatapay in the morning when the Mindanao Sea is calmest. Pack a dry bag for phones and extra shirts because sea spray is common.\n3. Turtle Point and Coral Sanctuary: Local sanctuary guides accompany every snorkeling group. Keep a respectful distance from the feeding turtles, skip chemical sunscreen, and let your guide spot the clearest coral drop-offs.\n4. Afternoon pairing in Valencia or Dumaguete: Most groups return to Malatapay by early afternoon, leaving enough daylight to rinse off and visit Valencia highlands (Pulangbato Falls and Red Rock Hot Spring) or walk along Rizal Boulevard for sunset and sans rival pastries.\n\nPractical tips for groups:\n\n- Bring cash in small bills for sanctuary environmental fees, snorkeling mask/vest rentals, and island lunch.\n- If you are crossing over from Oslob or Badian in South Cebu, you can pair Apo Island with a Dumaguete or Siquijor multi-day loop without returning to Cebu City first.\n- Because Negros and Siquijor private trips depend on group size, pickup port, and boat charter capacity, send us your date and headcount for an exact private van and coordination quote.",
    "relatedTourSlug": "negros-dumaguete-tour",
    "relatedTourLabel": "View Dumaguete & Apo Tour (GTP23)"
  },
  // Gene - Dec, 30, 2026: add 3 high-intent Path A SEO guides targeting multi-island routes, private van group math, and CEB airport transfers
  {
    "id": 4007,
    "title": "Cebu, Bohol & Siquijor 4-Day Private Itinerary (2026): Ferry Routes & Real Group Budget",
    "slug": "cebu-bohol-siquijor-4-day-private-itinerary-cost-2026",
    "date": "December 30, 2026",
    "category": "Multi-Island Planning",
    "author": "Genexis Travel",
    "readTime": "6 min read",
    "image": "/images/destinations/siquijor-paliton.jpg",
    "excerpt": "How to connect South Cebu, Bohol, and Siquijor in 4 to 5 days without backtracking, including realistic ferry times and per-person private group costs.",
    "content": "Trying to fit Cebu, Bohol, and Siquijor into one short holiday is the most common planning headache in the Visayas. The mistake most travelers make is returning to Cebu City every night. Each round trip from Cebu City to Oslob or Moalboal burns 6 to 7 hours on the road, so a simple change in route order saves an entire day.\n\nA cleaner loop moves south through Cebu first, crosses the strait once, and avoids doubling back:\n\n1. Day 1 (South Cebu West Coast): Pick up from Mactan-Cebu Airport (CEB) or your Cebu City hotel early morning. Drive 3 hours southwest to Moalboal for the sardine run and sea turtle snorkeling, then continue to Badian for Kawasan Falls canyoneering. Sleep in Moalboal or Badian instead of driving back north.\n2. Day 2 (Oslob & Ferry Planning): Leave early for Oslob whale shark watching and Tumalog Falls (about 1.5 to 2 hours from Moalboal). From southern Cebu you have two practical ways forward: drive back up to Cebu Pier 1 for the 2-hour fast craft to Tagbilaran (Bohol), or cross south via Liloan Port to Sibulan (Dumaguete) in 25 minutes and take the 1-hour boat from Dumaguete Port to Siquijor.\n3. Day 3 (Bohol Countryside): Start from Tagbilaran Port or Panglao with a private car or van. Cover Baclayon Church, Tarsier Sanctuary in Corella, Loboc River floating lunch, Bilar Man-Made Forest, and the Chocolate Hills viewing deck before dropping off at your Panglao resort.\n4. Day 4 (Siquijor Add-On or Cebu Return): If you have a 4th full day, take the morning fast craft from Tagbilaran Port to Larena Port in Siquijor (about 90 minutes) for Cambugahay Falls, Lazi Convent, and Paliton Beach sunset. If you fly out of Cebu on Day 4, keep Siquijor for a 5-day plan and use Day 4 for a relaxed morning in Panglao or Cebu City heritage stops.\n\nReal private group budget check (2026): Standard per-head app tickets work fine for solo travelers doing one fixed day trip, but groups of 4 to 12 people almost always save money and hours with a private package. For example, our 4D3N Cebu, Moalboal, Oslob, and Bohol package (GTP22) starts at PHP 11,999 per person for a full 12-person van (around PHP 21,888 per person for a private couple), while a 3D2N Cebu and Bohol twin-island trip (GTP21) starts at PHP 9,488 per person for 12 pax. Siquijor and Dumaguete/Sipalay extensions are quoted separately based on ferry port and group size.\n\nBefore booking flights, check whether flying into Cebu (CEB) and flying out of Panglao (TAG) or Dumaguete (DGT) cuts out a return ferry. Build your rough route on our Trip Studio planner or message us on WhatsApp with your flight times and headcount so we can verify real port cutoffs before you pay anything.",
    "relatedTourSlug": "4d3n-cebu-moalboal-oslob-bohol",
    "relatedTourLabel": "View 4D3N Cebu & Bohol Combo (GTP22)"
  },
  {
    "id": 4006,
    "title": "Private Car & Van with Driver in Cebu & Bohol (2026): Real Per-Person Group Costs",
    "slug": "private-van-with-driver-cebu-bohol-rates-guide",
    "date": "December 30, 2026",
    "category": "Planning & Budgets",
    "author": "Genexis Travel",
    "readTime": "5 min read",
    "image": "/images/fleet/grandia-2022.jpg",
    "excerpt": "How private sedan, SUV, and Toyota Hi-Ace van pricing scales from 2 to 12 guests in Cebu and Bohol, plus what fits inside with suitcases.",
    "content": "Families and small friend groups traveling to Cebu or Bohol often compare booking separate tickets on big travel apps against hiring a private car or van with a local driver. The math shifts quickly once you have 3 or more people.\n\nWith a private charter, the vehicle cost is shared across your whole group instead of paying a fixed retail markup per head. On our active 2026 rates, a private Cebu-Mactan Twin City tour (GTP08) drops from PHP 2,600 per person for 2 guests down to PHP 1,000 per person for a group of 12. An Oslob Whale Shark and Sumilon day trip (GTP01) runs PHP 4,888 per person for 2 guests and drops to PHP 2,388 per person for 12 guests. A private Bohol Countryside day trip from Cebu (GTP06) starts at PHP 3,488 per person for 12 pax.\n\nChoosing the right vehicle size (especially with airport luggage):\n\n- Sedan (Toyota Vios or similar): Comfortable for 1 to 3 guests on day tours without large suitcases, or 2 guests with checked bags.\n- SUV / MPV (Toyota Innova or similar): Ideal for 3 to 5 guests on day tours, or 3 to 4 guests with full airport luggage.\n- Toyota Hi-Ace Commuter / Grandia Van: Fits up to 10 to 12 guests on day trips without suitcases. If your group is transferring between hotels or arriving straight from the airport with big rolling bags, plan for 7 to 9 guests per van so suitcases stack cleanly in the rear.\n- Mini-Bus / Coaster: Recommended once your party reaches 13 to 25 guests, quoted per route and travel date.\n\nWhy families usually pick private vans over joiner tours:\n\n1. You keep your luggage safely locked inside the van with your driver between check-out and your evening flight or ferry.\n2. You control pickup times, meal stops, and bathroom breaks, which matters a lot with kids or senior parents.\n3. You get one point of contact coordinating Cebu, Bohol, Siquijor, and Dumaguete ground partners instead of chasing different drivers on each island.\n\nEvery tour on Genexis Travel is 100% private with no stranger joiners. Check any package's group rate table to estimate your per-person cost in PHP, USD, EUR, AUD, SGD, JPY, CNY, or KRW, then send your travel date and luggage count so we can confirm the right vehicle before any deposit.",
    "relatedTourSlug": "3d2n-cebu-bohol-twin-island-tour",
    "relatedTourLabel": "View 3D2N Cebu & Bohol Package (GTP21)"
  },
  {
    "id": 4005,
    "title": "Mactan-Cebu Airport (CEB) Arrival Guide: Transfers to Oslob, Moalboal & Bohol Pier 1",
    "slug": "cebu-airport-to-oslob-moalboal-bohol-transfer-guide",
    "date": "December 30, 2026",
    "category": "Cebu Guides",
    "author": "Genexis Travel",
    "readTime": "5 min read",
    "image": "/images/tours/kawasan-lagoon-2026.jpg",
    "excerpt": "Real drive times from Mactan-Cebu International Airport (CEB) to Cebu Pier 1, Moalboal, Kawasan Falls, and Oslob, plus how to time day-one pickups.",
    "content": "Mactan-Cebu International Airport (CEB) sits on Mactan Island across the bridges from mainland Cebu City. Knowing real traffic and drive windows on arrival day keeps you from missing a Bohol ferry or spending your first afternoon stuck in rush-hour traffic.\n\nRealistic private-van travel times from CEB Airport:\n\n- Mactan Resorts (Lapu-Lapu / Punta Engano / Maribago): 15 to 35 minutes.\n- Cebu City Hotels (IT Park, Ayala, Fuente) and Cebu Pier 1 (OceanJet to Bohol): 35 to 60 minutes off-peak, or 60 to 90 minutes during weekday rush hours (7:00 AM to 9:30 AM and 4:30 PM to 7:30 PM).\n- Moalboal (Panagsama / White Beach): 3 to 3.5 hours via the southern highway and Barili road.\n- Badian / Kawasan Falls: 3.5 to 4 hours.\n- Oslob (Tan-awan Whale Shark area): 3.5 to 4.5 hours depending on south coastal traffic through Minglanilla and Carcar.\n\nPractical arrival tips that prevent missed connections:\n\n1. Going straight from CEB to Bohol: Give yourself at least 2.5 to 3 hours between flight touchdown and your OceanJet ferry departure at Cebu Pier 1. That covers immigration or baggage claim, the bridge crossing, pier check-in, and terminal fees.\n2. Landing early morning for South Cebu: If your flight lands around 5:00 AM to 7:00 AM, you can head straight to Moalboal or a Cebu City heritage tour with your bags inside the private van. For Oslob whale sharks, remember the viewing window closes around late morning (typically 11:30 AM to 12:00 PM), so flights landing after 6:30 AM are much better off sleeping in South Cebu first and doing whale sharks early the next morning.\n3. Late-night arrivals: Stay near Mactan or Cebu City on Night 1 and schedule a 3:30 AM to 4:00 AM private pickup for Oslob or a 5:00 AM pickup for Bohol Pier 1.\n\nAll Cebu ground pickups are handled with our Lapu-Lapu and Cebu transport partners right near the airport. Share your flight number, landing time, and hotel name when inquiring so we can match the right pickup time and vehicle for your bags.",
    "relatedTourSlug": "2d1n-moalboal-oslob",
    "relatedTourLabel": "View 2D1N Moalboal & Oslob (GTP17)"
  },
  // Gene - Dec, 25, 2026: add 4 current travel guides covering Bohol, Siquijor, Dumaguete-Sipalay, and Moalboal/Kawasan
  {
    "id": 4004,
    "title": "Bohol Day Trip from Cebu: Ferry Timing, Chocolate Hills, Tarsiers & Loboc River",
    "slug": "bohol-countryside-ferry-day-trip-guide",
    "date": "December 25, 2026",
    "category": "Bohol Guides",
    "author": "Genexis Travel",
    "readTime": "5 min read",
    "image": "/images/tours/chocolate-hills.jpg",
    "excerpt": "How to time the Cebu Pier 1 fast craft, order your countryside stops around midday crowds, and still catch an easy evening ferry back or drop off in Panglao.",
    "content": "You can see the main Bohol countryside sights in one day from Cebu if you catch the early boat. Most guests take the 6:00 AM fast craft from Cebu Pier 1 to Tagbilaran Port, which runs around two hours across the Bohol Strait. Plan to arrive at the pier 45 to 60 minutes before departure so check-in, baggage fees, and terminal security never feel rushed.\n\nOnce you step off at Tagbilaran Port, our Cebu and Bohol partner, Cebu Bohol Adventure, meets your group with a private car or van and follows a clockwise route that keeps driving short:\n\n1. Blood Compact Shrine and Baclayon Church: Quick heritage stops right along the coastal road east of Tagbilaran before the midday heat builds.\n2. Philippine Tarsier Sanctuary in Corella: Walk slowly along shaded forest trails with local spotters. Keep voices low and switch off camera flashes so the sleeping tarsiers are left in peace.\n3. Loboc River Floating Cruise: Aim for an 11:30 AM to 1:00 PM slot for lunch on the boat. It splits the day nicely and puts you under a roof during the hottest hour.\n4. Bilar Man-Made Forest: A cool two-kilometer stretch of tall mahogany trees on the road inland toward Carmen. Good for a short photo pull-over.\n5. Chocolate Hills Viewing Deck: Reaching Carmen in the early or mid-afternoon gives clear views across the limestone mounds. Optional ATV rides are available nearby if your group wants extra trail time.\n\nFrom Carmen, you can either roll back to Tagbilaran Port in time for the 5:40 PM fast craft to Cebu or ask your driver to drop you directly at your hotel in Panglao. Bring a light jacket because ferry cabins run cold, plus small peso bills for terminal fees, snacks, and optional rides.",
    "relatedTourSlug": "bohol-countryside-tour",
    "relatedTourLabel": "View Bohol Day Tour (GTP06)"
  },
  {
    "id": 4003,
    "title": "Siquijor Island Day Trip Guide: Paliton Beach, Cambugahay Falls & Lazi Convent",
    "slug": "siquijor-island-day-trip-guide",
    "date": "December 25, 2026",
    "category": "Siquijor Guides",
    "author": "Genexis Travel",
    "readTime": "5 min read",
    "image": "/images/destinations/siquijor-salagdoong-2026.jpg",
    "excerpt": "Practical ferry routes from Dumaguete and Bohol, the best loop order for Cambugahay Falls and Lazi Convent, and timing sunset at Paliton Beach.",
    "content": "Siquijor is small enough that you can circle its main beaches, waterfalls, and old stone churches in a single relaxed day. Most travelers arrive via fast craft from Dumaguete Port to Siquijor Pier (about 45 to 60 minutes) or from Tagbilaran Port in Bohol to Larena Port (about 90 minutes). If you plan to return the same day, double-check the last outgoing boat cutoff before setting your afternoon stops.\n\nA sensible private-car loop moves south and east from the port first so you hit the falls before tour vans bunch up:\n\n- Old Enchanted Balete Tree: A quick roadside stop in Lazi with a clear cold spring flowing under centuries-old roots.\n- San Isidro Labrador Church and Lazi Convent: Across the road sits a coral-stone church paired with a wide 19th-century hardwood convent shaded by acacia trees.\n- Cambugahay Falls: Three tiered pools of milky blue water fed by natural springs. Morning visits are calmer, and local guides help with the optional rope swings and bamboo rafts.\n- Salagdoong Beach or Cangbangag Falls: If you have extra hours, swing east to Maria for Salagdoong's rocky aquamarine cove and shaded molave forest drive, or pick quieter Cangbangag Falls inland.\n- Paliton Beach in San Juan: Wrap up around 3:30 PM to 5:30 PM for a calm swim and open views of Negros as the sun goes down.\n\nPack aqua shoes for slippery waterfall steps, a dry change of clothes, and small cash bills for local entrance fees and rope swing tips. Cell signal drops along a few inland bends, so save your hotel pin and ferry ticket offline before leaving port.",
    "relatedTourSlug": "siquijor-island-highlights-day-tour",
    "relatedTourLabel": "View Siquijor Day Tour (GTP25)"
  },
  {
    "id": 4002,
    "title": "Dumaguete to Sipalay Road Trip: Sugar Beach, Perth Paradise & Tinagong Dagat",
    "slug": "dumaguete-sipalay-road-trip-guide",
    "date": "December 25, 2026",
    "category": "Negros & Neighboring Islands",
    "author": "Genexis Travel",
    "readTime": "5 min read",
    "image": "/images/destinations/sipalay-perth-paradise-2026.jpg",
    "excerpt": "Planning the 3.5 to 4 hour coastal drive from Dumaguete to Sipalay, deciding between a day trip and 2D1N stay, and pairing stops with Valencia or Apo Island.",
    "content": "Private van trips across southern Negros are coordinated directly through Genexis Travel from Dumaguete. That makes Dumaguete City, Sibulan Airport (DGT), and Sibulan Port easy starting points for a coastal road trip west to Sipalay.\n\nThe drive from Dumaguete to Sipalay takes around 3.5 to 4 hours along the southern highway, passing quiet fishing towns, rice fields, and curving coastal stretches. Decide early whether you want a full-day trip or an overnight stay:\n\n- Full-day option: Leave Dumaguete around 5:30 AM, reach Perth Paradise viewing deck by mid-morning for the lagoon and karst islets, eat lunch by Sugar Beach, dip into the sheltered coves of Tinagong Dagat and Punta Ballo, and head back around 3:30 PM.\n- Overnight 2D1N option: Better if you prefer a slower pace. You get sunset directly on Sugar Beach, early-morning swimming before boats pick up, and an easy ride back to Dumaguete the next day.\n\nIf you have a second day in Negros Oriental, pair Sipalay with a lighter Dumaguete route: a walk along Rizal Boulevard, Valencia's red-rock Pulangbato Falls, or an early boat out from Malatapay to snorkel with sea turtles at Apo Island. Bring cash for Sipalay resort day-use fees and local eateries, and pack snacks and water for the highway stretch.",
    "relatedTourSlug": "negros-sipalay-tour",
    "relatedTourLabel": "View Sipalay Tour (GTP24)"
  },
  {
    "id": 4001,
    "title": "Moalboal Sardine Run & Kawasan Canyoneering: Planning Your South Cebu Adventure",
    "slug": "moalboal-sardine-run-kawasan-canyoneering-guide",
    "date": "December 25, 2026",
    "category": "Cebu Guides",
    "author": "Genexis Travel",
    "readTime": "5 min read",
    "image": "/images/tours/kawasan-lagoon-2026.jpg",
    "excerpt": "Early pickup times from Cebu City or Mactan, what to expect in Badian's river gorge, how Moalboal snorkeling works, and a straightforward packing list.",
    "content": "Southwestern Cebu packs two of the island's best outdoor days right next to each other: snorkeling Moalboal's sardine run and trekking down the Kanlaob River gorge to Kawasan Falls in Badian. Starting from Cebu City or Mactan between 4:00 AM and 5:00 AM skips southern highway traffic and puts you in the water while visibility and temperatures are comfortable.\n\nIn Moalboal, the dense sardine school sits just meters off Panagsama Beach year-round. You do not need to be a scuba diver to see it; a mask, snorkel, and life vest are enough from the shoreline. Many groups also visit nearby Talisay Point for green sea turtles and ride a boat out to Pescador Island to check the coral wall.\n\nDown the road in Badian, Kawasan canyoneering takes around three to four hours from the upper river drop-in to the main falls basin. Local guides lead every group and supply helmets and life vests. Cliff jumps go up to 30 feet or more, though every big jump has a walking trail around it if you prefer to skip the leap.\n\nWhat to pack for the day:\n- Grippy water shoes or sport sandals (avoid thin flip-flops on wet limestone)\n- Rash guard or quick-dry shirt plus extra dry clothes for the drive home\n- Waterproof phone pouch and dry towel from your hotel\n- Extra cash for optional on-site underwater camera rentals and lunch\n\nTravelers who prefer less rushing split these into a 2D1N Cebu City and Moalboal combo or keep Moalboal and Kawasan as separate day trips.",
    "relatedTourSlug": "moalboal-sardine-run-turtle-snorkeling",
    "relatedTourLabel": "View Moalboal Tour (GTP09)"
  },
  // Gene - Dec, 31, 2026: include 4 Visayas expansion planning guides right after Dec 2026 guides so top 3 previews stay synced
  ...visayasExpansionGuides,
  // Gene - Dec, 25, 2026: hide 2018 CBA promo post (typo title, old agency pitch)
  /*
  {
    "id": 3789,
    "title": "AFFFORDABLE TOUR PACKAGES for CEBU and BOHOL",
    "slug": "afffordable-tour-packages-for-cebu-and-bohol",
    "date": "August 25, 2018",
    "category": "Tour Packages",
    "author": "Syrene Lawan",
    "readTime": "4 min read",
    "image": "/images/blog/affordable-packages.jpg",
    "excerpt": "If you wanna explore the island of Cebu and Bohol then we are the perfect agency for you.",
    "content": "If you wanna explore the island of Cebu and Bohol then we are the perfect agency for you.\n\nCEBU BOHOL ADVENTURE - offers AFFORDABLE TOUR PACKAGES and CUSTOMIZED TOUR ITINERARIES fit for you, your friends and family.\n\nHistory:\n\n'The business was launched on December 2016, but the owner of CBA is not new to this industry. During early 2000's, Kuya Eli was already driving a taxi cab. Of course, that was not his own cab because he was not able to buy one for himself. For years of driving a cab, he learned and earned a lot of things about life and about businesses. But believe it or not, this is not the first company he ever founded. Before he established the CBA, Kuya Eli went through a lot of depression and tears because of failures and betrayals he not just once experienced but thrice. But despite of what happened to him, Kuya Eli never gave up and pursued his dream.'\n\nOur main destinations:\n\n- Oslob Whale watching\n\n- Tumalog falls\n\n- Sumilon Island\n\n- Kawasan falls (with or without canyoneering)\n\n- Caohagan Island\n\n- Gilutongan Island\n\n- Nalusuan Island\n\n- Simala Church\n\n- Chocolate Hills\n\n- Tarsier Viewing in Captivity\n\n- Bohol Biggest Python in Captivity\n\n- Billar Mahogany Man Made Forest\n\n- Blood Compact Shrine\n\n- Tour to Baclayon Church\n\n- Oldest Church\n\n- St. Peter’s Ruins Church\n\n- The Butterfly Garden\n\n- Hanging Bridge of Bohol\n\n- Sugbo Museum\n\n– Fort San Pedro\n\n– Heritage of Cebu Monument\n\n– Cebu Cathedral Church\n\n– San Diego House\n\n– Basilica del Sto Niño Church\n\n– Magellan’s Cross\n\n– Casa Gorordo\n\n– Taoist Temple\n\n– Temple of Leah\n\n– Lapu-Lapu Shrine\n\n– Guitar Factories\n\n- Panglao Island\n\n- Pescador Island\n\nFor other info\n\nvisit our website: https://travel.genexis.dev\n\nCompany name: Genexis Travel (with E.S. Happy Tours and Transport Services)\n\nCompany owner: Ely Boy Sumaya\n\nCompany tour specialist: SPO1 Rosalie Flores\n\nFew questions you might be asking too:\n\n- Are they legit?\n\nanswer: Yes. The company is registered and they do have license for operating this kind of services. All their vehicles are registered as well. hence, one of the personnel managing the itineraries is a police woman.\n\n2. Do they provide good service?\n\nanswer: Yes. They provide very satisfactory services according to their customers who shared their experiences online. They rate 5 star on both google and facebook. You don't believe it? well, see it for yourself via our verified guest reviews on our website.\n\n3. Are the rates for their services are reasonable?\n\nanswer: Very reasonable. If you look up on their website, you'll notice their mission and vision there in which they stated that they want to provide great service with affordable budget. Even their customers say so and plus, if you compare their rates from the others there is a big difference.\n\n4. How should I know they're not scammers?\n\nanswer: Well, you have several ways to do that. You can ask them for a picture of their license or investigate them since you have the phone number, the address, the name and everything."
  },
  */
  {
    "id": 3769,
    "title": "Cebu Twin City Tour - The Best Itineraries",
    "slug": "cebu-twin-city-tour-the-best-itineraries",
    "date": "August 16, 2018",
    "category": "Heritage & City",
    "author": "Syrene Lawan",
    "readTime": "3 min read",
    // Gene - Dec, 25, 2026: swap 467x350 thumbnail for 960x600 Fort San Pedro photo and link GTP08
    // "image": "/images/blog/cebu-twin-city.jpg",
    "image": "/images/tours/fort-san-pedro-2026.jpg",
    "excerpt": "In this twin city tour itinerary, it'll let you know, see and experience the rich history of Cebu dating back 1500's when Antonio Pigafetta documented Ferdinand Magellan's expedition that resulted in the first...",
    "content": "In this twin city tour itinerary, it'll let you know, see and experience the rich history of Cebu dating back 1500's when Antonio Pigafetta documented Ferdinand Magellan's expedition that resulted in the first circumnavigation of the world. But Magellan expedition stopped because he met his death in the battle of Mactan Cebu on April 27, 1521 at the hands of Datu Lapu-Lapu.\n\nCebu has definitely one of the most diverse day tours. Whether you love something historical, or a little bit into nature, this Itinerary will lead you to some of that and more of historical landmarks.\n\nMAIN DESTINATIONS\n\nSugbo Museum\n\nFORT SAN PEDRO\n\nHeritage Of Cebu Monument\n\nCebu Cathedral Church\n\nSan Diego House\n\n- Basilica del Santo Nino Church\n\n- Magellan's Cross\n\n- Casa Gorordo\n\n- Taoist Temple\n\n- Temple of Leah\n\n- Lapu-Lapu Shrine\n\n- Guitar Factories",
    "relatedTourSlug": "cebu-mactan-twin-city-tour",
    "relatedTourLabel": "View Twin City Tour (GTP08)"
  },
  // Gene - Dec, 25, 2026: hide off-scope Silay/Bacolod rough draft
  /*
  {
    "id": 3654,
    "title": "BALAY NEGRENSE",
    "slug": "balay-negrense",
    "date": "June 1, 2018",
    "category": "Negros & Neighboring Islands",
    "author": "Syrene Lawan",
    "readTime": "7 min read",
    "image": "/images/blog/balay-negrense.jpg",
    "excerpt": "Shortly after Spanish-American War and the Philippines had been ceded Spain to the United States, Victor decided to build another house right in the town of Silay (the exact date when this house was actually...",
    "content": "BALAY NEGRENSE\n\nBalay Negrense -Balcony\n\nShortly after Spanish-American War and the Philippines had been ceded Spain to the United States, Victor decided to build another house right in the town of Silay (the exact date when this house was actually constructed has yet to be determined). This is the very same house on5 de Noviembre Street that is now one of Silay City’s characteristic examples of turn-of-the-century architecture. It was a reflection of the exigencies of the times that a house in a town became necessary. The children had to be sent off to school. Prospects for other business ventures were opening up. One such venture was a brick factory which Victor built in the Mahmbulac area just behind the house on 5 de Noviembre Street\n\nARCHITECTURE\n\nBalay Negrense -stairway\n\nThe house is of the type called Balay na Bato, literally \"house of stone\", however, reflecting American colonial influences, the lower storey is not constructed of stone but of concrete. The foundation posts are made out of trunks of the balayong tree, a local hardwood; the floorboards are of the same material. The house's upper storey is constructed of wood topped with a roof of galvanized iron instead of tile (reflecting the late-19th century trend started in Manila owing to an rule discouraging the use of tiles in favor of then-novel hiero as roofing material in the aftermath of the 1880 Luzon earthquakes).\n\nThe marker of Balay Negrense.\n\nThe house has a four-metre high ceiling and large windows with ventanillas, smaller windows beneath the large windows with sliding panels that can be opened to admit the wind. The lower storey itself is elevated from ground level by a metre-high crawlspace, allowing the wooden foundations to be aired, preventing dampness from rotting the wood.\n\nBalay Negrense - Gaston Portrait\n\nHISTORY\n\nVictor Leopard Gaston was the second child of Yves Leopold Germain Gaston of Lisieux, France, and Prudencia Fernandez of Balayan, Batangas, Philippines. He was born on November 23, 1850, in the town of Silay, Negros Occidental.\n\nVictor’s early life\n\nWhen he was twelve years old, his father died on May 1863. Within a year after, his education, along with that of his older sister, Maria felicia, and his younger brother Fernando, was entrusted into the care of a Spanish European by the name of Don Soterro Nessi. Others may say that Nessi tortured them in order for them to learn the kind of lesson. Until then, it might be assumed that his credentials were worthy enough to have been approved by the French consul in Manila. Yves Leopard Germain Gaston had expressly specified in his last will and testament that the French Consul be consulted that no expense be spared in providing for the education of his children.\n\nBalay Negrense - Sala\n\nAnother piece of information about his childhood has been provided by his eldest living grandchild, Teresa Gaston Dacudao. She recalls that her Lolo Victor used to talk about a trip his father and he made with his father to France when he was seven years old. He remembered how happy both his father and his family were to see each other again, how happy his father’s family to know the young Victor. They did not stay long, he recalled, before returning once more to the Philippines.\n\nBesides this rather sketchy information about Victor’s early life, one should not neglect to mention the continued presence and therefore maternal influence of Prudencia Fernandez on Victor’s formative years. Prudencia Fernandez lived until 1875, the very same year that Victor turned 25. Coincidentally, it was also at this age that Victor assumed his full inheritance and its corresponding duties.\n\nRecords indicate that Victor probably shared the administrative responsibilities of his father’s estate with his brother-in-law, Manuel Suarez (who married his, Maria Felicia, in 1864), and then with Fernando when this also turned 25. No records have yet been found that indicate how the three heirs finally arranged to divide their inheritance and their responsibilities. It is clear, however, from an Estadistica report, that by 1897, Victor was in complete charge of the property known as Buenretito while Fernando was listed as owner of the property referred to as Binunga.\n\nBalay Negrense - dining area\n\nBalay Negrense -dining table for kids\n\nVictor was married to Filomena Maquiling in 1885 with whom he had the following children: Cenon, Emilio, Felix, Demetrio, Consolacion. Jose, German, Asuncion, Antonio, Victor, Rosario, Conception. Hardly anthyning is known about Filomena Maquiling except that she was a native Guinhalaran, Silay. Again, this is one of the area of future research for there must be living person perhaps who might provide information about her. Filomena Maquiling Gaston died in 19898 leaving her husband a widower at 48 years of age.\n\nAfter his mother’s death in 1875, Victor continued to live in the same house that Yves Leopold Germain Gaston Built in Buenretiro. It was however, moved from its original site to the present area where its ruin may still be views. All of Victor’s children may be presumed to have been born in that house.\n\nBalay Negrense - Guest area\n\nBalay Negrense - Guest area\n\nIn 1898, the year his wife, Filomena, died, Victor beckoned to his second son, Emilio, to come back to Negros from his studies in Manila and take over the supervision of Buenretiro. Emilio had just graduated from Ateneo de Manila and he had planned to stay on to take up studies to become a doctor. Dutifully, however, Emilio did as his father Victor asked him.\n\nVictor and his children divided their times between the two residencies as circumstances dictated. It was not until after World War II that Victor’s heirs were permanently deprived of their country home in Buenretiro. Used as officers’ Headquarter by the Japanese assigned to the area shortly after their occupation of the Philippines, it was burned to the ground in angry retaliation to the Japanese by the underground Filipino guerrilleros just before 1945.\n\nVictor did not live to see the destruction of his parent’s and his childhood home. He died on Octorber 19, 1927, in St. Paul’s Hospital in Iloilo City but was buried in Silay. Besides official documents relating to the deposition of his last will and testament and other pertinent data referring to his death, there are no other records, newspaper clippings, or personal correspondence that might tell us more about the latter part of his life.\n\nWe do, however, have the recollecting of his new remaining grandchildren. The referred interview with Teresa Gaston Dacudao brings out pivture of Victor on his later years as that of a serenity fulfilled man, thouroughly, enjoying his role as grandfather, content to leave the workings of his sugar land holdings to the next generation, and yet being fortunate enough to keep himself busy with the new project of running a brick factory. Following is a description of a normal say in the later life of Victor as related by his granddaughter.\n\nBalay Negrense - Kitchen\n\nHe would start each day going to Church. He did not go merely to hear mass but to pray his devotions and novena after the mass. So much so that he would not be back at his house until around ten. The rest of the morning was then devoted to reading the newspaper and doing paperwork at his office located in the first floor of his house.\n\nAfter lunch, he took the traditional siesta. Then at around four, he would set our toward his fruits orchard at the side of his house and go to the brick factory. If any of his grandchildren were at his house, as Teresa often was, they would go with him on these walks. Teresa remembers vividly the Igloo-shaped ovens were the bricks were baked, remembers the men with the long “palas” taking out the baked brick and setting them out to cool.¨\n\nThese remembrances along with those of his other grandchild, Antonio, finally evoke the following image of his personality: he was a quiet one though given to occasional outbursts of temper. He was also a very conservative person for he was never one to decide on an important issue without thinking long and hard about it, sometimes too long. According to his grandson, Antonio, had it been left completely up to him, his son Jose, would never have gone to the United States to study in 1906. It was his older son, Emilio, who made him see the importance of sending one of his sons to the United States. The Philippines was now a U.S. colony; English had to be learned; and above all, scientific and technical advances in the field of agriculture were being developed and taught in many American Universities.\n\nBalay Negrense -master's bedroom\n\nBalay Negrense - Bedroom\n\nSo the decision to send Jose to the United States was finally and painfully made. And yet Victor had one lingering concern, a concern related to many times by his own son, Jose: “Will Osing (as Jose was called by his family) be able to find enough rice to eat in the U.S? Despite the assurances that Osing would indeed find rice in America, Victor Gaston wanted to make sure, on the eve of his son’s departure, as Osing was locking his leather trunk, the quietly concerned but determined presence of Victor Leopold Gaston came into view, holdinf out a bag of rice: “Esto es, por siacaso, no podras encontrat arroz en seguida al llgar alli.”."
  },
  */
  {
    "id": 3628,
    "title": "MACTAN SHRINE: A bronze Statue Shrine or Lapu-Lapu Shrine",
    "slug": "mactan-shrine",
    "date": "May 31, 2018",
    "category": "Heritage & City",
    "author": "Syrene Lawan",
    "readTime": "6 min read",
    "image": "/images/blog/mactan-shrine.jpg",
    "excerpt": "MACTAN SHRINE: Lapu-Lapu Shrine is a 20 meters (66 ft.) bronze statue in Punta Engaño, Lapu-Lapu City, Cebu, Philippines, erected in honor of Lapu-Lapu, a native leader who defeated Spanish soldiers led by the...",
    "content": "MACTAN SHRINE: Lapu-Lapu Shrine is a 20 meters (66 ft.) bronze statue in Punta Engaño, Lapu-Lapu City, Cebu, Philippines, erected in honor of Lapu-Lapu, a native leader who defeated Spanish soldiers led by the Portuguese explorer Ferdinand Magelln in the 1521 Battle of Mactan.\n\nMactan Shrine or Lapu-Lapu Shrine is broze statue of Lapu-Lapu. Lapu-Lapu is regarded, retroactively, as the first Filipino hero. The government erected a statue in his honor in Mactan Island and renamed the town of Opon in Cebu to Lapu-Lapu City. A large statue of him, donated by South Korea, stands in the middle of Agrifina Circle in Rizal Park, Manila, replacing a fountain and roller skating rink. Lapu-Lapu appears on the official seal of the Philippine National Police. His face was used as the main design on the 1-centavo coin that was circulated in the Philippines from 1967 to 1974.\n\nMactan Shrine or Lapu-Lapu Shrine is considered one of the highly visited spot in the province of cebu.\n\nNow, the battle of Mactan is celebrated as a festival called Kadaugan sa Mactan (or the Victory in Mactan). A celebration reenacting the victory of Mactan people. This major attraction among local and foreign spectators is being organized by the local government of Mactan Island. The re-enaction of the event is the main event of this celebration which is played by famous local actors or other personalities.\n\nHISTORY\n\nReligion played an important part in the European continent, especially in the Christian religion. During the 1400s to 1500s, Spain built a strong empire to widen their territory across the globe by means of colonization. Spain had colonized many countries such as Brazil, Puerto Rico, Costa Rica, Mexico, Columbia, Argentina, Bolivia, Chile, Cuba, Dominican Republic, Ecuador, El Salvador, Equatorial Guinea, and Guatemala. Honduras, Mexico, Nicaragua, Panama, Paraguay, Peru, Venezuela and Uruguay. These are the first 15 countries where Spanish is still their official language. But to some other Spanish colonized countries such as Jamaica, Trinidad, Morocco and Belize, Spanish is no longer widely spoken and that includes our very own, the Philippines.\n\nIn order for us to fully understand why and how Spanish colonized, let’s go back first to where they were colonized too.\n\nTHE RECONQUISTA OF SPAIN\n\nDuring the year 711, the Moors or the Muslims who were living in the land of Morocco and Algeria invaded the Iberian Peninsula or to what they called “Al- ANDALUS”. The Iberian Peninsula is located in the far southwest of Europe. Today the majority of the peninsula includes the countries of Spain and Portugal. It is bordered by the Atlantic Ocean, the Mediterranean Sea, and the Pyrenees Mountains.\n\nThe Reconquista began in 718 when King Pelayo of the Visigoths defeated the Muslim army in Alcama at the Battle of Covadonga. This was the first significant victory of the Christians over the Moors by then, lots of individuals had the courage to fight against the Moors.\n\nOver the next several hundred years the Christians and the Moors would do battle. Charlemagne would halt the Moors advance at the borders of France, but taking back the peninsula would take over 700 years. There were many battles won and lost on both sides. Both sides also experienced internal struggles for power and civil war.\n\nDuring the latter part of the Reconquista, it was considered a holy war similar to the Crusades. The Catholic Church wanted the Muslims removed from Europe. Several military orders of the church such as the Order of Santiago and the Knights Templar fought in the Reconquista.\n\nAfter years of fighting, the nation of Spain was united when King Ferdinand of Aragon and Queen Isabella I of Castile were married in 1469. The land of Granada was still ruled by the Moors, however. Ferdinand and Isabella then turned their united forces on Grenada, taking it back in 1492 and ending the Reconquista. King Ferdinand and Queen Isabella were called the \"Catholic Monarchs\". It was Ferdinand and Isabella who authorized the expedition of Christopher Columbus in 1492. After the Reconquista, Muslims and Jews who lived in Spain were forced to convert to Christianity or they were expelled from the country.\n\nOn this very moment, Catholic Monarchs decided to spread Christian faith by force and other means plus the glory and the obtaining of golds.\n\nThe coming of Spanish in the Philippines\n\nFerdinand Magellan was a Portuguese explorer who was by then obsessed with spices and was looking for the best ones in the globe. During this year, barter system was used as a method of exchange. This system has been used for centuries and long before money was invented. People exchanged services and goods for other services and goods in return. And spices were in the demand.\n\nThis clever Magellan wanted to take an expedition to find this spice island he heard somewhere in Asia. But the Portugal Government didn’t agree with his plan. So instead, he flew to Spain and proposed his plan to the King. Fortunately, the king was intrigued by his proposal was willing to take the risk.\n\nMagellan sailed across the Pacific Ocean together with 3 ships the king sent. One day, as they were looking for a westward route, they landed on a small Homonhon Island in the Philippines. He was the first European to set foot in the island.\n\nBattle of Mactan\n\nFor some reason, Magellan fell in love with the island and wished to explore it more but they were natives living on it. To avoid problems, he talked with several chieftain or Datus of every tribe (Remember the Philippines was not united as it is now. Datus of each tribe ruled in every land they owned). Naïve as they were, all chieftain agreed but one did not. It was Lapu- Lapu, the other leader of Mactan (Mactan was reigned by Zula and Lapu-Lapu). As Magellan tries to pursue him, it was led to war after a repeated refusal from Lapu- Lapu. On April 27th of 1521, the battle ended on the shore of Mactan when Magellan was defeated.\n\nColonizing the Philippines\n\nSome of the European soldiers survived and sailed back to Spain. They told the king what had happened and surprisingly, the king was even more intrigued so he again sent another 5 ship expeditions who were led by:\n\n- Garcia Jofre Laoisa (1525)\n\n- Sebastian Cabot (1526)\n\n- Alvaro de Saavedra (1527)\n\n- Ruy Lopez de Villalobos (1542)\n\n- Miguel Lopez de Legaspi (1564)\n\nRuy Lopez de Villalobos is famous for naming several islands in the Philippines like the island he landed on was Mindanao, which he reached four months later – making him the first Spaniard to explore this particular island. He named it Mindanao \"Caesarea Karoli after the Holy Roman Emperor, Charles V of Spain.\n\nUpon him reaching the island of Tandaya (today Leyte), He named it “Las Islas Filipinas” as an honor to the crown prince, Philip II of Spain. It was later then made as an archipelago’s name.\n\nOn February 13th of 1565, Miguel Lopez de Legaspi’s expedition landed on Cebu Island. After a short struggle with the natives, he proceeded to Leyte, Camiguin, and Bohol. There he made a blood compact with Datu the chieftain Datu Sikatuna, as a sign of friendship.\n\nLegaspi was successful in obtaining the spices and gold due to his friendship with the Datu."
  },
  // Gene - Dec, 25, 2026: hide 2018 CBA company history post (belongs to partner, not Genexis Travel)
  /*
  {
    "id": 3599,
    "title": "Cebu Bohol Adventure: A legit travelling agency (their history story).",
    "slug": "cebu-bohol-adventure-know-your-agency-know-their-history",
    "date": "May 22, 2018",
    "category": "About Our Team",
    "author": "Syrene Lawan",
    "readTime": "6 min read",
    "image": "/images/blog/cba-history.jpg",
    "excerpt": "Cebu Bohol Adventure, a friendly traveling agency that caters you to wonderful destinations. But behind our smiles and success, there’s a man who put his everything, sacrificed a lot and made us what we are...",
    "content": "Cebu Bohol Adventure, a friendly traveling agency that caters you to wonderful destinations. But behind our smiles and success, there’s a man who put his everything, sacrificed a lot and made us what we are today.\n\nOur history is tragic, emotional, and full of tears and broken hearts. Cebu Bohol Adventure Company today or what they are today is because of the determination of a one-man named Ely Boy Sumaya, the running president of the Cebu Bohol adventure and the ES-HAPPY TOURS. He was just an ordinary man, driving a taxi cab as a living before he founded his own company. But believe it or not, Cebu bohol adventure and ES-HAPPY TOURS were not his first founding companies founded. Before he established the CBA, Kuya Ely or Eli went through a lot of depression and tears because of failures and betrayals he not just once experienced but thrice.\n\nDuring early 2000s Kuya Eli was already driving a taxi cab, of course, that was his cab because he was not able to buy one for himself. For years of driving a cab, he learned and earned a lot of things about life and about businesses.\n\nOn one sunny Day in Cebu, Kuya Eli met a Korean man, who changed his perspectives in life. They had a little chit-chat and the man liked him that much so he took Kuya Eli's phone number. For several days, that Korean man became his regular customer on a regular basis, including his friends. He would phoned Kuya Eli and would book a ride for him and his friends. On the other hand, Kuya Eli realized a lot of things. There was this light bulb moment he had on one of those days. That was when the idea of Travel and tours enter in the mind of Kuya Eli.\n\nKuya Eli was natural on both the outside and inside. Some would say that he’s a nice and a humble man. He loves to talk and people would find it very entertaining. Kuya Eli was always smiling which I believe that made him very approachable to everyone. His regular customers became his close friends. But there was an incident happened that made him kicked out of that certain taxi company he was first in. But he never gave up. For the second time, Kuya Eli entered to another taxi company and applied as again, a driver.\n\nThroughout the years he was with that company, Kuya Eli made sure that he should pay his cab rental every day to keep him in the company. But he’s against all odds. One day he just heard a news that he’s kicked out again. And for what reason? We’ll the company never received any of his payments. So he confronted this big fat lady, who was responsible for the records of his payment. But there’s none that was ever recorded. But later, the lady admitted only to him that she was not able to forward his payment because she spent it on some things personally. But no matter how he explains it to the head of the taxi company, there’s no way, he’s kicked out already and they will never have him back.\n\nDevastated he was, he went back to his beautiful hometown to relax his mind and heart. There he met his first ever co-founder who had brought his hopes up. It was a hotel manager, an ideal for such business. Together, they rented a van that would cost 24k per month and they would divide the payment into the half at the end of the month. During the first months, they would receive an income of 60k a month. Later, they argued because of not equal sharing of the income but that was settled right away.\n\nThe business grew and the demand from the customers increased as well. Kuya Eli was the happiest so they both decided to rent another unit of a van. During this moment the business became hectic and busy and it was time to Kuya Eli to let his partner manage the customer's accommodation and to let himself focus on marketing. That was then the time when he noticed the business’ acceleration were stagnant and was slowly on decreasing percent percent. He believed that it was so illogical. They had many cars, many customers but low on income and sometimes nothing, no income at all? How is that possible? That didn’t sound right.\n\nHe then decided to leave the business, but if he would do that immediately, how could he accommodate all customers who’re relying on him since he had no cars and the one renting the vans for the business was his partner since he had no papers to show that he was eligible. Kuya Eli didn’t graduate any degree or had a big-time job. He was just an ordinary man striving for life. So he feared that he’d lost all his customers too.\n\nThen he found his second partner, an engineer. This time they together bought an auto car but the sad thing was, it was under his partner’s name. Plus his partner had his own cars ready to be used for car rentals. So the two made a gentlemen’s agreement. Kuya Eli was lucky in this kind of business. The demand grew and so was the business. And it was again, too much for him to handle the business solely, so he made his partner manage the business and focus himself on marketing again. But as a lesson from his past experience, he required him to report every month for them to know the spending and the incomes. Until such time that he would not declare the incomes anymore and there was no money that was deposited on their shared bank account for the past few months. He wouldn’t see them anymore in every meeting. He had him every alibi ready.\n\nTo end everything Kuya Eli and his wife decided to sell their share by a certain amount but was never paid fully until today.\n\nKuya Eli returned to his hometown after of such happenings in his life and for the third time, he found his third partner an IT man. He knew the story of Kuya Eli. In fact, he was a relative. He knew too well that Kuya Eli was good in business so he offered himself to take it to the next level. This time Kuya Eli’s wife, a policewoman, was included in the business.\n\nKuya Eli explained the platform and the flow of the business to give this IT man an idea. So they created a website for travel and tours (note: Until today these three businesses that Kuya Eli established are still on the run, we won’t name them to avoid any problems). But to make the story short, for the third time he was again, deceived. Kuya Eli had cars this time so that IT man was responsible for marketing online and was supposed to forward the customers who booked online to him. But then later, Kuya Eli found out that they bought their own cars for them not forward any clients to them anymore.\n\nBut despite happened to him, Kuya Eli never gave up. Thanks to his supportive and loving wife who never left despite all the failures in life.\n\nOn November 2016, the desperate couple posted on BID FOR ME DUMAGUETE that they were looking for an IT man. On the other hand, Gene Ray Medel, a self-taught computer programmer, was praying for a new job since he left his old job in Manila and went home in Negros.\n\nThe post was seen by a family relative of Gene and immediately delivered the message to him. He then called the number that was given and according to Gene, he won’t forget Ate Rosa’s first words, “TABANGI KAMI BI” (Help us please). Ate Rosa told Gene the sad story and the two both agreed to meet in person.\n\nThe meeting happened few days after in a MAFIOSO CAFÉ in Dumaguete. It went nicely and Gene explained things that could be needed for the start-up business and that includes a website And ate Rosa told that they’re willing to provide any.\n\nThe business was launched on December and they struggled at the beginning. But through their work and determination, both of them now harvests what they’d sowed.\n\nKuya Eli manages the car rentals and is the one who accommodates the tourists while his wife, Rosa, entertains the customers online. Gene does the marketing, SEO and making the website stable and well-functioning.\n\nToday, the booking on their website alone is almost 20k a month, not to mention outside the website booking and their car rentals. Kuya Eli today has now over 23 cars, though some are still rents. Their likes on Facebook are almost a thousand and have over 400 followers on Instagram. They also top on google.\n\nPlease help reach our milestone by liking us on Facebook and rate us on Google. Thank You.\n\nIF YOU LIKE THE STORY PLEASE SHARE THIS TO FRIENDS AND PUT YOUR COMMENT ON THE COMMENT SECTION"
  },
  */
  {
    "id": 2242,
    // Gene - Dec, 25, 2026: clean clickbait title and dead link sign-off
    // "title": "The Dancing waves of Apo Island (YOU MUST READ THIS)",
    "title": "The Dancing Waves of Apo Island",
    "slug": "dancing-waves-apo-island-sea-turtle",
    "date": "February 4, 2018",
    "category": "Negros & Neighboring Islands",
    "author": "Genexis Travel",
    "readTime": "5 min read",
    "image": "/images/blog/apo-island.jpg",
    "excerpt": "APO ISLAND - THE MOST INTERESTING TOUR I EVER HAD.",
    "content": "APO ISLAND - THE MOST INTERESTING TOUR I EVER HAD.\n\nApo Island\n\nIt was a sudden trip. All I remember was the laughter we shared and how amazing that trip was. Summer’s getting nearer in the Philippines again and it’s so nostalgic that before everything came to reality I had the same anticipation for that summer to do. Before that trip happened my friend was so happy finding out I was okay after all the examination I have been through. I was a bit feeling ill that day so we spent the whole day at the hospital. Later that day, after the doctor had pronounced that I was actually okay, he bursted into such happiness and uttered: “We need to do some celebrations.” And then the next thing I knew was, he’s packing things already. By the next morning he picked me at my apartelle together with his good neighbor who will be taking us to our destination. Little did I knew that we’re not actually going alone but rather mixed with other tourists from China and Sweden. It was pretty awkward because everyone was speaking in different languages. But all I am sure was, everyone was excited to experience new adventure that that island will bring. I do not have any idea about the island nor about its history. All I know was a lot people wants to visit the island so badly. To avoid awkwardness, I made a small talk with the Chinese people but unfortunately only one of them could really understand English. The Swedish couple are too far from me so there’s no way for me to have their attention.\n\nWithout noticing, we already arrived at the port of Malatapay where we’ll be riding a boat towards the island.\n\nApo island with friends\n\nWhile we’re waiting for the boat to get us, I took some pictures around while my friend was having small talks with Swedish couple. Since Chinese people could not understand him, sign language was used instead. But not totally the right sign language of course, it was just for the purpose of communication in the group.\n\nFinally the boat arrived to get us and before we aboard, smiles can be seen on everyone’s faces. As we climb on the boat one of the guys took our stuffs away. At first I wonder why? They also warned us to keep our gadgets safe and be sure that are kept but then they decided to take it too. Hesitations were on us. Of course we want to capture the moment but they won’t let us? But then, without another word we gave it all to them. Except for my friend for he really insisted to keep it by himself.\n\nSo everyone was on the boat. Before we go, they gave us life jackets and all were busy putting them on. 5 minutes later, engine started and we’re all good to go. The sea looked calm and seemed at peace so I thought there’s nothing to worry about. Not too far from the port the sea were in motion, going in different paces making those crazy big and small waves. As you look unto it, they are like dancing and dancing and dancing. And the most beautiful part was, try to imagine the Philippines’ type of boat. It has nothing to protect us whenever something ever happen, except the life jackets that we’re wearing but that’s not enough. So, no windshield or anything just a small boat enough for passengers to sit. So whenever the big waves hit us water went flashing unto our faces. You know the sea water is kind of salty right? And it’s very painful even just a small amount of it will get into our eyes. So in the middle of the ocean we’re screaming. The Chinese people were covering their faces, others were trying to make sure they won’t be thrown out. And I was in the front of the boat. The boat had nothing to protect me plus I was not wearing life jacket because I am too small for it. The life jacket won’t fit in me so I decided not to put them on. And while that was happening I regret of not putting it after all. But I can’t move or else I’ll be thrown out, I can’t even open my eyes because water keep flashing my on face. So there, I was hugging the pole, closing my eyes and scream as loud as I can.\n\n10 minutes past and I notice that they are not screaming anymore they were actually laughing. They had fun. So I decided to slowly look back to see them. They were on the same position except that fear cannot be seen on their eyes and faces but rather enjoyment. As I was screaming, they were laughing. After that, I look around and realized that it was not actually scary at all. I’m sure the boat was designed for that waves and they have reinforcement to whatever may something happen. Then, I decided to take it as fun. And the faster we go the more exciting it was. For the rest of the minutes that we’re on the boat, screaming can’t be heard anymore. It was replace by laughter brought of happiness we felt.\n\nAfter 30 minutes of breathe taking on the boat across the sea, we finally arrived in Apo Island. Same thing as always. My friend and I roamed the Island, the Swedish couple did their own stuffs too. They were diving together with the sea turtle and Chinese people were on their own crazy ways of having fun.\n\nApo island sea turtle sanctuary\n\nApo Island white sand area\n\nApo island amazing rocks curved by sea water\n\nWe met new friends, young ones and old ones. Locals and foreigners. But the most memorable moment was, how we laugh. That was a unique event in my life of how different people, different culture, different language cared and shared fun. We know we live in a wonderful world that is full of beauty, charm and adventure. Every individual is a normal traveler who are hungry for the next challenge. Let it be a freedom to express oneself. An expression of an adventurous soul. The world moves at a slower place more becoming rational place of bustling cities. Every story is unique. Every story has a golden meaning and every story must to be told. And this is the story how we unite the differences.\n\n-Syrene Lawan\n\nPlan an Apo Island day trip from Dumaguete with Genexis Travel."
  },
  {
    "id": 2029,
    "title": "Top 5 Cebu spots",
    "slug": "top-5-cebu-spots",
    "date": "November 15, 2017",
    "category": "Cebu Guides",
    "author": "Syrene Lawan",
    "readTime": "5 min read",
    "image": "/images/blog/top-5-cebu.jpg",
    "excerpt": "How badly it is for me to explore the island of Cebu. I’ve been dreaming to be in a place where I can breathe, relax and let the wind take me away for a moment. We all have that one place in mind. A place...",
    // Gene - Dec, 25, 2026: update island count and move raw Vimeo URL into videos array
    "content": "Top 5 Cebu spots\n\nHow badly it is for me to explore the island of Cebu. I’ve been dreaming to be in a place where I can breathe, relax and let the wind take me away for a moment. We all have that one place in mind. A place where you think you’ll find inspiration or a chance just to be with yourself. Cebu is not a bad choice I think. People are just misunderstanding the place because natives there are speaking in a loud and hard way, and just like other people, you’ll get scared or what, but for me, I find it cool though they’re like nice gangsters yelling at each other. Nonetheless, they are great in everything. If you are following this site and was able to read our blog about their music, they’re great! Totally.\n\n(TRY READ THIS ONE AND LISTEN TO THEIR MUSIC IF YOU HAVEN’T YET. Top 10 Cebuano/Bisaya Music).\n\nSome Filipino singers are native to Cebu including those have become legendary. People are not just great in Cebu but as well as the sceneries. Cebu has a very nice archipelago. Along with over 7,600 islands in the Philippines, wonders in Cebu are everywhere. The Island raises its flag higher than other does. So let me tell you our top 5 Cebu spots. For years of catering tourists and providing them good services, we figured out people would always and always choose these 5 places. Although not all of them are mentioned together one of them will ever be missing.\n\nPeople, there are just coming and going. No days that these places are empty whether its schooldays, holidays or even busy days. Not just because they are popular on the internet but of course they brought much fun to tourists and locals. So here they are.\n\nTOP 5: SIMALA CHURCH\n\nThe holy place is commonly known by locals as “Birhen sa Simala church” and is located in the southern part of Cebu, which is known as the haven of natural sceneries. But the place is specifically situated in Marian Hills, Lindogon, Simala, Sibonga, Cebu. Lots of devotees, believers, and visitors visit the place and some were indeed to witnessed miracles. Their testimonials sprawled out the country and made it popular. Rumor has it that there were times that the replica image of Virgin Mary was able to shed some bloody tears. And whether it maybe believers or nonbelievers, people never fail to visit the Monastery of the Holy Eucharist.\n\nThe Simala Church is not just famous for its miracles but also the architectural structure is in elegant style and real warmth. It is somewhat like inspired by those centuries-old Euro-Spanish churches and cathedrals way back then. It deserves to be in top 5 Cebu spots.\n\nTOP 4: TUMALOG FALLS\n\nNo one could ever express how wonderful it is. Like you’re in the middle of a majestic place full of mysteries. Imagine a tall wall, consider a hundred meters high with drizzling of cold water cascading downwards forming like fairy dust and perfectly falls into a shallow bluish pool. How spectacular it is and deserves to be in top 5 Cebu spots.\n\nTOP 3: SUMILON ISLAND\n\nYou can definitely enjoy a day or even spend the whole weekend vacation with your friends or family on the Island without getting bored. Hiking, deep sea diving, windsurfing, snorkeling, and biking are just some of the things you can do there. So, It deserves to be in top 5 Cebu spots.\n\nTOP 2: KAWASAN FALLS\n\nThe real voyage of discovery consists of not seeing new landscapes, but in having new eyes. For just 130 kilometers from Cebu city, you will locate the beauty of nature at its best the “KAWASAN FALLS”. One of Cebu’s most promising rendezvous holds the three-stages of cascading clear turquoise water from the mountain in the midst of the jungle and the people’s choice for a perfect getaway destination. There are so many activities you can do in Kawasan. You are not just enjoying the nature but also you bonding with different people. Clearly, it is in top 5 Cebu spots. Kawasan Falls is one of our favorite stops in South Cebu.\n\nTOP 1: OSLOB-WHALE SHARK\n\nAnticipation had been mounting for us when we went there. Who would not? You’ll get to see the whale sharks up close. Isn’t that amazing? For us being there was not just to go with the trend or just to see them. But for us, we went there to know more about what we do not know especially about these species and about the ocean because there are things that are yet unseen. This is my top in top 5 Cebu spots.\n\nCheck out our South Cebu packages or message Genexis Travel to plan your visit.",
    "videos": [
      {
        "title": "Simala Shrine Tour Preview",
        "url": "https://vimeo.com/183166769"
      }
    ]
  },
  {
    "id": 1923,
    "title": "Oslob - Whale Shark watching",
    "slug": "oslob-whale-shark-watching",
    "date": "August 10, 2017",
    "category": "Wildlife & Marine",
    "author": "Syrene Lawan",
    "readTime": "4 min read",
    "image": "/images/blog/oslob-whale-shark.jpg",
    "excerpt": "Oslob whale shark is one of Philippine's pride and is known worldwide due to its marvelous beauty. There are lots of sceneries that can be located there and some are still being discovered. In this article...",
    // Gene - Dec, 25, 2026: update outdated 2017 Oslob fee note, drop raw site URL, and link GTP01
    "content": "Oslob whale shark watching\n\nOslob whale shark is one of Philippine's pride and is known worldwide due to its marvelous beauty. There are lots of sceneries that can be located there and some are still being discovered. In this article let's be focused on one of its attractions that stands the most, the \"Whale Sharks\" in Oslob, Cebu.\n\nThe whale shark or the Rhincodon Typus is one of the world's gentlest giants. In the Philippines, it is called \"butanding\" but some are calling it \"tuki\". Its head is flattened and has a very wide mouth that is positioned at the tip of the snout. The dorsal fin is particularly large and has a half-moon shape tail. By prying into its pattern, you'll be amazed how distinct it is. It has dark- grayish-blue color on its back while having some arrays of pale blotches on its sides. Stout ridges travel the length of the body, ending at the tail of the shaft with five massive gills occurred on the side of its head. Within these a sieve-like, a structure of cartilage can be found too. Inside of its mouth, there are hundreds of tiny teeth found although the function of these is still unknown.\n\nOslob whale shark video\n\nHISTORY\n\nOslob whale shark watching started last September 2011. It took the world's attention when the news hit the internet in the same year. The town of Oslob has always been the community of fisher folks who make a quiet living in the sea. The town was very quiet and progress was not really taking place. Even since they can remember, they have lived with the baby sharks and were always present in their area. As the matter of fact, these baby sharks were of thought as a threat to their livelihood because fishes were scared away. Since then, fisher folks would swat their paddles to make those whale shark go away from the area but still they keep coming back. As were the only ones left to be caught, some of them were slain as food. This had gone for years after years.\n\nBack around 2008-2010, a Korean diver had the idea about these baby sharks and he wanted to see them up close. Immediately, he looked for a boatman who can cruise him near these little sharks. After he found one, he paid him three times than the boatman's whole month earnings. And this had gone for several months. He started to notice that it's more profitable to cater viewers than to his usual job, catching fishes. He then started living a better life and even got his children enrolled in school. For many months of doing the job, he was also able to build a more sturdy shelter and bought a flat screened telly. One occasion he had a drink with his fellow folks and he unintentionally disclosed of how he earned that much. After his neighbors knew about it, they began giving tours by themselves.\n\nABOUT THE FEES\n\nThe government heard about it they extended their arms to the fisher folks. And that is to provide a structure where the fisher folks will be the largest beneficiary. Municipal fees change over time, and current snorkeling rates are generally around PHP 500 for local guests and PHP 1,000 for foreign visitors, which helps support the boatmen and municipal upkeep. Check our Oslob package details for the latest inclusions before booking.\n\nThese creatures are inherently curious and will sometimes swim towards humans. If they do, do your best to calm and swim aside. Having such an opportunity as that is one of the best parts of your life so enjoy to the fullest.\n\nIf you want to rent a car or van across Cebu, Bohol, Negros, or Siquijor, contact Genexis Travel.",
    "videos": [
      {
        "title": "Oslob Whale Shark Video",
        "url": "https://www.youtube.com/watch?v=ZsFw2xf7vhI"
      }
    ],
    "relatedTourSlug": "oslob-whale-shark-tumalog-falls",
    "relatedTourLabel": "View Oslob Day Tour (GTP01)"
  },
  {
    "id": 1866,
    "title": "NATURE’S WONDERS IN VALENCIA near DUMAGUETE CITY",
    "slug": "natures-wonders-valencia",
    "date": "June 22, 2017",
    "category": "Negros & Neighboring Islands",
    "author": "Genexis Travel",
    "readTime": "4 min read",
    "image": "/images/blog/valencia-pulang-bato.jpg",
    "excerpt": "Just a short drive away from Dumaguete City is the town of Valencia, also located in Negros Oriental. It only took us about 20 minutes to be prepared to have that jaw-dropping view of the place.",
    "content": "NATURE’S WONDERS IN VALENCIA\n\nJust a short drive away from Dumaguete City is the town of Valencia, also located in Negros Oriental. It only took us about 20 minutes to be prepared to have that jaw-dropping view of the place.\n\nI and my mates have it in our itinerary to see the famous Pulang Bato. Much to our awe, the way going to that place is much much more amazing.\n\nWe took a van going to Valencia. During the first few minutes, we were anticipating of what Pulang Bato might look like – if the rocks would really be bloody red! By then, we were passing-by some houses typical of a rural area. Everyone’s excited to reach our destination. We were already seeing rivers with big rocks, but then those rocks were all in white and brown, so we kept on moving.\n\nOohlala! Who gets to see in the cities waterfalls by the wayside?! You will be able to see plenty there! We even stopped and have our pictures taken in one of the waterfalls. It was so cool! The droplets from the waterfalls were enough to cool down the summer heat. After some picture taking, we moved on. Not long before we reached our destination, we get to experience one of the most amazing experiences one could have.\n\nFrom cool waterfalls by the wayside to smoking hot mountainside, literally! A naturally smoking mountainside! We stopped and immediately jumped out of the van again to get a closer look at the scene. Everyone concluded that the smoke was caused by the sulfur coming out of the rocks. Indeed, the smell of the place was that of sulfur. We already knew the smell of sulfur for we were not unfamiliar of it as everyone had already gone to Mambukal, one of the mountain resorts in Negros Occidental (I recommend you visit that place, too!) Back to the smoky mountain high; as every traveler would do, another picture taking was done in the place. We sure would not want to leave the place, but we have to travel on.\n\nFinally, we are about to reach Pulang Bato. But we had one predicament. The driver of the van hesitated to cross the bridge with overflowing water caused by a river. Yes! Before we could reach Pulang Bato, we have to cross a cemented path with overflowing river.\n\nAs everyone was highly adventurous, we get to convince the driver that his van could pass by without being dragged by the riverflow. Hurray! We were able to safely get to Pulang Bato! It was indeed a beautiful place. Seeing the place “up close and personal” was twice the fun! For besides seeing the red rocks encompassing the view, the said place has two waterfalls. It was in fact also called the Twin Falls.\n\nEveryone was excited to have a free massage on the gushing waters. But not me! The water was so cold! So I just took pictures for souvenirs.\n\nA one cool trip was about to end, but on our way going back to Dumaguete, we just could not get enough of our amazement with the smoky mountain. We stopped-by again and loaded our cameras with pictures of that place.\n\nOh dear Valencia, we just couldn’t get enough of you! Surely, I would be back for more adventures in the place for there are plenty of nature ’s best I have yet to see in Valencia!",
    "videos": [
      {
        "title": "Valencia & Pulang Bato Falls near Dumaguete",
        "url": "https://www.youtube.com/watch?v=4A-dXsN2fcE"
      }
    ]
  },
  // Gene - Dec, 25, 2026: hide off-scope Bais/Manjuyod post mentioning CBA manager
  /*
  {
    "id": 1837,
    "title": "Manjuyod White Sand Bar - Defines a perfect Adventure",
    "slug": "manjuyod-white-sand-bar",
    "date": "May 28, 2017",
    "category": "Negros & Neighboring Islands",
    "author": "Syrene Lawan",
    "readTime": "5 min read",
    "image": "/images/blog/manjuyod-sandbar.jpg",
    "excerpt": "Manjuyod White Sand Bar is the Maldives of Philippines. We all know that Maldives is known for its beautiful beaches, blue lagoons, extensive reefs and also being one of the most relaxing places in the world....",
    "content": "DEFINE ME A PERFECT ADVENTURE\n\nManjuyod White Sand Bar is the Maldives of Philippines. We all know that Maldives is known for its beautiful beaches, blue lagoons, extensive reefs and also being one of the most relaxing places in the world. So come to think of putting Maldives in the Philippines? Well, that simply means we don’t have to travel abroad just to see those spectacular spots in Maldives. Our very own Philippines is rich and covered with lots of beautiful tourist attractions. And you should not be shocked if there is a place located on Negros Island, the Philippines looks like Maldives. Just recently, our team Cebu Bohol Adventure visited - a place which many people considered as Maldives of the Philippines.\n\nBasically, Manjuyod White Sand Bar is pristine of 7 kilometer stretch of premium white sand. It is an island towards the North Bais Bay in the Tañon Strait that emerges only during low tides.\n\nIf you do not have any idea about the place, just look at this video and imagine the beauty of it.\n\nWith no sleep from work, I never thought that trip would give us perfect day adventure. And we traveled 58 km. north way to our next trip adventure. We arrived at the Manjuyod town by exactly 8 am because we had a private car and it'll take 2-3 hours to get there if you'll take a bus. On your way to Manjuyod town, historical buildings preserved from the Spanish era displayed along the road.\n\nThe scent of the sea from Manjuyod White Sand Bar, ould almost be smell when we arrived at Manjuyod town. Since we’re all new to the place and we do not want to get lost, the CBA manager contacted someone to lead our way to the pier where we will be riding on the motorboat (Bangka) to reach the white sandbar. On our way to the pier, cows and goats blocked us and seemed like they don't want us to pass the way. So cute but we arrived at the pier safely.\n\nFrom the pier, we need to travel 30 minutes to cross the ocean using the Pinoy boat called “bangka”. I could feel the excitement we had while we were our the way towards the sandbar. Far from the place, I cannot exactly see what they were doing but it seemed like there were people walking on the water. But as we’re getting closer and closer, I find myself funny finding out that they were not actually walking on the water but on the sand. And that’s the island already. I thought the place was just a typical island cover with beaches and it’s white sand but I was totally wrong.\n\nThe island was like the appearing sand in the middle of the sea. I was in awe of the place that I was really standing on the small portion of appearing island in the middle of the sea. During the night the island will not be visible and the cottages were like floating houses in the middle of the ocean. You know what I mean? Sure thing it’s fun. It is really fun. But I am just thinking of your own safety.But For those who love adventures, I think you should try it and you will be enjoying.\n\nThe water was so clear with a shade of very light blue. By that, you can clearly see some aquatic animals living in the area clustering below the water. The sand was so soft and the wind blew so nicely like caressing your skin. And you can definitely smell the scent of the ocean and can taste the saltiness of the air. I enjoyed the place. I can’t help myself but smile.\n\nDifferent people, different races, and nationalities gathered in the area as well. Although some of them were not understandable (I am referring to the language) but you can see the fun and enjoyment on their faces. They were in their own style how to capture a good picture. Some were in their best swimsuit attires and some were on their own craziness. I loved seeing them having fun. If you love food trip, their vendors selling tropical foods in the area too. Well, that’s it then.\n\nMy colleagues and I had so much fun. It so sad that it’s ending but I am happy with what it was (credits to Taylor Swift). The beauty of that natural scenery was witnessed by everyone on that moment, in that place, and would be another story to be told. When you are there, it’s like you are certifying the presence of the island to give happiness and those who are lost and to those who wander. But only brave ones are capable of seeing the dawn of the island.\n\nAlso, read Sumilon Island- a Sanctuary Paradise.",
    "videos": [
      {
        "title": "Manjuyod White Sand Bar Overview",
        "url": "https://www.youtube.com/watch?v=45Yiljq9x2M"
      },
      {
        "title": "Manjuyod White Sand Bar Trip",
        "url": "https://www.youtube.com/watch?v=IntLvpR8gow"
      }
    ]
  },
  */
  {
    "id": 1775,
    "title": "Simala: The Monastery of the Holy Eucharist",
    "slug": "simala-monastery-holy-eucharist",
    "date": "April 15, 2017",
    "category": "Cultural & Pilgrimage",
    "author": "Syrene Lawan",
    "readTime": "6 min read",
    // Gene - Dec, 25, 2026: swap 620x465 blog photo for 1024x685 Simala photo and move Vimeo link to videos array
    // "image": "/images/blog/simala-shrine.jpg",
    "image": "/images/tours/simala-shrine.jpg",
    "excerpt": "The holy place is commonly known by locals as \"Birhen sa Simala church\" and is located in the southern part of Cebu, which is known as the haven of natural sceneries. But the place is specifically situated in...",
    "content": "The holy place is commonly known by locals as \"Birhen sa Simala church\" and is located in the southern part of Cebu, which is known as the haven of natural sceneries. But the place is specifically situated in Marian Hills, Lindogon, Simala, Sibonga, Cebu.\n\nLots of devotees, believers, and visitors visit the place and some were indeed to witnessed miracles. Their testimonials sprawled out the country and made it popular. Rumor has it that there were times that the replica image of Virgin Mary was able to shed some bloody tears. And whether it maybe believers or nonbelievers, people never fail to visit the Monastery of the Holy Eucharist.\n\nThe Simala Church is not just famous for its miracles but also the architectural structure is in elegant style and real warmth. It is somewhat like inspired by those centuries-old Euro-Spanish churches and cathedrals way back then.\n\nFirst timers would really be impressed with the design of the Simala church. It's like something was buried with mastery of emotional intensity. A 16th-century castle filled with touches of powerful, realistic feelings that grip and don't want you to let go.\n\nThe architectural design is so captivating. Every angle is etched finely combined with faith and passion. As if they carved and built it as naturally as they breathe. By prying at the place you'll notice the symbols they've used to design the castle-like church. Dots, circles, angles and concentric circles were used to symbolized love, eternity and spiritual vision.\n\nInside the Simala church monastery, you could feel the solemnity and sacredness which is perfect for prayers and worships. The place is divided into several parts and every of it has its own purpose. Nonetheless, decadents, miserable, wanderers, lost, in search of, weary and different kinds of people would always gather themselves to amend their faith, notions and to touch the deepest and most tender part of their hearts as they seek righteousness and holiness within themselves.\n\nHistory\n\nLong - long time ago someone predicted that one day in a rough and desolated hill in Londogon, Sibonga, would reign a white lady and the place would be holy and sacred. That, someone, was commonly known by locals as the wise old man \"Inkong Villamor\". A year later his son became a famous priest and was known as \"Monsignortomas Villamor\". Unfortunately, Inkong was not able to witness that since he died before the priesthood declaration of his son.\n\nFrater Martin and the monks came to the place and so Monsignortomas planned to build a monastery for them. As they had been wandering around, in searching for a perfect place for the monastery led them to a dry and desolated area. By looking at its soil you could say that the place was so unproductive, the main reason of why the owner sold the land at a very low price.\n\nMany would say that only magic and miracles would make the plants and grass grow. The place is very dry, sad and humid.But they never lose their hopes up. Instead, they decided to build a temporary house to stay in. It was made of bamboo trees and coconut leaves.\n\nStruggles were real during those days, they were striving for food and they were having living difficulty. They faced lots of challenges aside from their everyday living. They experienced being criticized and belittled by locals. Their presence made the people uncomfortable and sometimes would throw coins at them as they passed by.\n\nThrough their unending faith in the Virgin Mary, they always pray and hope to help them with their situation. With their full effort, they planted trees in the area even so unsure what would be the result. A week later, they were shocked with the result. The monks could hardly believe that the trees were actually growing.\n\nAfter a month of productivity, El Niño came and that made the plants grew weakly and thinly and sadly, it was followed by Dengue Malady. Several children were infected and others died. The villagers could not afford to bring their children to a hospital so they decided to keep them home.\n\nFrater Martin and the monks believed that with their faith and sacrifices bestowed by their forefathers would drive the evil spirit away present in the place. So they started the penitentiary walk with a small number of people joining the procession.\n\nOn the very third evening, after they did the procession, they smelled scents of fresh flowers which sprawled all over the village. Suddenly, the area was free of dengue and mosquitoes and the children suffering were healed. By the next morning, they've witnessed the blooming of fresh flowers covering the entire hill.\n\nPeople from different places started to gather after hearing the miraculous event. The place became \"The white lady of Sanctuary\" of \"The Virgin Mary\".\n\nThe development in the area is still ongoing and lots of visitors around the globe visit the monastery to see its beauty and appeal.\n\nFeatures\n\nStatues of guardian angels are located at the compound gate. At the very entrance, there is a huge replica of Blessed Virgin Mary. That replica was made to honor Mary by those miracles she completed- said by locals.\n\nThe monastery was designed uphill for people to walk penitently before entering the holy place. There is also a wishing bell perfect for those who want to make wishes. One must throw a coin and make sure that it will bounce to the bell's side for your wish to come true.\n\nParts and Divisions\n\nThe monastery is divided into five parts. The first part is the testimony hall area where you can see lots of letters and items donated by those who believed that they were healed by the miraculous Virgin Mary.\n\nThe second part is the station where you can write letters as prayers, wishes and thank you letters. Besides to that is a station where you can pray in front of Mary's replica- according to the locals and devotees, long time ago during the birthday of Mary, that replica shed tears. The main reason why that replica is placed inside the glass box to preserve it.\n\nThe third part is the monastery of Mary's replicas are being preserved with different histories and origins. And that includes the altars, saints, angels as well as the clothes she wore when she cried.\n\nThe fourth part is the souvenir store inside. They sell different replicas of Mary, of saints, of angels as well as rosaries, crucifix, prayer guides, and bibles.\n\nAnd lastly is the area dedicated to praying with varieties of candleS.\n\nCandles and Their meaning.\n\nGold - healing\n\nGreen - prosperity\n\nBlue - perseverance\n\nViolet - achievement\n\nRed - love\n\nYellow - peace\n\nWhite - purity\n\nOrange - reconciliation\n\nPink - thanksgiving/happiness/Joy Black - vocation\n\nGray - deliverance\n\nCream - conversion\n\nPeople believe that a simple visit, prayer, and travel would leave a superb pacing and stunning grasp of emotion to experience flood line of morning light. Not just to explore the powerful, emotional relationship between people and nature but to experience nature and faith makes people believe that healing is possible.\n\nAsk Genexis Travel if you would like to include Simala Shrine in your South Cebu route.",
    "videos": [
      {
        "title": "Simala Shrine Tour Preview",
        "url": "https://vimeo.com/183166769"
      }
    ]
  },
  {
    "id": 1745,
    "title": "Tumalog Falls Tour - See the Enchanting Beauty of Tumalog Falls",
    "slug": "tumalog-falls-tour-package",
    "date": "April 4, 2017",
    "category": "Waterfalls & Nature",
    "author": "Syrene Lawan",
    "readTime": "4 min read",
    "image": "/images/blog/tumalog-falls.jpg",
    "excerpt": "Each country has its own set of special attractions and much more are still being discovered. We all know that along with the other countries, Philippines is waving its natural sceneries and wonders. One of...",
    // Gene - Dec, 25, 2026: fix typo in Wikipedia attribution line and link GTP01
    "content": "Tumalog falls\n\nEach country has its own set of special attractions and much more are still being discovered. We all know that along with the other countries, Philippines is waving its natural sceneries and wonders. One of the provinces in the Philippines is Cebu. Cebu is like a paradise of multiple facets. The Southern part of it is a haven of majestic views, beaches and waterfalls which humbly presents the diaphanous curtain falls of the awesome Tumalog falls or also called as \"Toslob falls\" or \"Mag-ambak falls\". The place is an example of a horsetail waterfalls in which the descending water remains in contact with the rock most of the time. The waterfall is like the well-orchestrated melody on its moss-covered bedrock. It is beyond magical. It's like a forest covered with water falling massively. It is the exaggeration of all waterfalls. The unbelievable grandest of southern Cebu.\n\nNo one can express how wonderful it is. Like ur in the middle of the majestic place full of mystery. Imagine a tall wall, consider a hundred meters high with drizzling of cold water cascading downwards forming like fairy dust and perfectly falls into a shallow turquoise pool. How spectacular it is.\n\nHistory\n\nThe municipality of Oslob is rich and covered with lots of tourist attractions and that includes the Tumalog falls. It is located in Baranggay Luka which is close to the famous whale shark attraction. Nowadays, dropping by at Tumalog falls is becoming a common trend among whale shark visitors after their whale shark experience. It will only take about 2 hours and a half to get close to the area from Cebu City, which is 170 km.\n\nThe discovery of the place started back in 2012. Unlike other sceneries, Tumalog falls behold its original and natural beauty way back to the time that attention was not yet fully given to the place. After the announcement of the discovery, a lot of travelers visited the place and humbled themselves as they've witnessed the peculiarity of it.They marveled at the awesome sights as they wandered their eyes and captured the moments by their hearts. Today, lots and lots of visitors gathered in the place to see the grandeur beauty of the falls.\n\nDevelopment\n\nActually, the whole area is being protected from development. The government, as well as the tourism organizations, want to keep it as simple as natural. Meaning that there shall be no unnatural concreted structure close or will surround the falls. The place is enveloped by century-old trees, bamboo trees and other endemic plants that you can see in the area. There is also an assurance of a healing effect from the freshness of water and other elements that environment provides. Those who have witnessed the mesmerizing beauty of that scenery move as one to preserve the simplicity yet mystical, beyond the magical beauty of the falls. Especially that the waterfalls run dry sometimes during the dry season.\n\nWorld's views\n\n\"A must see falls of Philippines\" Travelers considered it as the most beautiful and wonderful waterfall they ever seen personally. It is one of the kind falls due to its unique rock formations. Other may say that the enchanting beauty of Tumalog falls is picturesque and very Instagram-worthy. But as human, as we are, we are limited to describe in understanding the beauty of this nature. Some enthusiasts and observers describe the place as \"gossamer\" since it creates a silky very light fabric descending down. Others may describe it as \"horsetail\" due to how the water flows that create like the tail of the horse while some may say it's like a white curtain. But nevertheless, only you can be able to express the beauty of that natural scenery truly by heart.\n\nReference: Wikipedia (Tumalog Falls).\n\nInquire with Genexis Travel to know our latest rates and itinerary across Cebu, Bohol, Negros, and Siquijor.",
    "relatedTourSlug": "oslob-whale-shark-tumalog-falls",
    "relatedTourLabel": "View Oslob & Tumalog Tour (GTP01)"
  },
  {
    "id": 1394,
    "title": "Sumilon Island - A Sanctuary Paradise of Southern Cebu.",
    "slug": "sumilon-island-paradise-cebu",
    "date": "January 28, 2017",
    "category": "Island Hopping",
    "author": "Syrene Lawan",
    "readTime": "3 min read",
    "image": "/images/blog/sumilon-paradise.jpg",
    "excerpt": "Sumilon Island Crystal Blue & White Sand Experience",
    "content": "Sumilon Island Crystal Blue & White Sand Experience\n\nBasically, the name Sumilon comes from the word “sumilong” which means to take refuge. It is said that the caves of the island were used as shelters for fishermen in times of storms. Sumilon Island is a 24-hectare floating island rich and covered by the collection of aquatic species such as, Marine Flora and Fauna. It is known as one of the most popular tourist attractions, not just in the region of Visayas, but also in the whole Philippines. The Island is popular due to its beautiful underwater views with thousands of aquatic animals and corals lustering below the ocean.\n\nIf you are an enthusiast, you can definitely enjoy a day or even spend whole weekend vacation with your friends or family in the Island without getting bored. Here are just some of the things that you can enjoy in Sumilon island.\n\n- A day tour in the island\n\n- Biking\n\n- Windsurfing\n\n- Trekking\n\n- Snorkeling\n\n- Deep sea dives\n\n- Fish feeding\n\n- Boat rides\n\nThere are lots of things to enjoy there, not mentioning- indulging food beside the eternity pool or having small talk with people there, they are the best! And my most favorite is gazing at the horizon. Because you will truly see the beauty of the island, with most people say\"Paradise\".\n\nAlso, for all divers out there, Sumilon Island is the best diving spot that will give you unique diving experiences guaranteeing its treasures under the sea. Moreover, white sand beaches are great for all beach sports and fun activities."
  },
  {
    "id": 1317,
    "title": "Top 10 Cebuano Bisaya songs good to listen while traveling.",
    "slug": "top-10-cebuano-songs-good-travel",
    "date": "January 25, 2017",
    "category": "Travel Tips & Music",
    "author": "Genexis Travel",
    "readTime": "3 min read",
    "image": "/images/blog/cebuano-songs.jpg",
    "excerpt": "My Top 10 Cebuano Songs you must listen while doing Cebu Tour.",
    "content": "My Top 10 Cebuano Songs you must listen while doing Cebu Tour.\n\nCebuanos are known for being unique and innovative in their own ways.\n\nWhile having a Dumaguete-Cebu tour, I get to emerge with the cebuanos’ interesting & beautiful culture. Having a deeper feel of our Cebu experience, the driver played and made us listen to a Cebuano song. I find it cool that, unknowingly, I began to tap and hum to its tune. As a music lover myself, I cannot hold in my curiosity that I immediately googled the title of that Cebuano song.\n\nRight after that Dumaguete-Cebu tour, I found myself searching for a few more Cebuano/Bisaya songs. And becoming more fond of the Cebuano songs, I get hooked listening to them for a while that I already made a separate playlist for them.\n\nHere is the list of my top 10 Cebuano songs which you may enjoy listening to while traveling:\n\n- \"Duyog\" by Jewel DelRio Villaflores\n\n- \"Balay ni Mayang\" by Martina Sandiego\n\n3. Papicture ko nimu, Gwapo.\n\n4. Dodong Charing\n\n5. Gikumot-kumot by Kanteen\n\n6. Ang Tigulang\n\n7. Pero Atik Ra by Jacqueline Chang\n\n8. \"Bok Love\" by Therese Villarante and Kurt Fick\n\n9. \"Sa Akong Heart\" by Von Saw\n\n10. baboy sa silong\n\nPut this playlist on for your next road trip around Cebu, Bohol, Negros, or Siquijor.",
    "videos": [
      {
        "title": "Duyog - Jewel DelRio Villaflores",
        "url": "https://youtu.be/FjhSt-ulymQ"
      },
      {
        "title": "Balay ni Mayang - Martina Sandiego",
        "url": "https://youtu.be/8qiYNKe14Ig"
      },
      {
        "title": "Pero Atik Ra - Jacqueline Chang",
        "url": "https://www.youtube.com/watch?v=NlhUJXAf5Gw"
      },
      {
        "title": "Bok Love - Therese Villarante & Kurt Fick",
        "url": "https://youtu.be/tF1F7jWe-qM"
      },
      {
        "title": "Sa Akong Heart - Von Saw",
        "url": "https://www.youtube.com/watch?v=Er8jkigZ_EY"
      }
    ]
  }
  // Gene - Dec, 25, 2026: hide thin 2017 stub post with dead Click Here links
  /*
  ,
  {
    "id": 1300,
    "title": "Philippine's beautiful places",
    "slug": "top-10-beautiful-places-philippines-guy-nailed",
    "date": "January 13, 2017",
    "category": "Travel Videos",
    "author": "Genexis Travel",
    "readTime": "2 min read",
    "image": "/images/blog/philippines-places.png",
    "excerpt": "Not only that he shows it in this video and explained it well..",
    "content": "Philippine's beautiful places\n\nThis guy nailed it.\n\nNot only that he shows it in this video and explained it well..\n\nHe personally experienced going to the places here in the Philippines and selected some of the best.\n\nChristian LeBlanc created a wonderful video about his Top 10 Beautiful places in the Philippines.\n\nHope you guys enjoy!\n\nIf any one of you want's to visit those sites in Cebu and Bohol Tour and looking for a Cheap Tour Packages.\n\nClick Here.\n\nIf you want help on you Itinerary in Cebu Tour and Bohol Tour.. Contact us also.\n\nSee our packages Here.",
    "videos": [
      {
        "title": "Top 10 Beautiful Places in the Philippines (Lost LeBlanc)",
        "url": "https://www.youtube.com/watch?v=7qBBRCUJC2A"
      }
    ]
  }
  */
]

export const coolStuffVideos: BlogVideo[] = [
  {
    title: "It's More Fun in the Philippines - Smart Travel Tips",
    url: 'https://www.youtube.com/watch?v=eIOHW1E4yQE'
  },
  {
    title: '13 Cool Travel Gadgets',
    url: 'https://www.youtube.com/watch?v=vwIIeiOhTJ0'
  }
]
