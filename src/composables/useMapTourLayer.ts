// Gene - Dec, 25, 2026: Leaflet tour-route overlay helper drawing ordered stop polylines and numbered step markers
import type { MapSpot } from '../data/mapSpots'
import { getTourRoute, getTourRouteSpots } from '../data/tourRoutes'

export interface TourRouteLayerHandle {
  render: (slug: string | null, onStopClick?: (spot: MapSpot) => void) => MapSpot[]
  clear: () => void
}

function escapeLabel(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function createTourRouteLayer(
  L: typeof import('leaflet'),
  map: import('leaflet').Map
): TourRouteLayerHandle {
  const group = L.layerGroup().addTo(map)

  function clear() {
    group.clearLayers()
  }

  function render(slug: string | null, onStopClick?: (spot: MapSpot) => void): MapSpot[] {
    group.clearLayers()
    if (!slug) return []
    const spec = getTourRoute(slug)
    const stops = getTourRouteSpots(slug)
    if (!spec || stops.length === 0) return []

    if (stops.length >= 2) {
      const coords = stops.map(s => s.coords)
      // Outer glow line for readability over both coastal and satellite tiles
      L.polyline(coords, {
        color: '#ffffff',
        weight: 8,
        opacity: 0.75,
        lineJoin: 'round',
        lineCap: 'round',
        interactive: false
      }).addTo(group)

      L.polyline(coords, {
        color: '#f26257',
        weight: 4,
        opacity: 0.96,
        dashArray: '10 8',
        lineJoin: 'round',
        lineCap: 'round',
        interactive: false
      }).addTo(group)
    }

    stops.forEach((spot, idx) => {
      const stepNum = idx + 1
      const icon = L.divIcon({
        className: 'cba-tour-step-icon',
        html: `<div style="display:flex;align-items:center;gap:4px;background:#f26257;color:#ffffff;font-weight:900;font-size:11px;padding:3px 8px 3px 4px;border-radius:9999px;border:2px solid #ffffff;box-shadow:0 4px 12px rgba(6,50,64,0.35);white-space:nowrap;">
          <span style="width:18px;height:18px;border-radius:9999px;background:#063240;color:#ffffff;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:900;">${stepNum}</span>
          <span>${escapeLabel(spot.name.split('&')[0].trim())}</span>
        </div>`,
        iconSize: [0, 0],
        iconAnchor: [-6, 26]
      })

      const marker = L.marker(spot.coords, {
        icon,
        zIndexOffset: 900 + stepNum
      }).addTo(group)

      if (onStopClick) {
        marker.on('click', () => onStopClick(spot))
      }
    })

    if (stops.length === 1) {
      map.flyTo(stops[0].coords, 12, { duration: 0.8 })
    } else {
      const bounds = L.latLngBounds(stops.map(s => s.coords))
      map.fitBounds(bounds.pad(0.24), { maxZoom: 12 })
    }

    return stops
  }

  return { render, clear }
}
