// Gene - Oct 1, 2026: Composable for shared booking modal state and WhatsApp booking link generator.
import { ref } from 'vue'
import type { TourPackage } from '../data/tours'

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

export function useBookingModal() {
  function openBookingModal(tour?: TourPackage, guests?: number, subject?: string) {
    selectedTour.value = tour || null
    prefilledGuests.value = guests ?? null
    customSubject.value = subject ?? null
    isModalOpen.value = true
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

  function generateWhatsAppLink(
    form: BookingFormData,
    whatsappNumber = siteConfig.whatsappNumber
  ): string {
    const text = buildBookingMessage(form)
    if (whatsappNumber === siteConfig.whatsappNumber) {
      return siteConfig.buildWhatsAppUrl(text)
    }
    const cleanPhone = whatsappNumber.replace(/[^0-9]/g, '')
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`
  }

  function generateMailtoLink(form: BookingFormData, refNumber?: string): string {
    const tourTitle = formatTourLabel()
    const subject = `Booking Inquiry: ${tourTitle}${refNumber ? ` (${refNumber})` : ''}`
    return siteConfig.buildMailtoUrl(subject, buildBookingMessage(form, refNumber))
  }

  return {
    isModalOpen,
    selectedTour,
    prefilledGuests,
    customSubject,
    openBookingModal,
    closeBookingModal,
    generateWhatsAppLink,
    generateMailtoLink
  }
}

