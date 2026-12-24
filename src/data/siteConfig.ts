// Gene - Dec, 24, 2026: previous siteConfig kept here before updating to live 2026 site contacts, permits, and Pastor Gene referral helpers
/*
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
*/

export interface PermitDocument {
  title: string
  subtitle: string
  image: string
}

// Gene - Dec, 24, 2026: updated live site contacts, operator permits, and referral helpers for Pastor Gene
export const siteConfig = {
  brandName: 'Cebu Bohol Adventure',
  legalOperator: 'E.S. Happy Tours and Transport Services',
  siteUrl: 'https://cebuboholadventure.com',
  tagline: 'Where travel lets you have your best selfies to show off',
  foundedYear: 2017,
  whatsappNumber: '639171621642',
  whatsappDisplay: '+63 917 162 1642',
  primaryPhone: '+63 917 162 1642',
  secondaryPhone: '+63 960 860 5034',
  phoneNumbers: ['+63 917 162 1642', '+63 960 860 5034'],
  email: 'cebuboholadventure@gmail.com',
  address: 'So. Capillis, Brgy. Suba Bas Bas, Lapu-Lapu City, Cebu 6015',
  operatingHours: 'Daily: 6:00 AM - 10:00 PM PHT',
  referralName: 'Pastor Gene',
  referralLine: 'Referred by: Pastor Gene',
  depositNotice: 'Our office confirms your date and current rate before you pay a 20% deposit.',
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
  permits: [
    {
      title: 'DOT Accreditation',
      subtitle: 'Tourist land transport operator',
      image: '/images/licenses/DOT.jpg'
    },
    {
      title: 'Business Permit',
      subtitle: 'City business permit',
      image: '/images/licenses/BUSINESS-PERMIT.jpg'
    },
    {
      title: 'DTI Registration',
      subtitle: 'Business name registration',
      image: '/images/licenses/DTI.jpg'
    },
    {
      title: 'BIR Certificate',
      subtitle: 'Form 2303, certificate of registration',
      image: '/images/licenses/2303.jpg'
    },
    {
      title: 'Business Tax Plate',
      subtitle: 'City of Lapu-Lapu',
      image: '/images/licenses/LICENSE-NUMBER.jpg'
    },
    {
      title: 'Fire Safety',
      subtitle: 'Fire safety certificate',
      image: '/images/licenses/FIRESAFETY.jpg'
    },
    {
      title: 'Sanitary Permit',
      subtitle: 'Sanitary permit',
      image: '/images/licenses/SANITARY.jpg'
    }
  ] as PermitDocument[],
  mission:
    'Aims to let all races around the globe experience the beauty and wonders of the Philippines, both sceneries and people.',
  vision:
    "Be the best travelers' companion providing comfortable, flexible and memorable moments with an affordable budget.",
  easySteps: [
    {
      step: 1,
      title: 'Find Places To Go',
      description: 'Pick a tour package or ask our tour specialist for the best route around Cebu, Bohol, and Siquijor.',
      link: '/tours',
      linkLabel: 'Browse Packages'
    },
    {
      step: 2,
      title: 'Send Request & Confirm',
      description: 'Send your travel date, pickup point, group size, and any special requests so we can confirm availability.',
      link: '/customize-itinerary',
      linkLabel: 'Customize Trip'
    },
    {
      step: 3,
      title: '20% Deposit',
      description: 'After our office confirms the rate, pay at least a 20% deposit through the payment options we send you.',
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
      mobileDisplay: '0917 162 1642',
      mobileRaw: '09171621642'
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
  appendReferral(message: string): string {
    const trimmed = message.trim()
    if (!trimmed) return this.referralLine
    if (trimmed.includes(this.referralLine)) return trimmed
    return `${trimmed}\n\n${this.referralLine}`
  },
  buildWhatsAppUrl(message: string): string {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.appendReferral(message))}`
  },
  buildMailtoUrl(subject: string, body?: string): string {
    const defaultBody = 'Hello Cebu Bohol Adventure,\n\nI would like to inquire about a tour package.'
    const finalBody = this.appendReferral(body || defaultBody)
    return `mailto:${this.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(finalBody)}`
  }
}
