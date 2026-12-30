// Gene - Dec, 30, 2026: lightweight conversion tracking wrapper over Vercel Web Analytics (no PII sent)
import { track } from '@vercel/analytics'

export type AnalyticsPayload = Record<string, string | number | boolean>

export function trackEvent(eventName: string, properties?: AnalyticsPayload): void {
  if (typeof window === 'undefined') return
  try {
    if (properties && Object.keys(properties).length > 0) {
      const clean: AnalyticsPayload = {}
      for (const [key, value] of Object.entries(properties)) {
        if (value !== undefined && value !== null && value !== '') {
          clean[key] = typeof value === 'string' ? value.slice(0, 120) : value
        }
      }
      track(eventName, clean)
    } else {
      track(eventName)
    }
  } catch {
    // Never block booking actions if analytics is unavailable or blocked
  }
}
