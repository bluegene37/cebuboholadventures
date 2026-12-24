// Gene - Dec, 24, 2026: unit tests for FormSubmit AJAX inquiry mailer
import { describe, it, expect, vi } from 'vitest'
import {
  resolveFormSubmitEndpoint,
  buildFormSubmitBody,
  sendInquiryEmail,
  type InquiryEmailPayload
} from '../src/composables/useInquiryEmail'

const samplePayload: InquiryEmailPayload = {
  formType: 'Booking Modal',
  referenceId: 'GENE-102030',
  // Gene - Dec, 24, 2026: use GTP06 code in sample email subject and tour name
  // subject: 'Booking Inquiry: GENE-TP06 - Bohol Countryside Tour (GENE-102030)',
  subject: 'Booking Inquiry: GTP06 - Bohol Countryside Tour (GENE-102030)',
  customerName: 'Maria Santos',
  customerEmail: 'maria@example.com',
  customerPhone: '+639170001111',
  // tourOrService: 'GENE-TP06 - Bohol Countryside Tour',
  tourOrService: 'GTP06 - Bohol Countryside Tour',
  travelDate: '2026-12-30',
  guests: 4,
  notes: 'Pickup at hotel lobby',
  extraFields: {
    'Preferred Vehicle': 'Van'
  }
}

describe('useInquiryEmail (FormSubmit AJAX)', () => {
  it('resolves default email, opaque token, and full URL endpoints', () => {
    expect(resolveFormSubmitEndpoint('', 'primary@example.com')).toBe(
      'https://formsubmit.co/ajax/primary%40example.com'
    )
    expect(resolveFormSubmitEndpoint('abc123token', 'primary@example.com')).toBe(
      'https://formsubmit.co/ajax/abc123token'
    )
    expect(resolveFormSubmitEndpoint('https://custom.example.com/hook', 'primary@example.com')).toBe(
      'https://custom.example.com/hook'
    )
    // Gene - Dec, 24, 2026: empty endpoint and fallback must not construct a broken FormSubmit URL
    expect(resolveFormSubmitEndpoint('', '')).toBe('')
  })

  it('returns error without calling fetch when no endpoint or fallback email is configured', async () => {
    const mockFetch = vi.fn()
    const res = await sendInquiryEmail(samplePayload, {
      endpoint: '',
      fallbackToEmail: '',
      fetchImpl: mockFetch as unknown as typeof fetch
    })
    expect(res.ok).toBe(false)
    expect(res.status).toBe('error')
    expect(res.endpoint).toBe('')
    expect(mockFetch).not.toHaveBeenCalled()
  })

  it('builds FormSubmit payload with CC, reply-to, GENE reference, and extra fields (no modifiable source line)', () => {
    const body = buildFormSubmitBody(samplePayload, {
      cc: 'partner@example.com'
    })
    expect(body._subject).toBe(samplePayload.subject)
    expect(body._cc).toBe('partner@example.com')
    expect(body._replyto).toBe('maria@example.com')
    expect(body._template).toBe('table')
    expect(body._captcha).toBe('false')
    expect(body['Reference ID']).toBe('GENE-102030')
    // Gene - Dec, 24, 2026: check plain Phone Number label after hiding WhatsApp wording
    expect(body['Phone Number']).toBe(samplePayload.customerPhone)
    expect(body.Source).toBeUndefined()
    expect(body['Preferred Vehicle']).toBe('Van')
    expect(body.Notes).toBe('Pickup at hotel lobby')
  })

  it('returns sent on successful FormSubmit JSON response', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: 'true', message: 'The form was submitted successfully.' })
    })
    const res = await sendInquiryEmail(samplePayload, {
      endpoint: 'primary@example.com',
      cc: 'partner@example.com',
      fetchImpl: mockFetch as unknown as typeof fetch
    })
    expect(res.ok).toBe(true)
    expect(res.status).toBe('sent')
    expect(mockFetch).toHaveBeenCalledTimes(1)
  })

  it('returns needs_activation when FormSubmit requests email activation', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        success: 'false',
        message: 'This form needs Activation. We have sent you an email containing an Activate Form link.'
      })
    })
    const res = await sendInquiryEmail(samplePayload, {
      endpoint: 'primary@example.com',
      fetchImpl: mockFetch as unknown as typeof fetch
    })
    expect(res.ok).toBe(false)
    expect(res.status).toBe('needs_activation')
    expect(res.message.toLowerCase()).toContain('activation')
  })

  it('returns error on HTTP failure or network exception', async () => {
    const httpFail = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ success: false, message: 'Server error' })
    })
    const res1 = await sendInquiryEmail(samplePayload, {
      endpoint: 'primary@example.com',
      fetchImpl: httpFail as unknown as typeof fetch
    })
    expect(res1.ok).toBe(false)
    expect(res1.status).toBe('error')

    const netFail = vi.fn().mockRejectedValue(new Error('offline'))
    const res2 = await sendInquiryEmail(samplePayload, {
      endpoint: 'primary@example.com',
      fetchImpl: netFail as unknown as typeof fetch
    })
    expect(res2.ok).toBe(false)
    expect(res2.status).toBe('error')
  })
})
