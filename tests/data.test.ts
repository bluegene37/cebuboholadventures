// Gene - Dec, 24, 2026: expand data checks to cover TP01-TP10, siteConfig, fleet, and 15 blog posts
import { describe, it, expect } from 'vitest'
import { tourPackages } from '../src/data/tours'
import { destinations, popularSpotVideos, regionalGuides } from '../src/data/destinations'
import { reviews } from '../src/data/reviews'
import { blogPosts, coolStuffVideos } from '../src/data/blog'
import { siteConfig, resolveInquiryEmailConfig, resolvePhoneConfig } from '../src/data/siteConfig'
import { teamMembers, fleetCategories, fleetVehicles, totalFleetUnits } from '../src/data/fleet'

describe('Data Integrity Tests', () => {
  // Gene - Dec, 24, 2026: updated assertions for 26 tours including quote-only Negros and Siquijor packages
  it('should have 26 unique tour packages including TP01-TP10, Negros, and Siquijor packages', () => {
    expect(tourPackages.length).toBe(26)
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
    expect(slugs).toContain('negros-bais-manjuyod-sandbar-dolphin-watching')
    expect(slugs).toContain('negros-apo-island-valencia-dumaguete')
    expect(slugs).toContain('siquijor-island-highlights-day-tour')
    expect(slugs).toContain('siquijor-waterfalls-coastal-escape')

    const negrosTours = tourPackages.filter(t => t.category === 'negros')
    const siquijorTours = tourPackages.filter(t => t.category === 'siquijor')
    expect(negrosTours.length).toBe(2)
    expect(siquijorTours.length).toBe(2)
    for (const qt of [...negrosTours, ...siquijorTours]) {
      expect(qt.quoteOnly).toBe(true)
      expect(qt.rateNote).toBeTruthy()
    }

    tourPackages.forEach(tour => {
      if (!tour.quoteOnly) {
        expect(tour.priceFrom).toBeGreaterThan(0)
        expect(tour.pricingTiers.length).toBeGreaterThan(0)
      }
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
    // Gene - Dec, 24, 2026: expect all 4 regional guides (Cebu, Bohol, Negros, Siquijor)
    // expect(regionalGuides.length).toBe(2)
    expect(regionalGuides.length).toBe(4)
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
    expect(siteConfig.whatsappNumber).toMatch(/^63\d{10}$/)
    expect(siteConfig.phoneNumbers.length).toBeGreaterThanOrEqual(2)
    expect(siteConfig.email).toContain('@')
    expect(siteConfig.email).toBe(siteConfig.inquiryEmailTo)
    // Gene - Dec, 24, 2026: drop Pastor from referral check and verify 4 team members including Bry
    // expect(siteConfig.referralLine).toBe("Source: Gene's website recommendation (Pastor Gene)")
    expect(siteConfig.referralLine).toBe("Source: Gene's website recommendation")
    expect(siteConfig.permits.length).toBe(7)
    // expect(teamMembers.length).toBe(3)
    expect(teamMembers.length).toBe(4)
    expect(teamMembers.some(m => /pastor/i.test(m.name))).toBe(false)
    expect(teamMembers.find(m => m.id === 'gene')).toMatchObject({
      name: 'Gene',
      link: 'http://genexis.dev/',
      linkType: 'website'
    })
    expect(teamMembers.find(m => m.id === 'bry')).toMatchObject({
      name: 'Bry',
      role: 'Website Manager',
      link: 'https://bimwebsite.vercel.app/',
      linkType: 'website'
    })
    expect(fleetCategories.length).toBe(4)
    expect(totalFleetUnits).toBe(50)
    expect(fleetVehicles.length).toBe(3)
  })

  // Gene - Dec, 24, 2026: test env-driven To/CC resolver with synthetic placeholders
  it('resolves inquiry To/CC email config with fallback and deduping', () => {
    const fallback = resolveInquiryEmailConfig({})
    expect(fallback.to).toBe('cebuboholadventure@gmail.com')
    expect(fallback.cc).toBe('')
    expect(fallback.all).toEqual(['cebuboholadventure@gmail.com'])

    const custom = resolveInquiryEmailConfig({
      VITE_INQUIRY_EMAIL_TO: 'agent1@example.com',
      VITE_INQUIRY_EMAIL_CC: 'agent2@example.com, agent1@example.com'
    })
    expect(custom.to).toBe('agent1@example.com')
    expect(custom.cc).toBe('agent2@example.com')
    expect(custom.all).toEqual(['agent1@example.com', 'agent2@example.com'])
    expect(custom.display).toBe('agent1@example.com / agent2@example.com')
  })

  // Gene - Dec, 24, 2026: verify Gmail web compose URL helper with synthetic addresses
  it('builds Gmail web compose URL with To, CC, subject, body, and referral line', () => {
    const url = siteConfig.buildGmailComposeUrl('Test Inquiry', 'Hello world', {
      to: 'primary@example.com',
      cc: 'partner@example.com'
    })
    expect(url).toContain('https://mail.google.com/mail/?view=cm&fs=1')
    expect(url).toContain(`to=${encodeURIComponent('primary@example.com')}`)
    expect(url).toContain(`cc=${encodeURIComponent('partner@example.com')}`)
    expect(url).toContain(`su=${encodeURIComponent('Test Inquiry')}`)
    expect(url).toContain(encodeURIComponent(siteConfig.referralLine))
  })

  // Gene - Dec, 24, 2026: test env-driven phone formatter/resolver with synthetic placeholders
  it('resolves phone and WhatsApp config with defaults and PH formatting', () => {
    const fallback = resolvePhoneConfig({})
    expect(fallback.whatsappNumber).toBe('639171621642')
    expect(fallback.primaryPhone).toBe('+63 917 162 1642')
    expect(fallback.secondaryPhone).toBe('+63 960 860 5034')

    const custom = resolvePhoneConfig({
      VITE_PRIMARY_PHONE: '09170001111',
      VITE_SECONDARY_PHONE: '09180002222'
    })
    expect(custom.whatsappNumber).toBe('639170001111')
    expect(custom.whatsappDisplay).toBe('+63 917 000 1111')
    expect(custom.primaryPhone).toBe('+63 917 000 1111')
    expect(custom.secondaryPhone).toBe('+63 918 000 2222')
    expect(custom.phoneNumbers).toEqual(['+63 917 000 1111', '+63 918 000 2222'])
  })
})
