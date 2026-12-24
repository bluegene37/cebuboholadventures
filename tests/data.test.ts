// Gene - Dec, 24, 2026: expand data checks to cover TP01-TP10, siteConfig, fleet, and 15 blog posts
import { describe, it, expect } from 'vitest'
import { tourPackages } from '../src/data/tours'
import { destinations, popularSpotVideos, regionalGuides } from '../src/data/destinations'
import { reviews } from '../src/data/reviews'
import { blogPosts, coolStuffVideos } from '../src/data/blog'
import { siteConfig } from '../src/data/siteConfig'
import { teamMembers, fleetCategories, fleetVehicles, totalFleetUnits } from '../src/data/fleet'

describe('Data Integrity Tests', () => {
  // Gene - Dec, 24, 2026: updated assertions for full 2026 22-tour catalog, live phone, permits, and Pastor Gene referral
  it('should have 22 unique tour packages including TP01-TP10 and Oct 2026 packages', () => {
    expect(tourPackages.length).toBe(22)
    const slugs = new Set(tourPackages.map(t => t.slug))
    expect(slugs.size).toBe(tourPackages.length)

    const codes = tourPackages.map(t => t.code).filter(Boolean)
    for (let i = 1; i <= 10; i++) {
      const code = `TP${String(i).padStart(2, '0')}`
      expect(codes).toContain(code)
    }

    expect(slugs).toContain('1-day-cebu-city-unli-lechon')
    expect(slugs).toContain('4d3n-cebu-moalboal-oslob-bohol')
    expect(slugs).toContain('cebu-safari-adventure-park')
    expect(slugs).toContain('3-day-bohol-countryside-island-hopping')

    tourPackages.forEach(tour => {
      expect(tour.priceFrom).toBeGreaterThan(0)
      expect(tour.pricingTiers.length).toBeGreaterThan(0)
      expect(tour.itinerary.length).toBeGreaterThan(0)
      expect(tour.inclusions.length).toBeGreaterThan(0)
      expect(tour.images.hero).toBeTruthy()
    })

    const tp08 = tourPackages.find(t => t.code === 'TP08')
    expect(tp08?.pricingVariants?.length).toBe(2)
  })

  it('should have destinations, regional guides, and 10 spot videos', () => {
    expect(destinations.length).toBeGreaterThanOrEqual(10)
    destinations.forEach(dest => {
      expect(dest.name).toBeTruthy()
      expect(dest.image).toBeTruthy()
      expect(dest.tourLink).toBeTruthy()
    })
    expect(regionalGuides.length).toBe(2)
    expect(popularSpotVideos.length).toBe(10)
  })

  it('should have authentic reviews with sources and 5 star ratings', () => {
    expect(reviews.length).toBeGreaterThanOrEqual(12)
    reviews.forEach(r => {
      expect(r.rating).toBe(5)
      expect(r.comment).toBeTruthy()
      expect(['Facebook', 'Google', 'Guest Comment']).toContain(r.source)
    })
  })

  it('should have all 15 WordPress blog posts and cool stuff videos', () => {
    expect(blogPosts.length).toBe(15)
    expect(coolStuffVideos.length).toBe(2)
  })

  it('should have valid siteConfig, permits, referral, team, and 50-unit fleet data', () => {
    expect(siteConfig.whatsappNumber).toBe('639171621642')
    expect(siteConfig.email).toBe('cebuboholadventure@gmail.com')
    expect(siteConfig.referralLine).toBe('Referred by: Pastor Gene')
    expect(siteConfig.permits.length).toBe(7)
    expect(teamMembers.length).toBe(3)
    expect(fleetCategories.length).toBe(4)
    expect(totalFleetUnits).toBe(50)
    expect(fleetVehicles.length).toBe(3)
  })
})
