<!-- Gene - Dec, 25, 2026: active Tour Route overlay banner on /maps showing ordered stops, price, and quick actions -->
<template>
  <div
    v-if="tour && routeSpec"
    class="rounded-3xl bg-gradient-to-r from-ocean-950 via-ocean-900 to-jungle-900 text-white p-4 sm:p-5 shadow-lg border border-ocean-700/60 space-y-3.5"
  >
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div class="space-y-1 min-w-0">
        <div class="flex items-center flex-wrap gap-2">
          <span class="px-2 py-0.5 rounded-md bg-coral-500 text-white text-[10px] font-black uppercase tracking-wider">
            Tour Route Mode
          </span>
          <span v-if="tour.code" class="px-2 py-0.5 rounded-md bg-white/15 text-ocean-100 text-[10px] font-black">
            {{ tour.code }}
          </span>
          <span class="text-xs text-ocean-200 font-semibold">{{ tour.duration }}</span>
          <span class="text-xs font-extrabold text-amber-300 tabular-nums">
            {{ tour.quoteOnly || tour.priceFrom <= 0 ? 'Custom Private Quote' : `From ${formatMoney(tour.priceFrom)}/pax` }}
          </span>
        </div>

        <h2 class="font-display text-lg sm:text-xl font-bold text-white leading-snug">
          {{ tour.title }}
        </h2>
        <p class="text-xs text-ocean-100/90 leading-relaxed">
          {{ routeSpec.routeNote }}
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 text-white text-xs font-bold shadow-sm transition-all"
          @click="$emit('book', tour)"
        >
          {{ tour.quoteOnly ? 'Request Quote' : 'Book This Tour' }}
        </button>

        <button
          type="button"
          class="px-3 py-2 rounded-xl text-xs font-bold border transition-colors inline-flex items-center gap-1.5"
          :class="isPlanned
            ? 'bg-jungle-600 text-white border-jungle-500'
            : 'bg-white/10 hover:bg-white/20 text-white border-white/20'"
          @click="$emit('add-to-plan', tour)"
        >
          <Check v-if="isPlanned" class="w-3.5 h-3.5" />
          <CalendarPlus v-else class="w-3.5 h-3.5" />
          <span>{{ isPlanned ? 'In Trip Studio' : 'Add to Plan' }}</span>
        </button>

        <RouterLink
          :to="`/tours/${tour.slug}`"
          class="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-colors"
        >
          Tour Details
        </RouterLink>

        <button
          type="button"
          class="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/20 transition-colors"
          aria-label="Clear tour route"
          title="Clear tour route"
          @click="$emit('clear')"
        >
          <X class="w-4 h-4" />
        </button>
      </div>
    </div>

    <!-- Numbered Stop Sequence -->
    <div v-if="stops.length > 0" class="pt-3 border-t border-white/15 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
      <span class="text-[10px] font-bold uppercase tracking-wider text-ocean-200 mr-1 shrink-0">Stops:</span>
      <template v-for="(stop, idx) in stops" :key="stop.id">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white whitespace-nowrap shrink-0 transition-colors"
          @click="$emit('focus-stop', stop)"
        >
          <span class="w-4 h-4 rounded-full bg-coral-500 text-white text-[10px] font-black flex items-center justify-center">
            {{ idx + 1 }}
          </span>
          <span>{{ stop.name }}</span>
        </button>
        <ArrowRight v-if="idx < stops.length - 1" class="w-3.5 h-3.5 text-ocean-300 shrink-0" />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight, CalendarPlus, Check, X } from 'lucide-vue-next'
import type { TourPackage } from '../../data/tours'
import type { MapSpot } from '../../data/mapSpots'
import type { TourRouteSpec } from '../../data/tourRoutes'
import { useCurrency } from '../../composables/useCurrency'
import { useTripPlanner } from '../../composables/useTripPlanner'

const props = defineProps<{
  tour: TourPackage | null
  routeSpec: TourRouteSpec | null
  stops: MapSpot[]
}>()

defineEmits<{
  (e: 'book', tour: TourPackage): void
  (e: 'add-to-plan', tour: TourPackage): void
  (e: 'focus-stop', spot: MapSpot): void
  (e: 'clear'): void
}>()

const { formatMoney } = useCurrency()
const { isTourInPlan } = useTripPlanner()
const isPlanned = computed(() => (props.tour ? isTourInPlan(props.tour.id) : false))
</script>
