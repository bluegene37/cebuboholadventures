<!-- Gene - Dec, 24, 2026: slide-over Saved Trips wishlist drawer for shortlisting and inquiring on multiple tours -->
<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-250 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isFavoritesOpen"
        class="fixed inset-0 z-50 bg-ocean-950/50 backdrop-blur-sm flex justify-end"
        role="dialog"
        aria-modal="true"
        aria-labelledby="favorites-drawer-title"
        @click="closeFavoritesDrawer"
      >
        <div
          ref="drawerRef"
          class="w-full max-w-md h-full bg-sand-50 shadow-2xl border-l border-ocean-100 flex flex-col overflow-hidden"
          @click.stop
        >
          <!-- Header -->
          <div class="bg-gradient-to-r from-ocean-950 via-ocean-900 to-jungle-900 text-white px-6 py-5 flex items-center justify-between gap-3 shrink-0">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                <Heart class="w-5 h-5 text-coral-300 fill-coral-300" />
              </div>
              <div>
                <h2 id="favorites-drawer-title" class="font-display text-xl font-bold leading-tight text-white">
                  Saved Trips
                </h2>
                <p class="text-xs text-ocean-100">
                  {{ favoriteCount }} {{ favoriteCount === 1 ? 'package' : 'packages' }} shortlisted
                </p>
              </div>
            </div>

            <button
              type="button"
              class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Close saved trips drawer"
              @click="closeFavoritesDrawer"
            >
              <X class="w-5 h-5" />
            </button>
          </div>

          <!-- Body -->
          <div class="flex-1 overflow-y-auto p-5 space-y-3">
            <!-- Empty state -->
            <div
              v-if="favoriteTours.length === 0"
              class="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-4"
            >
              <div class="w-16 h-16 rounded-full bg-gradient-to-br from-ocean-100 to-jungle-100 text-ocean-600 flex items-center justify-center shadow-inner">
                <Heart class="w-8 h-8" />
              </div>
              <div class="space-y-1.5">
                <h3 class="font-display text-xl font-bold text-ocean-950">Your shortlist is empty</h3>
                <p class="text-xs sm:text-sm text-slate-600 max-w-xs leading-relaxed">
                  Tap the heart icon on any tour you like so you can compare spots and inquire about them all at once.
                </p>
              </div>
              <RouterLink
                to="/tours"
                class="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-ocean-600 to-jungle-600 hover:from-ocean-700 hover:to-jungle-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-all"
                @click="closeFavoritesDrawer"
              >
                <Compass class="w-4 h-4" />
                <span>Browse Tour Packages</span>
              </RouterLink>
            </div>

            <!-- Saved tour cards -->
            <div
              v-for="tour in favoriteTours"
              :key="tour.id"
              class="bg-white rounded-2xl border border-sand-200 shadow-sm p-3 flex items-center gap-3 hover:border-ocean-300 transition-colors"
            >
              <RouterLink
                :to="`/tours/${tour.slug}`"
                class="w-20 h-20 rounded-xl overflow-hidden bg-ocean-950 shrink-0"
                @click="closeFavoritesDrawer"
              >
                <img
                  :src="tour.images.hero"
                  :alt="tour.title"
                  loading="lazy"
                  decoding="async"
                  class="w-full h-full object-cover"
                />
              </RouterLink>

              <div class="flex-1 min-w-0 space-y-1">
                <div class="flex items-center gap-1.5">
                  <span
                    v-if="tour.code"
                    class="px-1.5 py-0.5 rounded-md bg-ocean-950 text-ocean-200 text-[10px] font-bold tracking-wide"
                  >
                    {{ tour.code }}
                  </span>
                  <span class="text-[11px] font-semibold text-jungle-700 tabular-nums">
                    {{ tour.quoteOnly || tour.priceFrom <= 0 ? 'Custom Quote' : `From ${formatMoney(tour.priceFrom)}` }}
                  </span>
                </div>
                <RouterLink
                  :to="`/tours/${tour.slug}`"
                  class="block text-sm font-bold text-slate-900 hover:text-ocean-700 line-clamp-2 leading-snug"
                  @click="closeFavoritesDrawer"
                >
                  {{ tour.title }}
                </RouterLink>
                <RouterLink
                  :to="`/tours/${tour.slug}`"
                  class="inline-flex items-center gap-1 text-[11px] font-semibold text-ocean-600 hover:underline"
                  @click="closeFavoritesDrawer"
                >
                  <span>View Itinerary</span>
                </RouterLink>
              </div>

              <button
                type="button"
                class="w-8 h-8 rounded-full text-slate-400 hover:text-coral-600 hover:bg-coral-50 flex items-center justify-center shrink-0 transition-colors"
                :aria-label="`Remove ${tour.title} from saved trips`"
                @click="removeFavorite(tour.id)"
              >
                <X class="w-4 h-4" />
              </button>
            </div>
          </div>

          <!-- Footer Actions -->
          <div
            v-if="favoriteTours.length > 0"
            class="p-5 bg-white border-t border-sand-200 space-y-2.5 shrink-0"
          >
            <!-- Gene - Dec, 25, 2026: send saved tours straight into Trip Studio or side-by-side Compare -->
            <div class="grid gap-2" :class="favoriteTours.length >= 2 ? 'grid-cols-2' : 'grid-cols-1'">
              <button
                type="button"
                class="py-2.5 px-3 rounded-xl bg-ocean-50 hover:bg-ocean-100 border border-ocean-200 text-ocean-900 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                @click="openInTripStudio"
              >
                <Sliders class="w-3.5 h-3.5 text-ocean-700" />
                <span>Open in Trip Studio</span>
              </button>

              <button
                v-if="favoriteTours.length >= 2"
                type="button"
                class="py-2.5 px-3 rounded-xl bg-sand-100 hover:bg-sand-200 border border-sand-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                @click="compareSavedTours"
              >
                <Scale class="w-3.5 h-3.5 text-ocean-700" />
                <span>Compare ({{ Math.min(3, favoriteTours.length) }})</span>
              </button>
            </div>

            <button
              type="button"
              class="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 active:scale-[0.99] text-white font-bold text-sm shadow-md sunset-btn-glow flex items-center justify-center gap-2 transition-all"
              @click="inquireAllSaved"
            >
              <Sparkles class="w-4 h-4" />
              <span>Inquire About All Saved Trips</span>
            </button>
            <button
              type="button"
              class="w-full py-2 px-4 rounded-xl text-xs font-semibold text-slate-500 hover:text-coral-600 hover:bg-coral-50/70 transition-colors"
              @click="clearFavorites"
            >
              Clear All Saved Trips
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: wire FavoritesDrawer to useFavorites and BookingModal shortlist prefill
// Gene - Dec, 25, 2026: connect Saved Trips directly to Trip Studio, CompareModal, currency display, and focus trap
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { Heart, X, Compass, Sparkles, Sliders, Scale } from 'lucide-vue-next'
import { useFavorites } from '../../composables/useFavorites'
import { useBookingModal } from '../../composables/useBookingModal'
import { useTripPlanner } from '../../composables/useTripPlanner'
import { useCompare } from '../../composables/useCompare'
import { useCurrency } from '../../composables/useCurrency'
import { useFocusTrap } from '../../composables/useFocusTrap'

const router = useRouter()
const {
  isFavoritesOpen,
  favoriteCount,
  favoriteTours,
  removeFavorite,
  clearFavorites,
  closeFavoritesDrawer
} = useFavorites()
const { openBookingModal } = useBookingModal()
const { seedFromTours } = useTripPlanner()
const { setCompareIds, openCompareModal } = useCompare()
const { formatMoney } = useCurrency()

const drawerRef = ref<HTMLElement | null>(null)
useFocusTrap(drawerRef, isFavoritesOpen)

function openInTripStudio() {
  seedFromTours(favoriteTours.value)
  closeFavoritesDrawer()
  router.push('/customize-itinerary')
}

function compareSavedTours() {
  setCompareIds(favoriteTours.value.slice(0, 3).map(t => t.id))
  closeFavoritesDrawer()
  openCompareModal()
}

function inquireAllSaved() {
  const summary = favoriteTours.value
    .map(t => (t.code ? `${t.code} ${t.title}` : t.title))
    .join(', ')
  closeFavoritesDrawer()
  openBookingModal(undefined, 2, `Shortlisted Tours: ${summary}`)
}

function handleKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isFavoritesOpen.value) {
    closeFavoritesDrawer()
  }
}

watch(isFavoritesOpen, (open) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>
