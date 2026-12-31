<template>
  <!-- Gene - Oct 1, 2026: Tour card component featuring responsive image zoom, status badge, duration/pickup info, highlights list, pricing, and booking CTA. -->
  <!-- Gene - Dec, 25, 2026: refine card border, hover shadow, and transparent group-rate caption -->
  <div
    class="group bg-white rounded-3xl border border-sand-200/90 shadow-sm hover:shadow-2xl hover:shadow-ocean-950/10 hover:border-ocean-300/80 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden h-full"
  >
    <!-- Card Image Container with Hover Zoom -->
    <!-- Gene - Dec, 24, 2026: make tour card image clickable and add heart wishlist button -->
    <!-- <div class="relative overflow-hidden aspect-[16/10] bg-slate-100"> -->
    <div class="relative">
    <RouterLink
      :to="`/tours/${tour.slug}`"
      class="block relative overflow-hidden aspect-[16/10] bg-ocean-950/10"
      :aria-label="`View details for ${tour.title}`"
    >
      <SmartImage
        :src="tour.images.hero"
        :alt="tour.title"
        loading="lazy"
        decoding="async"
        img-class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        @error="handleImageError"
      />

      <!-- Gradient Overlay for readability -->
      <div class="absolute inset-0 bg-gradient-to-t from-ocean-950/65 via-transparent to-ocean-950/20 opacity-85 group-hover:opacity-75 transition-opacity"></div>

      <!-- Top Badges Overlay (leaves top-right open for Save Heart button) -->
      <div class="absolute top-3 left-3 right-14 flex items-center flex-wrap gap-1.5 z-10 pointer-events-none">
        <span
          v-if="tour.code"
          class="px-2 py-1 text-[10px] font-black uppercase tracking-wider rounded-lg bg-ocean-950/85 text-white backdrop-blur-md shadow-sm"
        >
          {{ tour.code }}
        </span>
        <span
          class="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-lg backdrop-blur-md shadow-sm border"
          :class="categoryBadgeClasses"
        >
          {{ formattedCategory }}
        </span>
        <span
          v-if="tour.badge"
          class="px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-sm text-white"
          :class="highlightBadgeClasses"
        >
          {{ tour.badge }}
        </span>
      </div>

      <!-- Bottom overlay info: Quick Duration & Pickup -->
      <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-medium z-10">
        <span class="flex items-center gap-1.5 bg-ocean-950/60 backdrop-blur-md px-2.5 py-1 rounded-md">
          <Clock class="w-3.5 h-3.5 text-ocean-300" />
          <span>{{ tour.duration }}</span>
        </span>

        <span class="flex items-center gap-1 bg-ocean-950/60 backdrop-blur-md px-2 py-1 rounded-md max-w-[55%] truncate" :title="tour.pickupLocation">
          <MapPin class="w-3 h-3 text-coral-300 shrink-0" />
          <span class="truncate">{{ shortPickup }}</span>
        </span>
      </div>
    </RouterLink>

    <!-- Gene - Dec, 25, 2026: quick overlay actions for Save, Compare, and Add to Trip Studio -->
    <!--
    <button
      type="button"
      class="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white backdrop-blur-md shadow-md flex items-center justify-center transition-all hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400"
      :aria-pressed="isSaved"
      :aria-label="isSaved ? `Remove ${tour.title} from saved trips` : `Save ${tour.title} to wishlist`"
      @click.prevent.stop="toggleFavorite(tour.id)"
    >
      <Heart class="w-4 h-4 transition-colors" :class="isSaved ? 'fill-coral-500 text-coral-500' : 'text-ocean-900'" />
    </button>
    -->
    <div class="absolute top-3 right-3 z-20 flex flex-col gap-1.5">
      <button
        type="button"
        class="w-9 h-9 rounded-full bg-white/90 hover:bg-white backdrop-blur-md shadow-md flex items-center justify-center transition-all hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400"
        :aria-pressed="isSaved"
        :aria-label="isSaved ? `Remove ${tour.title} from saved trips` : `Save ${tour.title} to wishlist`"
        :title="isSaved ? 'Remove from Saved Trips' : 'Save Trip'"
        @click.prevent.stop="toggleFavorite(tour.id)"
      >
        <Heart class="w-4 h-4 transition-colors" :class="isSaved ? 'fill-coral-500 text-coral-500' : 'text-ocean-900'" />
      </button>

      <button
        type="button"
        class="w-9 h-9 rounded-full backdrop-blur-md shadow-md flex items-center justify-center transition-all hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-400"
        :class="isInCompare
          ? 'bg-ocean-600 text-white'
          : 'bg-white/90 hover:bg-white text-ocean-900'"
        :aria-pressed="isInCompare"
        :aria-label="isInCompare ? `Remove ${tour.title} from compare` : `Compare ${tour.title}`"
        :title="isInCompare ? 'Remove from Compare' : 'Compare Package'"
        @click.prevent.stop="toggleCompare(tour.id)"
      >
        <Scale class="w-4 h-4" />
      </button>

      <button
        type="button"
        class="w-9 h-9 rounded-full backdrop-blur-md shadow-md flex items-center justify-center transition-all hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-jungle-400"
        :class="isPlanned
          ? 'bg-jungle-600 text-white'
          : 'bg-white/90 hover:bg-white text-ocean-900'"
        :aria-pressed="isPlanned"
        :aria-label="isPlanned ? `${tour.title} is in your Trip Studio` : `Add ${tour.title} to Trip Studio`"
        :title="isPlanned ? 'Added to Trip Studio' : 'Add to Trip Studio'"
        @click.prevent.stop="addTourToPlan(tour)"
      >
        <Check v-if="isPlanned" class="w-4 h-4" />
        <CalendarPlus v-else class="w-4 h-4" />
      </button>
    </div>
    </div>

    <!-- Card Content Body -->
    <div class="p-5 flex-1 flex flex-col">
      <!-- Tour Title -->
      <h3 class="font-display text-lg font-bold text-ocean-950 group-hover:text-ocean-600 transition-colors line-clamp-2 min-h-[3.5rem] leading-snug">
        <RouterLink :to="`/tours/${tour.slug}`">
          {{ tour.title }}
        </RouterLink>
      </h3>

      <!-- Tagline -->
      <p class="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
        {{ tour.tagline }}
      </p>

      <!-- Highlights List (up to 3 bullets) -->
      <div class="mt-4 pt-3 border-t border-slate-100 flex-1">
        <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Tour Highlights</p>
        <ul class="space-y-1.5">
          <li
            v-for="(highlight, idx) in tour.highlights.slice(0, 3)"
            :key="idx"
            class="flex items-start gap-2 text-xs text-slate-700"
          >
            <CheckCircle2 class="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
            <span class="line-clamp-1 leading-snug">{{ highlight }}</span>
          </li>
        </ul>
      </div>

      <!-- Price & CTA Action Section -->
      <div class="mt-5 pt-4 border-t border-sand-100 flex items-center justify-between gap-3">
        <!-- Gene - Dec, 25, 2026: support live group-size tier calculation and active currency display -->
        <!--
        <div v-if="isQuoteOnly" class="flex flex-col">
          <span class="text-base font-extrabold text-ocean-950 tracking-tight leading-tight">Custom Quote</span>
          <span class="text-[11px] text-slate-500 font-medium leading-tight">Private island rate</span>
        </div>
        <div v-else class="flex flex-col">
          <span class="text-[10px] text-slate-500 font-semibold uppercase tracking-wide leading-none">From</span>
          <div class="flex items-baseline gap-1 mt-0.5">
            <span class="text-xl font-extrabold text-ocean-950 tracking-tight tabular-nums">₱{{ tour.priceFrom.toLocaleString() }}</span>
            <span class="text-xs text-slate-500 font-medium">/ pax</span>
          </div>
          <span class="text-[10px] text-ocean-700/90 font-semibold leading-tight mt-0.5">
            {{ rateInfo.paxLabel }}<template v-if="rateInfo.variantCount > 1"> · {{ rateInfo.variantCount }} options</template>
          </span>
        </div>
        -->
        <div v-if="isQuoteOnly" class="flex flex-col">
          <span class="text-base font-extrabold text-ocean-950 tracking-tight leading-tight">Custom Quote</span>
          <span class="text-[11px] text-slate-500 font-medium leading-tight">Private island rate</span>
        </div>
        <div v-else-if="liveGroupPricing && liveGroupPricing.isAboveMaxTier" class="flex flex-col">
          <span class="text-sm font-extrabold text-amber-800 tracking-tight leading-tight">Custom Group Quote</span>
          <span class="text-[10px] text-slate-500 font-medium leading-tight">
            {{ activeGroupSize }} pax (above {{ liveGroupPricing.maxTierPax }}-pax tier)
          </span>
        </div>
        <div v-else-if="liveGroupPricing && liveGroupPricing.pricePerPax !== null && liveGroupPricing.estimatedTotal !== null" class="flex flex-col">
          <span class="text-[10px] text-jungle-700 font-bold uppercase tracking-wide leading-none">
            For {{ activeGroupSize }} {{ activeGroupSize === 1 ? 'Guest' : 'Guests' }}
          </span>
          <div class="flex items-baseline gap-1 mt-0.5">
            <span class="text-xl font-extrabold text-ocean-950 tracking-tight tabular-nums">{{ formatMoney(liveGroupPricing.pricePerPax) }}</span>
            <span class="text-xs text-slate-500 font-medium">/ pax</span>
          </div>
          <span class="text-[10px] text-ocean-700 font-semibold leading-tight mt-0.5 tabular-nums">
            Est. {{ formatMoney(liveGroupPricing.estimatedTotal) }} total
          </span>
        </div>
        <div v-else class="flex flex-col">
          <!-- Gene - Dec, 31, 2026: distinguish estimated partner starting rates from locked package rates -->
          <!-- <span class="text-[10px] text-slate-500 font-semibold uppercase tracking-wide leading-none">From</span> -->
          <span class="text-[10px] text-slate-500 font-semibold uppercase tracking-wide leading-none">
            {{ tour.isEstimatedRate ? 'Est. from' : 'From' }}
          </span>
          <div class="flex items-baseline gap-1 mt-0.5">
            <span class="text-xl font-extrabold text-ocean-950 tracking-tight tabular-nums">{{ formatMoney(tour.priceFrom) }}</span>
            <span class="text-xs text-slate-500 font-medium">/ pax</span>
          </div>
          <span class="text-[10px] text-ocean-700/90 font-semibold leading-tight mt-0.5">
            <template v-if="isForeignCurrency">{{ formatPhpOnly(tour.priceFrom) }} PHP · </template>{{ rateInfo.paxLabel }}<template v-if="rateInfo.variantCount > 1"> · {{ rateInfo.variantCount }} options</template>
          </span>
        </div>

        <!-- Action Buttons -->
        <div class="flex items-center gap-2 shrink-0">
          <!-- View Itinerary Link -->
          <RouterLink
            :to="`/tours/${tour.slug}`"
            class="px-3 py-2 rounded-xl text-xs font-semibold text-ocean-900 bg-sand-100 hover:bg-sand-200/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-400"
          >
            Details
          </RouterLink>

          <button
            type="button"
            class="px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 shadow-sm sunset-btn-glow transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400 active:scale-95"
            @click="openBookingModal(tour, activeGroupSize ?? undefined)"
          >
            {{ isQuoteOnly ? 'Get Quote' : 'Book Now' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Gene - Oct 1, 2026: TourCard component implementation with fallback image handling and booking integration.
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
// Gene - Dec, 25, 2026: wire currency formatter, live group size pricing, compare toggle, and Trip Studio quick-add
// import { Clock, MapPin, CheckCircle2, Heart } from 'lucide-vue-next'
// import { useBookingModal, getStartingRateInfo } from '../../composables/useBookingModal'
import { Clock, MapPin, CheckCircle2, Heart, Scale, CalendarPlus, Check } from 'lucide-vue-next'
import type { TourPackage } from '../../data/tours'
import { useBookingModal, getStartingRateInfo, resolveTourPricing } from '../../composables/useBookingModal'
// Gene - Dec, 24, 2026: wire heart button to Saved Trips wishlist
import { useFavorites } from '../../composables/useFavorites'
import { useTours } from '../../composables/useTours'
import { useCurrency } from '../../composables/useCurrency'
import { useCompare } from '../../composables/useCompare'
import { useTripPlanner } from '../../composables/useTripPlanner'
import SmartImage from '../common/SmartImage.vue'

interface Props {
  tour: TourPackage
}

const props = defineProps<Props>()

const { openBookingModal } = useBookingModal()
const { isFavorite, toggleFavorite } = useFavorites()
const { activeGroupSize } = useTours()
const { formatMoney, formatPhpOnly, isForeignCurrency } = useCurrency()
const { isComparing, toggleCompare } = useCompare()
const { addTourToPlan, isTourInPlan } = useTripPlanner()

const isSaved = computed(() => isFavorite(props.tour.id))
const isInCompare = computed(() => isComparing(props.tour.id))
const isPlanned = computed(() => isTourInPlan(props.tour.id))
const liveGroupPricing = computed(() =>
  activeGroupSize.value ? resolveTourPricing(props.tour, activeGroupSize.value) : null
)
// Gene - Dec, 25, 2026: compute group-size label and variant count for transparent card pricing
const rateInfo = computed(() => getStartingRateInfo(props.tour))

const FALLBACK_IMAGE = '/images/hero/cebu-hero.jpg'

function handleImageError(event: Event) {
  const target = event.target as HTMLImageElement
  if (target && target.src !== FALLBACK_IMAGE) {
    target.src = FALLBACK_IMAGE
  }
}

// Gene - Dec, 24, 2026: support negros, siquijor, multi-day combo labels and quote-only pricing
const isQuoteOnly = computed(() => Boolean(props.tour.quoteOnly) || props.tour.priceFrom <= 0)

/*
const formattedCategory = computed(() => {
  switch (props.tour.category) {
    case 'cebu':
      return 'Cebu Tour'
    case 'bohol':
      return 'Bohol Tour'
    case 'combo':
      return 'Cebu & Bohol'
    case 'island-hopping':
      return 'Island Hopping'
    default:
      return props.tour.category
  }
})

const categoryBadgeClasses = computed(() => {
  switch (props.tour.category) {
    case 'cebu':
      return 'bg-ocean-600/90 text-white border-ocean-400/30'
    case 'bohol':
      return 'bg-emerald-600/90 text-white border-emerald-400/30'
    case 'combo':
      return 'bg-purple-600/90 text-white border-purple-400/30'
    case 'island-hopping':
      return 'bg-cyan-600/90 text-white border-cyan-400/30'
    default:
      return 'bg-slate-700/90 text-white border-slate-500/30'
  }
})
*/
const formattedCategory = computed(() => {
  switch (props.tour.category) {
    case 'cebu':
      return 'Cebu Tour'
    case 'bohol':
      return 'Bohol Tour'
    case 'negros':
      return 'Negros Tour'
    case 'siquijor':
      return 'Siquijor Tour'
    case 'combo':
      return 'Multi-Day Combo'
    case 'island-hopping':
      return 'Island Hopping'
    default:
      return props.tour.category
  }
})

const categoryBadgeClasses = computed(() => {
  switch (props.tour.category) {
    case 'cebu':
      return 'bg-ocean-600/90 text-white border-ocean-400/30'
    case 'bohol':
      return 'bg-emerald-600/90 text-white border-emerald-400/30'
    case 'negros':
      return 'bg-amber-600/90 text-white border-amber-400/30'
    case 'siquijor':
      return 'bg-teal-600/90 text-white border-teal-400/30'
    case 'combo':
      return 'bg-purple-600/90 text-white border-purple-400/30'
    case 'island-hopping':
      return 'bg-cyan-600/90 text-white border-cyan-400/30'
    default:
      return 'bg-slate-700/90 text-white border-slate-500/30'
  }
})

const highlightBadgeClasses = computed(() => {
  switch (props.tour.badge) {
    case 'Best Seller':
      return 'bg-amber-500'
    case 'Adventure':
      return 'bg-emerald-600'
    case 'Popular':
      return 'bg-coral-500'
    case 'Relaxing':
      return 'bg-teal-500'
    default:
      return 'bg-ocean-600'
  }
})

const shortPickup = computed(() => {
  const loc = props.tour.pickupLocation
  if (loc.includes(',')) {
    return loc.split(',')[0].trim()
  }
  return loc
})
</script>
