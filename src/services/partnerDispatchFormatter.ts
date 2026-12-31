// Gene - Dec, 31, 2026: partner routing, commission math, partner booking sheet formatter, and post-trip Google review invite builder
import { tourPackages } from '../data/tours'

export type CommissionType = 'percent' | 'per_pax_php' | 'flat_php'

export type LeadChannel = 'email_form' | 'whatsapp_click' | 'trip_studio' | 'contact_form'

export type LeadStatus =
  | 'new'
  | 'dispatched'
  | 'partner_confirmed'
  | 'completed'
  | 'commission_paid'
  | 'cancelled'

export interface PartnerRecord {
  id: string
  slug: string
  name: string
  contactPerson: string
  islands: string[]
  whatsappNumber: string
  email: string
  commissionType: CommissionType
  commissionValue: number
  isActive: boolean
  notes?: string
}

export interface LeadRecord {
  id: string
  referenceCode: string
  channel: LeadChannel
  status: LeadStatus
  tourCode?: string
  tourSlug?: string
  tourTitle: string
  variantLabel?: string
  islands: string[]
  customerName: string
  customerEmail?: string
  customerPhone: string
  travelDate?: string
  guests: number
  pickupLocation?: string
  estimatedTotalPhp?: number | null
  finalPartnerTotalPhp?: number | null
  assignedPartnerId?: string | null
  assignedPartnerSlug?: string | null
  commissionType: CommissionType
  commissionValue: number
  expectedCommissionPhp: number
  dispatchedAt?: string | null
  commissionPaidAt?: string | null
  reviewRequestedAt?: string | null
  customerNotes?: string
  internalNotes?: string
  sourcePath?: string
  extraFields?: Record<string, unknown>
  createdAt?: string
  updatedAt?: string
}

export const DEFAULT_PARTNER_SEEDS: PartnerRecord[] = [
  {
    id: 'seed-cba',
    slug: 'cebu-bohol-adventure',
    name: 'Cebu Bohol Adventure',
    contactPerson: 'Ely & Rose',
    islands: ['cebu', 'bohol', 'siquijor'],
    whatsappNumber: '',
    email: '',
    commissionType: 'percent',
    commissionValue: 10,
    isActive: true,
    notes: 'Primary tour operations partner for Cebu, Bohol, and multi-island loops.'
  },
  {
    id: 'seed-eshappy',
    slug: 'es-happy-tours',
    name: 'E.S. Happy Tours and Transport Services',
    contactPerson: 'Ely',
    islands: ['cebu', 'bohol'],
    whatsappNumber: '',
    email: '',
    commissionType: 'percent',
    commissionValue: 10,
    isActive: true,
    notes: 'DOT-accredited tourist land transport partner for private vehicle charters.'
  },
  {
    id: 'seed-siquijor',
    slug: 'siquijor-ground-partner',
    name: 'Siquijor Island Ground Partner',
    contactPerson: 'Siquijor Coordinator',
    islands: ['siquijor'],
    whatsappNumber: '',
    email: '',
    commissionType: 'percent',
    commissionValue: 10,
    isActive: true,
    notes: 'Dedicated Siquijor private car and van coordinator.'
  },
  {
    id: 'seed-dumaguete',
    slug: 'dumaguete-ground-partner',
    name: 'Dumaguete & Negros Ground Partner',
    contactPerson: 'Dumaguete Coordinator',
    islands: ['negros'],
    whatsappNumber: '',
    email: '',
    commissionType: 'percent',
    commissionValue: 10,
    isActive: true,
    notes: 'Dumaguete-based partner for Apo Island, Manjuyod/Bais, Valencia, and Sipalay.'
  }
]

export function calculateExpectedCommission(input: {
  commissionType: CommissionType
  commissionValue: number
  bookingTotalPhp?: number | null
  guests: number
}): number {
  const rate = Number(input.commissionValue)
  if (!Number.isFinite(rate) || rate <= 0) return 0

  if (input.commissionType === 'flat_php') {
    return Math.round(rate)
  }

  if (input.commissionType === 'per_pax_php') {
    const pax = Math.max(1, Math.floor(Number(input.guests) || 1))
    return Math.round(rate * pax)
  }

  const total = Number(input.bookingTotalPhp) || 0
  if (total <= 0) return 0
  return Math.round((total * rate) / 100)
}

export function resolveDefaultPartnerSlug(input: {
  tourCode?: string | null
  tourSlug?: string | null
  islands?: string[] | null
}): string {
  if (input.tourCode || input.tourSlug) {
    const matched = tourPackages.find(
      t =>
        (input.tourCode && t.code?.toLowerCase() === input.tourCode.toLowerCase()) ||
        (input.tourSlug && t.slug.toLowerCase() === input.tourSlug.toLowerCase())
    )
    if (matched?.defaultPartnerId) {
      return matched.defaultPartnerId
    }
    if (matched?.category === 'siquijor') return 'siquijor-ground-partner'
    if (matched?.category === 'negros') return 'dumaguete-ground-partner'
  }

  const normalizedIslands = (input.islands || []).map(i => i.toLowerCase())
  if (normalizedIslands.length === 1 && normalizedIslands[0] === 'siquijor') {
    return 'siquijor-ground-partner'
  }
  if (
    normalizedIslands.length >= 1 &&
    normalizedIslands.every(i => i === 'negros' || i === 'dumaguete')
  ) {
    return 'dumaguete-ground-partner'
  }

  return 'cebu-bohol-adventure'
}

export function formatPartnerBookingSheet(
  lead: LeadRecord,
  partner?: Pick<PartnerRecord, 'name' | 'contactPerson'>
): string {
  const greetingTarget = partner?.contactPerson?.trim() || partner?.name?.trim() || 'Partner Team'
  const tourLine = lead.tourCode ? `${lead.tourCode} - ${lead.tourTitle}` : lead.tourTitle
  const payablePhp = lead.finalPartnerTotalPhp ?? lead.estimatedTotalPhp ?? null

  const lines: string[] = [
    `GENEXIS TRAVEL PARTNER BOOKING REFERRAL`,
    `Reference ID: ${lead.referenceCode}`,
    ``,
    `Hi ${greetingTarget}, please check availability and contact this referred guest:`,
    `- Package / Service: ${tourLine}`,
    ...(lead.variantLabel ? [`- Selected Option: ${lead.variantLabel}`] : []),
    `- Travel Date: ${lead.travelDate || 'Flexible'}`,
    `- Group Size: ${lead.guests} ${lead.guests === 1 ? 'guest' : 'guests'}`,
    ...(lead.pickupLocation ? [`- Pickup Location: ${lead.pickupLocation}`] : []),
    ...(payablePhp && payablePhp > 0
      ? [`- Quoted Guest Package Rate: PHP ${Math.round(payablePhp).toLocaleString('en-US')} (partner collects directly)`]
      : [`- Quoted Guest Package Rate: Please send guest your direct private rate quote`]),
    ``,
    `Guest Contact Details:`,
    `- Name: ${lead.customerName}`,
    `- Phone / WhatsApp: ${lead.customerPhone || 'See email'}`,
    ...(lead.customerEmail ? [`- Email: ${lead.customerEmail}`] : []),
    ...(lead.customerNotes?.trim() ? [`- Guest Notes: ${lead.customerNotes.trim()}`] : []),
    ``,
    `Please mention Reference ${lead.referenceCode} when confirming with the guest and let Genexis Travel know once their date is locked in. Thank you!`
  ]

  return lines.join('\n')
}

export function buildPartnerWhatsAppDispatchUrl(
  lead: LeadRecord,
  partner: Pick<PartnerRecord, 'name' | 'contactPerson' | 'whatsappNumber'>
): string {
  const digits = (partner.whatsappNumber || '').replace(/[^0-9]/g, '')
  if (!digits) return ''
  const normalized = digits.startsWith('09') && digits.length === 11 ? `63${digits.slice(1)}` : digits
  const sheet = formatPartnerBookingSheet(lead, partner)
  return `https://wa.me/${normalized}?text=${encodeURIComponent(sheet)}`
}

export function buildPartnerMailtoDispatchUrl(
  lead: LeadRecord,
  partner: Pick<PartnerRecord, 'name' | 'contactPerson' | 'email'>
): string {
  const to = (partner.email || '').trim()
  if (!to) return ''
  const tourTag = lead.tourCode ? `${lead.tourCode} ` : ''
  const subject = `[Genexis Referral ${lead.referenceCode}] ${tourTag}${lead.tourTitle} (${lead.travelDate || 'Flexible'}, ${lead.guests} pax)`
  const body = formatPartnerBookingSheet(lead, partner)
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function formatPostTripReviewInvite(lead: LeadRecord, googleReviewsUrl?: string): string {
  const firstName = (lead.customerName || 'there').trim().split(/\s+/)[0] || 'there'
  const targetUrl = (googleReviewsUrl || '').trim() || 'https://genexistravel.com/contact'
  return [
    `Hi ${firstName}! Thank you for booking your ${lead.tourTitle} trip through Genexis Travel (Ref: ${lead.referenceCode}).`,
    ``,
    `We hope you and your group had a memorable time around the islands. If you have a minute, a quick review of your planning and tour experience helps other travelers find us:`,
    targetUrl,
    ``,
    `Safe travels ahead, and message us anytime you visit Cebu, Bohol, Siquijor, or Dumaguete again!`
  ].join('\n')
}
