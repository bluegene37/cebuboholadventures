// Gene - Oct 1, 2026: Composable for shared booking modal state and WhatsApp booking link generator.
import { ref } from 'vue'
import type { PricingTier, PricingVariant, TourPackage } from '../data/tours'

/*
export interface BookingFormData {
  name: string
  guests: number
  date: string
  phone: string
  notes?: string
}

// Module-level global reactive state shared across components
const isModalOpen = ref(false)
const selectedTour = ref<TourPackage | null>(null)

export function useBookingModal() {
  function openBookingModal(tour?: TourPackage) {
    selectedTour.value = tour || null
    isModalOpen.value = true
  }

  function closeBookingModal() {
    isModalOpen.value = false
  }

  function generateWhatsAppLink(
    form: BookingFormData,
    whatsappNumber = '639171234567'
  ): string {
    const tourTitle = selectedTour.value ? selectedTour.value.title : 'General Inquiry'

    const messageLines = [
      'Hello Cebu Bohol Adventures!',
      `Tour: ${tourTitle}`,
      `Name: ${form.name}`,
      `Guests: ${form.guests}`,
      `Date: ${form.date}`,
      `Phone: ${form.phone}`
    ]

    if (form.notes && form.notes.trim()) {
      messageLines.push(`Notes: ${form.notes.trim()}`)
    }

    const cleanPhone = whatsappNumber.replace(/[^0-9]/g, '')
    const encodedText = encodeURIComponent(messageLines.join('\n'))

    return `https://wa.me/${cleanPhone}?text=${encodedText}`
  }

  return {
    isModalOpen,
    selectedTour,
    openBookingModal,
    closeBookingModal,
    generateWhatsAppLink
  }
}
*/

// Gene - Dec, 24, 2026: use real WhatsApp number from siteConfig and support custom subjects for car rentals
import { siteConfig } from '../data/siteConfig'
// Gene - Dec, 30, 2026: track booking modal opens without sending personal data
import { trackEvent } from './useAnalytics'

/*
// Gene - Oct 1, 2026: Added optional email field to BookingFormData and prefilledGuests state in useBookingModal.
export interface BookingFormData {
  name: string
  email?: string
  guests: number
  date: string
  phone: string
  notes?: string
}

// Module-level global reactive state shared across components
const isModalOpen = ref(false)
const selectedTour = ref<TourPackage | null>(null)
const prefilledGuests = ref<number | null>(null)

export function useBookingModal() {
  function openBookingModal(tour?: TourPackage, guests?: number) {
    selectedTour.value = tour || null
    prefilledGuests.value = guests ?? null
    isModalOpen.value = true
  }

  function closeBookingModal() {
    isModalOpen.value = false
  }

  function generateWhatsAppLink(
    form: BookingFormData,
    whatsappNumber = '639171234567'
  ): string {
    const tourTitle = selectedTour.value ? selectedTour.value.title : 'General Inquiry'

    const messageLines = [
      'Hello Cebu Bohol Adventures!',
      `Tour: ${tourTitle}`,
      `Name: ${form.name}`,
      `Guests: ${form.guests}`,
      `Date: ${form.date}`,
      `Phone: ${form.phone}`
    ]

    if (form.notes && form.notes.trim()) {
      messageLines.push(`Notes: ${form.notes.trim()}`)
    }

    const cleanPhone = whatsappNumber.replace(/[^0-9]/g, '')
    const encodedText = encodeURIComponent(messageLines.join('\n'))

    return `https://wa.me/${cleanPhone}?text=${encodedText}`
  }

  return {
    isModalOpen,
    selectedTour,
    prefilledGuests,
    openBookingModal,
    closeBookingModal,
    generateWhatsAppLink
  }
}
*/

export interface BookingFormData {
  name: string
  email?: string
  guests: number
  date: string
  phone: string
  notes?: string
}

const isModalOpen = ref(false)
const selectedTour = ref<TourPackage | null>(null)
const prefilledGuests = ref<number | null>(null)
const customSubject = ref<string | null>(null)
// Gene - Dec, 25, 2026: track selected package variant so BookingModal and inquiry emails keep the exact option and rate
const selectedVariantId = ref<string | null>(null)

export interface ResolvedTourPricing {
  isQuoteOnly: boolean
  isAboveMaxTier: boolean
  isBelowMinTier: boolean
  minTierPax: number
  maxTierPax: number
  activeVariant: PricingVariant | null
  activeTiers: PricingTier[]
  activeTier: PricingTier | null
  activeTierIndex: number
  pricePerPax: number | null
  estimatedTotal: number | null
  savingsPerPerson: number
}

export interface StartingRateInfo {
  isQuoteOnly: boolean
  priceFrom: number
  paxLabel: string
  maxPax: number
  variantCount: number
}

// Gene - Dec, 25, 2026: shared pax range parser and rate resolver used by PricingTable, BookingModal, and TourCard
export function parsePaxRange(paxStr: string): { min: number; max: number } {
  const digits = paxStr.match(/\d+/g)
  if (!digits || digits.length === 0) return { min: 2, max: 2 }
  const min = parseInt(digits[0], 10)
  const max = digits.length > 1 ? parseInt(digits[1], 10) : (paxStr.includes('+') ? 99 : min)
  return { min, max }
}

export function resolveTourPricing(
  tour: TourPackage | null | undefined,
  guestCount: number,
  variantId?: string | null
): ResolvedTourPricing {
  if (!tour) {
    return {
      isQuoteOnly: true,
      isAboveMaxTier: false,
      isBelowMinTier: false,
      minTierPax: 0,
      maxTierPax: 0,
      activeVariant: null,
      activeTiers: [],
      activeTier: null,
      activeTierIndex: -1,
      pricePerPax: null,
      estimatedTotal: null,
      savingsPerPerson: 0
    }
  }

  const variants = tour.pricingVariants || []
  const activeVariant =
    variants.length > 0
      ? variants.find(v => v.id === variantId) || variants[0]
      : null
  const activeTiers = activeVariant ? activeVariant.tiers : tour.pricingTiers || []

  if (tour.quoteOnly || activeTiers.length === 0) {
    return {
      isQuoteOnly: true,
      isAboveMaxTier: false,
      isBelowMinTier: false,
      minTierPax: 0,
      maxTierPax: 0,
      activeVariant,
      activeTiers: [],
      activeTier: null,
      activeTierIndex: -1,
      pricePerPax: null,
      estimatedTotal: null,
      savingsPerPerson: 0
    }
  }

  const firstRange = parsePaxRange(activeTiers[0].pax)
  const minTierPax = firstRange.min
  const maxTierPax = Math.max(...activeTiers.map(t => parsePaxRange(t.pax).max))
  const safeGuests = Math.max(1, Math.floor(Number.isFinite(guestCount) ? guestCount : 2))

  // Stop multiplying max tier when guest count exceeds listed capacity (needs 2nd van or mini-bus quote)
  if (safeGuests > maxTierPax) {
    return {
      isQuoteOnly: false,
      isAboveMaxTier: true,
      isBelowMinTier: false,
      minTierPax,
      maxTierPax,
      activeVariant,
      activeTiers,
      activeTier: null,
      activeTierIndex: -1,
      pricePerPax: null,
      estimatedTotal: null,
      savingsPerPerson: 0
    }
  }

  let matchIdx = activeTiers.findIndex((tier) => {
    const { min, max } = parsePaxRange(tier.pax)
    return safeGuests >= min && safeGuests <= max
  })
  const isBelowMinTier = safeGuests < minTierPax
  if (matchIdx === -1) {
    matchIdx = isBelowMinTier ? 0 : activeTiers.length - 1
  }

  const activeTier = activeTiers[matchIdx]
  const highestRate = activeTiers[0].pricePerPax
  const savingsPerPerson =
    activeTiers.length >= 2 ? Math.max(0, highestRate - activeTier.pricePerPax) : 0

  return {
    isQuoteOnly: false,
    isAboveMaxTier: false,
    isBelowMinTier,
    minTierPax,
    maxTierPax,
    activeVariant,
    activeTiers,
    activeTier,
    activeTierIndex: matchIdx,
    pricePerPax: activeTier.pricePerPax,
    estimatedTotal: activeTier.pricePerPax * safeGuests,
    savingsPerPerson
  }
}

export function getStartingRateInfo(tour: TourPackage): StartingRateInfo {
  const variantCount = tour.pricingVariants?.length || 0
  const tiers = tour.pricingTiers || []
  if (tour.quoteOnly || tour.priceFrom <= 0 || tiers.length === 0) {
    return {
      isQuoteOnly: true,
      priceFrom: 0,
      paxLabel: '',
      maxPax: 0,
      variantCount
    }
  }

  const maxPax = Math.max(...tiers.map(t => parsePaxRange(t.pax).min))
  const minTiers = tiers.filter(t => t.pricePerPax === tour.priceFrom)
  let paxLabel = `${maxPax}-pax rate`
  if (minTiers.length === 1) {
    paxLabel = `${parsePaxRange(minTiers[0].pax).min}-pax rate`
  } else if (minTiers.length > 1) {
    const firstMin = parsePaxRange(minTiers[0].pax).min
    const lastMin = parsePaxRange(minTiers[minTiers.length - 1].pax).min
    paxLabel = `${firstMin}-${lastMin} pax rate`
  }

  return {
    isQuoteOnly: false,
    priceFrom: tour.priceFrom,
    paxLabel,
    maxPax,
    variantCount
  }
}

export function useBookingModal() {
  // Gene - Dec, 25, 2026: accept optional variantId so pricing option flows from PricingTable into BookingModal
  /*
  function openBookingModal(tour?: TourPackage, guests?: number, subject?: string) {
    selectedTour.value = tour || null
    prefilledGuests.value = guests ?? null
    customSubject.value = subject ?? null
    isModalOpen.value = true
  }
  */
  function openBookingModal(tour?: TourPackage, guests?: number, subject?: string, variantId?: string) {
    selectedTour.value = tour || null
    prefilledGuests.value = guests ?? null
    customSubject.value = subject ?? null
    selectedVariantId.value = variantId ?? tour?.pricingVariants?.[0]?.id ?? null
    isModalOpen.value = true
    trackEvent('booking_modal_open', {
      tour_code: tour?.code || 'custom',
      guests: guests ?? 2
    })
  }

  function closeBookingModal() {
    isModalOpen.value = false
  }

  /*
  // Gene - Dec, 24, 2026: previous WhatsApp link builder kept before adding Pastor Gene referral and mailto helper
  function generateWhatsAppLink(
    form: BookingFormData,
    whatsappNumber = siteConfig.whatsappNumber
  ): string {
    const tourTitle = selectedTour.value
      ? selectedTour.value.title
      : (customSubject.value || 'General Inquiry')

    const messageLines = [
      'Hello Cebu Bohol Adventure!',
      `Tour / Service: ${tourTitle}`,
      `Name: ${form.name}`,
      `Guests: ${form.guests}`,
      `Date: ${form.date}`,
      `Phone: ${form.phone}`
    ]

    if (form.notes && form.notes.trim()) {
      messageLines.push(`Notes: ${form.notes.trim()}`)
    }

    const cleanPhone = whatsappNumber.replace(/[^0-9]/g, '')
    const encodedText = encodeURIComponent(messageLines.join('\n'))

    return `https://wa.me/${cleanPhone}?text=${encodedText}`
  }

  return {
    isModalOpen,
    selectedTour,
    prefilledGuests,
    customSubject,
    openBookingModal,
    closeBookingModal,
    generateWhatsAppLink
  }
  */

  // Gene - Dec, 24, 2026: include GENE-TP package code and drop modifiable referral tagline
  // Gene - Dec, 25, 2026: preserve selected variant label and include reference rate estimate in inquiry messages
  /*
  function formatTourLabel(): string {
    if (!selectedTour.value) return customSubject.value || 'General Inquiry'
    return selectedTour.value.code
      ? `${selectedTour.value.code} - ${selectedTour.value.title}`
      : selectedTour.value.title
  }

  function buildBookingMessage(form: BookingFormData, refNumber?: string): string {
    const tourTitle = formatTourLabel()

    const messageLines = [
      // Gene - Dec, 24, 2026: rebrand inquiry greeting to Genexis Travel
      // 'Hello Cebu Bohol Adventure!',
      'Hello Genexis Travel!',
      ...(refNumber ? [`Reference ID: ${refNumber}`] : []),
      `Tour / Service: ${tourTitle}`,
      `Name: ${form.name}`,
      ...(form.email && form.email.trim() ? [`Email: ${form.email.trim()}`] : []),
      `Guests: ${form.guests}`,
      `Date: ${form.date}`,
      `Phone: ${form.phone}`
    ]

    if (form.notes && form.notes.trim()) {
      messageLines.push(`Notes: ${form.notes.trim()}`)
    }

    // return siteConfig.appendReferral(messageLines.join('\n'))
    return messageLines.join('\n')
  }
  */
  function formatTourLabel(variantIdOverride?: string | null): string {
    if (!selectedTour.value) return customSubject.value || 'General Inquiry'
    const base = selectedTour.value.code
      ? `${selectedTour.value.code} - ${selectedTour.value.title}`
      : selectedTour.value.title
    const resolvedVariantId = variantIdOverride ?? selectedVariantId.value
    const variant = selectedTour.value.pricingVariants?.find(v => v.id === resolvedVariantId)
    if (variant) {
      return `${base} [${variant.label}]`
    }
    if (customSubject.value && customSubject.value !== selectedTour.value.title) {
      return `${base} [${customSubject.value}]`
    }
    return base
  }

  function formatEstimateSummary(guests: number, variantIdOverride?: string | null): string {
    if (!selectedTour.value) return ''
    const pricing = resolveTourPricing(selectedTour.value, guests, variantIdOverride ?? selectedVariantId.value)
    if (pricing.isQuoteOnly) {
      return `Custom private quote (${guests} ${guests === 1 ? 'guest' : 'guests'})`
    }
    if (pricing.isAboveMaxTier) {
      return `Custom group quote (${guests} guests, above ${pricing.maxTierPax}-pax listed tier)`
    }
    if (pricing.pricePerPax !== null && pricing.estimatedTotal !== null) {
      return `PHP ${pricing.pricePerPax.toLocaleString()}/pax (Est. total PHP ${pricing.estimatedTotal.toLocaleString()} for ${guests} ${guests === 1 ? 'guest' : 'guests'}, subject to confirmation)`
    }
    return ''
  }

  function buildBookingMessage(
    form: BookingFormData,
    refNumber?: string,
    variantIdOverride?: string | null
  ): string {
    const tourTitle = formatTourLabel(variantIdOverride)
    const estimateSummary = formatEstimateSummary(form.guests, variantIdOverride)

    const messageLines = [
      'Hello Genexis Travel!',
      ...(refNumber ? [`Reference ID: ${refNumber}`] : []),
      `Tour / Service: ${tourTitle}`,
      ...(estimateSummary ? [`Reference Estimate: ${estimateSummary}`] : []),
      `Name: ${form.name}`,
      ...(form.email && form.email.trim() ? [`Email: ${form.email.trim()}`] : []),
      `Guests: ${form.guests}`,
      `Date: ${form.date}`,
      `Phone: ${form.phone}`
    ]

    if (form.notes && form.notes.trim()) {
      messageLines.push(`Notes: ${form.notes.trim()}`)
    }

    return messageLines.join('\n')
  }

  // Gene - Dec, 30, 2026: allow optional refNumber on WhatsApp links so confirmation follow-ups keep GENE-xxxxxx tracking
  /*
  function generateWhatsAppLink(
    form: BookingFormData,
    whatsappNumber = siteConfig.whatsappNumber,
    variantIdOverride?: string | null
  ): string {
    const text = buildBookingMessage(form, undefined, variantIdOverride)
    if (whatsappNumber === siteConfig.whatsappNumber) {
      return siteConfig.buildWhatsAppUrl(text)
    }
    const cleanPhone = whatsappNumber.replace(/[^0-9]/g, '')
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`
  }
  */
  function generateWhatsAppLink(
    form: BookingFormData,
    whatsappNumber = siteConfig.whatsappNumber,
    variantIdOverride?: string | null,
    refNumber?: string
  ): string {
    const text = buildBookingMessage(form, refNumber, variantIdOverride)
    if (whatsappNumber === siteConfig.whatsappNumber) {
      return siteConfig.buildWhatsAppUrl(text)
    }
    const cleanPhone = whatsappNumber.replace(/[^0-9]/g, '')
    if (!cleanPhone) return ''
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`
  }

  function generateMailtoLink(
    form: BookingFormData,
    refNumber?: string,
    variantIdOverride?: string | null
  ): string {
    const tourTitle = formatTourLabel(variantIdOverride)
    const subject = `Booking Inquiry: ${tourTitle}${refNumber ? ` (${refNumber})` : ''}`
    return siteConfig.buildMailtoUrl(subject, buildBookingMessage(form, refNumber, variantIdOverride))
  }

  return {
    isModalOpen,
    selectedTour,
    prefilledGuests,
    customSubject,
    selectedVariantId,
    openBookingModal,
    closeBookingModal,
    formatTourLabel,
    formatEstimateSummary,
    generateWhatsAppLink,
    generateMailtoLink
  }
}

