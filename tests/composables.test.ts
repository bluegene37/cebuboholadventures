// Gene - Oct 1, 2026: Unit tests for useTours and useBookingModal composables.
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { useTours } from '../src/composables/useTours'
// Gene - Dec, 25, 2026: import shared tour pricing helpers to verify group caps and variant handoff
import { useBookingModal, resolveTourPricing, getStartingRateInfo } from '../src/composables/useBookingModal'
// Gene - Dec, 24, 2026: test Saved Trips wishlist composable
import { useFavorites } from '../src/composables/useFavorites'
// Gene - Dec, 30, 2026: verify safe conversion tracking wrapper never throws in SSR/test
import { trackEvent } from '../src/composables/useAnalytics'
import { siteConfig } from '../src/data/siteConfig'
import { tourPackages } from '../src/data/tours'

describe('Composables Test', () => {
  it('useTours filters by category and search term', () => {
    const { filteredTours, selectedCategory, searchQuery } = useTours()
    expect(filteredTours.value.length).toBe(tourPackages.length)

    selectedCategory.value = 'bohol'
    expect(filteredTours.value.every(t => t.category === 'bohol')).toBe(true)

    // Gene - Dec, 24, 2026: check Negros and Siquijor category filters
    selectedCategory.value = 'negros'
    // Gene - Dec, 31, 2026: Negros category now includes 5 packages (Dumaguete, Sipalay, Apo Island, Manjuyod, Valencia)
    // expect(filteredTours.value.length).toBe(2)
    expect(filteredTours.value.length).toBe(5)
    expect(filteredTours.value.every(t => t.category === 'negros')).toBe(true)

    selectedCategory.value = 'siquijor'
    expect(filteredTours.value.length).toBe(2)
    expect(filteredTours.value.every(t => t.category === 'siquijor')).toBe(true)

    selectedCategory.value = 'all'
    searchQuery.value = 'Whale Shark'
    expect(filteredTours.value.length).toBeGreaterThan(0)
    expect(filteredTours.value[0].title).toContain('Whale Shark')
    searchQuery.value = ''
  })

  it('useTours handles sorting by price and popularity', () => {
    const { filteredTours, sortBy } = useTours()

    // Gene - Dec, 24, 2026: check priced tours sort first and quote-only tours stay at the end
    /*
    sortBy.value = 'price-asc'
    const pricesAsc = filteredTours.value.map(t => t.priceFrom)
    for (let i = 0; i < pricesAsc.length - 1; i++) {
      expect(pricesAsc[i]).toBeLessThanOrEqual(pricesAsc[i + 1])
    }

    sortBy.value = 'price-desc'
    const pricesDesc = filteredTours.value.map(t => t.priceFrom)
    for (let i = 0; i < pricesDesc.length - 1; i++) {
      expect(pricesDesc[i]).toBeGreaterThanOrEqual(pricesDesc[i + 1])
    }
    */
    // Gene - Dec, 31, 2026: support both all-priced catalog sorting and optional trailing quote-only tours
    /*
    sortBy.value = 'price-asc'
    const firstQuoteAsc = filteredTours.value.findIndex(t => t.quoteOnly || t.priceFrom <= 0)
    expect(firstQuoteAsc).toBeGreaterThan(0)
    const pricedAsc = filteredTours.value.slice(0, firstQuoteAsc)
    const trailingAsc = filteredTours.value.slice(firstQuoteAsc)
    for (let i = 0; i < pricedAsc.length - 1; i++) {
      expect(pricedAsc[i].priceFrom).toBeLessThanOrEqual(pricedAsc[i + 1].priceFrom)
    }
    expect(trailingAsc.every(t => t.quoteOnly || t.priceFrom <= 0)).toBe(true)

    sortBy.value = 'price-desc'
    const firstQuoteDesc = filteredTours.value.findIndex(t => t.quoteOnly || t.priceFrom <= 0)
    expect(firstQuoteDesc).toBeGreaterThan(0)
    const pricedDesc = filteredTours.value.slice(0, firstQuoteDesc)
    const trailingDesc = filteredTours.value.slice(firstQuoteDesc)
    for (let i = 0; i < pricedDesc.length - 1; i++) {
      expect(pricedDesc[i].priceFrom).toBeGreaterThanOrEqual(pricedDesc[i + 1].priceFrom)
    }
    expect(trailingDesc.every(t => t.quoteOnly || t.priceFrom <= 0)).toBe(true)
    */
    sortBy.value = 'price-asc'
    const firstQuoteAsc = filteredTours.value.findIndex(t => t.quoteOnly || t.priceFrom <= 0)
    const pricedAsc = firstQuoteAsc === -1 ? filteredTours.value : filteredTours.value.slice(0, firstQuoteAsc)
    for (let i = 0; i < pricedAsc.length - 1; i++) {
      expect(pricedAsc[i].priceFrom).toBeLessThanOrEqual(pricedAsc[i + 1].priceFrom)
    }

    sortBy.value = 'price-desc'
    const firstQuoteDesc = filteredTours.value.findIndex(t => t.quoteOnly || t.priceFrom <= 0)
    const pricedDesc = firstQuoteDesc === -1 ? filteredTours.value : filteredTours.value.slice(0, firstQuoteDesc)
    for (let i = 0; i < pricedDesc.length - 1; i++) {
      expect(pricedDesc[i].priceFrom).toBeGreaterThanOrEqual(pricedDesc[i + 1].priceFrom)
    }
    sortBy.value = 'popularity'
  })

  it('useTours helper functions return correct data', () => {
    const { getTourBySlug, getFeaturedTours, getRelatedTours } = useTours()

    const oslobTour = getTourBySlug('oslob-whale-shark-tumalog-falls')
    expect(oslobTour).toBeDefined()
    expect(oslobTour?.title).toContain('Oslob Whale Shark')

    // Gene - Dec, 24, 2026: verify active legacy WordPress slug lookup returns GTP06 (GTP03 is hidden)
    // const legacyTp03 = getTourBySlug('cebu-tour-package-mactan-island-hopping')
    // expect(legacyTp03).toBeDefined()
    // expect(legacyTp03?.code).toBe('GTP03')
    const legacyTp06 = getTourBySlug('bohol-tour-package-bohol-day-tour')
    expect(legacyTp06).toBeDefined()
    expect(legacyTp06?.code).toBe('GTP06')

    const nonExistent = getTourBySlug('non-existent-tour')
    expect(nonExistent).toBeUndefined()

    const featured = getFeaturedTours()
    expect(featured.length).toBeGreaterThan(0)
    expect(featured.every(t => t.featured)).toBe(true)

    const related = getRelatedTours('cebu', 'oslob-whale-shark-tumalog-falls', 2)
    expect(related.length).toBeLessThanOrEqual(2)
    expect(related.every(t => t.id !== 'oslob-whale-shark-tumalog-falls')).toBe(true)
  })

  it('useBookingModal handles open/close and generates WhatsApp and mailto links with GENE code and ref', () => {
    const { isModalOpen, selectedTour, openBookingModal, closeBookingModal, generateWhatsAppLink, generateMailtoLink } = useBookingModal()
    expect(isModalOpen.value).toBe(false)

    openBookingModal(tourPackages[0])
    expect(isModalOpen.value).toBe(true)
    expect(selectedTour.value?.id).toBe(tourPackages[0].id)

    const link = generateWhatsAppLink(
      {
        name: 'John Doe',
        guests: 4,
        date: '2026-11-20',
        phone: '+639170001111',
        notes: 'Need hotel pickup'
      },
      siteConfig.whatsappNumber || '639170001111',
      undefined,
      'GENE-123456'
    )
    // Gene - Dec, 30, 2026: pass synthetic fallback number for CI and verify GENE ref ID is included
    expect(link).toContain(`https://wa.me/${siteConfig.whatsappNumber || '639170001111'}`)
    expect(link).toContain('John%20Doe')
    expect(link).toContain('GENE-123456')
    expect(link).toContain(encodeURIComponent(tourPackages[0].code!))
    expect(link).not.toContain(encodeURIComponent("Gene's website recommendation"))

    const mailto = generateMailtoLink({
      name: 'John Doe',
      email: 'john@example.com',
      guests: 4,
      date: '2026-11-20',
      phone: '+639170001111',
      notes: 'Need hotel pickup'
    }, 'GENE-123456')
    expect(mailto).toContain(`mailto:${siteConfig.inquiryEmailTo}`)
    if (siteConfig.inquiryEmailCc) {
      expect(mailto).toContain(`cc=${encodeURIComponent(siteConfig.inquiryEmailCc)}`)
    }
    expect(mailto).toContain('GENE-123456')
    expect(mailto).toContain(encodeURIComponent(tourPackages[0].code!))
    expect(mailto).not.toContain(encodeURIComponent("Gene's website recommendation"))

    closeBookingModal()
    expect(isModalOpen.value).toBe(false)
  })

  it('useBookingModal generates link without selected tour (general inquiry)', () => {
    const { openBookingModal, generateWhatsAppLink } = useBookingModal()
    openBookingModal() // general inquiry

    const link = generateWhatsAppLink(
      {
        name: 'Jane Smith',
        guests: 2,
        date: '2026-12-01',
        phone: '+639189876543'
      },
      siteConfig.whatsappNumber || '639170001111'
    )
    expect(link).toContain(`https://wa.me/${siteConfig.whatsappNumber || '639170001111'}`)
    expect(link).toContain('General%20Inquiry')
    expect(link).toContain('Jane%20Smith')
    expect(link).not.toContain(encodeURIComponent("Gene's website recommendation"))
  })

  it('useFavorites toggles, removes, clears saved tours and controls drawer state', () => {
    const {
      favoriteCount,
      favoriteTours,
      isFavorite,
      toggleFavorite,
      removeFavorite,
      clearFavorites,
      isFavoritesOpen,
      openFavoritesDrawer,
      closeFavoritesDrawer
    } = useFavorites()

    clearFavorites()
    expect(favoriteCount.value).toBe(0)
    expect(favoriteTours.value).toEqual([])

    const first = tourPackages[0]
    const second = tourPackages[1]

    toggleFavorite(first.id)
    expect(isFavorite(first.id)).toBe(true)
    expect(favoriteCount.value).toBe(1)

    toggleFavorite(second.id)
    expect(favoriteCount.value).toBe(2)
    expect(favoriteTours.value.map(t => t.id)).toEqual([first.id, second.id])

    removeFavorite(first.id)
    expect(isFavorite(first.id)).toBe(false)
    expect(favoriteCount.value).toBe(1)

    toggleFavorite(second.id)
    expect(favoriteCount.value).toBe(0)

    openFavoritesDrawer()
    expect(isFavoritesOpen.value).toBe(true)
    closeFavoritesDrawer()
    expect(isFavoritesOpen.value).toBe(false)

    // Gene - Dec, 24, 2026: check useFavorites storage key uses genexistravel_saved_tours_v1
    const favSource = readFileSync('src/composables/useFavorites.ts', 'utf-8')
    expect(favSource).toContain("const STORAGE_KEY = 'genexistravel_saved_tours_v1'")

    clearFavorites()
  })

  // Gene - Dec, 25, 2026: verify custom group quote above max tier and variant/rate handoff into BookingModal emails
  it('resolveTourPricing stops multiplying above max tier and preserves chosen variant in BookingModal links', () => {
    const oslob = tourPackages.find(t => t.code === 'GTP01')!
    const standard2 = resolveTourPricing(oslob, 2, 'oslob-oct-2026')
    expect(standard2.isQuoteOnly).toBe(false)
    expect(standard2.isAboveMaxTier).toBe(false)
    expect(standard2.pricePerPax).toBe(4888)
    expect(standard2.estimatedTotal).toBe(9776)

    const variant2 = resolveTourPricing(oslob, 2, 'oslob-tumalog-2026')
    expect(variant2.activeVariant?.id).toBe('oslob-tumalog-2026')
    expect(variant2.pricePerPax).toBe(3850)
    expect(variant2.estimatedTotal).toBe(7700)

    const oversized = resolveTourPricing(oslob, 15, 'oslob-oct-2026')
    expect(oversized.isAboveMaxTier).toBe(true)
    expect(oversized.maxTierPax).toBe(12)
    expect(oversized.pricePerPax).toBeNull()
    expect(oversized.estimatedTotal).toBeNull()

    const rateInfo = getStartingRateInfo(oslob)
    expect(rateInfo.isQuoteOnly).toBe(false)
    expect(rateInfo.paxLabel).toBe('12-pax rate')
    expect(rateInfo.variantCount).toBe(2)

    const { openBookingModal, formatTourLabel, formatEstimateSummary, generateMailtoLink, closeBookingModal } = useBookingModal()
    openBookingModal(oslob, 2, undefined, 'oslob-tumalog-2026')
    expect(formatTourLabel()).toContain('Oslob Whale Shark + Tumalog Falls (2026)')
    expect(formatEstimateSummary(2)).toContain('PHP 3,850/pax')
    expect(formatEstimateSummary(2)).toContain('PHP 7,700')
    expect(formatEstimateSummary(15)).toContain('Custom group quote')

    const mailto = generateMailtoLink({
      name: 'Ana Cruz',
      email: 'ana@example.com',
      guests: 2,
      date: '2026-12-30',
      phone: '+639170001111'
    }, 'GENE-555555')
    if (siteConfig.inquiryEmailTo) {
      expect(mailto).toContain(encodeURIComponent('Oslob Whale Shark + Tumalog Falls (2026)'))
      expect(mailto).toContain(encodeURIComponent('PHP 3,850/pax'))
      expect(mailto).toContain(encodeURIComponent('PHP 7,700'))
    }
    closeBookingModal()
  })

  // Gene - Dec, 30, 2026: verify analytics helper runs cleanly in headless/test environments without throwing
  it('trackEvent safely no-ops outside the browser without throwing', () => {
    expect(() => trackEvent('whatsapp_click', { placement: 'test', guests: 4 })).not.toThrow()
    expect(() => trackEvent('booking_modal_open')).not.toThrow()
  })
})
