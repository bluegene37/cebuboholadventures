// Gene - Dec, 25, 2026: unified multi-day Visayas Trip Planner composable with ferry detection, budget estimates, and shareable ?plan= URLs
import { ref, computed } from 'vue'
import { tourPackages, type TourPackage } from '../data/tours'
import { mapSpots, islandRoutes, type IslandKey, type MapSpot, type IslandRoute } from '../data/mapSpots'
import { resolveTourPricing } from './useBookingModal'
// Gene - Dec, 30, 2026: use siteConfig.siteUrl for SSR/build fallback instead of hardcoded subdomain
import { siteConfig } from '../data/siteConfig'
import { getTourRoute } from '../data/tourRoutes'

export interface TripPlanItem {
  id: string
  kind: 'tour' | 'spot' | 'custom'
  refId: string
  title: string
  island: IslandKey | 'multi'
  code?: string
  tourSlug?: string
  spotId?: string
  duration?: string
  variantId?: string
}

export interface TripDay {
  day: number
  items: TripPlanItem[]
}

export interface DetectedIslandCrossing {
  id: string
  fromIsland: IslandKey
  toIsland: IslandKey
  afterDay: number
  route: IslandRoute | null
  label: string
  mode: string
  duration: string
}

export interface TripBudgetSummary {
  knownPhpTotal: number
  knownPhpPerPax: number
  pricedTourCount: number
  quoteOnlyCount: number
  aboveMaxTierCount: number
  spotOnlyCount: number
  includesOslob: boolean
  estimatedForeignOslobSurcharge: number
  hasUnpricedItems: boolean
}

const STORAGE_KEY = 'genexistravel_trip_plan_v1'
const MAX_DAYS = 10

const tourById = new Map(tourPackages.map(t => [t.id, t]))
const spotById = new Map(mapSpots.map(s => [s.id, s]))

function makeItemId(kind: string, refId: string): string {
  return `${kind}:${refId}:${Math.random().toString(36).slice(2, 7)}`
}

function getTourPrimaryIsland(tour: TourPackage): IslandKey | 'multi' {
  const route = getTourRoute(tour.slug)
  if (route) {
    return route.islands.length === 1 ? route.islands[0] : 'multi'
  }
  if (tour.category === 'cebu' || tour.category === 'island-hopping') return 'cebu'
  if (tour.category === 'bohol') return 'bohol'
  if (tour.category === 'negros') return 'negros'
  if (tour.category === 'siquijor') return 'siquijor'
  return 'multi'
}

export function recommendVehicleForGuests(guests: number): {
  value: 'Sedan' | 'SUV/AUV' | 'Van' | 'Coaster'
  label: string
  reason: string
} {
  const count = Math.max(1, Math.floor(guests || 1))
  if (count <= 3) {
    return { value: 'Sedan', label: 'Sedan Car (1-3 pax)', reason: 'Best fit for solo, couples, or 3 guests with carry-on bags.' }
  }
  if (count <= 6) {
    return { value: 'SUV/AUV', label: 'SUV / AUV (4-6 pax)', reason: 'Comfortable cabin and luggage room for small families.' }
  }
  if (count <= 12) {
    return { value: 'Van', label: 'Toyota Hi-Ace Van (7-12 pax)', reason: 'Spacious high-roof private van for medium groups.' }
  }
  return { value: 'Coaster', label: 'Multi-Van / Mini-Bus Coaster (13+ pax)', reason: 'Large group capacity quoted with two vans or a coaster.' }
}

const ISLAND_CROSSING_LOOKUP: Record<string, string> = {
  'cebu->bohol': 'cebu-tagbilaran-ferry',
  'bohol->cebu': 'cebu-tagbilaran-ferry',
  'cebu->negros': 'liloan-sibulan-roro',
  'negros->cebu': 'liloan-sibulan-roro',
  'negros->siquijor': 'dumaguete-siquijor-ferry',
  'siquijor->negros': 'dumaguete-siquijor-ferry',
  'bohol->siquijor': 'tagbilaran-larena-ferry',
  'siquijor->bohol': 'tagbilaran-larena-ferry',
  'bohol->negros': 'tagbilaran-dumaguete-ferry',
  'negros->bohol': 'tagbilaran-dumaguete-ferry',
  'cebu->siquijor': 'tagbilaran-larena-ferry',
  'siquijor->cebu': 'tagbilaran-larena-ferry'
}

function getEffectiveIsland(item: TripPlanItem): IslandKey | null {
  if (item.island !== 'multi') return item.island
  if (item.tourSlug) {
    const route = getTourRoute(item.tourSlug)
    if (route && route.islands.length > 0) return route.islands[route.islands.length - 1]
  }
  return null
}

function defaultDays(): TripDay[] {
  return [{ day: 1, items: [] }]
}

interface StoredPlanShape {
  days: TripDay[]
  guests: number
  foreignGuests: number
  startDate: string
  vehicleType: string
  pickupHub: string
}

function sanitizeDays(raw: unknown): TripDay[] {
  if (!Array.isArray(raw) || raw.length === 0) return defaultDays()
  const cleaned: TripDay[] = []
  for (let i = 0; i < Math.min(raw.length, MAX_DAYS); i++) {
    const entry = raw[i] as { items?: unknown[] }
    const items: TripPlanItem[] = []
    if (Array.isArray(entry?.items)) {
      for (const rawItem of entry.items) {
        const it = rawItem as Partial<TripPlanItem>
        if (it.kind === 'tour' && typeof it.refId === 'string') {
          const tour = tourById.get(it.refId)
          if (tour) {
            items.push({
              id: typeof it.id === 'string' && it.id ? it.id : makeItemId('tour', tour.id),
              kind: 'tour',
              refId: tour.id,
              title: tour.title,
              island: getTourPrimaryIsland(tour),
              code: tour.code,
              tourSlug: tour.slug,
              duration: tour.duration,
              variantId:
                typeof it.variantId === 'string' && tour.pricingVariants?.some(v => v.id === it.variantId)
                  ? it.variantId
                  : tour.pricingVariants?.[0]?.id
            })
          }
        } else if (it.kind === 'spot' && typeof it.refId === 'string') {
          const spot = spotById.get(it.refId)
          if (spot) {
            items.push({
              id: typeof it.id === 'string' && it.id ? it.id : makeItemId('spot', spot.id),
              kind: 'spot',
              refId: spot.id,
              title: spot.name,
              island: spot.island,
              spotId: spot.id,
              tourSlug: spot.tourSlug
            })
          }
        } else if (it.kind === 'custom' && typeof it.title === 'string' && it.title.trim()) {
          const validIsland: IslandKey | 'multi' =
            it.island === 'cebu' || it.island === 'bohol' || it.island === 'negros' || it.island === 'siquijor'
              ? it.island
              : 'cebu'
          items.push({
            id: typeof it.id === 'string' && it.id ? it.id : makeItemId('custom', it.title.trim()),
            kind: 'custom',
            refId: it.title.trim().slice(0, 80),
            title: it.title.trim().slice(0, 80),
            island: validIsland
          })
        }
      }
    }
    cleaned.push({ day: i + 1, items })
  }
  return cleaned.length > 0 ? cleaned : defaultDays()
}

function loadStoredPlan(): StoredPlanShape {
  const fallback: StoredPlanShape = {
    days: defaultDays(),
    guests: 4,
    foreignGuests: 0,
    startDate: '',
    vehicleType: 'Van',
    pickupHub: 'Cebu City / Mactan'
  }
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<StoredPlanShape>
    const guests = Math.min(50, Math.max(1, Math.floor(Number(parsed.guests) || 4)))
    const foreignGuests = Math.min(guests, Math.max(0, Math.floor(Number(parsed.foreignGuests) || 0)))
    return {
      days: sanitizeDays(parsed.days),
      guests,
      foreignGuests,
      startDate: typeof parsed.startDate === 'string' ? parsed.startDate : '',
      vehicleType: typeof parsed.vehicleType === 'string' && parsed.vehicleType ? parsed.vehicleType : recommendVehicleForGuests(guests).value,
      pickupHub: typeof parsed.pickupHub === 'string' && parsed.pickupHub ? parsed.pickupHub : 'Cebu City / Mactan'
    }
  } catch {
    return fallback
  }
}

const initial = loadStoredPlan()
const days = ref<TripDay[]>(initial.days)
const guests = ref<number>(initial.guests)
const foreignGuests = ref<number>(initial.foreignGuests)
const startDate = ref<string>(initial.startDate)
const vehicleType = ref<string>(initial.vehicleType)
const pickupHub = ref<string>(initial.pickupHub)

function persistPlan() {
  if (typeof window === 'undefined') return
  try {
    const payload: StoredPlanShape = {
      days: days.value,
      guests: guests.value,
      foreignGuests: foreignGuests.value,
      startDate: startDate.value,
      vehicleType: vehicleType.value,
      pickupHub: pickupHub.value
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch {
    // Ignore private browsing quota errors
  }
}

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input)
  let binary = ''
  for (const b of bytes) binary += String.fromCharCode(b)
  const b64 = typeof btoa === 'function' ? btoa(binary) : Buffer.from(bytes).toString('base64')
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(encoded: string): string {
  const pad = encoded.length % 4 === 0 ? '' : '='.repeat(4 - (encoded.length % 4))
  const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/') + pad
  if (typeof atob === 'function') {
    const binary = atob(b64)
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
    return new TextDecoder().decode(bytes)
  }
  return Buffer.from(b64, 'base64').toString('utf-8')
}

const allItems = computed(() => days.value.flatMap(d => d.items))
const totalPlannedItems = computed(() => allItems.value.length)

const islandsInPlan = computed<IslandKey[]>(() => {
  const seen = new Set<IslandKey>()
  for (const item of allItems.value) {
    if (item.island !== 'multi') {
      seen.add(item.island)
    } else if (item.tourSlug) {
      const route = getTourRoute(item.tourSlug)
      route?.islands.forEach(isl => seen.add(isl))
    }
  }
  return Array.from(seen)
})

const detectedCrossings = computed<DetectedIslandCrossing[]>(() => {
  const routeMap = new Map(islandRoutes.map(r => [r.id, r]))
  const crossings: DetectedIslandCrossing[] = []
  let prevIsland: IslandKey | null = null
  let prevDay = 1

  for (const day of days.value) {
    for (const item of day.items) {
      const itemIslands: IslandKey[] =
        item.island !== 'multi'
          ? [item.island]
          : getTourRoute(item.tourSlug || '')?.islands || []

      for (const currentIsland of itemIslands) {
        if (prevIsland && currentIsland !== prevIsland) {
          const key = `${prevIsland}->${currentIsland}`
          const routeId = ISLAND_CROSSING_LOOKUP[key]
          const matched = routeId ? routeMap.get(routeId) || null : null
          const isCebuSiquijor =
            (prevIsland === 'cebu' && currentIsland === 'siquijor') ||
            (prevIsland === 'siquijor' && currentIsland === 'cebu')

          crossings.push({
            id: `${prevDay}-${key}-${crossings.length}`,
            fromIsland: prevIsland,
            toIsland: currentIsland,
            afterDay: prevDay,
            route: matched,
            label: isCebuSiquijor
              ? 'Cebu <-> Siquijor via Tagbilaran or Dumaguete Ferry'
              : matched?.label || `${prevIsland.toUpperCase()} to ${currentIsland.toUpperCase()} Sea Crossing`,
            mode: matched?.mode || 'Fast Craft / RoRo',
            duration: isCebuSiquijor
              ? '~3.5-4.5 hrs combined sea crossing'
              : matched?.duration || 'Verify ferry schedule'
          })
        }
        prevIsland = currentIsland
        prevDay = day.day
      }
    }
  }

  return crossings
})

const recommendedVehicle = computed(() => recommendVehicleForGuests(guests.value))

const budgetSummary = computed<TripBudgetSummary>(() => {
  let knownPhpTotal = 0
  let pricedTourCount = 0
  let quoteOnlyCount = 0
  let aboveMaxTierCount = 0
  let spotOnlyCount = 0
  let includesOslob = false

  for (const item of allItems.value) {
    if (/oslob|whale/i.test(item.title) || item.spotId === 'oslob-whale-shark') {
      includesOslob = true
    }
    if (item.kind === 'tour') {
      const tour = tourById.get(item.refId)
      if (!tour) continue
      const resolved = resolveTourPricing(tour, guests.value, item.variantId)
      if (resolved.isQuoteOnly) {
        quoteOnlyCount++
      } else if (resolved.isAboveMaxTier) {
        aboveMaxTierCount++
      } else if (resolved.estimatedTotal !== null) {
        knownPhpTotal += resolved.estimatedTotal
        pricedTourCount++
      }
    } else {
      spotOnlyCount++
    }
  }

  const safeGuests = Math.max(1, guests.value)
  const safeForeign = Math.min(safeGuests, Math.max(0, foreignGuests.value))
  // Foreign Oslob whale shark fee is PHP 1,000 vs PHP 500 local (+500 per foreign guest)
  const estimatedForeignOslobSurcharge = includesOslob ? safeForeign * 500 : 0

  return {
    knownPhpTotal,
    knownPhpPerPax: pricedTourCount > 0 ? Math.round(knownPhpTotal / safeGuests) : 0,
    pricedTourCount,
    quoteOnlyCount,
    aboveMaxTierCount,
    spotOnlyCount,
    includesOslob,
    estimatedForeignOslobSurcharge,
    hasUnpricedItems: quoteOnlyCount > 0 || aboveMaxTierCount > 0 || spotOnlyCount > 0
  }
})

export function useTripPlanner() {
  function reindexDays() {
    days.value = days.value.map((d, idx) => ({ ...d, day: idx + 1 }))
  }

  function addDay() {
    if (days.value.length >= MAX_DAYS) return
    days.value = [...days.value, { day: days.value.length + 1, items: [] }]
    persistPlan()
  }

  function removeDay(dayIdx: number) {
    if (days.value.length <= 1 || dayIdx < 0 || dayIdx >= days.value.length) return
    days.value = days.value.filter((_, idx) => idx !== dayIdx)
    reindexDays()
    persistPlan()
  }

  function setDayCount(targetCount: number) {
    const clamped = Math.min(MAX_DAYS, Math.max(1, Math.floor(targetCount || 1)))
    if (clamped === days.value.length) return
    if (clamped > days.value.length) {
      const next = [...days.value]
      while (next.length < clamped) {
        next.push({ day: next.length + 1, items: [] })
      }
      days.value = next
    } else {
      const kept = days.value.slice(0, clamped)
      const overflowItems = days.value.slice(clamped).flatMap(d => d.items)
      if (overflowItems.length > 0) {
        kept[kept.length - 1] = {
          ...kept[kept.length - 1],
          items: [...kept[kept.length - 1].items, ...overflowItems]
        }
      }
      days.value = kept
      reindexDays()
    }
    persistPlan()
  }

  function isTourInPlan(tourId: string): boolean {
    return allItems.value.some(i => i.kind === 'tour' && i.refId === tourId)
  }

  function isSpotInPlan(spotId: string): boolean {
    return allItems.value.some(i => i.kind === 'spot' && i.refId === spotId)
  }

  function addTourToPlan(tour: TourPackage, dayIdx?: number, variantId?: string): number {
    const targetIdx =
      typeof dayIdx === 'number' && dayIdx >= 0 && dayIdx < days.value.length
        ? dayIdx
        : Math.max(0, days.value.findIndex(d => d.items.length === 0))

    const resolvedIdx = targetIdx === -1 ? days.value.length - 1 : targetIdx
    // Avoid duplicating exact same tour in same day
    if (days.value[resolvedIdx].items.some(i => i.kind === 'tour' && i.refId === tour.id)) {
      return resolvedIdx
    }

    const newItem: TripPlanItem = {
      id: makeItemId('tour', tour.id),
      kind: 'tour',
      refId: tour.id,
      title: tour.title,
      island: getTourPrimaryIsland(tour),
      code: tour.code,
      tourSlug: tour.slug,
      duration: tour.duration,
      variantId:
        variantId && tour.pricingVariants?.some(v => v.id === variantId)
          ? variantId
          : tour.pricingVariants?.[0]?.id
    }

    const next = days.value.map((d, idx) =>
      idx === resolvedIdx ? { ...d, items: [...d.items, newItem] } : d
    )
    days.value = next
    persistPlan()
    return resolvedIdx
  }

  function addSpotToPlan(spot: MapSpot, dayIdx = 0): number {
    const resolvedIdx = Math.min(days.value.length - 1, Math.max(0, dayIdx))
    if (days.value[resolvedIdx].items.some(i => i.kind === 'spot' && i.refId === spot.id)) {
      return resolvedIdx
    }
    const newItem: TripPlanItem = {
      id: makeItemId('spot', spot.id),
      kind: 'spot',
      refId: spot.id,
      title: spot.name,
      island: spot.island,
      spotId: spot.id,
      tourSlug: spot.tourSlug
    }
    days.value = days.value.map((d, idx) =>
      idx === resolvedIdx ? { ...d, items: [...d.items, newItem] } : d
    )
    persistPlan()
    return resolvedIdx
  }

  function addCustomSpotToPlan(label: string, island: IslandKey = 'cebu', dayIdx = 0): boolean {
    const clean = label.trim()
    if (!clean) return false
    const resolvedIdx = Math.min(days.value.length - 1, Math.max(0, dayIdx))
    if (allItems.value.some(i => i.title.toLowerCase() === clean.toLowerCase())) {
      return false
    }
    const newItem: TripPlanItem = {
      id: makeItemId('custom', clean),
      kind: 'custom',
      refId: clean,
      title: clean,
      island
    }
    days.value = days.value.map((d, idx) =>
      idx === resolvedIdx ? { ...d, items: [...d.items, newItem] } : d
    )
    persistPlan()
    return true
  }

  function removeItem(dayIdx: number, itemId: string) {
    if (dayIdx < 0 || dayIdx >= days.value.length) return
    days.value = days.value.map((d, idx) =>
      idx === dayIdx ? { ...d, items: d.items.filter(i => i.id !== itemId) } : d
    )
    persistPlan()
  }

  function removeItemByTitle(title: string) {
    const key = title.trim().toLowerCase()
    days.value = days.value.map(d => ({
      ...d,
      items: d.items.filter(i => i.title.toLowerCase() !== key)
    }))
    persistPlan()
  }

  function moveItem(fromDayIdx: number, itemId: string, toDayIdx: number) {
    if (
      fromDayIdx === toDayIdx ||
      fromDayIdx < 0 ||
      fromDayIdx >= days.value.length ||
      toDayIdx < 0 ||
      toDayIdx >= days.value.length
    ) {
      return
    }
    const item = days.value[fromDayIdx].items.find(i => i.id === itemId)
    if (!item) return
    days.value = days.value.map((d, idx) => {
      if (idx === fromDayIdx) return { ...d, items: d.items.filter(i => i.id !== itemId) }
      if (idx === toDayIdx) return { ...d, items: [...d.items, item] }
      return d
    })
    persistPlan()
  }

  function seedFromTours(tours: TourPackage[]) {
    if (tours.length === 0) return
    const nextDays: TripDay[] = tours.slice(0, MAX_DAYS).map((tour, idx) => ({
      day: idx + 1,
      items: [
        {
          id: makeItemId('tour', tour.id),
          kind: 'tour',
          refId: tour.id,
          title: tour.title,
          island: getTourPrimaryIsland(tour),
          code: tour.code,
          tourSlug: tour.slug,
          duration: tour.duration,
          variantId: tour.pricingVariants?.[0]?.id
        }
      ]
    }))
    days.value = nextDays
    persistPlan()
  }

  function setGuests(count: number) {
    const clamped = Math.min(50, Math.max(1, Math.floor(count || 1)))
    guests.value = clamped
    if (foreignGuests.value > clamped) {
      foreignGuests.value = clamped
    }
    persistPlan()
  }

  function setForeignGuests(count: number) {
    foreignGuests.value = Math.min(guests.value, Math.max(0, Math.floor(count || 0)))
    persistPlan()
  }

  function setStartDate(date: string) {
    startDate.value = date
    persistPlan()
  }

  function setVehicleType(v: string) {
    vehicleType.value = v
    persistPlan()
  }

  function setPickupHub(hub: string) {
    pickupHub.value = hub
    persistPlan()
  }

  function resetPlan() {
    days.value = defaultDays()
    guests.value = 4
    foreignGuests.value = 0
    startDate.value = ''
    vehicleType.value = 'Van'
    pickupHub.value = 'Cebu City / Mactan'
    persistPlan()
  }

  function encodePlanToQuery(): string {
    const compact = {
      g: guests.value,
      f: foreignGuests.value,
      s: startDate.value,
      v: vehicleType.value,
      p: pickupHub.value,
      d: days.value.map(day =>
        day.items.map(i =>
          i.kind === 'tour'
            ? ['t', i.refId, i.variantId || '']
            : i.kind === 'spot'
              ? ['s', i.refId]
              : ['c', i.title, i.island]
        )
      )
    }
    return toBase64Url(JSON.stringify(compact))
  }

  function hydratePlanFromQuery(encoded: string): boolean {
    if (!encoded || encoded.length > 4000) return false
    try {
      const json = fromBase64Url(encoded)
      const parsed = JSON.parse(json) as {
        g?: unknown
        f?: unknown
        s?: unknown
        v?: unknown
        p?: unknown
        d?: unknown
      }
      if (!parsed || !Array.isArray(parsed.d)) return false

      const hydratedDays: TripDay[] = []
      for (let idx = 0; idx < Math.min(parsed.d.length, MAX_DAYS); idx++) {
        const rawEntries = parsed.d[idx]
        const items: TripPlanItem[] = []
        if (Array.isArray(rawEntries)) {
          for (const tuple of rawEntries) {
            if (!Array.isArray(tuple) || tuple.length < 2) continue
            const [tag, refVal, extra] = tuple
            if (tag === 't' && typeof refVal === 'string') {
              const tour = tourById.get(refVal)
              if (tour) {
                items.push({
                  id: makeItemId('tour', tour.id),
                  kind: 'tour',
                  refId: tour.id,
                  title: tour.title,
                  island: getTourPrimaryIsland(tour),
                  code: tour.code,
                  tourSlug: tour.slug,
                  duration: tour.duration,
                  variantId:
                    typeof extra === 'string' && tour.pricingVariants?.some(v => v.id === extra)
                      ? extra
                      : tour.pricingVariants?.[0]?.id
                })
              }
            } else if (tag === 's' && typeof refVal === 'string') {
              const spot = spotById.get(refVal)
              if (spot) {
                items.push({
                  id: makeItemId('spot', spot.id),
                  kind: 'spot',
                  refId: spot.id,
                  title: spot.name,
                  island: spot.island,
                  spotId: spot.id,
                  tourSlug: spot.tourSlug
                })
              }
            } else if (tag === 'c' && typeof refVal === 'string' && refVal.trim()) {
              const isl: IslandKey =
                extra === 'cebu' || extra === 'bohol' || extra === 'negros' || extra === 'siquijor'
                  ? extra
                  : 'cebu'
              items.push({
                id: makeItemId('custom', refVal.trim()),
                kind: 'custom',
                refId: refVal.trim().slice(0, 80),
                title: refVal.trim().slice(0, 80),
                island: isl
              })
            }
          }
        }
        hydratedDays.push({ day: idx + 1, items })
      }

      if (hydratedDays.length === 0) return false
      days.value = hydratedDays
      const nextGuests = Math.min(50, Math.max(1, Math.floor(Number(parsed.g) || 4)))
      guests.value = nextGuests
      foreignGuests.value = Math.min(nextGuests, Math.max(0, Math.floor(Number(parsed.f) || 0)))
      startDate.value = typeof parsed.s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.s) ? parsed.s : ''
      vehicleType.value = typeof parsed.v === 'string' && parsed.v ? parsed.v : recommendVehicleForGuests(nextGuests).value
      pickupHub.value = typeof parsed.p === 'string' && parsed.p ? parsed.p.slice(0, 80) : 'Cebu City / Mactan'
      persistPlan()
      return true
    } catch {
      return false
    }
  }

  // Gene - Dec, 30, 2026: fall back to siteConfig.siteUrl so custom domains update shared itinerary links automatically
  /*
  function buildShareUrl(origin?: string): string {
    const base =
      origin ||
      (typeof window !== 'undefined' ? window.location.origin : 'https://travel.genexis.dev')
    return `${base}/customize-itinerary?plan=${encodePlanToQuery()}`
  }
  */
  function buildShareUrl(origin?: string): string {
    const base =
      origin ||
      (typeof window !== 'undefined' ? window.location.origin : siteConfig.siteUrl)
    return `${base}/customize-itinerary?plan=${encodePlanToQuery()}`
  }

  function buildDayByDayText(): string {
    const lines = days.value
      .filter(d => d.items.length > 0)
      .map(d => {
        const labels = d.items.map(i => (i.code ? `${i.code} ${i.title}` : i.title)).join(' + ')
        return `Day ${d.day}: ${labels}`
      })
    if (detectedCrossings.value.length > 0) {
      lines.push(
        `Sea crossings: ${detectedCrossings.value.map(c => `${c.label} (${c.duration})`).join('; ')}`
      )
    }
    return lines.join('\n')
  }

  return {
    days,
    guests,
    foreignGuests,
    startDate,
    vehicleType,
    pickupHub,
    allItems,
    totalPlannedItems,
    islandsInPlan,
    detectedCrossings,
    recommendedVehicle,
    budgetSummary,
    getEffectiveIsland,
    addDay,
    removeDay,
    setDayCount,
    isTourInPlan,
    isSpotInPlan,
    addTourToPlan,
    addSpotToPlan,
    addCustomSpotToPlan,
    removeItem,
    removeItemByTitle,
    moveItem,
    seedFromTours,
    setGuests,
    setForeignGuests,
    setStartDate,
    setVehicleType,
    setPickupHub,
    resetPlan,
    encodePlanToQuery,
    hydratePlanFromQuery,
    buildShareUrl,
    buildDayByDayText
  }
}
