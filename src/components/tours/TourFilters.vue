<template>
  <!-- Gene - Oct 1, 2026: TourFilters component with category pill filters, responsive search bar, and sort selector connected to useTours. -->
  <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 sm:p-5">
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <!-- Search Input Bar -->
      <div class="relative flex-1 max-w-xl">
        <label for="tour-search-input" class="sr-only">Search tours and activities</label>
        <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <Search class="w-4 h-4" />
        </div>
        <!-- Gene - Dec, 24, 2026: include Negros and Siquijor in search placeholder -->
        <!--
        <input
          id="tour-search-input"
          v-model="searchQuery"
          type="search"
          placeholder="Search by tour, destination, or activity (e.g. Oslob, Kawasan, Bohol)..."
          class="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:bg-white transition-all"
        />
        -->
        <input
          id="tour-search-input"
          v-model="searchQuery"
          type="search"
          placeholder="Search by tour, destination, or activity (e.g. Oslob, Bohol, Negros, Siquijor)..."
          class="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:bg-white transition-all"
        />
        <button
          v-if="searchQuery"
          type="button"
          class="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
          aria-label="Clear search"
          @click="searchQuery = ''"
        >
          <X class="w-4 h-4" />
        </button>
      </div>

      <!-- Sort Dropdown Selector -->
      <div class="flex items-center gap-2 self-start lg:self-auto">
        <label for="tour-sort-select" class="text-xs font-semibold text-slate-500 whitespace-nowrap flex items-center gap-1.5">
          <ArrowUpDown class="w-3.5 h-3.5 text-slate-400" />
          <span>Sort by:</span>
        </label>
        <div class="relative">
          <!-- Gene - Dec, 25, 2026: drop duplicate decorative chevron so every browser renders a single crisp sort arrow -->
          <!--
          <select
            id="tour-sort-select"
            v-model="sortBy"
            class="clean-select bg-sand-50 hover:bg-sand-100 border border-sand-200 text-ocean-950 text-xs sm:text-sm font-semibold rounded-xl pl-3.5 pr-9 py-2.5 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all cursor-pointer"
          >
            <option value="popularity">Most Popular</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="duration">Duration (Shortest first)</option>
          </select>
          <div class="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-slate-400">
            <ChevronDown class="w-4 h-4" />
          </div>
          -->
          <select
            id="tour-sort-select"
            v-model="sortBy"
            class="bg-sand-50 hover:bg-sand-100 border border-sand-200 text-ocean-950 text-xs sm:text-sm font-semibold rounded-xl pl-3.5 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all cursor-pointer"
          >
            <option value="popularity">Most Popular</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="duration">Duration (Shortest first)</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Category Pills Section -->
    <div class="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between flex-wrap gap-2">
      <!-- Category Pills List -->
      <div class="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 max-w-full no-scrollbar" role="tablist" aria-label="Tour Categories">
        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          role="tab"
          :aria-selected="selectedCategory === cat.id"
          class="px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-500"
          :class="[
            selectedCategory === cat.id
              ? 'bg-ocean-600 text-white shadow-sm ring-2 ring-ocean-600/30'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900'
          ]"
          @click="selectedCategory = cat.id"
        >
          {{ cat.label }}
        </button>
      </div>

      <!-- Quick Reset Button (Visible when filters are active) -->
      <button
        v-if="hasActiveFilters"
        type="button"
        class="text-xs font-semibold text-ocean-600 hover:text-ocean-700 hover:underline flex items-center gap-1 px-2 py-1"
        @click="resetFilters"
      >
        <RotateCcw class="w-3 h-3" />
        <span>Reset Filters</span>
      </button>
    </div>

    <!-- Gene - Dec, 25, 2026: duration filter pills and live group-size calculator strip -->
    <div class="mt-3 pt-3 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div class="flex items-center gap-1.5 flex-wrap" role="group" aria-label="Filter by trip length">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">Length:</span>
        <button
          v-for="dur in durationOptions"
          :key="dur.id"
          type="button"
          class="px-3 py-1 rounded-full text-[11px] font-bold transition-colors"
          :class="durationFilter === dur.id
            ? 'bg-ocean-950 text-white shadow-sm'
            : 'bg-sand-100 text-slate-600 hover:bg-sand-200 hover:text-slate-900'"
          @click="durationFilter = dur.id"
        >
          {{ dur.label }}
        </button>
      </div>

      <div class="flex items-center gap-1.5 flex-wrap" role="group" aria-label="Show live rates by group size">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1 flex items-center gap-1">
          <Users class="w-3.5 h-3.5 text-ocean-600" />
          <span>Rates for:</span>
        </span>
        <button
          type="button"
          class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors"
          :class="activeGroupSize === null
            ? 'bg-ocean-600 text-white shadow-sm'
            : 'bg-sand-100 text-slate-600 hover:bg-sand-200'"
          @click="activeGroupSize = null"
        >
          Starting
        </button>
        <button
          v-for="size in groupPresets"
          :key="size"
          type="button"
          class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors tabular-nums"
          :class="activeGroupSize === size
            ? 'bg-ocean-600 text-white shadow-sm'
            : 'bg-sand-100 text-slate-600 hover:bg-sand-200'"
          @click="activeGroupSize = size"
        >
          {{ size }} pax
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Gene - Oct 1, 2026: TourFilters logic connecting reactive useTours composable state to the UI controls.
import { computed } from 'vue'
// Gene - Dec, 25, 2026: drop unused ChevronDown import after removing duplicate select arrow
// import { Search, X, ChevronDown, ArrowUpDown, RotateCcw } from 'lucide-vue-next'
// Gene - Dec, 25, 2026: add Users icon and duration/group-size filter bindings
// import { Search, X, ArrowUpDown, RotateCcw } from 'lucide-vue-next'
// import { useTours, type TourCategoryOption } from '../../composables/useTours'
// const { selectedCategory, searchQuery, sortBy } = useTours()
import { Search, X, ArrowUpDown, RotateCcw, Users } from 'lucide-vue-next'
import { useTours, type TourCategoryOption, type TourDurationOption } from '../../composables/useTours'

const { selectedCategory, searchQuery, sortBy, durationFilter, activeGroupSize } = useTours()

const durationOptions: { id: TourDurationOption; label: string }[] = [
  { id: 'all', label: 'All Lengths' },
  { id: 'day', label: 'Day Tours' },
  { id: 'multi-day', label: 'Multi-Day (2D-4D)' }
]

const groupPresets = [2, 4, 6, 8, 12]

interface CategoryTab {
  id: TourCategoryOption
  label: string
}

// Gene - Dec, 24, 2026: add Negros and Siquijor filter tabs and label multi-day combos
/*
const categories: CategoryTab[] = [
  { id: 'all', label: 'All Tours' },
  { id: 'cebu', label: 'Cebu Tours' },
  { id: 'bohol', label: 'Bohol Tours' },
  { id: 'island-hopping', label: 'Island Hopping' },
  { id: 'combo', label: 'Combo Packages' }
]
*/
const categories: CategoryTab[] = [
  { id: 'all', label: 'All Tours' },
  { id: 'cebu', label: 'Cebu Tours' },
  { id: 'bohol', label: 'Bohol Tours' },
  { id: 'negros', label: 'Negros Tours' },
  { id: 'siquijor', label: 'Siquijor Tours' },
  { id: 'island-hopping', label: 'Island Hopping' },
  { id: 'combo', label: 'Multi-Day Combos' }
]

const hasActiveFilters = computed(() => {
  return (
    selectedCategory.value !== 'all' ||
    durationFilter.value !== 'all' ||
    activeGroupSize.value !== null ||
    searchQuery.value.trim().length > 0 ||
    sortBy.value !== 'popularity'
  )
})

function resetFilters() {
  selectedCategory.value = 'all'
  durationFilter.value = 'all'
  activeGroupSize.value = null
  searchQuery.value = ''
  sortBy.value = 'popularity'
}
</script>
