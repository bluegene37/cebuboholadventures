// Gene - Dec, 24, 2026: expand data checks to cover TP01-TP10, siteConfig, fleet, and 15 blog posts
import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { tourPackages } from '../src/data/tours'
import { destinations, popularSpotVideos, regionalGuides } from '../src/data/destinations'
import { reviews } from '../src/data/reviews'
import { blogPosts, coolStuffVideos } from '../src/data/blog'
// Gene - Dec, 24, 2026: verify homepage blog previews stay synced with blog.ts
import { featuredBlogPreviews, totalBlogPostsCount } from '../src/data/blogPreviews'
import { siteConfig, resolveInquiryEmailConfig, resolvePhoneConfig } from '../src/data/siteConfig'
import { teamMembers, fleetCategories, fleetVehicles, totalFleetUnits } from '../src/data/fleet'
// Gene - Dec, 24, 2026: validate interactive map dataset, airports, ports, hotels, images, coords, and tour links
import { mapSpots, mapAirports, mapHotels, mapPorts, islandZones, islandRoutes } from '../src/data/mapSpots'

describe('Data Integrity Tests', () => {
  // Gene - Dec, 24, 2026: verify 21 active tours (5 old 2021 classic tours hidden) and Oct 2026 defaults
  it('should have 21 active tour packages without old 2021 classic tours', () => {
    expect(tourPackages.length).toBe(21)
    const slugs = new Set(tourPackages.map(t => t.slug))
    expect(slugs.size).toBe(tourPackages.length)

    const codes = tourPackages.map(t => t.code).filter(Boolean)
    expect(codes.length).toBe(21)
    expect(new Set(codes).size).toBe(21)
    const expectedCodes = [
      'GTP01', 'GTP06', 'GTP07', 'GTP08', 'GTP09',
      'GTP11', 'GTP12', 'GTP13', 'GTP14', 'GTP15', 'GTP16', 'GTP17', 'GTP18',
      'GTP19', 'GTP20', 'GTP21', 'GTP22', 'GTP23', 'GTP24', 'GTP25', 'GTP26'
    ]
    for (const code of expectedCodes) {
      expect(codes).toContain(code)
    }
    for (const hiddenCode of ['GTP02', 'GTP03', 'GTP04', 'GTP05', 'GTP10']) {
      expect(codes).not.toContain(hiddenCode)
    }

    const gtp01 = tourPackages.find(t => t.code === 'GTP01')
    expect(gtp01?.priceFrom).toBe(2388)
    expect(gtp01?.pricingVariants?.[0].id).toBe('oslob-oct-2026')
    expect(gtp01?.pricingVariants?.length).toBe(2)

    const gtp09 = tourPackages.find(t => t.code === 'GTP09')
    expect(gtp09?.priceFrom).toBe(2288)
    expect(gtp09?.pricingVariants?.[0].id).toBe('moalboal-oct-2026')
    expect(gtp09?.pricingVariants?.length).toBe(3)

    const gtp17 = tourPackages.find(t => t.code === 'GTP17')
    expect(gtp17?.priceFrom).toBe(5680)
    expect(gtp17?.pricingVariants?.[0].id).toBe('moalboal-oslob-oct-2026')
    expect(gtp17?.pricingVariants?.length).toBe(2)

    const gtp20 = tourPackages.find(t => t.code === 'GTP20')
    expect(gtp20?.priceFrom).toBe(7888)
    expect(gtp20?.pricingVariants?.[0].id).toBe('city-moalboal-oslob-oct-2026')
    expect(gtp20?.pricingVariants?.length).toBe(2)

    expect(slugs).toContain('1-day-cebu-city-unli-lechon')
    expect(slugs).toContain('4d3n-cebu-moalboal-oslob-bohol')
    expect(slugs).toContain('cebu-safari-adventure-park')
    expect(slugs).toContain('3-day-bohol-countryside-island-hopping')
    // Gene - Dec, 24, 2026: limit Negros packages to Dumaguete and Sipalay only
    expect(slugs).toContain('negros-dumaguete-tour')
    expect(slugs).toContain('negros-sipalay-tour')
    expect(slugs).toContain('siquijor-island-highlights-day-tour')
    expect(slugs).toContain('siquijor-waterfalls-coastal-escape')

    const negrosTours = tourPackages.filter(t => t.category === 'negros')
    const siquijorTours = tourPackages.filter(t => t.category === 'siquijor')
    expect(negrosTours.length).toBe(2)
    // expect(negrosTours.map(t => t.code)).toEqual(['GENE-TP23', 'GENE-TP24'])
    expect(negrosTours.map(t => t.code)).toEqual(['GTP23', 'GTP24'])
    expect(negrosTours[0].title).toContain('Dumaguete')
    expect(negrosTours[1].title).toContain('Sipalay')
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

    // const tp08 = tourPackages.find(t => t.code === 'GENE-TP08')
    const tp08 = tourPackages.find(t => t.code === 'GTP08')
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
    expect(totalBlogPostsCount).toBe(blogPosts.length)
    expect(featuredBlogPreviews.length).toBe(3)
    featuredBlogPreviews.forEach((preview, idx) => {
      const full = blogPosts[idx]
      expect(preview.slug).toBe(full.slug)
      expect(preview.title).toBe(full.title)
      expect(preview.image).toBe(full.image)
      expect(preview.excerpt).toBe(full.excerpt)
    })
  })

  it('should have valid siteConfig, permits, team, and 50-unit fleet data', () => {
    // Gene - Dec, 24, 2026: verify rebranded brandName and clean blog authors/links
    expect(siteConfig.brandName).toBe('Genexis Travel')
    for (const post of blogPosts) {
      expect(post.author).not.toBe('Cebu Bohol Adventure')
      expect(post.content).not.toMatch(/cebuboholadventure\.com|cebuboholadventures/i)
    }
    // Gene - Dec, 24, 2026: guard env-driven phone checks for CI and block old agency numbers
    if (siteConfig.whatsappNumber) {
      expect(siteConfig.whatsappNumber).toMatch(/^63\d{10}$/)
    }
    expect(siteConfig.phoneNumbers.join(' ')).not.toMatch(/520[- ]?7191|162[- ]?1642|860[- ]?5034|291[- ]?7074|339[- ]?1881/)
    // Gene - Dec, 24, 2026: match restored Est. 2016 founding year
    expect(siteConfig.foundedYear).toBe(2016)
    if (siteConfig.phoneNumbers.length > 0) {
      expect(siteConfig.primaryPhone).toBe(siteConfig.phoneNumbers[0])
    }
    // Gene - Dec, 24, 2026: never fall back to the old agency Gmail address
    expect(siteConfig.email).not.toContain('cebuboholadventure')
    if (siteConfig.email) {
      expect(siteConfig.email).toContain('@')
    }
    expect(siteConfig.email).toBe(siteConfig.inquiryEmailTo)
    expect(siteConfig.permits.length).toBe(7)
    expect(teamMembers.length).toBe(4)
    expect(teamMembers.some(m => /pastor/i.test(m.name))).toBe(false)
    expect(teamMembers.find(m => m.id === 'ely')?.link).toBeUndefined()
    expect(teamMembers.find(m => m.id === 'rose')?.link).toBeUndefined()
    expect(teamMembers.find(m => m.id === 'gene')).toMatchObject({
      name: 'Gene',
      link: 'http://genexis.dev/',
      linkType: 'website'
    })
    // Gene - Dec, 24, 2026: check Bry full name, expanded role, specialty tags, and portfolio label
    // expect(teamMembers.find(m => m.id === 'bry')).toMatchObject({
    //   name: 'Bry',
    //   role: 'Website Manager',
    //   image: '/images/team/bry.jpg',
    //   link: 'https://bimwebsite.vercel.app/',
    //   linkType: 'website'
    // })
    const bry = teamMembers.find(m => m.id === 'bry')
    expect(bry).toMatchObject({
      name: 'Bry',
      fullName: 'Blaine Ivory M. Medel, RPm',
      role: 'Website Manager · UI/UX & QA Lead',
      image: '/images/team/bry.jpg',
      link: 'https://bimwebsite.vercel.app/',
      linkLabel: 'Visit bimwebsite.vercel.app',
      linkType: 'website'
    })
    expect(bry?.highlights?.length).toBeGreaterThanOrEqual(4)
    expect(teamMembers.every(m => (m.highlights?.length ?? 0) >= 4)).toBe(true)
    expect(existsSync('public/images/team/bry.jpg')).toBe(true)
    expect(fleetCategories.length).toBe(4)
    expect(totalFleetUnits).toBe(50)
    expect(fleetVehicles.length).toBe(3)
    // Gene - Dec, 24, 2026: verify fleet vehicle year models reflect 2019 - 2022 units
    expect(fleetVehicles.every(v => v.yearModel === '2019 - 2022')).toBe(true)
    // Gene - Dec, 25, 2026: confirm refreshed 2022 fleet images exist on disk
    for (const vehicle of fleetVehicles) {
      expect(vehicle.image).toMatch(/-2022\.jpg$/)
      expect(existsSync(`public${vehicle.image}`)).toBe(true)
    }
  })

  // Gene - Dec, 24, 2026: test env-driven To/CC resolver with empty fallback and deduping
  it('resolves inquiry To/CC email config with empty fallback and deduping', () => {
    const fallback = resolveInquiryEmailConfig({})
    expect(fallback).toEqual({ to: '', cc: '', ccList: [], all: [], display: '' })

    const ccOnly = resolveInquiryEmailConfig({
      VITE_INQUIRY_EMAIL_CC: 'backup1@example.com, backup2@example.com'
    })
    expect(ccOnly.to).toBe('backup1@example.com')
    expect(ccOnly.cc).toBe('backup2@example.com')
    expect(ccOnly.all).toEqual(['backup1@example.com', 'backup2@example.com'])

    const custom = resolveInquiryEmailConfig({
      VITE_INQUIRY_EMAIL_TO: 'agent1@example.com',
      VITE_INQUIRY_EMAIL_CC: 'agent2@example.com, agent1@example.com'
    })
    expect(custom.to).toBe('agent1@example.com')
    expect(custom.cc).toBe('agent2@example.com')
    expect(custom.all).toEqual(['agent1@example.com', 'agent2@example.com'])
    expect(custom.display).toBe('agent1@example.com / agent2@example.com')
  })

  // Gene - Dec, 24, 2026: verify Gmail web compose URL helper omits modifiable referral line
  it('builds Gmail web compose URL with To, CC, subject, and body without referral tagline', () => {
    const url = siteConfig.buildGmailComposeUrl('Test Inquiry', 'Hello world', {
      to: 'primary@example.com',
      cc: 'partner@example.com'
    })
    expect(url).toContain('https://mail.google.com/mail/?view=cm&fs=1')
    expect(url).toContain(`to=${encodeURIComponent('primary@example.com')}`)
    expect(url).toContain(`cc=${encodeURIComponent('partner@example.com')}`)
    expect(url).toContain(`su=${encodeURIComponent('Test Inquiry')}`)
    expect(url).not.toContain(encodeURIComponent("Gene's website recommendation"))
  })

  // Gene - Dec, 24, 2026: test env-driven phone resolver with empty fallback and synthetic numbers
  it('resolves phone and WhatsApp config with empty fallback and PH formatting', () => {
    const fallback = resolvePhoneConfig({})
    expect(fallback).toEqual({
      whatsappNumber: '',
      whatsappDisplay: '',
      primaryPhone: '',
      primaryDigits: '',
      secondaryPhone: '',
      secondaryDigits: '',
      phoneNumbers: []
    })

    const secondaryOnly = resolvePhoneConfig({
      VITE_SECONDARY_PHONE: '09180002222'
    })
    expect(secondaryOnly.primaryPhone).toBe('+63 918 000 2222')
    expect(secondaryOnly.secondaryPhone).toBe('')
    expect(secondaryOnly.phoneNumbers).toEqual(['+63 918 000 2222'])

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

  // Gene - Dec, 24, 2026: verify all 24 map spots, 4 island zones, routes, image assets, and Negros scope
  it('has valid interactive map spots, island highlight zones, routes, and existing images', () => {
    expect(islandZones.length).toBe(4)
    expect(islandRoutes.length).toBeGreaterThanOrEqual(4)
    expect(mapSpots.length).toBe(24)

    const ids = new Set(mapSpots.map(s => s.id))
    expect(ids.size).toBe(24)

    const tourSlugs = new Set(tourPackages.map(t => t.slug))
    const islandsPresent = new Set(mapSpots.map(s => s.island))
    expect(islandsPresent).toEqual(new Set(['cebu', 'bohol', 'negros', 'siquijor']))

    for (const spot of mapSpots) {
      const [lat, lng] = spot.coords
      expect(lat).toBeGreaterThanOrEqual(8.8)
      expect(lat).toBeLessThanOrEqual(11.5)
      expect(lng).toBeGreaterThanOrEqual(122.0)
      expect(lng).toBeLessThanOrEqual(125.0)
      expect(existsSync(`public${spot.image}`)).toBe(true)
      expect(spot.gallery.length).toBeGreaterThanOrEqual(2)
      for (const img of spot.gallery) {
        expect(existsSync(`public${img}`)).toBe(true)
      }
      if (spot.tourSlug) {
        expect(tourSlugs.has(spot.tourSlug)).toBe(true)
      }
    }

    const negrosSpots = mapSpots.filter(s => s.island === 'negros')
    expect(negrosSpots.length).toBe(4)
    for (const ns of negrosSpots) {
      expect(ns.name + ' ' + ns.location).not.toMatch(/bais|manjuyod|lakawon|bacolod/i)
    }
  })

  // Gene - Dec, 24, 2026: verify the 4 Visayas arrival airports stay within bounds with unique IATA codes
  it('has 4 valid Visayas arrival airports with unique IATA codes and pickup copy', () => {
    expect(mapAirports.length).toBe(4)
    const iatas = new Set(mapAirports.map(a => a.iata))
    expect(iatas).toEqual(new Set(['CEB', 'TAG', 'DGT', 'BCD']))
    const ids = new Set(mapAirports.map(a => a.id))
    expect(ids.size).toBe(4)

    for (const airport of mapAirports) {
      const [lat, lng] = airport.coords
      expect(lat).toBeGreaterThanOrEqual(8.8)
      expect(lat).toBeLessThanOrEqual(11.5)
      expect(lng).toBeGreaterThanOrEqual(122.0)
      expect(lng).toBeLessThanOrEqual(125.0)
      expect(airport.name.length).toBeGreaterThan(0)
      expect(airport.city.length).toBeGreaterThan(0)
      expect(airport.summary.length).toBeGreaterThan(0)
      expect(airport.flightNotes.length).toBeGreaterThan(0)
      expect(airport.pickupNote.length).toBeGreaterThan(0)
      expect(airport.tourLink).toMatch(/^\/tours\?category=(cebu|bohol|negros|siquijor)$/)
    }
  })

  // Gene - Dec, 24, 2026: verify the 12 well-known hotel pins stay in bounds and match Negros scope
  it('has 12 valid Visayas hotel and resort pins across all 4 islands', () => {
    expect(mapHotels.length).toBe(12)
    const ids = new Set(mapHotels.map(h => h.id))
    expect(ids.size).toBe(12)

    const islands = new Set(mapHotels.map(h => h.island))
    expect(islands).toEqual(new Set(['cebu', 'bohol', 'negros', 'siquijor']))

    for (const hotel of mapHotels) {
      const [lat, lng] = hotel.coords
      expect(lat).toBeGreaterThanOrEqual(8.8)
      expect(lat).toBeLessThanOrEqual(11.5)
      expect(lng).toBeGreaterThanOrEqual(122.0)
      expect(lng).toBeLessThanOrEqual(125.0)
      expect(hotel.name.length).toBeGreaterThan(0)
      expect(hotel.shortName.length).toBeGreaterThan(0)
      expect(hotel.area.length).toBeGreaterThan(0)
      expect(hotel.tier.length).toBeGreaterThan(0)
      expect(hotel.summary.length).toBeGreaterThan(0)
      expect(hotel.pickupNote.length).toBeGreaterThan(0)
      expect(hotel.nearbySpots.length).toBeGreaterThanOrEqual(1)
      expect(hotel.tourLink).toMatch(/^\/tours\?category=(cebu|bohol|negros|siquijor)$/)
    }

    const negrosHotels = mapHotels.filter(h => h.island === 'negros')
    expect(negrosHotels.length).toBe(3)
    for (const nh of negrosHotels) {
      expect(nh.name + ' ' + nh.area).not.toMatch(/bacolod|bais|manjuyod|lakawon/i)
    }
  })

  // Gene - Dec, 24, 2026: verify 8 seaports/RoRo ports (2 per island) and port-to-port sea routes
  it('has 8 valid seaports and RoRo terminals connecting all 4 islands', () => {
    expect(mapPorts.length).toBe(8)
    const ids = new Set(mapPorts.map(p => p.id))
    expect(ids.size).toBe(8)

    for (const island of ['cebu', 'bohol', 'negros', 'siquijor']) {
      expect(mapPorts.filter(p => p.island === island).length).toBe(2)
    }

    for (const port of mapPorts) {
      const [lat, lng] = port.coords
      expect(lat).toBeGreaterThanOrEqual(8.8)
      expect(lat).toBeLessThanOrEqual(11.5)
      expect(lng).toBeGreaterThanOrEqual(122.0)
      expect(lng).toBeLessThanOrEqual(125.0)
      expect(port.name.length).toBeGreaterThan(0)
      expect(port.shortName.length).toBeGreaterThan(0)
      expect(port.municipality.length).toBeGreaterThan(0)
      expect(port.summary.length).toBeGreaterThan(0)
      expect(port.pickupNote.length).toBeGreaterThan(0)
      expect(port.connections.length).toBeGreaterThanOrEqual(1)
      expect(port.tourLink).toMatch(/^\/tours\?category=(cebu|bohol|negros|siquijor)$/)
    }

    expect(islandRoutes.length).toBeGreaterThanOrEqual(6)
    const routeIds = new Set(islandRoutes.map(r => r.id))
    expect(routeIds).toContain('cebu-tagbilaran-ferry')
    expect(routeIds).toContain('liloan-sibulan-roro')
    expect(routeIds).toContain('dumaguete-siquijor-ferry')
    expect(routeIds).toContain('tagbilaran-larena-ferry')
  })

  // Gene - Dec, 25, 2026: block old promo freebies from creeping back into active tour copy
  it('hides outdated promo inclusions across active tour packages', () => {
    const blockedPattern = /gopro|go pro|souvenir t-shirt|complimentary towel|\btowel\b|travel kit|energy bar|\bdry bag\b/i
    for (const tour of tourPackages) {
      const fields = [
        tour.tagline,
        tour.rateNote ?? '',
        ...(tour.pricingVariants?.map(v => v.label) ?? []),
        ...tour.highlights,
        ...tour.inclusions
      ]
      for (const value of fields) {
        expect(value, `${tour.code}: ${value}`).not.toMatch(blockedPattern)
      }
    }
  })

  // Gene - Dec, 25, 2026: check regional partner URLs and island coverage in siteConfig
  it('lists both official regional tour partners in siteConfig', () => {
    expect(siteConfig.partners.length).toBe(2)

    const cba = siteConfig.partners.find(p => p.id === 'cebu-bohol-adventure')
    expect(cba).toMatchObject({
      url: 'https://cebuboholadventure.com/',
      islands: ['Cebu', 'Bohol', 'Siquijor']
    })

    const travelStar = siteConfig.partners.find(p => p.id === 'travel-star-tours')
    expect(travelStar).toMatchObject({
      url: 'https://travelstartours.com/',
      islands: ['Dumaguete', 'Apo Island', 'Sipalay']
    })
  })
})
