<!-- Gene - Dec, 25, 2026: side-by-side tour comparison modal with live group-size pricing and Trip Studio actions -->
<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isCompareModalOpen && compareTours.length > 0"
        class="fixed inset-0 z-50 bg-ocean-950/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="compare-modal-title"
        @click="closeCompareModal"
      >
        <div
          ref="modalRef"
          class="w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-ocean-100 overflow-hidden flex flex-col max-h-[90vh]"
          @click.stop
        >
          <!-- Header -->
          <div class="bg-gradient-to-r from-ocean-950 via-ocean-900 to-jungle-900 text-white px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                <Scale class="w-4 h-4 text-ocean-200" />
              </div>
              <div>
                <h2 id="compare-modal-title" class="font-display text-lg sm:text-xl font-bold text-white leading-tight">
                  Compare Tour Packages
                </h2>
                <p class="text-xs text-ocean-200">
                  Live group estimate for {{ compareGuests }} {{ compareGuests === 1 ? 'guest' : 'guests' }} ({{ activeCurrency }})
                </p>
              </div>
            </div>

            <div class="flex items-center gap-2.5">
              <!-- Live guest picker -->
              <div class="flex items-center gap-1 bg-white/10 border border-white/20 rounded-xl px-2 py-1 text-xs">
                <span class="text-ocean-200 font-semibold px-1 hidden sm:inline">Guests:</span>
                <button
                  type="button"
                  class="w-6 h-6 rounded-lg hover:bg-white/15 flex items-center justify-center"
                  :disabled="compareGuests <= 1"
                  aria-label="Decrease guests for comparison"
                  @click="compareGuests = Math.max(1, compareGuests - 1)"
                >
                  <Minus class="w-3.5 h-3.5" />
                </button>
                <span class="w-6 text-center font-extrabold tabular-nums">{{ compareGuests }}</span>
                <button
                  type="button"
                  class="w-6 h-6 rounded-lg hover:bg-white/15 flex items-center justify-center"
                  :disabled="compareGuests >= 20"
                  aria-label="Increase guests for comparison"
                  @click="compareGuests = Math.min(20, compareGuests + 1)"
                >
                  <Plus class="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
                aria-label="Close comparison"
                @click="closeCompareModal"
              >
                <X class="w-5 h-5" />
              </button>
            </div>
          </div>

          <!-- Comparison Grid -->
          <div class="flex-1 overflow-auto p-4 sm:p-6">
            <div v-if="isForeignCurrency" class="mb-4 px-3.5 py-2 rounded-xl bg-ocean-50 border border-ocean-100 text-[11px] text-ocean-900">
              {{ referenceNote }}
            </div>

            <div
              class="grid gap-4"
              :class="compareTours.length === 1 ? 'grid-cols-1 max-w-md mx-auto' : compareTours.length === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-3'"
            >
              <article
                v-for="tour in compareTours"
                :key="tour.id"
                class="bg-sand-50/70 rounded-2xl border border-sand-200 overflow-hidden flex flex-col"
              >
                <div class="relative aspect-[16/10] bg-ocean-950">
                  <img :src="tour.images.hero" :alt="tour.title" class="w-full h-full object-cover" />
                  <div class="absolute inset-0 bg-gradient-to-t from-ocean-950/75 via-transparent to-transparent"></div>
                  <button
                    type="button"
                    class="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center"
                    :aria-label="`Remove ${tour.title} from comparison`"
                    @click="removeCompare(tour.id)"
                  >
                    <X class="w-3.5 h-3.5" />
                  </button>
                  <div class="absolute bottom-2.5 left-3 right-3 text-white">
                    <span v-if="tour.code" class="px-1.5 py-0.5 rounded bg-ocean-950/90 text-[10px] font-black">
                      {{ tour.code }}
                    </span>
                    <h3 class="text-sm font-extrabold leading-snug mt-1 line-clamp-2">{{ tour.title }}</h3>
                  </div>
                </div>

                <div class="p-4 space-y-3.5 flex-1 flex flex-col justify-between text-xs">
                  <div class="space-y-3">
                    <!-- Dynamic group rate box -->
                    <div class="bg-white rounded-xl p-3 border border-ocean-100">
                      <template v-if="pricingFor(tour).isQuoteOnly">
                        <p class="text-sm font-black text-ocean-950">Custom Private Quote</p>
                        <p class="text-[11px] text-slate-500 mt-0.5">Rate confirmed based on pickup island and dates.</p>
                      </template>
                      <template v-else-if="pricingFor(tour).isAboveMaxTier">
                        <p class="text-sm font-black text-amber-800">Custom Group Quote</p>
                        <p class="text-[11px] text-slate-500 mt-0.5">Above listed {{ pricingFor(tour).maxTierPax }}-pax van tier.</p>
                      </template>
                      <template v-else>
                        <div class="flex items-baseline justify-between gap-2">
                          <span class="text-lg font-black text-ocean-950 tabular-nums">
                            {{ formatMoney(pricingFor(tour).pricePerPax || 0) }}
                            <span class="text-[11px] font-semibold text-slate-500">/pax</span>
                          </span>
                          <span class="text-[11px] font-bold text-jungle-700 tabular-nums">
                            Total {{ formatMoney(pricingFor(tour).estimatedTotal || 0) }}
                          </span>
                        </div>
                        <p v-if="isForeignCurrency" class="text-[10px] text-slate-400 tabular-nums mt-0.5">
                          Ref: {{ formatPhpOnly(pricingFor(tour).pricePerPax || 0) }}/pax · {{ formatPhpOnly(pricingFor(tour).estimatedTotal || 0) }} PHP
                        </p>
                      </template>
                    </div>

                    <!-- Key facts -->
                    <dl class="space-y-1.5 text-[11px]">
                      <div class="flex justify-between gap-2 py-1 border-b border-sand-200/70">
                        <dt class="text-slate-500">Duration</dt>
                        <dd class="font-bold text-slate-900 text-right">{{ tour.duration }}</dd>
                      </div>
                      <div class="flex justify-between gap-2 py-1 border-b border-sand-200/70">
                        <dt class="text-slate-500">Pickup</dt>
                        <dd class="font-semibold text-slate-800 text-right truncate max-w-[170px]" :title="tour.pickupLocation">
                          {{ tour.pickupLocation }}
                        </dd>
                      </div>
                      <div class="flex justify-between gap-2 py-1 border-b border-sand-200/70">
                        <dt class="text-slate-500">Rate Options</dt>
                        <dd class="font-bold text-slate-900">{{ tour.pricingVariants?.length || 1 }} option(s)</dd>
                      </div>
                      <div class="flex justify-between gap-2 py-1 border-b border-sand-200/70">
                        <dt class="text-slate-500">Inclusions / Exclusions</dt>
                        <dd class="font-bold text-slate-900">{{ tour.inclusions.length }} inc · {{ tour.exclusions.length }} exc</dd>
                      </div>
                    </dl>

                    <!-- Top Highlights -->
                    <div>
                      <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Top Highlights</p>
                      <ul class="space-y-1">
                        <li
                          v-for="(h, idx) in tour.highlights.slice(0, 3)"
                          :key="idx"
                          class="flex items-start gap-1.5 text-[11px] text-slate-700"
                        >
                          <CheckCircle2 class="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span class="line-clamp-2">{{ h }}</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <!-- Actions -->
                  <div class="pt-3 border-t border-sand-200 flex flex-col gap-2">
                    <button
                      type="button"
                      class="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 text-white font-bold text-xs shadow-sm transition-all"
                      @click="bookTour(tour)"
                    >
                      {{ pricingFor(tour).isQuoteOnly ? 'Request Quote' : `Book for ${compareGuests} Guests` }}
                    </button>
                    <div class="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        class="py-2 px-2.5 rounded-xl border border-ocean-200 bg-white hover:bg-ocean-50 text-ocean-800 font-bold text-[11px] flex items-center justify-center gap-1"
                        @click="addToPlanner(tour)"
                      >
                        <CalendarPlus class="w-3.5 h-3.5" />
                        <span>{{ isTourInPlan(tour.id) ? 'In Plan' : 'Add to Plan' }}</span>
                      </button>
                      <RouterLink
                        :to="`/tours/${tour.slug}`"
                        class="py-2 px-2.5 rounded-xl bg-sand-200/70 hover:bg-sand-200 text-slate-800 font-bold text-[11px] text-center"
                        @click="closeCompareModal"
                      >
                        Full Details
                      </RouterLink>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { Scale, X, Plus, Minus, CheckCircle2, CalendarPlus } from 'lucide-vue-next'
import type { TourPackage } from '../../data/tours'
import { useCompare } from '../../composables/useCompare'
import { useTours } from '../../composables/useTours'
import { useCurrency } from '../../composables/useCurrency'
import { useBookingModal, resolveTourPricing } from '../../composables/useBookingModal'
import { useTripPlanner } from '../../composables/useTripPlanner'
import { useFocusTrap } from '../../composables/useFocusTrap'

const { compareTours, isCompareModalOpen, removeCompare, closeCompareModal } = useCompare()
const { activeGroupSize } = useTours()
const { activeCurrency, isForeignCurrency, referenceNote, formatMoney, formatPhpOnly } = useCurrency()
const { openBookingModal } = useBookingModal()
const { addTourToPlan, isTourInPlan } = useTripPlanner()

const modalRef = ref<HTMLElement | null>(null)
const compareGuests = ref<number>(activeGroupSize.value || 4)

useFocusTrap(modalRef, isCompareModalOpen)

watch(activeGroupSize, (val) => {
  if (val && val >= 1) compareGuests.value = val
})

watch(isCompareModalOpen, (open) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = open ? 'hidden' : ''
})

function pricingFor(tour: TourPackage) {
  return resolveTourPricing(tour, compareGuests.value)
}

function bookTour(tour: TourPackage) {
  closeCompareModal()
  openBookingModal(tour, compareGuests.value)
}

function addToPlanner(tour: TourPackage) {
  addTourToPlan(tour)
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isCompareModalOpen.value) {
    closeCompareModal()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>
