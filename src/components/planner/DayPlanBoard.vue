<!-- Gene - Dec, 25, 2026: interactive Day-by-Day Trip Studio board with ferry crossing detection and tour/spot quick-add -->
<template>
  <div class="space-y-4">
    <!-- Top Controls Bar -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-lg font-bold text-slate-900 flex items-center gap-2">
          <span class="w-7 h-7 rounded-lg bg-ocean-600 text-white flex items-center justify-center text-xs font-black">1</span>
          <span>Day-by-Day Trip Studio</span>
        </h2>
        <p class="text-xs text-slate-500 mt-0.5">
          Combine ready-made packages and map stops by day. Ferry crossings between islands appear automatically.
        </p>
      </div>

      <div class="flex items-center gap-2 flex-wrap no-print">
        <button
          type="button"
          class="px-3 py-1.5 rounded-xl bg-ocean-50 hover:bg-ocean-100 text-ocean-800 border border-ocean-200 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
          :disabled="days.length >= 10"
          @click="addDay"
        >
          <Plus class="w-3.5 h-3.5" />
          <span>Add Day</span>
        </button>

        <button
          type="button"
          class="px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
          :class="shareCopied
            ? 'bg-jungle-50 text-jungle-800 border-jungle-300'
            : 'bg-white hover:bg-sand-50 text-slate-700 border-sand-200'"
          @click="copyShareLink"
        >
          <Check v-if="shareCopied" class="w-3.5 h-3.5 text-jungle-600" />
          <Share2 v-else class="w-3.5 h-3.5 text-ocean-600" />
          <span>{{ shareCopied ? 'Plan Link Copied!' : 'Share Plan' }}</span>
        </button>

        <button
          type="button"
          class="px-3 py-1.5 rounded-xl bg-ocean-950 hover:bg-ocean-900 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
          @click="handlePrint"
        >
          <Printer class="w-3.5 h-3.5" />
          <span>Print / Save PDF</span>
        </button>
      </div>
    </div>

    <!-- Quick Add Tour Package Row -->
    <div class="bg-sand-50 border border-sand-200 rounded-2xl p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 no-print">
      <label for="quick-add-tour-select" class="sr-only">Quick add tour package to a day</label>
      <select
        id="quick-add-tour-select"
        v-model="selectedTourToAdd"
        class="flex-1 px-3 py-2 rounded-xl border border-sand-200 bg-white text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-ocean-500"
      >
        <option value="">+ Quick-add an active tour package...</option>
        <option v-for="tour in tourPackages" :key="tour.id" :value="tour.id">
          {{ tour.code }} - {{ tour.title }} ({{ tour.duration }})
        </option>
      </select>

      <div class="flex items-center gap-2">
        <label for="quick-add-day-select" class="sr-only">Target day</label>
        <select
          id="quick-add-day-select"
          v-model.number="targetDayIndex"
          class="px-3 py-2 rounded-xl border border-sand-200 bg-white text-xs font-bold text-ocean-950 focus:outline-none focus:ring-2 focus:ring-ocean-500"
        >
          <option v-for="(d, idx) in days" :key="d.day" :value="idx">
            Day {{ d.day }}
          </option>
        </select>

        <button
          type="button"
          :disabled="!selectedTourToAdd"
          class="px-4 py-2 rounded-xl bg-ocean-600 hover:bg-ocean-700 disabled:opacity-40 text-white text-xs font-bold whitespace-nowrap transition-colors"
          @click="handleQuickAddTour"
        >
          Add to Day
        </button>
      </div>
    </div>

    <!-- Day Cards Stack -->
    <div class="space-y-3">
      <div v-for="(day, dayIdx) in days" :key="day.day" class="space-y-2.5">
        <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <span class="px-2.5 py-1 rounded-xl bg-gradient-to-r from-ocean-600 to-jungle-600 text-white text-xs font-extrabold">
                Day {{ day.day }}
              </span>
              <span class="text-xs font-semibold text-slate-500">
                {{ day.items.length === 0 ? 'Open day (add spots or a tour below)' : `${day.items.length} planned ${day.items.length === 1 ? 'item' : 'items'}` }}
              </span>
            </div>

            <button
              v-if="days.length > 1"
              type="button"
              class="no-print text-[11px] font-semibold text-slate-400 hover:text-rose-600 px-2 py-1 rounded-lg hover:bg-rose-50 transition-colors"
              @click="removeDay(dayIdx)"
            >
              Remove Day
            </button>
          </div>

          <div v-if="day.items.length > 0" class="space-y-2">
            <div
              v-for="item in day.items"
              :key="item.id"
              class="rounded-xl border border-sand-200 bg-sand-50/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2"
            >
              <div class="min-w-0 flex-1 space-y-0.5">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span
                    class="px-1.5 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wide"
                    :class="item.kind === 'tour'
                      ? 'bg-ocean-950 text-white'
                      : item.kind === 'spot'
                        ? 'bg-jungle-100 text-jungle-800'
                        : 'bg-amber-100 text-amber-800'"
                  >
                    {{ item.code || (item.kind === 'tour' ? 'TOUR' : item.island.toUpperCase()) }}
                  </span>
                  <span class="text-xs sm:text-sm font-bold text-slate-900">{{ item.title }}</span>
                </div>
                <p v-if="item.kind === 'tour'" class="text-[11px] text-ocean-700 font-semibold tabular-nums">
                  {{ tourEstimateLine(item.refId, item.variantId) }}
                </p>
                <p v-else class="text-[11px] text-slate-500">
                  Custom stop · {{ item.island.charAt(0).toUpperCase() + item.island.slice(1) }}
                </p>
              </div>

              <div class="flex items-center gap-1.5 shrink-0 no-print">
                <select
                  v-if="days.length > 1"
                  :aria-label="`Move ${item.title} to another day`"
                  class="px-2 py-1 rounded-lg border border-sand-200 bg-white text-[11px] font-semibold text-slate-700"
                  :value="dayIdx"
                  @change="moveItem(dayIdx, item.id, Number(($event.target as HTMLSelectElement).value))"
                >
                  <option v-for="(dOpt, optIdx) in days" :key="dOpt.day" :value="optIdx">
                    Day {{ dOpt.day }}
                  </option>
                </select>

                <RouterLink
                  v-if="item.tourSlug"
                  :to="`/tours/${item.tourSlug}`"
                  class="px-2 py-1 rounded-lg bg-white border border-sand-200 text-[11px] font-semibold text-ocean-700 hover:bg-ocean-50"
                >
                  View
                </RouterLink>

                <button
                  type="button"
                  class="w-7 h-7 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors"
                  :aria-label="`Remove ${item.title}`"
                  @click="removeItem(dayIdx, item.id)"
                >
                  <X class="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Auto-detected inter-island ferry / RoRo crossing notice -->
        <div
          v-for="crossing in crossingsAfterDay(day.day)"
          :key="crossing.id"
          class="mx-3 rounded-xl bg-gradient-to-r from-ocean-50 to-jungle-50 border border-ocean-200/80 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
        >
          <div class="flex items-center gap-2 text-ocean-900">
            <Ship class="w-4 h-4 text-ocean-600 shrink-0" />
            <span>
              <strong>Island Transfer:</strong> {{ crossing.label }}
              <span class="text-slate-600">({{ crossing.duration }})</span>
            </span>
          </div>
          <RouterLink
            to="/maps"
            class="no-print text-[11px] font-bold text-ocean-700 hover:underline whitespace-nowrap"
          >
            View Ports on Map →
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { Plus, Share2, Check, Printer, X, Ship } from 'lucide-vue-next'
import { tourPackages } from '../../data/tours'
import { useTripPlanner } from '../../composables/useTripPlanner'
import { resolveTourPricing } from '../../composables/useBookingModal'
import { useCurrency } from '../../composables/useCurrency'

const {
  days,
  guests,
  detectedCrossings,
  addDay,
  removeDay,
  addTourToPlan,
  removeItem,
  moveItem,
  buildShareUrl
} = useTripPlanner()
const { formatMoney } = useCurrency()

const selectedTourToAdd = ref('')
const targetDayIndex = ref(0)
const shareCopied = ref(false)
let shareTimer: ReturnType<typeof setTimeout> | null = null

watch(
  () => days.value.length,
  (len) => {
    if (targetDayIndex.value >= len) {
      targetDayIndex.value = Math.max(0, len - 1)
    }
  }
)

function handleQuickAddTour() {
  const tour = tourPackages.find(t => t.id === selectedTourToAdd.value)
  if (!tour) return
  addTourToPlan(tour, targetDayIndex.value)
  selectedTourToAdd.value = ''
}

function crossingsAfterDay(dayNumber: number) {
  return detectedCrossings.value.filter(c => c.afterDay === dayNumber)
}

function tourEstimateLine(tourId: string, variantId?: string): string {
  const tour = tourPackages.find(t => t.id === tourId)
  if (!tour) return ''
  const pricing = resolveTourPricing(tour, guests.value, variantId)
  if (pricing.isQuoteOnly) return 'Custom private island quote'
  if (pricing.isAboveMaxTier) return `Custom group quote (${guests.value} pax, above ${pricing.maxTierPax}-pax tier)`
  if (pricing.pricePerPax !== null && pricing.estimatedTotal !== null) {
    return `${formatMoney(pricing.pricePerPax)}/pax · Est. ${formatMoney(pricing.estimatedTotal)} for ${guests.value} pax`
  }
  return ''
}

async function copyShareLink() {
  if (typeof window === 'undefined') return
  const url = buildShareUrl()
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url)
    }
    shareCopied.value = true
    if (shareTimer) clearTimeout(shareTimer)
    shareTimer = setTimeout(() => {
      shareCopied.value = false
      shareTimer = null
    }, 2500)
  } catch {
    // Ignore clipboard permission failure
  }
}

function handlePrint() {
  if (typeof window !== 'undefined' && typeof window.print === 'function') {
    window.print()
  }
}
</script>
