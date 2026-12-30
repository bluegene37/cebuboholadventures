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
  }
]
