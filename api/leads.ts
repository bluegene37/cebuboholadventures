// Gene - Dec, 31, 2026: Vercel serverless handler recording form inquiries and WhatsApp clicks into Supabase leads
/*
import {
  calculateExpectedCommission,
  resolveDefaultPartnerSlug,
  type CommissionType,
  type LeadChannel
} from '../src/services/partnerDispatchFormatter'
*/
// Gene - Dec, 31, 2026: keep runtime helpers local so unbundled Node ESM on Vercel does not fail resolving extensionless Vite imports
import type { CommissionType, LeadChannel } from '../src/services/partnerDispatchFormatter'

const SIQUIJOR_TOUR_KEYS = new Set([
  'gtp25',
  'gtp26',
  'siquijor-island-highlights-day-tour',
  'siquijor-waterfalls-coastal-escape'
])

const DUMAGUETE_TOUR_KEYS = new Set([
  'gtp23',
  'gtp24',
  'gtp27',
  'gtp28',
  'gtp29',
  'gtp33',
  'gtp35',
  'negros-dumaguete-tour',
  'negros-sipalay-tour',
  'apo-island-turtle-snorkeling-day-tour',
  'manjuyod-sandbar-bais-dolphin-watching-tour',
  'valencia-highlands-pulangbato-falls-tour',
  '2d1n-dumaguete-apo-island-siquijor-combo',
  '3d2n-dumaguete-siquijor-manjuyod-tour'
])

function calculateExpectedCommission(input: {
  commissionType: CommissionType
  commissionValue: number
  bookingTotalPhp?: number | null
  guests: number
}): number {
  const rate = Number(input.commissionValue)
  if (!Number.isFinite(rate) || rate <= 0) return 0
  if (input.commissionType === 'flat_php') return Math.round(rate)
  if (input.commissionType === 'per_pax_php') {
    const pax = Math.max(1, Math.floor(Number(input.guests) || 1))
    return Math.round(rate * pax)
  }
  const total = Number(input.bookingTotalPhp) || 0
  if (total <= 0) return 0
  return Math.round((total * rate) / 100)
}

function resolveDefaultPartnerSlug(input: {
  tourCode?: string | null
  tourSlug?: string | null
  islands?: string[] | null
}): string {
  const codeKey = (input.tourCode || '').trim().toLowerCase()
  const slugKey = (input.tourSlug || '').trim().toLowerCase()

  if ((codeKey && SIQUIJOR_TOUR_KEYS.has(codeKey)) || (slugKey && SIQUIJOR_TOUR_KEYS.has(slugKey))) {
    return 'siquijor-ground-partner'
  }
  if ((codeKey && DUMAGUETE_TOUR_KEYS.has(codeKey)) || (slugKey && DUMAGUETE_TOUR_KEYS.has(slugKey))) {
    return 'dumaguete-ground-partner'
  }

  const normalizedIslands = (input.islands || []).map(i => String(i).toLowerCase())
  if (normalizedIslands.length === 1 && normalizedIslands[0] === 'siquijor') {
    return 'siquijor-ground-partner'
  }
  if (
    normalizedIslands.length >= 1 &&
    normalizedIslands.every(i => i === 'negros' || i === 'dumaguete')
  ) {
    return 'dumaguete-ground-partner'
  }

  return 'cebu-bohol-adventure'
}

export interface LeadSubmissionInput {
  referenceCode?: string
  channel?: LeadChannel
  tourCode?: string
  tourSlug?: string
  tourTitle?: string
  variantLabel?: string
  islands?: string[]
  customerName?: string
  customerEmail?: string
  customerPhone?: string
  travelDate?: string
  guests?: number
  pickupLocation?: string
  estimatedTotalPhp?: number | null
  customerNotes?: string
  sourcePath?: string
  extraFields?: Record<string, unknown>
  _honey?: string
}

export interface LeadRuntimeOptions {
  supabaseUrl?: string
  serviceRoleKey?: string
  resendApiKey?: string
  alertEmailTo?: string
  defaultCommissionType?: CommissionType
  defaultCommissionValue?: number
  fetchImpl?: typeof fetch
}

export interface ProcessedLeadResponse {
  statusCode: number
  body: Record<string, unknown>
}

const VALID_CHANNELS = new Set<LeadChannel>([
  'email_form',
  'whatsapp_click',
  'trip_studio',
  'contact_form'
])

export async function processLeadSubmission(
  raw: LeadSubmissionInput | null | undefined,
  runtime?: LeadRuntimeOptions
): Promise<ProcessedLeadResponse> {
  if (!raw || typeof raw !== 'object') {
    return { statusCode: 400, body: { ok: false, error: 'Missing JSON request payload.' } }
  }

  // Silently drop automated bot submissions that populate the hidden honeypot
  if (typeof raw._honey === 'string' && raw._honey.trim().length > 0) {
    return { statusCode: 200, body: { ok: true, ignored: true } }
  }

  const referenceCode = String(raw.referenceCode || '').trim().toUpperCase()
  if (!/^GENE-[A-Z0-9-]{4,20}$/.test(referenceCode)) {
    return {
      statusCode: 400,
      body: { ok: false, error: 'Valid GENE-xxxxxx referenceCode is required.' }
    }
  }

  const channel: LeadChannel = VALID_CHANNELS.has(raw.channel as LeadChannel)
    ? (raw.channel as LeadChannel)
    : 'email_form'

  const guests = Math.max(1, Math.min(200, Math.floor(Number(raw.guests) || 2)))
  const customerName = String(raw.customerName || (channel === 'whatsapp_click' ? 'WhatsApp Inquirer' : '')).trim()
  const customerPhone = String(raw.customerPhone || '').trim()

  if (channel !== 'whatsapp_click' && (!customerName || customerPhone.length < 5)) {
    return {
      statusCode: 400,
      body: { ok: false, error: 'Customer name and phone number are required.' }
    }
  }

  const assignedPartnerSlug = resolveDefaultPartnerSlug({
    tourCode: raw.tourCode,
    tourSlug: raw.tourSlug,
    islands: raw.islands
  })

  const estimatedTotalPhp =
    typeof raw.estimatedTotalPhp === 'number' && Number.isFinite(raw.estimatedTotalPhp) && raw.estimatedTotalPhp > 0
      ? Math.round(raw.estimatedTotalPhp)
      : null

  const commissionType: CommissionType = runtime?.defaultCommissionType || 'percent'
  const commissionValue = Number(runtime?.defaultCommissionValue ?? 10)
  const expectedCommissionPhp = calculateExpectedCommission({
    commissionType,
    commissionValue,
    bookingTotalPhp: estimatedTotalPhp,
    guests
  })

  const supabaseUrl = (runtime?.supabaseUrl ?? process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL ?? '')
    .trim()
    .replace(/\/+$/, '')
  const serviceRoleKey = (runtime?.serviceRoleKey ?? process.env.SUPABASE_SERVICE_ROLE_KEY ?? '').trim()
  const fetchFn = runtime?.fetchImpl ?? (typeof fetch !== 'undefined' ? fetch : undefined)

  let storedInSupabase = false

  if (supabaseUrl && serviceRoleKey && fetchFn) {
    const row = {
      reference_code: referenceCode,
      channel,
      tour_code: raw.tourCode?.trim() || null,
      tour_slug: raw.tourSlug?.trim() || null,
      tour_title: String(raw.tourTitle || 'Private Tour Inquiry').trim(),
      variant_label: raw.variantLabel?.trim() || null,
      islands: Array.isArray(raw.islands) ? raw.islands.map(s => String(s).toLowerCase()) : [],
      customer_name: customerName || 'WhatsApp Inquirer',
      customer_email: raw.customerEmail?.trim() || null,
      customer_phone: customerPhone,
      travel_date: raw.travelDate?.trim() || null,
      guests,
      pickup_location: raw.pickupLocation?.trim() || null,
      estimated_total_php: estimatedTotalPhp,
      assigned_partner_slug: assignedPartnerSlug,
      commission_type: commissionType,
      commission_value: commissionValue,
      expected_commission_php: expectedCommissionPhp,
      customer_notes: raw.customerNotes?.trim() || null,
      source_path: raw.sourcePath?.trim() || null,
      extra_fields: raw.extraFields && typeof raw.extraFields === 'object' ? raw.extraFields : {}
    }

    const dbRes = await fetchFn(`${supabaseUrl}/rest/v1/leads?on_conflict=reference_code`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        Prefer: 'resolution=merge-duplicates,return=representation'
      },
      body: JSON.stringify(row)
    })

    if (!dbRes.ok) {
      return {
        statusCode: 502,
        body: { ok: false, error: 'Could not persist lead to Supabase.' }
      }
    }
    storedInSupabase = true
  }

  // Optional instant server-side email alert via Resend when configured
  const resendApiKey = (runtime?.resendApiKey ?? process.env.RESEND_API_KEY ?? '').trim()
  const alertEmailTo = (
    runtime?.alertEmailTo ??
    process.env.ADMIN_ALERT_EMAIL_TO ??
    process.env.VITE_INQUIRY_EMAIL_TO ??
    ''
  ).trim()

  if (resendApiKey && alertEmailTo && fetchFn) {
    const alertSubject = `[New Lead ${referenceCode}] ${raw.tourCode ? `${raw.tourCode} - ` : ''}${raw.tourTitle || 'Tour Inquiry'} (${channel})`
    const alertLines = [
      `New lead recorded on Genexis Travel`,
      `Reference: ${referenceCode}`,
      `Channel: ${channel}`,
      `Assigned Partner Slot: ${assignedPartnerSlug}`,
      `Tour: ${raw.tourTitle || 'General Inquiry'}`,
      `Guest: ${customerName || 'WhatsApp Inquirer'} (${customerPhone || 'no phone entered'})`,
      `Email: ${raw.customerEmail || 'Not provided'}`,
      `Travel Date: ${raw.travelDate || 'Flexible'} | Guests: ${guests}`,
      ...(estimatedTotalPhp ? [`Estimated Package Total: PHP ${estimatedTotalPhp.toLocaleString('en-US')}`] : []),
      ...(raw.customerNotes ? [`Notes: ${raw.customerNotes}`] : []),
      ``,
      `Open https://genexistravel.com/admin to review and send the 1-click Partner Booking Sheet.`
    ]

    try {
      await fetchFn('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendApiKey}`
        },
        body: JSON.stringify({
          from: 'Genexis Travel Leads <leads@genexistravel.com>',
          to: alertEmailTo.split(',').map(s => s.trim()).filter(Boolean),
          subject: alertSubject,
          text: alertLines.join('\n')
        })
      })
    } catch {
      // Keep lead capture succeeding even if optional email alert fails
    }
  }

  return {
    statusCode: 200,
    body: {
      ok: true,
      referenceCode,
      assignedPartnerSlug,
      expectedCommissionPhp,
      storedInSupabase
    }
  }
}

// Vercel Node Serverless Function entrypoint
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' })
    return
  }

  let payload: LeadSubmissionInput | null = null
  if (typeof req.body === 'string') {
    try {
      payload = JSON.parse(req.body)
    } catch {
      payload = null
    }
  } else {
    payload = req.body
  }

  const outcome = await processLeadSubmission(payload)
  res.status(outcome.statusCode).json(outcome.body)
}
