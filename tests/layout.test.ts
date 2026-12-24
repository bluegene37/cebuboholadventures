// Gene - Oct 1, 2026: Unit tests for Layout components (Navbar, Footer, FloatingContact).
import { describe, it, expect } from 'vitest'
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

  // Gene - Dec, 24, 2026: cover fields used by the Navbar top utility bar and mobile drawer
  it('siteConfig provides contact, hours, WhatsApp builder, and social links for Navbar', () => {
    expect(siteConfig.whatsappNumber).toBeTruthy()
    expect(siteConfig.whatsappDisplay).toBeTruthy()
    expect(siteConfig.email).toContain('@')
    expect(siteConfig.operatingHours).toBeTruthy()
    expect(siteConfig.foundedYear).toBeGreaterThan(2000)

    const url = siteConfig.buildWhatsAppUrl('Hello!')
    expect(url).toContain(`https://wa.me/${siteConfig.whatsappNumber}`)
    expect(url).toContain('text=Hello!')
    expect(url).toContain(encodeURIComponent(siteConfig.referralLine))

    const mailto = siteConfig.buildMailtoUrl('Test Inquiry', 'Hi team')
    expect(mailto).toContain(`mailto:${siteConfig.inquiryEmailTo}`)
    if (siteConfig.inquiryEmailCc) {
      expect(mailto).toContain(`cc=${encodeURIComponent(siteConfig.inquiryEmailCc)}`)
    }
    expect(mailto).toContain(encodeURIComponent(siteConfig.referralLine))

    const overrideMailto = siteConfig.buildMailtoUrl('Test Override', 'Hello', {
      to: 'agent1@example.com',
      cc: 'agent2@example.com'
    })
    expect(overrideMailto).toContain('mailto:agent1@example.com?cc=agent2%40example.com&')
    expect(overrideMailto).toContain(encodeURIComponent(siteConfig.referralLine))

    expect(siteConfig.social.facebook).toMatch(/^https:\/\//)
    expect(siteConfig.social.instagram).toMatch(/^https:\/\//)
    expect(siteConfig.social.twitter).toMatch(/^https:\/\//)
    expect(siteConfig.social.youtube).toMatch(/^https:\/\//)
  })
})
