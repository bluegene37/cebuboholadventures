// Gene - Oct 1, 2026: Unit tests for Layout components (Navbar, Footer, FloatingContact).
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import Navbar from '../src/components/layout/Navbar.vue'
import Footer from '../src/components/layout/Footer.vue'
import FloatingContact from '../src/components/layout/FloatingContact.vue'
// Gene - Dec, 24, 2026: check top bar contact and social fields from siteConfig
import { siteConfig } from '../src/data/siteConfig'

describe('Layout Components', () => {
  it('Navbar component exports a valid Vue component object', () => {
    expect(Navbar).toBeDefined()
    expect(typeof Navbar).toBe('object')
  })

  it('Footer component exports a valid Vue component object', () => {
    expect(Footer).toBeDefined()
    expect(typeof Footer).toBe('object')
  })

  it('FloatingContact component exports a valid Vue component object', () => {
    expect(FloatingContact).toBeDefined()
    expect(typeof FloatingContact).toBe('object')
  })

  // Gene - Dec, 24, 2026: cover fields used by the Navbar top utility bar and mobile drawer without referral text
  it('siteConfig provides contact, hours, WhatsApp, and mailto builders for Navbar', () => {
    // Gene - Dec, 24, 2026: allow unset env vars in CI while keeping format checks when configured
    if (siteConfig.whatsappNumber) {
      expect(siteConfig.whatsappNumber).toMatch(/^\d+$/)
      expect(siteConfig.whatsappDisplay).toBeTruthy()
    }
    if (siteConfig.primaryDigits) {
      expect(siteConfig.primaryDigits).toMatch(/^\d+$/)
    }
    if (siteConfig.secondaryDigits) {
      expect(siteConfig.secondaryDigits).toMatch(/^\d+$/)
    }
    // Gene - Dec, 24, 2026: never fall back to the old agency email; handle unset env in CI
    expect(siteConfig.email).not.toContain('cebuboholadventure')
    if (siteConfig.email) {
      expect(siteConfig.email).toContain('@')
    }
    expect(siteConfig.operatingHours).toBeTruthy()
    expect(siteConfig.foundedYear).toBeGreaterThan(2000)

    // Gene - Dec, 30, 2026: expect empty string when whatsappNumber env is unset in CI
    const url = siteConfig.buildWhatsAppUrl('Hello!')
    if (siteConfig.whatsappNumber) {
      expect(url).toContain(`https://wa.me/${siteConfig.whatsappNumber}`)
      expect(url).toContain('text=Hello!')
      expect(url).not.toContain(encodeURIComponent("Gene's website recommendation"))
    } else {
      expect(url).toBe('')
    }

    const mailto = siteConfig.buildMailtoUrl('Test Inquiry', 'Hi team')
    if (siteConfig.inquiryEmailTo) {
      expect(mailto).toContain(`mailto:${siteConfig.inquiryEmailTo}`)
      if (siteConfig.inquiryEmailCc) {
        expect(mailto).toContain(`cc=${encodeURIComponent(siteConfig.inquiryEmailCc)}`)
      }
      expect(mailto).not.toContain(encodeURIComponent("Gene's website recommendation"))
    } else {
      expect(mailto).toBe('')
    }

    const overrideMailto = siteConfig.buildMailtoUrl('Test Override', 'Hello', {
      to: 'agent1@example.com',
      cc: 'agent2@example.com'
    })
    expect(overrideMailto).toContain('mailto:agent1@example.com?cc=agent2%40example.com&')
    expect(overrideMailto).not.toContain(encodeURIComponent("Gene's website recommendation"))
  })

  // Gene - Dec, 24, 2026: check footer creator credit link and Vite build version/release defines
  it('Footer includes genexis.dev credit, app version, and release timestamp', () => {
    const footerSource = readFileSync('src/components/layout/Footer.vue', 'utf-8')
    expect(footerSource).toContain('https://genexis.dev/')
    expect(footerSource).toContain('genexis.dev')
    expect(footerSource).toContain('appVersion')
    expect(footerSource).toContain('appReleasedAt')

    const pkg = JSON.parse(readFileSync('package.json', 'utf-8')) as { version: string }
    expect(__APP_VERSION__).toBe(pkg.version)
    expect(__APP_RELEASED_AT__).toMatch(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun),/)
    expect(__APP_RELEASED_AT__).toMatch(/\b20\d{2}\b/)
    expect(__APP_RELEASED_AT__).toMatch(/\b(AM|PM) PHT$/)
  })

  // Gene - Dec, 30, 2026: confirm Footer renders exclusive partner links from siteConfig.partners
  it('Footer renders exclusive regional partner links from siteConfig', () => {
    const footerSource = readFileSync('src/components/layout/Footer.vue', 'utf-8')
    expect(footerSource).toContain('siteConfig.partners')
    expect(footerSource).toContain('Exclusive Local Partners')
  })
})
