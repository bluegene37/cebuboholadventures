// Gene - Dec, 25, 2026: shared booking and tour FAQs used by ContactView and global search
export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const contactFaqs: FaqItem[] = [
  {
    id: 'booking-payment',
    question: 'How do booking confirmations and payments work?',
    answer:
      'A booking request on this website does not charge a card. Once our office confirms your travel date and current rate, you can secure the booking with at least a 20% deposit through the payment options we send you.'
  },
  {
    id: 'cancellation-weather',
    question: 'What is your cancellation and weather refund policy?',
    // Gene - Dec, 30, 2026: include WhatsApp alongside phone and email for schedule changes
    // answer: 'Changes and cancellations are handled directly with our office by phone or email so any refund is confirmed with your booking. Tours may be rescheduled due to weather or coast guard advisories for safety.'
    answer:
      'Changes and cancellations are handled directly with our team by WhatsApp, phone, or email so reschedule and refund terms are confirmed before you pay a deposit. Marine trips may be rescheduled due to weather or coast guard advisories for safety.'
  },
  {
    id: 'pickup-dropoff',
    question: 'Where can our group be picked up and dropped off?',
    answer:
      'Pickup covers Lapu-Lapu / Mactan, Mandaue, Cebu City, and CEB Airport for Cebu tours; Panglao Island and Tagbilaran Seaport for Bohol tours; Dumaguete City, Sibulan Port, DGT Airport, and Dauin for Negros routes; and Siquijor Port, Larena Port, or San Juan resorts on Siquijor.'
  },
  {
    id: 'partners-permits',
    question: 'How do I verify your ground partners and permits?',
    // Gene - Dec, 30, 2026: focus partner verification copy on exclusive partners Cebu Bohol Adventure and E.S. Happy Tours
    // answer: 'Genexis Travel is run by Gene and Bry and coordinates directly with vetted regional partners: Cebu Bohol Adventure and DOT-accredited land transport operator E.S. Happy Tours and Transport Services handle Cebu, Bohol, and Siquijor, while Travel Star Tours covers Dumaguete, Apo Island, and Sipalay. Partner permit copies are available on request when confirming your booking.'
    answer:
      'Genexis Travel is run by Gene and Bry and works exclusively with our vetted Cebu and Visayas ground partners: Cebu Bohol Adventure (led by Ely and Rose) and DOT-accredited land transport operator E.S. Happy Tours and Transport Services. Partner permit copies are available on request when confirming your booking.'
  },
  {
    id: 'luggage-storage',
    question: 'Can we store our suitcases and luggage inside the van?',
    answer:
      'Yes. Because tours run with a private air-conditioned vehicle, luggage stays safely inside the van watched by your driver during stops.'
  },
  {
    id: 'kawasan-age',
    question: 'Who can join Kawasan Falls canyoneering?',
    answer:
      'The Kawasan Falls canyoneering day tour is for guests 12 years old and above who can swim. If you prefer a relaxed visit without jumping or trekking, ask us for a falls-only option on your quote.'
  },
  // Gene - Dec, 30, 2026: add high-intent direct private tour and multi-island coordination FAQs for search and AI engines
  {
    id: 'direct-vs-ota',
    question: 'Why book a private Visayas tour directly instead of a fixed app ticket?',
    answer:
      'Standard booking apps work well for solo travelers on fixed schedules, while direct private packages give families and groups of 3 to 12 lower per-person rates, custom airport or hotel pickup times, luggage storage in the van, and direct human coordination if flights or ferry times shift.'
  },
  {
    id: 'multi-island-coordination',
    question: 'Can you coordinate multi-island itineraries across Cebu, Bohol, Negros, and Siquijor?',
    answer:
      'Yes. You deal with one coordinator through Genexis Travel, and we line up private ground vehicles, port pickups, and realistic ferry windows with our local partners on each island.'
  },
  // Gene - Dec, 30, 2026: add child rates, vehicle sizing/overtime, and local fee/closure FAQs from partner audit
  {
    id: 'child-rates',
    question: 'How do child and infant rates work on private tours?',
    answer:
      'Across our named Cebu and Bohol day packages, adults 11 and above pay the full rate, kids aged 4 to 10 receive 10% off, and infants under 4 ride free on land transport. Specific venue, ferry seat, and age rules (such as age 12+ for Kawasan canyoneering) are confirmed on your written quote before deposit.'
  },
  {
    id: 'vehicle-capacity-overtime',
    question: 'What vehicle will our group get, and what are the overtime rates?',
    answer:
      'Private groups of up to 6 guests typically ride in a Toyota Innova or SUV, while 7 to 12 guests ride in a Toyota Hi-Ace commuter van (with multiple vans or a coaster arranged for larger groups). Extra hours or city side trips beyond the tour window are PHP 300/hour per vehicle, or PHP 350/hour after 6:00 PM on the Cebu Safari tour.'
  },
  {
    id: 'fees-and-closures',
    question: 'Are there extra port fees, foreign whale shark fees, or closed days to plan around?',
    answer:
      'Yes. Cebu Safari & Adventure Park is closed every Monday and Tuesday and adds PHP 200/guest on weekends and holidays. Cebu-Bohol ferry trips carry separate port terminal fees (PHP 25/pax in Cebu, PHP 30/pax in Bohol). When not bundled in a package, the Oslob municipal whale shark fee is PHP 500/pax for local guests and PHP 1,000/pax for foreign guests.'
  }
]
