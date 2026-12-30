// Gene - Dec, 24, 2026: previous siteConfig kept here before updating to live 2026 site contacts, permits, and Pastor Gene referral helpers
/*
export const siteConfig = {
  brandName: 'Cebu Bohol Adventure',
  tagline: 'Where travel lets you have your best selfies to show off',
  foundedYear: 2016,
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
      mobileDisplay: '',
      mobileRaw: ''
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

// Gene - Dec, 25, 2026: typed regional partner entry for About, Home, and Footer
// Gene - Dec, 25, 2026: make url/displayDomain optional for partners without a dedicated site
export interface TourPartner {
  id: string
  name: string
  url?: string
  displayDomain?: string
  regionLabel: string
  islands: string[]
  baseHub: string
  leaders?: string
  credential?: string
  summary: string
}

export interface InquiryEmailConfig {
  to: string
  cc: string
  ccList: string[]
  all: string[]
  display: string
}

// Gene - Dec, 24, 2026: never fall back to the old agency Gmail address when env vars are unset
const DEFAULT_PUBLIC_EMAIL = ''

// Gene - Dec, 24, 2026: read inquiry To/CC recipients from env so personal emails stay out of git
export function resolveInquiryEmailConfig(env?: {
  VITE_INQUIRY_EMAIL_TO?: string
  VITE_INQUIRY_EMAIL_CC?: string
}): InquiryEmailConfig {
  const ccRaw = (env?.VITE_INQUIRY_EMAIL_CC || '')
    .split(',')
    .map(item => item.trim())
    .filter(Boolean)
  let to = (env?.VITE_INQUIRY_EMAIL_TO || '').trim() || DEFAULT_PUBLIC_EMAIL
  let remaining = ccRaw
  if (!to && ccRaw.length > 0) {
    to = ccRaw[0]
    remaining = ccRaw.slice(1)
  }
  if (!to) {
    return { to: '', cc: '', ccList: [], all: [], display: '' }
  }
  const seen = new Set([to.toLowerCase()])
  const ccList = remaining.filter((item) => {
    const key = item.toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
  const cc = ccList.join(',')
  const all = [to, ...ccList]
  return {
    to,
    cc,
    ccList,
    all,
    display: all.join(' / ')
  }
}

export interface PhoneConfig {
  whatsappNumber: string
  whatsappDisplay: string
  primaryPhone: string
  primaryDigits: string
  secondaryPhone: string
  secondaryDigits: string
  phoneNumbers: string[]
}

// Gene - Dec, 24, 2026: never fall back to old agency phone numbers when env vars are unset
const DEFAULT_PRIMARY_PHONE = ''
const DEFAULT_SECONDARY_PHONE = ''

function formatPhPhone(raw: string): { digits: string; display: string } {
  const trimmed = raw.trim()
  if (!trimmed) return { digits: '', display: '' }
  const onlyDigits = trimmed.replace(/[^0-9]/g, '')
  let normalized = onlyDigits
  if (onlyDigits.length === 11 && onlyDigits.startsWith('09')) {
    normalized = `63${onlyDigits.slice(1)}`
  } else if (onlyDigits.length === 10 && onlyDigits.startsWith('9')) {
    normalized = `63${onlyDigits}`
  }

  if (normalized.length === 12 && normalized.startsWith('639')) {
    const local = normalized.slice(2)
    return {
      digits: normalized,
      display: `+63 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`
    }
  }

  return {
    digits: onlyDigits,
    display: trimmed
  }
}

// Gene - Dec, 24, 2026: read hotline and WhatsApp numbers from env so personal numbers stay out of git
export function resolvePhoneConfig(env?: {
  VITE_PRIMARY_PHONE?: string
  VITE_SECONDARY_PHONE?: string
  VITE_WHATSAPP_NUMBER?: string
}): PhoneConfig {
  let rawPrimary = (env?.VITE_PRIMARY_PHONE || '').trim() || DEFAULT_PRIMARY_PHONE
  let rawSecondary = (env?.VITE_SECONDARY_PHONE || '').trim() || DEFAULT_SECONDARY_PHONE
  if (!rawPrimary && rawSecondary) {
    rawPrimary = rawSecondary
    rawSecondary = ''
  }
  const primary = formatPhPhone(rawPrimary)
  const secondary = formatPhPhone(rawSecondary)
  const whatsappRaw = (env?.VITE_WHATSAPP_NUMBER || '').trim()
  const whatsapp = whatsappRaw ? formatPhPhone(whatsappRaw) : primary

  return {
    whatsappNumber: whatsapp.digits,
    whatsappDisplay: whatsapp.display,
    primaryPhone: primary.display,
    primaryDigits: primary.digits,
    secondaryPhone: secondary.display,
    secondaryDigits: secondary.digits,
    phoneNumbers: [primary.display, secondary.display].filter(Boolean)
  }
}

export interface GrowthChannelConfig {
  messengerUrl: string
  googleBusinessUrl: string
  googleReviewsUrl: string
}

// Gene - Dec, 30, 2026: read optional Messenger and Google Business links from env so nothing personal sits in git
export function resolveGrowthChannelConfig(env?: {
  VITE_MESSENGER_URL?: string
  VITE_GOOGLE_BUSINESS_URL?: string
  VITE_GOOGLE_REVIEWS_URL?: string
}): GrowthChannelConfig {
  const cleanUrl = (raw?: string): string => {
    const val = (raw || '').trim()
    return /^https?:\/\//i.test(val) ? val : ''
  }
  const googleBusinessUrl = cleanUrl(env?.VITE_GOOGLE_BUSINESS_URL)
  const googleReviewsUrl = cleanUrl(env?.VITE_GOOGLE_REVIEWS_URL) || googleBusinessUrl
  return {
    messengerUrl: cleanUrl(env?.VITE_MESSENGER_URL),
    googleBusinessUrl,
    googleReviewsUrl
  }
}

const inquiryEmailConfig = resolveInquiryEmailConfig(import.meta.env)
const phoneConfig = resolvePhoneConfig(import.meta.env)
const growthChannelConfig = resolveGrowthChannelConfig(import.meta.env)
// Gene - Dec, 30, 2026: switch default canonical URL to genexistravel.com with VITE_SITE_URL override
// const resolvedSiteUrl = ((import.meta.env.VITE_SITE_URL as string | undefined) || 'https://cebuboholadventure.com')
// const resolvedSiteUrl = ((import.meta.env.VITE_SITE_URL as string | undefined) || 'https://travel.genexis.dev')
const resolvedSiteUrl = ((import.meta.env.VITE_SITE_URL as string | undefined) || 'https://genexistravel.com')
  .trim()
  .replace(/\/+$/, '')

// Gene - Dec, 24, 2026: rebrand siteConfig to Genexis Travel while keeping DOT legal operator intact
export const siteConfig = {
  // brandName: 'Cebu Bohol Adventure',
  brandName: 'Genexis Travel',
  legalOperator: 'E.S. Happy Tours and Transport Services',
  // siteUrl: 'https://cebuboholadventure.com',
  siteUrl: resolvedSiteUrl,
  tagline: 'Where travel lets you have your best selfies to show off',
  // Gene - Dec, 24, 2026: keep original founding year 2016 across header, footer, and About page
  // foundedYear: 2017,
  foundedYear: 2016,
  // Gene - Dec, 24, 2026: load phone and WhatsApp numbers from Vite env vars without old agency fallbacks
  whatsappNumber: phoneConfig.whatsappNumber,
  whatsappDisplay: phoneConfig.whatsappDisplay,
  primaryPhone: phoneConfig.primaryPhone,
  secondaryPhone: phoneConfig.secondaryPhone,
  // Gene - Dec, 24, 2026: expose both formatted digit strings for direct tel links
  primaryDigits: phoneConfig.primaryDigits,
  secondaryDigits: phoneConfig.secondaryDigits,
  phoneNumbers: phoneConfig.phoneNumbers,
  // Gene - Dec, 24, 2026: load inquiry email recipients from Vite env vars instead of hardcoding personal addresses
  email: inquiryEmailConfig.to,
  inquiryEmailTo: inquiryEmailConfig.to,
  inquiryEmailCc: inquiryEmailConfig.cc,
  inquiryEmailCcList: inquiryEmailConfig.ccList,
  inquiryEmails: inquiryEmailConfig.all,
  inquiryEmailDisplay: inquiryEmailConfig.display,
  // Gene - Dec, 30, 2026: expose env-driven Messenger and Google Business Profile links for Path A trust and chat
  messengerUrl: growthChannelConfig.messengerUrl,
  googleBusinessUrl: growthChannelConfig.googleBusinessUrl,
  googleReviewsUrl: growthChannelConfig.googleReviewsUrl,
  // Gene - Dec, 24, 2026: optional FormSubmit endpoint or activation token
  formSubmitEndpoint: (import.meta.env.VITE_FORMSUBMIT_ENDPOINT || '').trim(),
  // Gene - Dec, 25, 2026: fix spelling to match partner DOT/mayor permits (partner reference only)
  // address: 'So. Capillis, Brgy. Suba Bas Bas, Lapu-Lapu City, Cebu 6015',
  address: 'Sitio Kapilis, Brgy. Subabasbas, Lapu-Lapu City, Cebu 6015',
  operatingHours: 'Daily: 6:00 AM - 10:00 PM PHT',
  // Gene - Dec, 24, 2026: clarify in every inquiry that it came from Gene's website recommendation
  /*
  referralName: 'Pastor Gene',
  referralLine: 'Referred by: Pastor Gene',
  */
  // Gene - Dec, 24, 2026: drop Pastor title from referral label
  // referralName: "Gene's Website Recommendation (Pastor Gene)",
  // referralLine: "Source: Gene's website recommendation (Pastor Gene)",
  referralName: "Gene's Website Recommendation",
  referralLine: "Source: Gene's website recommendation",
  // Gene - Dec, 25, 2026: align deposit notice with case-by-case reschedule terms
  // depositNotice: 'Our office confirms your date and current rate before you pay a 20% deposit.',
  depositNotice: 'Our team confirms your date, current rate, and reschedule terms before any deposit.',
  // Gene - Dec, 25, 2026: match map embed spelling to Sitio Kapilis, Brgy. Subabasbas
  // mapEmbedUrl:
  //   'https://www.google.com/maps?q=So.%20Capillis,%20Brgy.%20Suba%20Bas%20Bas,%20Lapu-Lapu%20City,%20Cebu%206015&output=embed',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Sitio%20Kapilis,%20Brgy.%20Subabasbas,%20Lapu-Lapu%20City,%20Cebu%206015&output=embed',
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
  // Gene - Dec, 25, 2026: add E.S. Happy Tours as transport partner and note Ely & Rose under Cebu Bohol Adventure
  // Gene - Dec, 30, 2026: keep partner attribution without outbound links so visitors book through Genexis Travel
  partners: [
    {
      id: 'cebu-bohol-adventure',
      name: 'Cebu Bohol Adventure',
      // url: 'https://cebuboholadventure.com/',
      // displayDomain: 'cebuboholadventure.com',
      regionLabel: 'Cebu, Bohol & Siquijor',
      islands: ['Cebu', 'Bohol', 'Siquijor'],
      baseHub: 'Lapu-Lapu City, Cebu',
      leaders: 'Ely & Rose',
      credential: 'Private Tours & Island Logistics',
      summary:
        'Tour operations partner led by Ely and Rose for private day tours, island hopping, ferry transfers, and multi-day itineraries across Cebu, Bohol, and Siquijor.'
    },
    {
      id: 'es-happy-tours',
      name: 'E.S. Happy Tours and Transport Services',
      regionLabel: 'Cebu, Bohol & Siquijor (Land Transport)',
      islands: ['Cebu', 'Bohol', 'Siquijor'],
      baseHub: 'Sitio Kapilis, Subabasbas, Lapu-Lapu City, Cebu',
      // Gene - Dec, 25, 2026: list Ely as partner lead on E.S. Happy Tours
      leaders: 'Ely',
      credential: 'DOT-Accredited Tourist Land Transport',
      summary:
        'DOT-accredited tourist land transport partner owned by Ely Boy Sumaya, supplying licensed private vans, SUVs, and local drivers across Cebu, Bohol, and Siquijor.'
    }
    // Gene - Dec, 30, 2026: hide Ramon / Travel Star Tours for now so Cebu Bohol Adventure and E.S. Happy Tours are featured exclusively
    /*
    ,
    {
      id: 'travel-star-tours',
      name: 'Travel Star Tours',
      // url: 'https://travelstartours.com/',
      // displayDomain: 'travelstartours.com',
      regionLabel: 'Dumaguete, Apo Island & Sipalay',
      islands: ['Dumaguete', 'Apo Island', 'Sipalay'],
      baseHub: 'Dumaguete City, Negros Oriental',
      // Gene - Dec, 25, 2026: add Ramon as Travel Star Tours partner lead
      leaders: 'Ramon',
      credential: 'Negros Ground Tours & Transfers',
      // summary:
      //   'Negros ground tour partner for Dumaguete City tours, Valencia highlands, Apo Island snorkeling transfers, and Sipalay private van trips.'
      summary:
        'Negros ground tour partner led by Ramon for Dumaguete City tours, Valencia highlands, Apo Island snorkeling transfers, and Sipalay private van trips.'
    }
    */
  ] as TourPartner[],
  mission:
    'Aims to let all races around the globe experience the beauty and wonders of the Philippines, both sceneries and people.',
  vision:
    "Be the best travelers' companion providing comfortable, flexible and memorable moments with an affordable budget.",
  easySteps: [
    {
      step: 1,
      title: 'Find Places To Go',
      // Gene - Dec, 24, 2026: mention Negros in step 1 description
      // description: 'Pick a tour package or ask our tour specialist for the best route around Cebu, Bohol, and Siquijor.',
      description: 'Pick a tour package or ask our tour specialist for the best route around Cebu, Bohol, Negros, and Siquijor.',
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
      // Gene - Dec, 24, 2026: point deposit step to contact while Pay Here is hidden
      // link: '/payment',
      // linkLabel: 'Payment Options'
      link: '/contact',
      linkLabel: 'Contact Us'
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
      // accountName: 'Rosalie F. / Cebu Bohol Adventure',
      // Gene - Dec, 25, 2026: keep partner name off Genexis Travel payment label
      // accountName: 'Rosalie F. / Genexis Travel',
      accountName: 'Genexis Travel',
      mobileDisplay: phoneConfig.primaryPhone,
      mobileRaw: phoneConfig.primaryDigits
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
  // Gene - Dec, 24, 2026: stop appending modifiable referral taglines; track via GENE-TP codes and GENE-xxxxxx refs
  /*
  appendReferral(message: string): string {
    const trimmed = message.trim()
    if (!trimmed) return this.referralLine
    if (trimmed.includes(this.referralLine)) return trimmed
    return `${trimmed}\n\n${this.referralLine}`
  },
  buildWhatsAppUrl(message: string): string {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.appendReferral(message))}`
  },
  */
  appendReferral(message: string): string {
    return message.trim()
  },
  // Gene - Dec, 30, 2026: guard WhatsApp link helper when no number is configured in env
  /*
  buildWhatsAppUrl(message: string): string {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message.trim())}`
  },
  */
  buildWhatsAppUrl(message: string): string {
    if (!this.whatsappNumber) return ''
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message.trim())}`
  },
  /*
  buildMailtoUrl(subject: string, body?: string): string {
    const defaultBody = 'Hello Cebu Bohol Adventure,\n\nI would like to inquire about a tour package.'
    const finalBody = this.appendReferral(body || defaultBody)
    return `mailto:${this.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(finalBody)}`
  }
  */
  // Gene - Dec, 24, 2026: include CC recipient(s) when configured via VITE_INQUIRY_EMAIL_CC
  buildMailtoUrl(
    subject: string,
    body?: string,
    overrides?: { to?: string; cc?: string }
  ): string {
    // const defaultBody = 'Hello Cebu Bohol Adventure,\n\nI would like to inquire about a tour package.'
    const defaultBody = 'Hello Genexis Travel,\n\nI would like to inquire about a tour package.'
    const to = (overrides?.to ?? this.inquiryEmailTo).trim()
    if (!to) return ''
    const cc = (overrides?.cc ?? this.inquiryEmailCc).trim()
    const finalBody = (body || defaultBody).trim()
    const params: string[] = []
    if (cc) params.push(`cc=${encodeURIComponent(cc)}`)
    params.push(`subject=${encodeURIComponent(subject)}`)
    params.push(`body=${encodeURIComponent(finalBody)}`)
    return `mailto:${to}?${params.join('&')}`
  },
  // Gene - Dec, 24, 2026: fallback Gmail web compose link for users without a desktop mail app
  buildGmailComposeUrl(
    subject: string,
    body?: string,
    overrides?: { to?: string; cc?: string }
  ): string {
    // const defaultBody = 'Hello Cebu Bohol Adventure,\n\nI would like to inquire about a tour package.'
    const defaultBody = 'Hello Genexis Travel,\n\nI would like to inquire about a tour package.'
    const to = (overrides?.to ?? this.inquiryEmailTo).trim()
    if (!to) return ''
    const cc = (overrides?.cc ?? this.inquiryEmailCc).trim()
    const finalBody = (body || defaultBody).trim()
    const params: string[] = [
      'view=cm',
      'fs=1',
      `to=${encodeURIComponent(to)}`
    ]
    if (cc) params.push(`cc=${encodeURIComponent(cc)}`)
    params.push(`su=${encodeURIComponent(subject)}`)
    params.push(`body=${encodeURIComponent(finalBody)}`)
    return `https://mail.google.com/mail/?${params.join('&')}`
  }
}
