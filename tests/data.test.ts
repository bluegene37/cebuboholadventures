// Gene - Dec, 24, 2026: expand data checks to cover TP01-TP10, siteConfig, fleet, and 15 blog posts
import { describe, it, expect } from 'vitest'
// Gene - Dec, 25, 2026: import readFileSync for active UI truthfulness guards
import { existsSync, readFileSync } from 'node:fs'
import { tourPackages } from '../src/data/tours'
import { destinations, popularSpotVideos, regionalGuides, spotGalleryPhotos } from '../src/data/destinations'
import { reviews } from '../src/data/reviews'
import { blogPosts, coolStuffVideos } from '../src/data/blog'
// Gene - Dec, 24, 2026: verify homepage blog previews stay synced with blog.ts
// Gene - Dec, 30, 2026: also validate tourRelatedGuides internal SEO links
import { featuredBlogPreviews, totalBlogPostsCount, tourRelatedGuides } from '../src/data/blogPreviews'
// Gene - Dec, 30, 2026: import resolveGrowthChannelConfig for Path A channel config tests
import {
  siteConfig,
  resolveInquiryEmailConfig,
  resolvePhoneConfig,
  resolveGrowthChannelConfig
} from '../src/data/siteConfig'
// Gene - Dec, 25, 2026: import partnerTeam and drop unused totalFleetUnits assertion
import { teamMembers, partnerTeam, fleetCategories, fleetVehicles } from '../src/data/fleet'
// Gene - Dec, 24, 2026: validate interactive map dataset, airports, ports, hotels, images, coords, and tour links
import { mapSpots, mapAirports, mapHotels, mapPorts, islandZones, islandRoutes } from '../src/data/mapSpots'
// Gene - Dec, 30, 2026: validate synced operational FAQs alongside tour catalog details
import { contactFaqs } from '../src/data/faqs'

describe('Data Integrity Tests', () => {
  // Gene - Dec, 24, 2026: verify 21 active tours (5 old 2021 classic tours hidden) and Oct 2026 defaults
  // Gene - Dec, 31, 2026: expand active catalog check from 21 to 31 priced packages (GTP27-GTP36 added)
  it('should have 31 active tour packages without old 2021 classic tours', () => {
    // expect(tourPackages.length).toBe(21)
    expect(tourPackages.length).toBe(31)
    const slugs = new Set(tourPackages.map(t => t.slug))
    expect(slugs.size).toBe(tourPackages.length)

    const codes = tourPackages.map(t => t.code).filter(Boolean)
    // expect(codes.length).toBe(21)
    // expect(new Set(codes).size).toBe(21)
    expect(codes.length).toBe(31)
    expect(new Set(codes).size).toBe(31)
    const expectedCodes = [
      'GTP01', 'GTP06', 'GTP07', 'GTP08', 'GTP09',
      'GTP11', 'GTP12', 'GTP13', 'GTP14', 'GTP15', 'GTP16', 'GTP17', 'GTP18',
      'GTP19', 'GTP20', 'GTP21', 'GTP22', 'GTP23', 'GTP24', 'GTP25', 'GTP26',
      'GTP27', 'GTP28', 'GTP29', 'GTP30', 'GTP31', 'GTP32', 'GTP33', 'GTP34', 'GTP35', 'GTP36'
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
    // Gene - Dec, 25, 2026: match 12-pax minimum rate after fixing the 10-pax dip (5680 -> 5980)
    // expect(gtp17?.priceFrom).toBe(5680)
    expect(gtp17?.priceFrom).toBe(5833)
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
    // Gene - Dec, 31, 2026: Negros now has 5 packages (GTP23, GTP24, GTP27, GTP28, GTP29) with estimated starting tiers
    // expect(negrosTours.length).toBe(2)
    // expect(negrosTours.map(t => t.code)).toEqual(['GTP23', 'GTP24'])
    expect(negrosTours.length).toBe(5)
    expect(negrosTours.map(t => t.code)).toEqual(['GTP23', 'GTP24', 'GTP27', 'GTP28', 'GTP29'])
    expect(negrosTours[0].title).toContain('Dumaguete')
    expect(negrosTours[1].title).toContain('Sipalay')
    expect(siquijorTours.length).toBe(2)
    for (const qt of [...negrosTours, ...siquijorTours]) {
      // expect(qt.quoteOnly).toBe(true)
      expect(qt.isEstimatedRate).toBe(true)
      expect(qt.priceFrom).toBeGreaterThan(0)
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

  // Gene - Dec, 25, 2026: verify 9 active destinations and exact live tour counts
  it('should have destinations, regional guides, and 10 spot videos', () => {
    expect(destinations.length).toBe(9)
    expect(destinations.some(d => /bantayan|mactan/i.test(d.id))).toBe(false)
    destinations.forEach(dest => {
      expect(dest.name).toBeTruthy()
      expect(dest.image).toBeTruthy()
      expect(dest.tourLink).toBeTruthy()
      const url = new URL(`http://x${dest.tourLink}`)
      const cat = url.searchParams.get('category')
      const search = url.searchParams.get('search')?.toLowerCase()
      const matches = tourPackages.filter(t => {
        if (cat && t.category !== cat) return false
        if (search) {
          return (
            t.title.toLowerCase().includes(search) ||
            t.tagline.toLowerCase().includes(search) ||
            (t.code || '').toLowerCase().includes(search) ||
            t.highlights.some(h => h.toLowerCase().includes(search))
          )
        }
        return true
      })
      expect(dest.tourCount, `${dest.id} tourCount mismatch`).toBe(matches.length)
    })
    // Gene - Dec, 24, 2026: expect all 4 regional guides (Cebu, Bohol, Negros, Siquijor)
    expect(regionalGuides.length).toBe(4)
    expect(popularSpotVideos.length).toBe(10)
  })

  // Gene - Dec, 25, 2026: exclude founder review and keep GTP codes consistent
  it('should have authentic partner reviews without owner review or old TP codes', () => {
    expect(reviews.length).toBe(13)
    expect(reviews.some(r => r.name === 'Gene Ray Medel')).toBe(false)
    reviews.forEach(r => {
      expect(r.rating).toBe(5)
      expect(r.comment).toBeTruthy()
      expect(['Facebook', 'Google', 'Guest Comment']).toContain(r.source)
      if (r.tourTitle) {
        expect(r.tourTitle).not.toMatch(/\bTP0\d\b/)
      }
    })
  })

  // Gene - Dec, 30, 2026: verify 20 active blog posts (10 2026 guides + 10 classic) synced with previews and tour guide links
  // Gene - Dec, 31, 2026: bump expected blog post count to 24 after adding 4 Visayas cluster guides
  it('should have 24 active blog posts and cool stuff videos', () => {
    // expect(blogPosts.length).toBe(20)
    expect(blogPosts.length).toBe(24)
    expect(coolStuffVideos.length).toBe(2)
    expect(totalBlogPostsCount).toBe(blogPosts.length)
    expect(featuredBlogPreviews.length).toBe(3)
    const newGuideSlugs = [
      'oceanjet-cebu-to-bohol-ferry-guide-2026',
      'moalboal-vs-oslob-south-cebu-tour-guide',
      'dumaguete-to-apo-island-turtle-snorkeling-guide',
      'cebu-bohol-siquijor-4-day-private-itinerary-cost-2026',
      'private-van-with-driver-cebu-bohol-rates-guide',
      'cebu-airport-to-oslob-moalboal-bohol-transfer-guide',
      'bohol-countryside-ferry-day-trip-guide',
      'siquijor-island-day-trip-guide',
      'dumaguete-sipalay-road-trip-guide',
      'moalboal-sardine-run-kawasan-canyoneering-guide'
    ]
    for (const guideLink of tourRelatedGuides) {
      expect(blogPosts.some(p => p.slug === guideLink.slug), `missing blog ${guideLink.slug}`).toBe(true)
      expect(tourPackages.some(t => t.slug === guideLink.relatedTourSlug), `missing tour ${guideLink.relatedTourSlug}`).toBe(true)
    }
    for (const slug of newGuideSlugs) {
      expect(blogPosts.some(p => p.slug === slug)).toBe(true)
    }
    const hiddenSlugs = [
      'afffordable-tour-packages-for-cebu-and-bohol',
      'balay-negrense',
      'cebu-bohol-adventure-know-your-agency-know-their-history',
      'manjuyod-white-sand-bar',
      'top-10-beautiful-places-philippines-guy-nailed'
    ]
    for (const slug of hiddenSlugs) {
      expect(blogPosts.some(p => p.slug === slug)).toBe(false)
    }
    for (const post of blogPosts) {
      expect(post.content).not.toMatch(/Click Here|@ Cebu and Bohol tour|CBA manager|recomment this link/i)
      expect(post.content).not.toMatch(/https?:\/\/|7,107|300-500 pesos/i)
      expect(existsSync(`public${post.image}`)).toBe(true)
      if (post.relatedTourSlug) {
        expect(tourPackages.some(t => t.slug === post.relatedTourSlug)).toBe(true)
      }
    }
    featuredBlogPreviews.forEach((preview, idx) => {
      const full = blogPosts[idx]
      expect(preview.id).toBe(full.id)
      expect(preview.slug).toBe(full.slug)
      expect(preview.title).toBe(full.title)
      expect(preview.category).toBe(full.category)
      expect(preview.date).toBe(full.date)
      expect(preview.readTime).toBe(full.readTime)
      expect(preview.image).toBe(full.image)
      expect(preview.excerpt).toBe(full.excerpt)
    })
  })

  // Gene - Dec, 25, 2026: verify Genexis Travel team stays Gene & Bry while Ely & Rose sit under partnerTeam
  it('should have valid siteConfig, team, partnerTeam, and fleet data', () => {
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
    // expect(teamMembers.map(m => m.id)).toEqual(['gene', 'bry'])
    // expect(partnerTeam.length).toBe(2)
    // expect(partnerTeam.every(m => m.partnerId === 'cebu-bohol-adventure')).toBe(true)
    // expect(partnerTeam.map(m => m.id)).toEqual(['ely', 'rose'])
    // Gene - Dec, 25, 2026: check restored Ely and Rose cards plus partner leaders on all 3 partners
    expect(teamMembers.map(m => m.id)).toEqual(['ely', 'rose', 'gene', 'bry'])
    const ely = teamMembers.find(m => m.id === 'ely')
    const rose = teamMembers.find(m => m.id === 'rose')
    expect(ely?.bio).toBeTruthy()
    expect(ely?.role).toBeTruthy()
    expect(ely?.image).toBe('/images/team/ely.jpg')
    expect(rose?.bio).toBeTruthy()
    expect(rose?.role).toBeTruthy()
    expect(rose?.image).toBe('/images/team/rosa.jpg')
    expect(existsSync('public/images/team/ely.jpg')).toBe(true)
    expect(existsSync('public/images/team/rosa.jpg')).toBe(true)
    // Gene - Dec, 30, 2026: verify exclusive partner leaders after hiding Ramon / Travel Star Tours
    expect(partnerTeam.length).toBe(3)
    expect(partnerTeam.filter(m => m.partnerId === 'cebu-bohol-adventure').map(m => m.name)).toEqual(['Ely', 'Rose'])
    expect(partnerTeam.filter(m => m.partnerId === 'es-happy-tours').map(m => m.name)).toEqual(['Ely'])
    expect(partnerTeam.some(m => /ramon/i.test(m.name))).toBe(false)
    expect(teamMembers.some(m => /pastor/i.test(m.name))).toBe(false)
    expect(teamMembers.find(m => m.id === 'gene')).toMatchObject({
      name: 'Gene',
      link: 'http://genexis.dev/',
      linkType: 'website'
    })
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
    expect(fleetCategories.every(c => c.units === undefined)).toBe(true)
    expect(fleetVehicles.length).toBe(3)
    expect(fleetVehicles.every(v => v.fullDayRental === undefined)).toBe(true)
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

  // Gene - Dec, 30, 2026: test env-driven Messenger and Google Business Profile resolver
  it('resolves optional Messenger and Google Business links cleanly with empty defaults', () => {
    expect(resolveGrowthChannelConfig({})).toEqual({
      messengerUrl: '',
      googleBusinessUrl: '',
      googleReviewsUrl: ''
    })

    const withProfile = resolveGrowthChannelConfig({
      VITE_MESSENGER_URL: 'https://m.me/example-page',
      VITE_GOOGLE_BUSINESS_URL: 'https://maps.google.com/?cid=12345'
    })
    expect(withProfile.messengerUrl).toBe('https://m.me/example-page')
    expect(withProfile.googleBusinessUrl).toBe('https://maps.google.com/?cid=12345')
    expect(withProfile.googleReviewsUrl).toBe('https://maps.google.com/?cid=12345')

    const withInvalid = resolveGrowthChannelConfig({
      VITE_MESSENGER_URL: 'javascript:alert(1)',
      VITE_GOOGLE_REVIEWS_URL: 'https://g.page/r/example/review'
    })
    expect(withInvalid.messengerUrl).toBe('')
    expect(withInvalid.googleReviewsUrl).toBe('https://g.page/r/example/review')
  })

  // Gene - Dec, 30, 2026: feature exclusive ground partners Cebu Bohol Adventure and E.S. Happy Tours (hide Ramon / Travel Star Tours)
  it('lists exclusive ground partners in siteConfig without Ramon, Travel Star Tours, or outbound domain leaks', () => {
    expect(siteConfig.partners.length).toBe(2)

    const cba = siteConfig.partners.find(p => p.id === 'cebu-bohol-adventure')
    expect(cba).toMatchObject({
      islands: ['Cebu', 'Bohol', 'Siquijor']
    })
    expect(cba?.url).toBeUndefined()

    const esHappy = siteConfig.partners.find(p => p.id === 'es-happy-tours')
    expect(esHappy).toMatchObject({
      name: 'E.S. Happy Tours and Transport Services',
      islands: ['Cebu', 'Bohol', 'Siquijor']
    })
    expect(esHappy?.url).toBeUndefined()

    expect(siteConfig.partners.find(p => p.id === 'travel-star-tours')).toBeUndefined()
    expect(cba?.leaders).toBe('Ely & Rose')
    expect(esHappy?.leaders).toBe('Ely')

    for (const file of [
      'src/views/HomeView.vue',
      'src/views/AboutView.vue',
      'src/views/ContactView.vue',
      'src/components/layout/Footer.vue'
    ]) {
      const active = readFileSync(file, 'utf-8')
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/^\s*\/\/.*$/gm, '')
      expect(active, file).not.toMatch(/cebuboholadventure\.com|travelstartours\.com|Travel Star Tours|\bRamon\b/i)
    }

    for (const post of blogPosts) {
      expect(post.content, post.slug).not.toMatch(/Travel Star Tours|\bRamon\b/i)
    }
  })

  // Gene - Dec, 25, 2026: guard active views and tour notes against unverified old claims
  it('keeps unverified claims and raw monthly add-on notes out of active pages and tours', () => {
    const blockedUiClaims =
      /5,000\+\s*happy adventurers|free cancellation up to 48 hours|100%\s*weather guarantee|all permits\s*&\s*gear included/i
    for (const file of [
      'src/components/home/HeroSlider.vue',
      'src/views/TourDetailView.vue',
      'src/components/common/BookingModal.vue',
      'src/views/ContactView.vue',
      'src/views/ToursView.vue'
    ]) {
      const stripped = readFileSync(file, 'utf-8').replace(/<!--[\s\S]*?-->/g, '')
      expect(stripped, file).not.toMatch(blockedUiClaims)
    }

    for (const tour of tourPackages) {
      expect(tour.rateNote ?? '', tour.code).not.toMatch(/monthly add-on/i)
      for (const fee of tour.addOnFees ?? []) {
        expect(fee, tour.code).not.toMatch(/monthly add-on/i)
      }
      for (const exc of tour.exclusions) {
        expect(exc, tour.code).not.toMatch(/Oslob foreign whale shark fee \(\+PHP 500\)/i)
      }
    }
  })

  // Gene - Dec, 25, 2026: verify 2026 upgraded photos, balanced 24-photo gallery, and FloatingContact brand fix
  it('uses upgraded 2026 destination photos and clean FloatingContact mailto subject', () => {
    const newImages = [
      '/images/destinations/sipalay-perth-paradise-2026.jpg',
      '/images/destinations/sipalay-sugar-beach-2026.jpg',
      '/images/destinations/dumaguete-boulevard-2026.jpg',
      '/images/destinations/siquijor-salagdoong-2026.jpg',
      '/images/destinations/siquijor-lazi-convent-2026.jpg',
      '/images/tours/fort-san-pedro-2026.jpg',
      '/images/tours/kawasan-lagoon-2026.jpg'
    ]
    for (const img of newImages) {
      expect(existsSync(`public${img}`), img).toBe(true)
    }

    for (const tour of tourPackages) {
      expect(existsSync(`public${tour.images.hero}`), `${tour.code} hero`).toBe(true)
      for (const gimg of tour.images.gallery) {
        expect(existsSync(`public${gimg}`), `${tour.code} gallery ${gimg}`).toBe(true)
      }
    }
    const gtp24 = tourPackages.find(t => t.code === 'GTP24')
    expect(gtp24?.images.hero).not.toBe('/images/hero/cebu-hero.jpg')

    const dgtSpot = mapSpots.find(s => s.id === 'dumaguete-boulevard')
    expect(dgtSpot?.image).not.toBe('/images/destinations/negros.jpg')

    expect(spotGalleryPhotos.length).toBe(24)
    for (const photo of spotGalleryPhotos) {
      expect(existsSync(`public${photo.src}`), photo.src).toBe(true)
      expect(photo.src).not.toMatch(/whale-shark-2\.jpg|\/fort-san-pedro\.jpg|mactan-island-hopping\.jpg/)
    }

    const floating = readFileSync('src/components/layout/FloatingContact.vue', 'utf-8')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/^\s*\/\/.*$/gm, '')
    expect(floating).not.toMatch(/Cebu Bohol Adventure/i)
  })

  // Gene - Dec, 25, 2026: guard pricing math, add-on consistency, clean cover photos, and Tailwind opacity classes
  it('keeps tour pricing tiers consistent, add-ons aligned, and watermarked photos out of active listings', () => {
    const allPrices: number[] = []
    for (const tour of tourPackages) {
      if (tour.quoteOnly) {
        expect(tour.priceFrom, `${tour.code} quoteOnly priceFrom`).toBe(0)
        expect(tour.pricingTiers.length, `${tour.code} quoteOnly tiers`).toBe(0)
        continue
      }

      const defaultMin = Math.min(...tour.pricingTiers.map(t => t.pricePerPax))
      expect(tour.priceFrom, `${tour.code} priceFrom should equal min(pricingTiers)`).toBe(defaultMin)

      if (tour.pricingVariants?.length) {
        expect(tour.pricingTiers, `${tour.code} default tiers match variant[0]`).toEqual(tour.pricingVariants[0].tiers)
      }

      const tierSets = tour.pricingVariants?.length
        ? tour.pricingVariants.map(v => ({ id: v.id, tiers: v.tiers }))
        : [{ id: 'default', tiers: tour.pricingTiers }]

      for (const set of tierSets) {
        for (let i = 0; i < set.tiers.length; i++) {
          const price = set.tiers[i].pricePerPax
          expect(Number.isInteger(price) && price > 0, `${tour.code} ${set.id} invalid price`).toBe(true)
          allPrices.push(price)
          if (i > 0) {
            const prevPrice = set.tiers[i - 1].pricePerPax
            // Allow only the documented SUV -> van step-up at 5 pax in south-cebu-2day
            const isAllowedVanStep = tour.code === 'GTP17' && set.id === 'south-cebu-2day' && i === 4
            if (!isAllowedVanStep) {
              expect(price, `${tour.code} ${set.id} rose at ${set.tiers[i].pax}`).toBeLessThanOrEqual(prevPrice)
            }
          }
        }
      }

      for (const fee of tour.addOnFees ?? []) {
        if (/buwakan/i.test(fee)) {
          expect(fee, `${tour.code} Buwakan fee`).toContain('380')
        }
        if (/canyoneering\s*\(php/i.test(fee)) {
          expect(fee, `${tour.code} Canyoneering add-on range`).toContain('1,800-2,000')
        }
      }

      expect(tour.images.hero, `${tour.code} hero`).not.toContain('cebu-twin-city.jpg')
      for (const img of tour.images.gallery) {
        expect(img, `${tour.code} gallery`).not.toContain('cebu-twin-city.jpg')
      }
    }

    const gtp17 = tourPackages.find(t => t.code === 'GTP17')
    const gtp17TenPax = gtp17?.pricingTiers.find(t => t.pax === '10 persons')
    expect(gtp17TenPax?.pricePerPax).toBe(5980)

    const gtp08 = tourPackages.find(t => t.code === 'GTP08')
    const gtp08MtnTen = gtp08?.pricingVariants?.[1]?.tiers.find(t => t.pax === '10 persons')
    expect(gtp08MtnTen?.pricePerPax).toBe(1588)

    expect(tourPackages.filter(t => t.featured).length).toBe(6)

    const minGlobal = Math.min(...allPrices)
    const maxGlobal = Math.max(...allPrices)
    const activeHtml = readFileSync('index.html', 'utf-8').replace(/<!--[\s\S]*?-->/g, '')
    expect(activeHtml).toContain(`"priceRange": "PHP ${minGlobal.toLocaleString()} - PHP ${maxGlobal.toLocaleString()}"`)

    for (const dest of destinations) {
      expect(dest.image, dest.id).not.toContain('destinations/cebu-city.jpg')
    }
    for (const spot of mapSpots) {
      expect(spot.image, spot.id).not.toMatch(/cebu-twin-city\.jpg|destinations\/cebu-city\.jpg/)
      for (const g of spot.gallery) {
        expect(g, spot.id).not.toMatch(/cebu-twin-city\.jpg|destinations\/cebu-city\.jpg/)
      }
    }

    for (const file of [
      'src/components/layout/Navbar.vue',
      'src/components/home/HeroSlider.vue',
      'src/views/MapView.vue'
    ]) {
      const activeCode = readFileSync(file, 'utf-8').replace(/<!--[\s\S]*?-->/g, '')
      expect(activeCode, file).not.toMatch(/\bbg-white\/(?:18|28|92|98)\b/)
    }
  })

  // Gene - Dec, 30, 2026: verify synced partner catalog details (Bohol 3-day, overtime/child notes, operational FAQs)
  it('includes synced live partner tour details and operational FAQs without leaking partner contacts', () => {
    const gtp13 = tourPackages.find(t => t.code === 'GTP13')
    expect(gtp13?.pickupLocation).toContain('Panglao Airport (TAG)')
    expect(gtp13?.inclusions.join(' ')).toContain('Loboc River Cruise buffet lunch')
    expect(gtp13?.inclusions.join(' ')).toContain('Balicasag Island')
    expect(gtp13?.exclusions.join(' ')).toContain('Hotel accommodation')
    expect(gtp13?.kidsPricing?.length).toBeGreaterThanOrEqual(3)

    const gtp01 = tourPackages.find(t => t.code === 'GTP01')
    expect(gtp01?.inclusions.join(' ')).toContain('Nins Larangan')
    expect(gtp01?.overtimeNote).toContain('PHP 300/hour')

    const gtp07 = tourPackages.find(t => t.code === 'GTP07')
    expect(gtp07?.overtimeNote).toContain('PHP 300/hour')
    expect(gtp07?.addOnFees?.join(' ')).toContain('-PHP 1,500/pax')

    const gtp08 = tourPackages.find(t => t.code === 'GTP08')
    expect(gtp08?.overtimeNote).toContain('PHP 300/hour')
    expect(gtp08?.kidsPricing?.length).toBeGreaterThanOrEqual(3)

    const faqIds = contactFaqs.map(f => f.id)
    expect(faqIds).toContain('child-rates')
    expect(faqIds).toContain('vehicle-capacity-overtime')
    expect(faqIds).toContain('fees-and-closures')
    for (const faq of contactFaqs) {
      expect(faq.answer).not.toMatch(/cebuboholadventure\.com|travelstartours\.com|Travel Star Tours|\bRamon\b|162[- ]?1642|860[- ]?5034/i)
    }
  })
})
