// Gene - Dec, 25, 2026: multi-currency reference formatter keeping PHP as the authoritative booking currency
import { ref, computed } from 'vue'

// Gene - Dec, 30, 2026: add Chinese Yuan (CNY) alongside Japanese Yen (JPY) for East Asian visitors
// export type CurrencyCode = 'PHP' | 'USD' | 'EUR' | 'AUD' | 'SGD' | 'JPY' | 'KRW'
export type CurrencyCode = 'PHP' | 'USD' | 'EUR' | 'AUD' | 'SGD' | 'JPY' | 'CNY' | 'KRW'

export interface CurrencyOption {
  code: CurrencyCode
  symbol: string
  label: string
  /** Approximate units of this currency per 1 PHP for planning estimates */
  rateFromPhp: number
  decimals: number
}

export const CURRENCY_OPTIONS: CurrencyOption[] = [
  { code: 'PHP', symbol: '₱', label: 'Philippine Peso', rateFromPhp: 1, decimals: 0 },
  { code: 'USD', symbol: '$', label: 'US Dollar', rateFromPhp: 0.0175, decimals: 0 },
  { code: 'EUR', symbol: '€', label: 'Euro', rateFromPhp: 0.0165, decimals: 0 },
  { code: 'AUD', symbol: 'A$', label: 'Australian Dollar', rateFromPhp: 0.027, decimals: 0 },
  { code: 'SGD', symbol: 'S$', label: 'Singapore Dollar', rateFromPhp: 0.0235, decimals: 0 },
  { code: 'JPY', symbol: '¥', label: 'Japanese Yen', rateFromPhp: 2.7, decimals: 0 },
  { code: 'CNY', symbol: 'CN¥', label: 'Chinese Yuan (RMB)', rateFromPhp: 0.105, decimals: 0 },
  { code: 'KRW', symbol: '₩', label: 'South Korean Won', rateFromPhp: 24.5, decimals: 0 }
]

export const CURRENCY_REFERENCE_NOTE =
  'Approximate display conversion only. All official quotes and deposits are confirmed in Philippine Pesos (PHP).'

const STORAGE_KEY = 'genexistravel_currency_v1'
const validCodes = new Set<CurrencyCode>(CURRENCY_OPTIONS.map(c => c.code))

function loadSavedCurrency(): CurrencyCode {
  if (typeof window === 'undefined') return 'PHP'
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw && validCodes.has(raw as CurrencyCode)) {
      return raw as CurrencyCode
    }
  } catch {
    // Ignore storage errors in private browsing mode
  }
  return 'PHP'
}

const activeCurrency = ref<CurrencyCode>(loadSavedCurrency())

const currencyMeta = computed<CurrencyOption>(() => {
  return CURRENCY_OPTIONS.find(c => c.code === activeCurrency.value) || CURRENCY_OPTIONS[0]
})

const isForeignCurrency = computed(() => activeCurrency.value !== 'PHP')

export function convertPhpAmount(phpAmount: number, code: CurrencyCode = activeCurrency.value): number {
  if (!Number.isFinite(phpAmount) || phpAmount <= 0) return 0
  const meta = CURRENCY_OPTIONS.find(c => c.code === code) || CURRENCY_OPTIONS[0]
  if (meta.code === 'PHP') return Math.round(phpAmount)
  const raw = phpAmount * meta.rateFromPhp
  if (meta.code === 'KRW') {
    return Math.round(raw / 100) * 100
  }
  if (meta.code === 'JPY') {
    return Math.round(raw / 10) * 10
  }
  return Math.max(1, Math.round(raw))
}

export function formatPhpOnly(phpAmount: number): string {
  if (!Number.isFinite(phpAmount) || phpAmount <= 0) return '₱0'
  return `₱${Math.round(phpAmount).toLocaleString('en-US')}`
}

export function formatMoney(
  phpAmount: number,
  options?: { code?: CurrencyCode; includeApproxPrefix?: boolean }
): string {
  if (!Number.isFinite(phpAmount) || phpAmount <= 0) return formatPhpOnly(0)
  const code = options?.code ?? activeCurrency.value
  const meta = CURRENCY_OPTIONS.find(c => c.code === code) || CURRENCY_OPTIONS[0]
  if (meta.code === 'PHP') {
    return formatPhpOnly(phpAmount)
  }
  const converted = convertPhpAmount(phpAmount, meta.code)
  const prefix = options?.includeApproxPrefix === false ? '' : '~'
  return `${prefix}${meta.symbol}${converted.toLocaleString('en-US')}`
}

export function useCurrency() {
  function setCurrency(code: CurrencyCode) {
    if (!validCodes.has(code)) return
    activeCurrency.value = code
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, code)
      } catch {
        // Ignore storage quota errors
      }
    }
  }

  return {
    activeCurrency,
    currencyMeta,
    isForeignCurrency,
    currencies: CURRENCY_OPTIONS,
    referenceNote: CURRENCY_REFERENCE_NOTE,
    setCurrency,
    convertPhpAmount,
    formatMoney,
    formatPhpOnly
  }
}
