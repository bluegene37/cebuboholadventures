<!-- Gene - Dec, 25, 2026: interactive Hub-to-Spot distance and ferry/van transfer estimator for /maps -->
<template>
  <section class="bg-white rounded-3xl border border-ocean-100 shadow-sm p-5 sm:p-7 space-y-5">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
      <div>
        <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ocean-700 bg-ocean-50 border border-ocean-100 px-3 py-1 rounded-full">
          <Navigation class="w-3.5 h-3.5 text-ocean-600" />
          <span>Transfer &amp; Distance Estimator</span>
        </span>
        <h2 class="font-display text-xl sm:text-2xl font-bold text-ocean-950 mt-2">
          From Your Airport, Seaport or Hotel to Any Spot
        </h2>
      </div>
      <p class="text-xs text-slate-500">
        Check whether your route is a direct private van ride or includes an inter-island ferry crossing.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label for="estimator-hub-select" class="block text-xs font-bold text-slate-700 mb-1.5">
          Starting Hub (Airport, Seaport, or Hotel)
        </label>
        <select
          id="estimator-hub-select"
          v-model="selectedHubId"
          class="w-full px-3.5 py-2.5 rounded-xl border border-sand-200 bg-sand-50 text-xs sm:text-sm font-semibold text-ocean-950 focus:outline-none focus:ring-2 focus:ring-ocean-500"
        >
          <optgroup label="Arrival Airports">
            <option v-for="hub in airportHubs" :key="hub.id" :value="hub.id">
              {{ hub.name }} ({{ hub.area }})
            </option>
          </optgroup>
          <optgroup label="Seaports & RoRo Terminals">
            <option v-for="hub in portHubs" :key="hub.id" :value="hub.id">
              {{ hub.name }} ({{ hub.area }})
            </option>
          </optgroup>
          <optgroup label="Well-Known Hotels & Resorts">
            <option v-for="hub in hotelHubs" :key="hub.id" :value="hub.id">
              {{ hub.name }} ({{ hub.area }})
            </option>
          </optgroup>
        </select>
      </div>

      <div>
        <label for="estimator-spot-select" class="block text-xs font-bold text-slate-700 mb-1.5">
          Destination Spot
        </label>
        <select
          id="estimator-spot-select"
          v-model="selectedSpotIdLocal"
          class="w-full px-3.5 py-2.5 rounded-xl border border-sand-200 bg-sand-50 text-xs sm:text-sm font-semibold text-ocean-950 focus:outline-none focus:ring-2 focus:ring-ocean-500"
        >
          <option v-for="spot in mapSpots" :key="spot.id" :value="spot.id">
            {{ spot.name }} — {{ spot.location }}
          </option>
        </select>
      </div>
    </div>

    <!-- Live Estimate Output -->
    <div
      v-if="estimate"
      class="rounded-2xl p-4 sm:p-5 border flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      :class="estimate.requiresSeaCrossing
        ? 'bg-gradient-to-r from-ocean-50 via-white to-amber-50/70 border-ocean-200'
        : 'bg-gradient-to-r from-jungle-50/70 via-white to-ocean-50/60 border-jungle-200/80'"
    >
      <div class="space-y-2 min-w-0 flex-1">
        <div class="flex items-center flex-wrap gap-2">
          <span
            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold"
            :class="estimate.requiresSeaCrossing
              ? 'bg-amber-100 text-amber-900 border border-amber-200'
              : 'bg-jungle-100 text-jungle-900 border border-jungle-200'"
          >
            <Ship v-if="estimate.requiresSeaCrossing" class="w-3.5 h-3.5" />
            <Car v-else class="w-3.5 h-3.5" />
            <span>{{ estimate.requiresSeaCrossing ? 'Sea Crossing + Van Transfer' : 'Direct Overland Transfer' }}</span>
          </span>

          <span class="text-xs font-extrabold text-ocean-950 tabular-nums">
            {{ estimate.straightKm }} km straight (~{{ estimate.estimatedRoadKm }} km route)
          </span>
          <span class="text-xs font-bold text-ocean-700">
            · {{ estimate.driveLabel }}
          </span>
        </div>

        <p class="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
          {{ estimate.crossingSummary }}
        </p>
        <p class="text-xs text-slate-600 leading-relaxed">
          {{ estimate.planningTip }}
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          class="px-4 py-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
          :class="isSpotInPlan(estimate.spot.id)
            ? 'bg-jungle-600 text-white border-jungle-600'
            : 'bg-white hover:bg-ocean-50 text-ocean-900 border-ocean-200'"
          @click="addSpotToPlan(estimate.spot)"
        >
          <Check v-if="isSpotInPlan(estimate.spot.id)" class="w-3.5 h-3.5" />
          <CalendarPlus v-else class="w-3.5 h-3.5" />
          <span>{{ isSpotInPlan(estimate.spot.id) ? 'Added to Plan' : 'Add Spot to Plan' }}</span>
        </button>

        <button
          type="button"
          class="px-4 py-2.5 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white text-xs font-bold shadow-sm transition-colors"
          @click="$emit('focus-spot', estimate.spot)"
        >
          Locate on Map
        </button>

        <button
          type="button"
          class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 text-white text-xs font-bold shadow-sm transition-colors"
          @click="inquireTransfer"
        >
          Quote Transfer
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Navigation, Ship, Car, CalendarPlus, Check } from 'lucide-vue-next'
import { mapSpots, type MapSpot } from '../../data/mapSpots'
import { allMapHubs, estimateHubToSpotTravel } from '../../composables/useMapGeo'
import { useTripPlanner } from '../../composables/useTripPlanner'
import { useBookingModal } from '../../composables/useBookingModal'

const props = defineProps<{
  activeSpotId?: string | null
}>()

defineEmits<{
  (e: 'focus-spot', spot: MapSpot): void
}>()

const { addSpotToPlan, isSpotInPlan } = useTripPlanner()
const { openBookingModal } = useBookingModal()

const airportHubs = allMapHubs.filter(h => h.kind === 'airport')
const portHubs = allMapHubs.filter(h => h.kind === 'port')
const hotelHubs = allMapHubs.filter(h => h.kind === 'hotel')

const selectedHubId = ref<string>(airportHubs[0]?.id || allMapHubs[0].id)
const selectedSpotIdLocal = ref<string>(props.activeSpotId || mapSpots[0].id)

watch(
  () => props.activeSpotId,
  (nextId) => {
    if (nextId && mapSpots.some(s => s.id === nextId)) {
      selectedSpotIdLocal.value = nextId
    }
  }
)

const estimate = computed(() => {
  const hub = allMapHubs.find(h => h.id === selectedHubId.value)
  const spot = mapSpots.find(s => s.id === selectedSpotIdLocal.value)
  if (!hub || !spot) return null
  return estimateHubToSpotTravel(hub, spot)
})

function inquireTransfer() {
  if (!estimate.value) return
  openBookingModal(
    undefined,
    2,
    `Transfer / Tour Quote: ${estimate.value.hub.shortLabel} to ${estimate.value.spot.name}`
  )
}
</script>
