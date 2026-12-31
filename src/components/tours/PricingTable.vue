<!-- Gene - Dec, 24, 2026: upgraded PricingTable with optional variant toggle (for TP08 lunch) and full 1-15+ pax table -->
<!--
Previous PricingTable.vue replaced with variant support and clean clickable rate table for 1-15+ pax tiers.
-->
<!-- Gene - Dec, 25, 2026: switch above-max groups to custom quote, add quick guest chips, show variant min prices, and pass variantId to BookingModal -->
<template>
  <div class="bg-white rounded-3xl border border-ocean-100/90 shadow-lg shadow-ocean-950/5 p-6 sm:p-7 space-y-6">
    <!-- Header -->
    <div class="space-y-4 pb-5 border-b border-sand-200/80">
      <div>
        <!-- Gene - Dec, 31, 2026: label estimated benchmark rates clearly when tour.isEstimatedRate is set -->
        <!--
        <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ocean-700 bg-ocean-50 border border-ocean-100 px-3 py-1 rounded-full">
          {{ isQuoteOnly ? 'Custom Quote' : 'Transparent 2026 Rates' }}
        </span>
        -->
        <span
          class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border"
          :class="isEstimatedRate
            ? 'text-amber-800 bg-amber-50 border-amber-200'
            : 'text-ocean-700 bg-ocean-50 border-ocean-100'"
        >
          {{ isQuoteOnly ? 'Custom Quote' : (isEstimatedRate ? 'Estimated Partner Rates' : 'Transparent 2026 Rates') }}
        </span>
        <h3 class="font-display text-xl sm:text-2xl font-bold text-ocean-950 mt-2.5 tracking-tight">
          {{ isQuoteOnly ? 'Private Island Quote' : 'Pricing & Group Rates' }}
        </h3>
        <!--
        <p class="text-xs sm:text-sm text-slate-500 mt-1">
          {{
            isQuoteOnly
              ? `Tell us your group size for a custom private rate on ${tourTitle}.`
              : `Private charter rates for ${tourTitle}. The more guests in your group, the lower the rate per person.`
          }}
        </p>
        -->
        <p class="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
          {{
            isQuoteOnly
              ? `Tell us your group size for a custom private rate on ${tourTitle}.`
              : `Private charter rates for ${tourTitle}. Per-person rates generally drop as your group grows, adjusted for vehicle and room count.`
          }}
        </p>
      </div>

      <!-- Optional Variant Toggle with Starting Price Hints -->
      <div v-if="variants && variants.length > 1" class="space-y-2">
        <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Package Option</p>
        <div class="grid grid-cols-1 gap-2">
          <button
            v-for="variant in variants"
            :key="variant.id"
            type="button"
            class="px-3.5 py-2.5 rounded-2xl border text-left text-xs font-bold transition-all flex items-center justify-between gap-2.5"
            :class="selectedVariantId === variant.id
              ? 'border-ocean-600 bg-ocean-50/90 text-ocean-900 ring-1 ring-ocean-600 shadow-sm'
              : 'border-sand-200 bg-sand-50/70 text-slate-700 hover:bg-sand-100/80 hover:border-ocean-200'"
            @click="selectedVariantId = variant.id"
          >
            <span class="leading-snug">{{ variant.label }}</span>
            <div class="flex items-center gap-1.5 shrink-0">
              <span
                class="text-[10px] font-bold px-2 py-0.5 rounded-full tabular-nums"
                :class="selectedVariantId === variant.id
                  ? 'bg-ocean-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200'"
              >
                from {{ formatMoney(getVariantMinPrice(variant)) }}
              </span>
              <Check v-if="selectedVariantId === variant.id" class="w-4 h-4 text-ocean-600 shrink-0" />
            </div>
          </button>
        </div>
      </div>

      <!-- Guest Counter Widget + Quick Presets -->
      <div class="bg-sand-50/90 p-3.5 rounded-2xl border border-sand-200/90 space-y-3">
        <div class="flex items-center justify-between gap-4">
          <div class="flex flex-col">
            <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Number of Guests</span>
            <span class="text-sm font-bold text-ocean-950">{{ guestCount }} {{ guestCount === 1 ? 'Person' : 'Persons' }}</span>
          </div>
          <div class="flex items-center gap-1 bg-white border border-sand-200 rounded-xl p-1 shadow-sm">
            <button
              type="button"
              class="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:text-ocean-950 hover:bg-sand-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              :disabled="guestCount <= 1"
              aria-label="Decrease guest count"
              @click="decrementGuests"
            >
              <Minus class="w-4 h-4" />
            </button>
            <span class="w-9 text-center text-sm font-extrabold text-ocean-950 tabular-nums">
              {{ guestCount }}
            </span>
            <button
              type="button"
              class="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:text-ocean-950 hover:bg-sand-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              :disabled="guestCount >= 30"
              aria-label="Increase guest count"
              @click="incrementGuests"
            >
              <Plus class="w-4 h-4" />
            </button>
          </div>
        </div>

        <div v-if="!isQuoteOnly && quickGuestPresets.length > 0" class="flex items-center flex-wrap gap-1.5 pt-2 border-t border-sand-200/70">
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">Quick pick:</span>
          <button
            v-for="preset in quickGuestPresets"
            :key="preset"
            type="button"
            class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors tabular-nums"
            :class="guestCount === preset
              ? 'bg-ocean-600 text-white shadow-sm'
              : 'bg-white text-slate-600 border border-sand-200 hover:border-ocean-300 hover:text-ocean-700'"
            @click="guestCount = preset"
          >
            {{ preset }} pax
          </button>
          <button
            v-if="maxTierPax > 0"
            type="button"
            class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors tabular-nums"
            :class="isAboveMaxTier
              ? 'bg-amber-600 text-white shadow-sm'
              : 'bg-white text-slate-600 border border-sand-200 hover:border-amber-300 hover:text-amber-700'"
            @click="guestCount = maxTierPax + 1"
          >
            {{ maxTierPax + 1 }}+ group
          </button>
        </div>
      </div>
    </div>

    <!-- Active Calculation Summary Banner: Quote-Only / Large Group / Standard Tier -->
    <div
      v-if="isQuoteOnly"
      class="bg-gradient-to-br from-ocean-950 via-ocean-900 to-jungle-900 text-white rounded-2xl p-5 shadow-lg space-y-4"
    >
      <div class="space-y-2">
        <span class="px-2.5 py-0.5 rounded-md bg-teal-500/20 text-teal-200 text-xs font-bold border border-teal-400/30 inline-block">
          Custom Private Rate
        </span>
        <div class="pt-1">
          <span class="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Request a Quote
          </span>
        </div>
        <p class="text-xs text-ocean-100/85 leading-relaxed">
          Rates depend on your travel dates, pickup island or ferry transfer, and group size ({{ guestCount }} {{ guestCount === 1 ? 'guest' : 'guests' }}).
        </p>
      </div>

      <button
        type="button"
        class="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 active:scale-[0.99] text-white font-bold text-sm shadow-md sunset-btn-glow transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400"
        @click="handleBookTier"
      >
        <span>Request Quote for {{ guestCount }} {{ guestCount === 1 ? 'Guest' : 'Guests' }}</span>
        <ArrowRight class="w-4 h-4" />
      </button>

      <p v-if="rateNote" class="text-[11px] text-amber-200 bg-white/10 border border-white/15 rounded-xl p-2.5 leading-relaxed">
        {{ rateNote }}
      </p>
    </div>

    <!-- Gene - Dec, 25, 2026: stop multiplying max tier for oversized groups; show Custom Group Quote instead -->
    <div
      v-else-if="isAboveMaxTier"
      class="bg-gradient-to-br from-ocean-950 via-ocean-900 to-jungle-900 text-white rounded-2xl p-5 shadow-lg space-y-4"
    >
      <div class="space-y-2">
        <span class="px-2.5 py-0.5 rounded-md bg-amber-400/20 text-amber-200 text-xs font-bold border border-amber-300/35 inline-block">
          {{ guestCount }} Guests · Custom Group Quote
        </span>
        <div class="pt-1">
          <span class="text-2xl font-black tracking-tight text-white">
            Multi-Van / Coaster Rate
          </span>
        </div>
        <p class="text-xs text-ocean-100/90 leading-relaxed">
          Standard listed rates cover up to <strong>{{ maxTierPax }} guests</strong> in one private van. For <strong>{{ guestCount }} guests</strong>, we quote a two-van or mini-bus coaster package so your group gets an accurate rate.
        </p>
      </div>

      <button
        type="button"
        class="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 active:scale-[0.99] text-white font-bold text-sm shadow-md sunset-btn-glow transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400"
        @click="handleBookTier"
      >
        <span>Request Group Quote for {{ guestCount }} Guests</span>
        <ArrowRight class="w-4 h-4" />
      </button>
    </div>

    <div
      v-else-if="activeTier"
      class="bg-gradient-to-br from-ocean-950 via-ocean-900 to-jungle-900 text-white rounded-2xl p-5 shadow-lg space-y-4"
    >
      <div class="space-y-1.5">
        <div class="flex items-center flex-wrap gap-2">
          <span class="px-2.5 py-0.5 rounded-md bg-ocean-400/20 text-ocean-200 text-xs font-bold border border-ocean-300/30">
            {{ activeTier.pax }} tier
          </span>
          <span v-if="savingsPerPerson > 0" class="px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-200 text-xs font-bold border border-emerald-400/30">
            Save {{ formatMoney(savingsPerPerson) }}/pax
          </span>
        </div>

        <div class="pt-1 flex items-baseline flex-wrap gap-x-2 gap-y-0.5">
          <span class="text-3xl font-black tracking-tight text-white tabular-nums">
            {{ formatMoney(activeTier.pricePerPax * guestCount) }}
          </span>
          <span class="text-ocean-200/90 text-xs font-medium">estimated total</span>
        </div>

        <p class="text-xs text-ocean-100/90 tabular-nums">
          <strong>{{ formatMoney(activeTier.pricePerPax) }}</strong> per person for {{ guestCount }} {{ guestCount === 1 ? 'guest' : 'guests' }}.
        </p>
        <p v-if="isForeignCurrency" class="text-[11px] text-amber-200/95 tabular-nums">
          Authoritative PHP rate: {{ formatPhpOnly(activeTier.pricePerPax) }}/pax ({{ formatPhpOnly(activeTier.pricePerPax * guestCount) }} total).
        </p>
        <p class="text-[11px] text-ocean-200/75">
          Reference 2026 rate · Final quote confirmed in PHP before any deposit.
        </p>
        <p v-if="isBelowMinTier" class="text-[11px] text-amber-300">
          * Smallest listed tier is {{ activeTiers[0].pax }}. Ask us for a solo traveler quote if needed.
        </p>
      </div>

      <button
        type="button"
        class="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 active:scale-[0.99] text-white font-bold text-sm shadow-md sunset-btn-glow transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400"
        @click="handleBookTier"
      >
        <span>Book for {{ guestCount }} {{ guestCount === 1 ? 'Guest' : 'Guests' }}</span>
        <ArrowRight class="w-4 h-4" />
      </button>
    </div>

    <!-- Clickable Per-Pax Rate Breakdown Table -->
    <div v-if="!isQuoteOnly">
      <div class="flex items-center justify-between mb-2.5">
        <h4 class="text-sm font-bold text-ocean-950">Complete Per-Pax Rate Table</h4>
        <span class="text-[11px] text-slate-400">Tap a row to select</span>
      </div>
      <div class="overflow-x-auto rounded-2xl border border-sand-200 max-h-80 overflow-y-auto">
        <table class="w-full text-left text-xs">
          <thead class="bg-sand-50 text-slate-600 font-bold border-b border-sand-200 sticky top-0 z-10">
            <tr>
              <th scope="col" class="py-2.5 px-3">Group Size</th>
              <th scope="col" class="py-2.5 px-3">Per Head</th>
              <th scope="col" class="py-2.5 px-3 text-right">Est. Total</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-sand-100 bg-white">
            <tr
              v-for="(tier, idx) in activeTiers"
              :key="tier.pax"
              class="cursor-pointer transition-colors"
              :class="!isAboveMaxTier && selectedTierIndex === idx ? 'bg-ocean-50/90 font-bold text-ocean-950' : 'hover:bg-sand-50 text-slate-700'"
              @click="selectTier(idx)"
            >
              <td class="py-2.5 px-3 flex items-center gap-2">
                <span
                  class="w-2 h-2 rounded-full shrink-0"
                  :class="!isAboveMaxTier && selectedTierIndex === idx ? 'bg-ocean-600 ring-2 ring-ocean-200' : 'bg-slate-300'"
                ></span>
                <span>{{ tier.pax }}</span>
              </td>
              <td class="py-2.5 px-3 font-bold whitespace-nowrap tabular-nums">
                {{ formatMoney(tier.pricePerPax) }}
              </td>
              <td class="py-2.5 px-3 text-right tabular-nums whitespace-nowrap text-slate-500">
                {{ formatMoney(tier.pricePerPax * getMinPax(tier.pax)) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="rateNote" class="text-[11px] text-amber-900 bg-amber-50/80 border border-amber-200/80 rounded-xl p-3 mt-3 leading-relaxed">
        {{ rateNote }}
      </p>
      <p class="text-[11px] text-slate-500 mt-2.5 leading-relaxed">
        * For groups larger than {{ maxTierPax }} guests, select "{{ maxTierPax + 1 }}+ group" above or message us for a custom multi-van or coaster quotation. Rates are confirmed before deposit.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: support optional pricing variants and dynamic 1-15+ pax matching
import { ref, computed, watch } from 'vue'
import { Plus, Minus, Check, ArrowRight } from 'lucide-vue-next'
import type { PricingTier, PricingVariant, TourPackage } from '../../data/tours'
import { useBookingModal, parsePaxRange } from '../../composables/useBookingModal'
// Gene - Dec, 25, 2026: sync PricingTable display with global currency preference
import { useCurrency } from '../../composables/useCurrency'

interface Props {
  tiers: PricingTier[]
  variants?: PricingVariant[]
  rateNote?: string
  tourTitle: string
  tour?: TourPackage
  quoteOnly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tiers: () => [],
  variants: () => [],
  tourTitle: 'Tour Package',
  quoteOnly: false
})

const { openBookingModal } = useBookingModal()
const { formatMoney, formatPhpOnly, isForeignCurrency } = useCurrency()

const selectedVariantId = ref<string>(props.variants?.[0]?.id || '')
const guestCount = ref<number>(2)
const selectedTierIndex = ref<number>(0)

watch(
  () => props.variants,
  (list) => {
    if (list && list.length > 0 && !list.some(v => v.id === selectedVariantId.value)) {
      selectedVariantId.value = list[0].id
    }
  },
  { immediate: true }
)

const activeTiers = computed<PricingTier[]>(() => {
  if (props.variants && props.variants.length > 0) {
    const match = props.variants.find(v => v.id === selectedVariantId.value)
    return match ? match.tiers : props.variants[0].tiers
  }
  return props.tiers
})

// Gene - Dec, 24, 2026: treat tours without tiers as quote-only
const isQuoteOnly = computed(() => Boolean(props.quoteOnly) || activeTiers.value.length === 0)
// Gene - Dec, 31, 2026: surface benchmark partner rate badge when tour carries isEstimatedRate
const isEstimatedRate = computed(() => Boolean(props.tour?.isEstimatedRate))

// Gene - Dec, 25, 2026: compute max listed tier capacity and detect large groups that need a custom quote
const maxTierPax = computed(() => {
  if (!activeTiers.value || activeTiers.value.length === 0) return 0
  return Math.max(...activeTiers.value.map(t => parsePaxRange(t.pax).max))
})

const isAboveMaxTier = computed(() => {
  return !isQuoteOnly.value && maxTierPax.value > 0 && guestCount.value > maxTierPax.value
})

const quickGuestPresets = computed(() => {
  if (maxTierPax.value <= 0) return []
  return [2, 4, 6, 8, 12].filter(n => n <= maxTierPax.value)
})

function getVariantMinPrice(variant: PricingVariant): number {
  if (!variant.tiers || variant.tiers.length === 0) return 0
  return Math.min(...variant.tiers.map(t => t.pricePerPax))
}

/*
function parsePaxRange(paxStr: string): { min: number; max: number } {
  const digits = paxStr.match(/\d+/g)
  if (!digits || digits.length === 0) return { min: 2, max: 2 }
  const min = parseInt(digits[0], 10)
  const max = digits.length > 1 ? parseInt(digits[1], 10) : (paxStr.includes('+') ? 99 : min)
  return { min, max }
}
*/

function getMinPax(paxStr: string): number {
  return parsePaxRange(paxStr).min
}

function syncTierToGuestCount(count: number) {
  const list = activeTiers.value
  if (!list || list.length === 0) return

  const matchIdx = list.findIndex((tier) => {
    const { min, max } = parsePaxRange(tier.pax)
    return count >= min && count <= max
  })

  if (matchIdx !== -1) {
    selectedTierIndex.value = matchIdx
  } else if (count < getMinPax(list[0].pax)) {
    selectedTierIndex.value = 0
  } else {
    selectedTierIndex.value = list.length - 1
  }
}

watch([guestCount, activeTiers], ([count]) => {
  syncTierToGuestCount(count)
}, { immediate: true })

function selectTier(idx: number) {
  if (idx < 0 || idx >= activeTiers.value.length) return
  selectedTierIndex.value = idx
  guestCount.value = getMinPax(activeTiers.value[idx].pax)
}

function incrementGuests() {
  if (guestCount.value < 30) {
    guestCount.value++
  }
}

function decrementGuests() {
  if (guestCount.value > 1) {
    guestCount.value--
  }
}

const activeTier = computed<PricingTier | null>(() => {
  if (!activeTiers.value || activeTiers.value.length === 0) return null
  return activeTiers.value[selectedTierIndex.value] || activeTiers.value[0]
})

const isBelowMinTier = computed(() => {
  if (!activeTiers.value || activeTiers.value.length === 0) return false
  return guestCount.value < getMinPax(activeTiers.value[0].pax)
})

const savingsPerPerson = computed<number>(() => {
  if (!activeTiers.value || activeTiers.value.length < 2 || !activeTier.value) return 0
  const highestRate = activeTiers.value[0].pricePerPax
  return Math.max(0, highestRate - activeTier.value.pricePerPax)
})

/*
function handleBookTier() {
  const variant = props.variants?.find(v => v.id === selectedVariantId.value)
  const subject = variant ? `${props.tourTitle} (${variant.label})` : undefined
  openBookingModal(props.tour, guestCount.value, subject)
}
*/
// Gene - Dec, 25, 2026: pass selectedVariantId to BookingModal so chosen option and rate estimate stay intact
function handleBookTier() {
  const variant = props.variants?.find(v => v.id === selectedVariantId.value)
  const subject = variant ? variant.label : undefined
  openBookingModal(props.tour, guestCount.value, subject, variant?.id)
}
</script>
