<template>
  <!-- Gene - Oct 1, 2026: ToursView component with responsive header, search & category filters, reactive tour cards grid, and custom itinerary banner. -->
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 sm:space-y-10">
    <!-- Header Section -->
    <div class="text-center max-w-3xl mx-auto">
      <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3.5 py-1 rounded-full border border-ocean-100">
        100% Private Charters
      </span>
      <!-- Gene - Dec, 24, 2026: add Negros and Siquijor to tours heading -->
      <!--
      <h1 class="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mt-3">
        Cebu & Bohol Tour Packages
      </h1>
      -->
      <h1 class="font-display text-3xl sm:text-5xl font-bold text-ocean-950 tracking-tight mt-3">
        Cebu, Bohol, Negros &amp; Siquijor Tour Packages
      </h1>
      <!-- Gene - Dec, 25, 2026: match actual package inclusions instead of claiming all tours include licensed guides and permits -->
      <!--
      <p class="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
        Choose from hand-crafted day adventures, marine safaris, and multi-day twin island escapes. All tours include dedicated private transportation, licensed guides, and all entrance permits.
      </p>
      -->
      <p class="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
        Every tour includes a dedicated private air-conditioned vehicle and local driver. Check each package page for exact included entrances, meals, and optional fees.
      </p>
    </div>

    <!-- Tour Filters & Search Bar Component -->
    <div class="sticky top-20 z-30 pt-2 pb-1 bg-sand-50/95 backdrop-blur-sm">
      <TourFilters />
    </div>

    <!-- Results Status Bar -->
    <div class="flex items-center justify-between text-xs sm:text-sm text-slate-500 px-1">
      <div class="flex items-center gap-2">
        <span class="font-bold text-slate-900">{{ filteredTours.length }}</span>
        <span>{{ filteredTours.length === 1 ? 'Tour Package' : 'Tour Packages' }} Found</span>
      </div>

      <span v-if="searchQuery || selectedCategory !== 'all'" class="text-ocean-600 font-medium">
        Filtered Results
      </span>
    </div>

    <!-- Tours Grid (when tours exist) -->
    <div
      v-if="filteredTours.length > 0"
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
    >
      <TourCard
        v-for="tour in filteredTours"
        :key="tour.id"
        :tour="tour"
      />
    </div>

    <!-- Empty State (when filters yield no results) -->
    <div
      v-else
      class="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-14 text-center max-w-md mx-auto space-y-4 shadow-sm"
    >
      <div class="w-16 h-16 rounded-full bg-ocean-50 text-ocean-600 mx-auto flex items-center justify-center">
        <Compass class="w-8 h-8" />
      </div>

      <h2 class="text-xl font-bold text-slate-900">
        No Tours Match Your Criteria
      </h2>
      <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
        We couldn't find any tours matching "<span class="font-semibold text-slate-800">{{ searchQuery }}</span>". Try clearing your search or switching categories.
      </p>

      <button
        type="button"
        class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-xs shadow-sm transition-all focus:outline-none"
        @click="resetAllFilters"
      >
        <RotateCcw class="w-4 h-4" />
        <span>Reset All Filters</span>
      </button>
    </div>

    <!-- Gene - Dec, 24, 2026: add Private Car & Van Rental section from old WordPress slider/fleet -->
    <section class="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10 space-y-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="space-y-2 max-w-2xl">
          <!-- Gene - Dec, 25, 2026: drop unverified 50-unit count and stale PHP 3,700 day rate -->
          <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
            Partner Vehicle Charters
          </span>
          <h2 class="text-2xl sm:text-3xl font-black text-slate-900">
            Private Vehicle Charter &amp; Transfers
          </h2>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Need a car, SUV, van, or coaster with a driver for airport pickups, business trips, or a custom Cebu, Bohol, Negros, or Siquijor route? Request a quote below.
          </p>
        </div>

        <button
          type="button"
          class="px-5 py-3 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-sm transition-colors shrink-0"
          @click="openBookingModal(undefined, 4, 'Private Car / Van Rental Inquiry')"
        >
          Request Vehicle Quote
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          v-for="cat in fleetCategories"
          :key="cat.label"
          class="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 space-y-1"
        >
          <!-- <p class="text-2xl font-black text-ocean-600">{{ cat.units }} units</p> -->
          <h3 class="text-base font-bold text-ocean-700">{{ cat.label }}</h3>
          <p class="text-xs text-slate-600">{{ cat.models }}</p>
          <p class="text-[11px] font-semibold text-slate-500 pt-1">{{ cat.capacity }}</p>
        </div>
      </div>

      <div class="text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <span>Vehicles are arranged through our regional transport partners. Message us your route and group size for current rates.</span>
        <RouterLink to="/about" class="font-bold text-ocean-600 hover:underline">See Vehicle Lineup &amp; Partners</RouterLink>
      </div>
    </section>

    <!-- Custom Tour Callout Banner -->
    <div class="bg-gradient-to-r from-ocean-950 via-ocean-900 to-jungle-900 rounded-3xl text-white p-6 sm:p-10 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div class="max-w-xl space-y-2">
        <div class="flex items-center gap-2 text-xs font-bold text-amber-300">
          <Sparkles class="w-4 h-4" />
          <span>Tailor-Made Island Tours</span>
        </div>
        <h2 class="text-xl sm:text-2xl font-black">
          Need a Custom Route or Different Group Size?
        </h2>
        <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Have special destinations in mind, early flight arrivals, or large corporate groups? We build custom private itineraries around your budget and schedule.
        </p>
      </div>

      <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
        <RouterLink
          to="/customize-itinerary"
          class="px-6 py-3.5 rounded-xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 active:scale-95 text-white font-bold text-sm shadow sunset-btn-glow transition-all flex items-center justify-center gap-2"
        >
          <Calendar class="w-4 h-4" />
          <span>Customize Itinerary</span>
        </RouterLink>

        <!--
        <a
          href="https://wa.me/639171234567?text=Hello%20Cebu%20Bohol%20Adventures!%20I%20would%20like%20to%20inquire%20about%20a%20custom%20tour%20itinerary."
          target="_blank"
          rel="noopener noreferrer"
          class="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-white font-bold text-sm border border-white/20 transition-all flex items-center justify-center gap-2"
        >
          <MessageSquare class="w-4 h-4 text-emerald-400" />
          <span>WhatsApp Concierge</span>
        </a>
        -->
        <!-- Gene - Dec, 24, 2026: replace WhatsApp CTA with direct phone and email buttons -->
        <!--
        <a
          :href="whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-white font-bold text-sm border border-white/20 transition-all flex items-center justify-center gap-2"
        >
          <MessageSquare class="w-4 h-4 text-emerald-400" />
          <span>WhatsApp Us</span>
        </a>
        -->
        <!-- Gene - Dec, 24, 2026: hide call button if env phone is unset -->
        <a
          v-if="siteConfig.primaryPhone"
          :href="`tel:+${siteConfig.primaryDigits}`"
          class="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-white font-bold text-sm border border-white/20 transition-all flex items-center justify-center gap-2"
        >
          <Phone class="w-4 h-4 text-ocean-300" />
          <span>Call Hotline</span>
        </a>
        <!-- Gene - Dec, 24, 2026: hide email button if env email is unset -->
        <a
          v-if="siteConfig.email"
          :href="siteConfig.buildMailtoUrl('Custom Tour Itinerary Inquiry')"
          class="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-white font-bold text-sm border border-white/20 transition-all flex items-center justify-center gap-2"
        >
          <Mail class="w-4 h-4 text-ocean-300" />
          <span>Email Us</span>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Gene - Oct 1, 2026: ToursView controller synchronizing route query parameters with useTours and booking modal.
import { onMounted, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
// import { Compass, RotateCcw, Sparkles, Calendar, MessageSquare } from 'lucide-vue-next'
import { Compass, RotateCcw, Sparkles, Calendar, Phone, Mail } from 'lucide-vue-next'
import TourFilters from '../components/tours/TourFilters.vue'
import TourCard from '../components/tours/TourCard.vue'
import { useTours } from '../composables/useTours'
import { useBookingModal } from '../composables/useBookingModal'
// Gene - Dec, 24, 2026: import tourPackages and ItemList schema helper for /tours SEO
import { tourPackages } from '../data/tours'
import { applySeo, buildTourListSchema } from '../composables/useSeo'
// Gene - Dec, 24, 2026: import fleetCategories and siteConfig for rentals and real WhatsApp link
// Gene - Dec, 25, 2026: drop unused totalFleetUnits import
// import { fleetCategories, totalFleetUnits } from '../data/fleet'
import { fleetCategories } from '../data/fleet'
import { siteConfig } from '../data/siteConfig'

const route = useRoute()
const { filteredTours, searchQuery, selectedCategory, sortBy } = useTours()
const { openBookingModal } = useBookingModal()

// Gene - Dec, 24, 2026: hide WhatsApp CTA link for now
// const whatsappUrl = siteConfig.buildWhatsAppUrl(
//   'Hello Cebu Bohol Adventure! I would like to inquire about a custom tour itinerary.'
// )

// Gene - Dec, 24, 2026: always sync query params so navigating back to /tours clears previous filters
/*
function syncRouteQueries() {
  if (route.query.category && typeof route.query.category === 'string') {
    selectedCategory.value = route.query.category
  }
  if (route.query.search && typeof route.query.search === 'string') {
    searchQuery.value = route.query.search
  }
}
*/
function syncRouteQueries() {
  selectedCategory.value =
    typeof route.query.category === 'string' && route.query.category ? route.query.category : 'all'
  searchQuery.value = typeof route.query.search === 'string' ? route.query.search : ''
}

onMounted(() => {
  syncRouteQueries()
  applySeo({
    // Gene - Dec, 24, 2026: rebrand /tours SEO title to Genexis Travel
    // title: 'Rates & Tour Packages (2026) | Cebu Bohol Adventure',
    title: 'Rates & Tour Packages (2026) | Genexis Travel',
    description:
      `Browse ${tourPackages.length} private Cebu, Bohol, Negros, and Siquijor tour packages from 1 day to 4D3N with updated 2026 per-person group rates and custom island quotes.`,
    canonicalPath: '/tours',
    schema: buildTourListSchema(tourPackages)
  })
})

watch(() => route.query, () => {
  syncRouteQueries()
})

function resetAllFilters() {
  searchQuery.value = ''
  selectedCategory.value = 'all'
  sortBy.value = 'popularity'
}
</script>
