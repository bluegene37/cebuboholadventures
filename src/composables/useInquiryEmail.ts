// Gene - Dec, 24, 2026: send booking and contact inquiries via FormSubmit AJAX directly to Gmail
import { siteConfig } from '../data/siteConfig'

export interface InquiryEmailPayload {
  formType: string
  referenceId: string
  subject: string
  customerName: string
  customerEmail?: string
  customerPhone: string
  tourOrService: string
  travelDate?: string
  guests: number
  notes?: string
  extraFields?: Record<string, string | number>
}

export interface InquiryEmailResult {
  ok: boolean
  status: 'sent' | 'needs_activation' | 'error'
  message: string
  endpoint: string
}

export interface SendInquiryOptions {
  endpoint?: string
  fallbackToEmail?: string
  cc?: string
  referralLine?: string
  fetchImpl?: typeof fetch
  timeoutMs?: number
}

export function resolveFormSubmitEndpoint(
  rawEndpoint?: string,
  fallbackToEmail?: string
): string {
  const configured = (rawEndpoint ?? siteConfig.formSubmitEndpoint ?? '').trim()
  if (/^https?:\/\//i.test(configured)) {
    return configured
  }
  const target = configured || (fallbackToEmail ?? siteConfig.inquiryEmailTo).trim()
  // Gene - Dec, 24, 2026: return empty string when no recipient email or endpoint is set
  if (!target) return ''
  return `https://formsubmit.co/ajax/${encodeURIComponent(target)}`
}

export function buildFormSubmitBody(
  payload: InquiryEmailPayload,
  config?: { cc?: string; referralLine?: string }
): Record<string, string> {
  const cc = (config?.cc ?? siteConfig.inquiryEmailCc ?? '').trim()

  const body: Record<string, string> = {
    _subject: payload.subject,
    _template: 'table',
    _captcha: 'false',
    _honey: '',
    'Reference ID': payload.referenceId,
    // Gene - Dec, 24, 2026: omit modifiable source line; track via GENE-xxxxxx ref and GENE-TPxx code
    // Source: (config?.referralLine ?? siteConfig.referralLine).trim(),
    Form: payload.formType,
    'Tour / Service': payload.tourOrService,
    'Customer Name': payload.customerName,
    'Customer Email': payload.customerEmail?.trim() || 'Not provided',
    // Gene - Dec, 24, 2026: use plain phone label while WhatsApp is hidden
    // 'Phone / WhatsApp': payload.customerPhone,
    'Phone Number': payload.customerPhone,
    'Preferred Date': payload.travelDate?.trim() || 'Flexible',
    Guests: String(payload.guests)
  }

  if (cc) {
    body._cc = cc
  }
  if (payload.customerEmail && payload.customerEmail.includes('@')) {
    body._replyto = payload.customerEmail.trim()
  }

  if (payload.extraFields) {
    for (const [key, value] of Object.entries(payload.extraFields)) {
      body[key] = String(value)
    }
  }

  body.Notes = payload.notes?.trim() || 'None'
  return body
}

export async function sendInquiryEmail(
  payload: InquiryEmailPayload,
  options?: SendInquiryOptions
): Promise<InquiryEmailResult> {
  const endpoint = resolveFormSubmitEndpoint(options?.endpoint, options?.fallbackToEmail)
  // Gene - Dec, 24, 2026: avoid posting to an empty FormSubmit URL when env vars are missing
  if (!endpoint) {
    return {
      ok: false,
      status: 'error',
      message: 'Inquiry email recipient is not configured yet. Please call our phone hotlines.',
      endpoint: ''
    }
  }
  const fetchFn = options?.fetchImpl ?? (typeof fetch !== 'undefined' ? fetch : undefined)
  if (!fetchFn) {
    return {
      ok: false,
      status: 'error',
      // message: 'Could not send email automatically right now. Please use Gmail Web, your email app, or WhatsApp below.',
      message: 'Could not send email automatically right now. Please use Gmail Web, your email app, or calling our phone hotlines.',
      endpoint
    }
  }

  const body = buildFormSubmitBody(payload, {
    cc: options?.cc,
    referralLine: options?.referralLine
  })
  const timeoutMs = options?.timeoutMs ?? 12000
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timeoutId = controller ? setTimeout(() => controller.abort(), timeoutMs) : null

  try {
    const res = await fetchFn(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(body),
      ...(controller ? { signal: controller.signal } : {})
    })

    let data: { success?: boolean | string; message?: string } | null = null
    try {
      data = await res.json()
    } catch {
      data = null
    }

    const msg = (data?.message || '').toString()
    if (res.ok && (data?.success === true || data?.success === 'true')) {
      return {
        ok: true,
        status: 'sent',
        message: msg || 'Inquiry sent to our inbox.',
        endpoint
      }
    }

    if (/activat|confirm/i.test(msg)) {
      return {
        ok: false,
        status: 'needs_activation',
        message:
          // 'One-time FormSubmit activation is pending. Check the primary Gmail inbox for the activation email and click Activate, or send now via Gmail Web or WhatsApp below.',
        'One-time FormSubmit activation is pending. Check the primary Gmail inbox for the activation email and click Activate, or reach us via Gmail Web, your email app, or calling our phone hotlines.',
        endpoint
      }
    }

    return {
      ok: false,
      status: 'error',
      message:
        msg ||
        // 'Could not send email automatically right now. Please use Gmail Web, your email app, or WhatsApp below.',
        'Could not send email automatically right now. Please use Gmail Web, your email app, or calling our phone hotlines.',
      endpoint
    }
  } catch {
    return {
      ok: false,
      status: 'error',
      message:
        // 'Could not reach the email service right now. Please use Gmail Web, your email app, or WhatsApp below.',
        'Could not reach the email service right now. Please use Gmail Web, your email app, or calling our phone hotlines.',
      endpoint
    }
  } finally {
    if (timeoutId !== null) clearTimeout(timeoutId)
  }
}
