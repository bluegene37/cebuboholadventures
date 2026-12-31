// Gene - Dec, 31, 2026: TDD tests for partner booking sheets, commission math, /api/leads handler, SQL RLS migration, and /admin route
import { describe, it, expect, vi } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import {
  calculateExpectedCommission,
  resolveDefaultPartnerSlug,
  formatPartnerBookingSheet,
  buildPartnerWhatsAppDispatchUrl,
  buildPartnerMailtoDispatchUrl,
  formatPostTripReviewInvite,
  type LeadRecord,
  type PartnerRecord
} from '../src/services/partnerDispatchFormatter'
import { processLeadSubmission } from '../api/leads'
import { captureWhatsAppLead } from '../src/composables/useLeadCapture'
import { createAppRouter } from '../src/router'

const samplePartner: PartnerRecord = {
  id: 'p-1',
  slug: 'siquijor-ground-partner',
  name: 'Siquijor Island Ground Partner',
  contactPerson: 'Partner Coordinator',
  islands: ['Siquijor'],
  whatsappNumber: '639170009999',
  email: 'siquijor-partner@example.com',
  commissionType: 'percent',
  commissionValue: 15,
  isActive: true
}

const sampleLead: LeadRecord = {
  id: 'lead-1',
  referenceCode: 'GENE-482910',
  channel: 'email_form',
  status: 'new',
  tourCode: 'GTP25',
  tourSlug: 'siquijor-island-highlights-day-tour',
  tourTitle: 'Siquijor Island Day Tour: Paliton Beach, Cambugahay Falls & Lazi Convent',
  variantLabel: 'Standard Private Loop',
  islands: ['siquijor'],
  customerName: 'Daniel Cruz',
  customerEmail: 'daniel@example.com',
  customerPhone: '+63 917 555 0192',
  travelDate: '2027-02-14',
  guests: 4,
  pickupLocation: 'Coco Grove Beach Resort, San Juan',
  estimatedTotalPhp: 10352,
  finalPartnerTotalPhp: 10352,
  assignedPartnerSlug: 'siquijor-ground-partner',
  commissionType: 'percent',
  commissionValue: 15,
  expectedCommissionPhp: 1553,
  customerNotes: '2 adults and 2 teens, arriving on morning fastcraft',
  internalNotes: 'SECRET MARGIN NOTE: agreed 15% referral payout at month-end'
}

describe('Phase 3: Partner Dispatch, Commission Ledger & /api/leads Pipeline', () => {
  it('calculates expected referral commissions accurately across percent, per_pax_php, and flat_php', () => {
    expect(
      calculateExpectedCommission({
        commissionType: 'percent',
        commissionValue: 15,
        bookingTotalPhp: 10352,
        guests: 4
      })
    ).toBe(1553)

    expect(
      calculateExpectedCommission({
        commissionType: 'per_pax_php',
        commissionValue: 350,
        bookingTotalPhp: 10352,
        guests: 4
      })
    ).toBe(1400)

    expect(
      calculateExpectedCommission({
        commissionType: 'flat_php',
        commissionValue: 1200,
        bookingTotalPhp: 10352,
        guests: 4
      })
    ).toBe(1200)
  })

  it('routes tours to their default regional ground partner slug', () => {
    expect(resolveDefaultPartnerSlug({ tourCode: 'GTP01' })).toBe('cebu-bohol-adventure')
    expect(resolveDefaultPartnerSlug({ tourCode: 'GTP25' })).toBe('siquijor-ground-partner')
    expect(resolveDefaultPartnerSlug({ tourCode: 'GTP27' })).toBe('dumaguete-ground-partner')
    expect(resolveDefaultPartnerSlug({ islands: ['siquijor'] })).toBe('siquijor-ground-partner')
    expect(resolveDefaultPartnerSlug({ islands: ['negros'] })).toBe('dumaguete-ground-partner')
  })

  it('formats partner booking sheets with GENE reference while stripping internal commission notes', () => {
    const sheet = formatPartnerBookingSheet(sampleLead, samplePartner)
    expect(sheet).toContain('GENE-482910')
    expect(sheet).toContain('GTP25')
    expect(sheet).toContain('Daniel Cruz')
    expect(sheet).toContain('+63 917 555 0192')
    expect(sheet).toContain('2027-02-14')
    expect(sheet).toContain('4 guests')
    expect(sheet).toContain('Coco Grove Beach Resort, San Juan')
    expect(sheet).toContain('PHP 10,352')
    // Must never leak internal margin notes or commission figures to partner
    expect(sheet).not.toContain('SECRET MARGIN NOTE')
    expect(sheet).not.toContain('1,553')
    expect(sheet).not.toContain('15%')

    const waUrl = buildPartnerWhatsAppDispatchUrl(sampleLead, samplePartner)
    expect(waUrl).toContain('https://wa.me/639170009999?text=')
    expect(decodeURIComponent(waUrl)).toContain('GENE-482910')
    expect(decodeURIComponent(waUrl)).not.toContain('SECRET MARGIN NOTE')

    const mailUrl = buildPartnerMailtoDispatchUrl(sampleLead, samplePartner)
    expect(mailUrl).toContain('mailto:siquijor-partner@example.com?')
    expect(decodeURIComponent(mailUrl)).toContain('GENE-482910')
  })

  it('formats humanized post-trip Google review invites without AI buzzwords or em dashes', () => {
    const invite = formatPostTripReviewInvite(sampleLead, 'https://g.page/r/example-genexis/review')
    expect(invite).toContain('Daniel')
    expect(invite).toContain('https://g.page/r/example-genexis/review')
    expect(invite).not.toMatch(/[—–]/)
    expect(invite).not.toMatch(/seamless|robust|leverage|pivotal/i)
  })

  it('validates /api/leads payloads, drops honeypot bots, and upserts valid leads to Supabase REST', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 201,
      json: async () => [{ id: 'uuid-1', reference_code: 'GENE-482910' }]
    })

    // 1. Honeypot spam silently succeeds without hitting Supabase
    const spamRes = await processLeadSubmission(
      {
        referenceCode: 'GENE-999999',
        channel: 'contact_form',
        customerName: 'Bot',
        customerPhone: '1234567',
        guests: 2,
        _honey: 'filled-by-bot'
      },
      {
        supabaseUrl: 'https://example.supabase.co',
        serviceRoleKey: 'test-service-role-key',
        fetchImpl: mockFetch as unknown as typeof fetch
      }
    )
    expect(spamRes.statusCode).toBe(200)
    expect(spamRes.body.ignored).toBe(true)
    expect(mockFetch).not.toHaveBeenCalled()

    // 2. Invalid referenceCode rejected with 400
    const badRes = await processLeadSubmission(
      {
        referenceCode: 'INVALID',
        channel: 'email_form',
        customerName: 'Guest',
        customerPhone: '09171234567',
        guests: 2
      },
      {
        supabaseUrl: 'https://example.supabase.co',
        serviceRoleKey: 'test-service-role-key',
        fetchImpl: mockFetch as unknown as typeof fetch
      }
    )
    expect(badRes.statusCode).toBe(400)

    // 3. Valid lead upserts to Supabase leads table
    const okRes = await processLeadSubmission(
      {
        referenceCode: 'GENE-482910',
        channel: 'whatsapp_click',
        tourCode: 'GTP25',
        tourSlug: 'siquijor-island-highlights-day-tour',
        tourTitle: 'Siquijor Island Day Tour',
        customerName: 'Daniel Cruz',
        customerPhone: '09175550192',
        travelDate: '2027-02-14',
        guests: 4,
        estimatedTotalPhp: 10352
      },
      {
        supabaseUrl: 'https://example.supabase.co',
        serviceRoleKey: 'test-service-role-key',
        fetchImpl: mockFetch as unknown as typeof fetch
      }
    )
    expect(okRes.statusCode).toBe(200)
    expect(okRes.body.ok).toBe(true)
    expect(okRes.body.assignedPartnerSlug).toBe('siquijor-ground-partner')
    expect(mockFetch).toHaveBeenCalledTimes(1)
    const [calledUrl, calledInit] = mockFetch.mock.calls[0]
    expect(calledUrl).toContain('https://example.supabase.co/rest/v1/leads?on_conflict=reference_code')
    expect(calledInit.method).toBe('POST')
  })

  it('captures WhatsApp click beacons cleanly without throwing on network errors', async () => {
    const mockFetch = vi.fn().mockRejectedValue(new Error('offline'))
    const result = await captureWhatsAppLead(
      {
        referenceCode: 'GENE-771122',
        tourCode: 'GTP01',
        tourTitle: 'Oslob Whale Shark Tour',
        guests: 2,
        sourcePath: '/oslob-tours'
      },
      mockFetch as unknown as typeof fetch
    )
    expect(result.ok).toBe(false)
    expect(mockFetch).toHaveBeenCalledTimes(1)
  })

  it('includes RLS-protected Supabase migration, /api exclusion in vercel.json, and noindex /admin route', () => {
    const sqlPath = 'supabase/migrations/0001_leads_and_partners.sql'
    expect(existsSync(sqlPath)).toBe(true)
    const sql = readFileSync(sqlPath, 'utf-8')
    expect(sql).toContain('ENABLE ROW LEVEL SECURITY')
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.partners')
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.leads')
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.lead_events')
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.admin_users')

    const vercel = JSON.parse(readFileSync('vercel.json', 'utf-8'))
    expect(vercel.rewrites[0].source).toBe('/((?!api/|_vercel/).*)')

    const ssrRouter = createAppRouter(true)
    const adminRoute = ssrRouter.resolve('/admin')
    expect(adminRoute.name).toBe('admin-leads')
    expect(adminRoute.meta.robots).toBe('noindex, nofollow')

    const sitemap = readFileSync('public/sitemap.xml', 'utf-8')
    expect(sitemap).not.toContain('/admin')
  })
})
