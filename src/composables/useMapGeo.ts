// Gene - Dec, 25, 2026: geospatial distance math and hub-to-spot Visayas travel estimator for MapView
import {
  mapAirports,
  mapPorts,
  mapHotels,
  islandRoutes,
  type IslandKey,
  type MapSpot,
  type IslandRoute
} from '../data/mapSpots'

export interface MapHubPoint {
  id: string
  kind: 'airport' | 'port' | 'hotel'
  name: string
  shortLabel: string
  island: IslandKey
  coords: [number, number]
  area: string
}

export interface HubToSpotEstimate {
  hub: MapHubPoint
  spot: MapSpot
  straightKm: number
  estimatedRoadKm: number
  sameIsland: boolean
  requiresSeaCrossing: boolean
  driveLabel: string
  crossingRoute: IslandRoute | null
  crossingSummary: string
  planningTip: string
}

export const allMapHubs: MapHubPoint[] = [
  ...mapAirports.map<MapHubPoint>(a => ({
    id: `airport:${a.id}`,
    kind: 'airport',
    name: `${a.iata} - ${a.name}`,
    shortLabel: `${a.iata} (${a.shortName})`,
    island: a.island,
    coords: a.coords,
    area: a.city
  })),
  ...mapPorts.map<MapHubPoint>(p => ({
    id: `port:${p.id}`,
    kind: 'port',
    name: p.name,
    shortLabel: `${p.shortName} (${p.island.toUpperCase()})`,
    island: p.island,
    coords: p.coords,
    area: p.municipality
  })),
  ...mapHotels.map<MapHubPoint>(h => ({
    id: `hotel:${h.id}`,
    kind: 'hotel',
    name: h.name,
    shortLabel: `${h.shortName} (${h.area})`,
    island: h.island,
    coords: h.coords,
    area: h.area
  }))
]

export function haversineKm(a: [number, number], b: [number, number]): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const R = 6371
  const dLat = toRad(b[0] - a[0])
  const dLng = toRad(b[1] - a[1])
  const lat1 = toRad(a[0])
  const lat2 = toRad(b[0])

  const sinLat = Math.sin(dLat / 2)
  const sinLng = Math.sin(dLng / 2)
  const h = sinLat * sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLng * sinLng
  const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(Math.max(0, 1 - h)))
  return Math.round(R * c * 10) / 10
}

const CROSSING_ROUTE_BY_PAIR: Record<string, string> = {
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

function formatDriveWindow(roadKm: number): string {
  if (roadKm <= 8) return '~15-25 min by private car/van'
  const fastHours = roadKm / 48
  const slowHours = roadKm / 34
  if (slowHours < 1.2) {
    const minM = Math.max(15, Math.round((fastHours * 60) / 5) * 5)
    const maxM = Math.max(minM + 10, Math.round((slowHours * 60) / 5) * 5)
    return `~${minM}-${maxM} min private van drive`
  }
  const minH = Math.round(fastHours * 2) / 2
  const maxH = Math.max(minH + 0.5, Math.round(slowHours * 2) / 2)
  return `~${minH}-${maxH} hrs private van drive`
}

export function estimateHubToSpotTravel(hub: MapHubPoint, spot: MapSpot): HubToSpotEstimate {
  const straightKm = haversineKm(hub.coords, spot.coords)
  const sameIsland = hub.island === spot.island
  const estimatedRoadKm = Math.max(1, Math.round(straightKm * 1.35))

  if (sameIsland) {
    const driveLabel = formatDriveWindow(estimatedRoadKm)
    const planningTip =
      estimatedRoadKm > 85
        ? 'Long scenic highway stretch. Plan an early morning pickup (4:00-6:00 AM) or consider an overnight combo.'
        : estimatedRoadKm > 35
          ? 'Comfortable half-day or full-day private van loop with flexible photo stops.'
          : 'Easy short transfer from this hub with minimal road time.'

    return {
      hub,
      spot,
      straightKm,
      estimatedRoadKm,
      sameIsland: true,
      requiresSeaCrossing: false,
      driveLabel,
      crossingRoute: null,
      crossingSummary: 'Direct overland road transfer (no ferry required).',
      planningTip
    }
  }

  const pairKey = `${hub.island}->${spot.island}`
  const routeId = CROSSING_ROUTE_BY_PAIR[pairKey]
  const crossingRoute = islandRoutes.find(r => r.id === routeId) || null
  const isCebuSiquijor =
    (hub.island === 'cebu' && spot.island === 'siquijor') ||
    (hub.island === 'siquijor' && spot.island === 'cebu')

  const crossingSummary = isCebuSiquijor
    ? 'Requires ferry connection via Tagbilaran (Bohol) or Dumaguete (Negros) (~3.5-4.5 hrs sea travel plus road transfer).'
    : crossingRoute
      ? `${crossingRoute.label} (${crossingRoute.mode}, ${crossingRoute.duration}) plus land pickup on arrival.`
      : 'Requires an inter-island ferry or RoRo crossing plus private vehicle pickup at the arrival port.'

  return {
    hub,
    spot,
    straightKm,
    estimatedRoadKm,
    sameIsland: false,
    requiresSeaCrossing: true,
    driveLabel: crossingRoute ? `${crossingRoute.duration} + land transfer` : 'Ferry + private van',
    crossingRoute,
    crossingSummary,
    planningTip:
      'Allow 45-60 minutes before ferry departure for terminal check-in and luggage boarding. Our partner driver meets you right outside the arrival pier.'
  }
}
