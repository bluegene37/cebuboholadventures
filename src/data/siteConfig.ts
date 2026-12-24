// Gene - Dec, 24, 2026: shared site contact, social, mission, and payment details pulled from the old WordPress site
export const siteConfig = {
  brandName: 'Cebu Bohol Adventure',
  tagline: 'Where travel lets you have your best selfies to show off',
  foundedYear: 2016,
  whatsappNumber: '639175207191',
  whatsappDisplay: '+63 917 520 7191',
  primaryPhone: '0917-520-7191',
  phoneNumbers: ['0917-520-7191', '0967-291-7074', '0943-339-1881'],
  email: 'cebuboholadventure@gmail.com',
  address: 'So. Capillis, Brgy. Suba Bas Bas, Lapu-Lapu City, Cebu 6015',
  operatingHours: 'Daily: 6:00 AM - 10:00 PM PHT',
  mapEmbedUrl:
    'https://www.google.com/maps?q=So.%20Capillis,%20Brgy.%20Suba%20Bas%20Bas,%20Lapu-Lapu%20City,%20Cebu%206015&output=embed',
  social: {
    facebook: 'https://www.facebook.com/cebuboholadventures/',
    messenger: 'https://m.me/cebuboholadventures',
    instagram: 'https://www.instagram.com/cebuboholadventure/',
    twitter: 'https://twitter.com/TravelWithCBA',
    twitterHandle: '@TravelWithCBA',
    youtube: 'https://www.youtube.com/channel/UC1Qp46AjVJHCAubvFIBJ-xA'
  },
  mission:
    'Aims to let all races around the globe experience the beauty and wonders of the Philippines, both sceneries and people.',
  vision:
    "Be the best travelers' companion providing comfortable, flexible and memorable moments with an affordable budget.",
  easySteps: [
    {
      step: 1,
      title: 'Find Places To Go',
      description: 'Pick a tour package or ask our tour specialist for the best route around Cebu and Bohol.',
      link: '/tours',
      linkLabel: 'Browse Packages'
    },
    {
      step: 2,
      title: 'Book & Confirm',
      description: 'Send your travel date, pickup time, hotel, group size, and any special requests.',
      link: '/customize-itinerary',
      linkLabel: 'Customize Trip'
    },
    {
      step: 3,
      title: 'Easy Payment',
      description: 'Pay at least a 20% deposit through BPI, GCash, PayPal, Xoom, or Palawan Express.',
      link: '/payment',
      linkLabel: 'Payment Options'
    },
    {
      step: 4,
      title: 'Enjoy Your Adventure',
      description: 'Get your driver details and stay in touch with our team from pickup until drop-off.',
      link: '/contact',
      linkLabel: 'Contact Support'
    }
  ],
  payment: {
    bpi: {
      bankName: 'Bank of the Philippine Islands (BPI)',
      accountName: 'Rosalie Flores',
      accountNumber: '1089 2872 82',
      accountNumberRaw: '1089287282',
      accountType: 'Savings Account'
    },
    gcash: {
      accountName: 'Rosalie F. / Cebu Bohol Adventure',
      mobileDisplay: '0917 520 7191',
      mobileRaw: '09175207191'
    },
    paypal: {
      hostedButtonId: '5EYRLDHRRL89N',
      feeNote: '5% standard online processing fee applies'
    },
    remittance: {
      receiverName: 'Rosalie Flores',
      xoomUrl: 'https://www.xoom.com/how-it-works',
      palawanUrl: 'https://www.palawanpawnshop.com/pera-padala'
    }
  },
  buildWhatsAppUrl(message: string): string {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`
  }
}
