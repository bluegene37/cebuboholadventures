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
    answer:
      'Changes and cancellations are handled directly with our office by phone or email so any refund is confirmed with your booking. Tours may be rescheduled due to weather or coast guard advisories for safety.'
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
    answer:
      'Genexis Travel is run by Gene and Bry and coordinates directly with vetted regional partners: Cebu Bohol Adventure and DOT-accredited land transport operator E.S. Happy Tours and Transport Services handle Cebu, Bohol, and Siquijor, while Travel Star Tours covers Dumaguete, Apo Island, and Sipalay. Partner permit copies are available on request when confirming your booking.'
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
  }
]
