// Gene - Dec, 25, 2026: unit tests for Trip Studio composables, live pricing/compare, search, map routes, geo estimator, and WebP assets
import { describe, it, expect, beforeEach } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { tourPackages } from '../src/data/tours'
import { mapSpots } from '../src/data/mapSpots'
import { destinations } from '../src/data/destinations'
import { blogPosts } from '../src/data/blog'
import { tourRoutes, getTourRoute, getTourRouteSpots } from '../src/data/tourRoutes'
import { useCurrency, convertPhpAmount, formatMoney, formatPhpOnly } from '../src/composables/useCurrency'
import { useCompare, MAX_COMPARE_TOURS } from '../src/composables/useCompare'
import { useTripPlanner, recommendVehicleForGuests } from '../src/composables/useTripPlanner'
import { useTours, isMultiDayTour } from '../src/composables/useTours'
import { searchGlobalCatalog } from '../src/composables/useGlobalSearchIndex'
import { allMapHubs, haversineKm, estimateHubToSpotTravel } from '../src/composables/useMapGeo'
import CommandPalette from '../src/components/common/CommandPalette.vue'
import CompareBar from '../src/components/tours/CompareBar.vue'
import CompareModal from '../src/components/tours/CompareModal.vue'
import DayPlanBoard from '../src/components/planner/DayPlanBoard.vue'
import MapTourRouteBanner from '../src/components/map/MapTourRouteBanner.vue'
import MapTravelEstimator from '../src/components/map/MapTravelEstimator.vue'
import BlogArticleReader from '../src/components/blog/BlogArticleReader.vue'
import VisayasSeasonsGuide from '../src/components/destinations/VisayasSeasonsGuide.vue'
import SmartImage from '../src/components/common/SmartImage.vue'
import OfflineBanner from '../src/components/common/OfflineBanner.vue'

describe('Currency Composable', () => {
  it('defaults to PHP and formats foreign currencies as approximate estimates', () => {
    const { activeCurrency, setCurrency } = useCurrency()
    setCurrency('PHP')
    expect(activeCurrency.value).toBe('PHP')
    expect(formatPhpOnly(2388)).toBe('₱2,388')
    expect(formatMoney(2388)).toBe('₱2,388')

    setCurrency('USD')
    expect(activeCurrency.value).toBe('USD')
    expect(convertPhpAmount(2388, 'USD')).toBeGreaterThan(30)
    expect(formatMoney(2388)).toMatch(/^~\$\d+/)

    // Gene - Dec, 30, 2026: verify Japanese Yen (JPY) and Chinese Yuan (CNY) formatting
    setCurrency('JPY')
    expect(formatMoney(2388)).toMatch(/^~¥[\d,]+$/)

    setCurrency('CNY')
    expect(convertPhpAmount(2388, 'CNY')).toBeGreaterThan(200)
    expect(formatMoney(2388)).toMatch(/^~CN¥[\d,]+$/)

    // Reset back to PHP for clean state
    setCurrency('PHP')
  })
})

describe('Compare Composable', () => {
  beforeEach(() => {
    useCompare().clearCompare()
  })

  it('toggles up to 3 valid tours and ignores invalid IDs', () => {
    const { toggleCompare, compareCount, isComparing, canAddMore, removeCompare } = useCompare()
    const [t1, t2, t3, t4] = tourPackages

    expect(toggleCompare('non-existent-id')).toBe(false)
    expect(toggleCompare(t1.id)).toBe(true)
    expect(toggleCompare(t2.id)).toBe(true)
    expect(toggleCompare(t3.id)).toBe(true)
    expect(compareCount.value).toBe(MAX_COMPARE_TOURS)
    expect(canAddMore.value).toBe(false)

    // 4th tour blocked while at max capacity
    expect(toggleCompare(t4.id)).toBe(false)
    expect(isComparing(t4.id)).toBe(false)

    removeCompare(t2.id)
    expect(compareCount.value).toBe(2)
    expect(canAddMore.value).toBe(true)
  })
})

describe('Trip Planner Composable', () => {
  beforeEach(() => {
    useTripPlanner().resetPlan()
  })

  it('adds tours and spots across days, detects sea crossings, and encodes/hydrates ?plan= safely', () => {
    const planner = useTripPlanner()
    const oslob = tourPackages.find(t => t.code === 'GTP01')!
    const bohol = tourPackages.find(t => t.code === 'GTP06')!
    const siquijor = tourPackages.find(t => t.code === 'GTP25')!

    planner.setGuests(4)
    planner.setForeignGuests(2)
    planner.addDay()
    planner.addDay()

    planner.addTourToPlan(oslob, 0)
    planner.addTourToPlan(bohol, 1)
    planner.addTourToPlan(siquijor, 2)

    expect(planner.totalPlannedItems.value).toBe(3)
    expect(planner.detectedCrossings.value.length).toBeGreaterThanOrEqual(2)
    // Gene - Dec, 31, 2026: GTP25 Siquijor now carries estimated starting PHP tiers so all 3 planned tours are priced
    // expect(planner.budgetSummary.value.pricedTourCount).toBe(2)
    // expect(planner.budgetSummary.value.quoteOnlyCount).toBe(1)
    expect(planner.budgetSummary.value.pricedTourCount).toBe(3)
    expect(planner.budgetSummary.value.quoteOnlyCount).toBe(0)
    expect(planner.budgetSummary.value.includesOslob).toBe(true)
    expect(planner.budgetSummary.value.estimatedForeignOslobSurcharge).toBe(1000)

    const encoded = planner.encodePlanToQuery()
    expect(encoded.length).toBeGreaterThan(10)

    planner.resetPlan()
    expect(planner.totalPlannedItems.value).toBe(0)

    expect(planner.hydratePlanFromQuery(encoded)).toBe(true)
    expect(planner.guests.value).toBe(4)
    expect(planner.foreignGuests.value).toBe(2)
    expect(planner.totalPlannedItems.value).toBe(3)

    // Reject malformed payloads cleanly without throwing
    expect(planner.hydratePlanFromQuery('not-valid-base64!!!')).toBe(false)
  })

  it('recommends appropriate vehicles by guest count and avoids extrapolating oversized tour tiers', () => {
    expect(recommendVehicleForGuests(2).value).toBe('Sedan')
    expect(recommendVehicleForGuests(5).value).toBe('SUV/AUV')
    expect(recommendVehicleForGuests(10).value).toBe('Van')
    expect(recommendVehicleForGuests(18).value).toBe('Coaster')

    const planner = useTripPlanner()
    const oslob = tourPackages.find(t => t.code === 'GTP01')!
    planner.setGuests(20)
    planner.addTourToPlan(oslob, 0)
    expect(planner.budgetSummary.value.aboveMaxTierCount).toBe(1)
    expect(planner.budgetSummary.value.knownPhpTotal).toBe(0)
  })
})

describe('Tour Filtering & Duration Helpers', () => {
  it('filters day tours vs multi-day combos accurately', () => {
    const { durationFilter, selectedCategory, searchQuery, filteredTours } = useTours()
    selectedCategory.value = 'all'
    searchQuery.value = ''

    expect(isMultiDayTour('10 - 12 Hours')).toBe(false)
    expect(isMultiDayTour('3 Days / 2 Nights')).toBe(true)

    durationFilter.value = 'day'
    const dayCount = filteredTours.value.length
    durationFilter.value = 'multi-day'
    const multiCount = filteredTours.value.length

    expect(dayCount).toBeGreaterThan(0)
    expect(multiCount).toBeGreaterThan(0)
    expect(dayCount + multiCount).toBe(tourPackages.length)

    durationFilter.value = 'all'
  })
})

describe('Global Search Index', () => {
  it('searches across tours, spots, airports, seaports, hotels, guides, and FAQs', () => {
    const pierResults = searchGlobalCatalog('Pier 1')
    expect(pierResults.some(r => r.kind === 'hub' && /Pier 1/i.test(r.title))).toBe(true)

    const airportResults = searchGlobalCatalog('CEB')
    expect(airportResults.some(r => r.badge === 'AIRPORT')).toBe(true)

    const faqResults = searchGlobalCatalog('deposit')
    expect(faqResults.some(r => r.kind === 'faq')).toBe(true)

    const tourResults = searchGlobalCatalog('GTP01')
    expect(tourResults[0]?.kind).toBe('tour')
  })
})

describe('Tour Map Routes & Hub Travel Estimator', () => {
  it('maps every active tour slug to valid mapSpots IDs', () => {
    for (const tour of tourPackages) {
      const spec = getTourRoute(tour.slug)
      expect(spec, `Missing route for ${tour.slug}`).toBeTruthy()
      const spots = getTourRouteSpots(tour.slug)
      expect(spots.length, `Empty spots for ${tour.slug}`).toBeGreaterThanOrEqual(1)
    }
    expect(Object.keys(tourRoutes).length).toBe(tourPackages.length)
  })

  it('computes overland vs inter-island ferry estimates accurately', () => {
    const cebAirport = allMapHubs.find(h => h.id === 'airport:ceb')!
    const oslobSpot = mapSpots.find(s => s.id === 'oslob-whale-shark')!
    const chocoHills = mapSpots.find(s => s.id === 'chocolate-hills')!

    expect(haversineKm(cebAirport.coords, oslobSpot.coords)).toBeGreaterThan(80)

    const overland = estimateHubToSpotTravel(cebAirport, oslobSpot)
    expect(overland.sameIsland).toBe(true)
    expect(overland.requiresSeaCrossing).toBe(false)

    const ferryHop = estimateHubToSpotTravel(cebAirport, chocoHills)
    expect(ferryHop.sameIsland).toBe(false)
    expect(ferryHop.requiresSeaCrossing).toBe(true)
    expect(ferryHop.crossingRoute?.id).toBe('cebu-tagbilaran-ferry')
  })
})

describe('WebP Asset Coverage, PWA & Component Exports', () => {
  it('has .webp companions for every active tour, destination, blog, and map spot photo', () => {
    const imagePaths = new Set<string>([
      ...tourPackages.map(t => t.images.hero),
      ...destinations.map(d => d.image),
      ...blogPosts.map(b => b.image),
      ...mapSpots.map(s => s.image)
    ])

    for (const imgPath of imagePaths) {
      const webpPath = imgPath.replace(/\.(jpe?g|png)$/i, '.webp')
      expect(existsSync(`public${webpPath}`), `Missing WebP companion: public${webpPath}`).toBe(true)
    }

    expect(existsSync('public/sw.js')).toBe(true)
    const manifest = readFileSync('public/site.webmanifest', 'utf-8')
    expect(manifest).not.toMatch(/DOT-accredited/i)
  })

  it('exports all new Trip Studio Vue components cleanly', () => {
    for (const comp of [
      CommandPalette,
      CompareBar,
      CompareModal,
      DayPlanBoard,
      MapTourRouteBanner,
      MapTravelEstimator,
      BlogArticleReader,
      VisayasSeasonsGuide,
      SmartImage,
      OfflineBanner
    ]) {
      expect(comp).toBeDefined()
      expect(typeof comp).toBe('object')
    }
  })
})
