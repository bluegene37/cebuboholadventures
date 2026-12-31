// Gene - Dec, 31, 2026: client composable sending form inquiries and WhatsApp clicks to /api/leads + local preview buffer
import {
  calculateExpectedCommission,
  resolveDefaultPartnerSlug,
  type LeadChannel,
  type LeadRecord
} from '../services/partnerDispatchFormatter'

export const LOCAL_LEADS_STORAGE_KEY = 'genexistravel_local_leads_v1'

export interface CaptureLeadPayload {
  referenceCode: string
  channel: LeadChannel
  tourCode?: string
  tourSlug?: string
  tourTitle: string
  variantLabel?: string
  islands?: string[]
  customerName?: string
  customerEmail?: string
  customerPhone?: string
  travelDate?: string
  guests: number
  pickupLocation?: string
  estimatedTotalPhp?: number | null
  customerNotes?: string
  sourcePath?: string
  extraFields?: Record<string, unknown>
}

export interface CaptureLeadResult {
  ok: boolean
  storedInSupabase: boolean
}

function appendLocalPreviewLead(payload: CaptureLeadPayload) {
  if (typeof window === 'undefined') return
  try {
    const raw = window.localStorage.getItem(LOCAL_LEADS_STORAGE_KEY)
    const existing: LeadRecord[] = raw ? JSON.parse(raw) : []
    const assignedPartnerSlug = resolveDefaultPartnerSlug({
      tourCode: payload.tourCode,
      tourSlug: payload.tourSlug,
      islands: payload.islands
    })
    const expectedCommissionPhp = calculateExpectedCommission({
      commissionType: 'percent',
      commissionValue: 10,
      bookingTotalPhp: payload.estimatedTotalPhp ?? null,
      guests: payload.guests
    })
    const nextLead: LeadRecord = {
      id: `local-${payload.referenceCode}`,
      referenceCode: payload.referenceCode,
      channel: payload.channel,
      status: 'new',
      tourCode: payload.tourCode,
      tourSlug: payload.tourSlug,
      tourTitle: payload.tourTitle,
      variantLabel: payload.variantLabel,
      islands: payload.islands || [],
      customerName: payload.customerName || 'WhatsApp Inquirer',
      customerEmail: payload.customerEmail,
      customerPhone: payload.customerPhone || '',
      travelDate: payload.travelDate,
      guests: payload.guests,
      pickupLocation: payload.pickupLocation,
      estimatedTotalPhp: payload.estimatedTotalPhp ?? null,
      finalPartnerTotalPhp: payload.estimatedTotalPhp ?? null,
      assignedPartnerSlug,
      commissionType: 'percent',
      commissionValue: 10,
      expectedCommissionPhp,
      customerNotes: payload.customerNotes,
      sourcePath: payload.sourcePath,
      extraFields: payload.extraFields,
      createdAt: new Date().toISOString()
    }
    const filtered = existing.filter(item => item.referenceCode !== payload.referenceCode)
    window.localStorage.setItem(
      LOCAL_LEADS_STORAGE_KEY,
      JSON.stringify([nextLead, ...filtered].slice(0, 100))
    )
  } catch {
    // Ignore private browsing quota errors
  }
}

export async function captureLeadToApi(
  payload: CaptureLeadPayload,
  fetchImpl?: typeof fetch
): Promise<CaptureLeadResult> {
  const sourcePath =
    payload.sourcePath || (typeof window !== 'undefined' ? window.location.pathname : '/')
  const enriched: CaptureLeadPayload = { ...payload, sourcePath }
  appendLocalPreviewLead(enriched)

  const fetchFn = fetchImpl ?? (typeof fetch !== 'undefined' ? fetch : undefined)
  if (!fetchFn) {
    return { ok: false, storedInSupabase: false }
  }

  try {
    const res = await fetchFn('/api/leads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      keepalive: payload.channel === 'whatsapp_click',
      body: JSON.stringify(enriched)
    })
    if (!res.ok) {
      return { ok: false, storedInSupabase: false }
    }
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; storedInSupabase?: boolean }
    return {
      ok: Boolean(data.ok),
      storedInSupabase: Boolean(data.storedInSupabase)
    }
  } catch {
    return { ok: false, storedInSupabase: false }
  }
}

export async function captureWhatsAppLead(
  input: Omit<CaptureLeadPayload, 'channel' | 'referenceCode'> & { referenceCode?: string },
  fetchImpl?: typeof fetch
): Promise<CaptureLeadResult> {
  const referenceCode =
    input.referenceCode || `GENE-${Math.floor(100000 + Math.random() * 900000)}`
  return captureLeadToApi(
    {
      ...input,
      referenceCode,
      channel: 'whatsapp_click'
    },
    fetchImpl
  )
}
