<!-- Gene - Dec, 25, 2026: interactive 12-month Visayas seasons and best-time-to-visit planner for /destinations -->
<template>
  <section class="bg-white rounded-3xl border border-ocean-100 shadow-sm p-6 sm:p-8 space-y-6">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
      <div>
        <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ocean-700 bg-ocean-50 border border-ocean-100 px-3 py-1 rounded-full">
          <Calendar class="w-3.5 h-3.5 text-ocean-600" />
          <span>Visayas Weather &amp; Seasons Planner</span>
        </span>
        <h2 class="font-display text-2xl sm:text-3xl font-bold text-ocean-950 mt-2">
          Best Months for Cebu, Bohol, Negros &amp; Siquijor
        </h2>
      </div>
      <p class="text-xs text-slate-500 max-w-sm">
        Pick your target travel month to check sea conditions, reef visibility, waterfalls, and ferry tips.
      </p>
    </div>

    <!-- 12 Month Pills -->
    <div class="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-1.5" role="tablist" aria-label="Travel months">
      <button
        v-for="(m, idx) in months"
        :key="m.short"
        type="button"
        role="tab"
        :aria-selected="selectedMonthIdx === idx"
        class="py-2 px-2 rounded-xl text-xs font-extrabold transition-all border"
        :class="selectedMonthIdx === idx
          ? 'bg-ocean-950 text-white border-ocean-950 shadow-sm'
          : 'bg-sand-50 text-slate-700 border-sand-200 hover:border-ocean-300 hover:text-ocean-700'"
        @click="selectedMonthIdx = idx"
      >
        {{ m.short }}
      </button>
    </div>

    <!-- Active Month Breakdown -->
    <div class="rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-sand-50 via-white to-ocean-50/60 border border-sand-200 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div class="lg:col-span-7 space-y-3">
        <div class="flex items-center flex-wrap gap-2">
          <h3 class="font-display text-xl sm:text-2xl font-bold text-ocean-950">
            {{ activeMonth.name }}
          </h3>
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border" :class="activeMonth.seasonClass">
            {{ activeMonth.seasonLabel }}
          </span>
        </div>

        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
          {{ activeMonth.summary }}
        </p>

        <div class="flex flex-wrap gap-1.5 pt-1">
          <span
            v-for="spot in activeMonth.bestFor"
            :key="spot"
            class="px-2.5 py-1 rounded-lg bg-white border border-ocean-100 text-[11px] font-bold text-ocean-900"
          >
            {{ spot }}
          </span>
        </div>
      </div>

      <div class="lg:col-span-5 space-y-2.5 bg-white rounded-2xl p-4 border border-sand-200 text-xs">
        <div class="flex items-center justify-between py-1.5 border-b border-sand-100">
          <span class="text-slate-500 font-semibold">Sea &amp; Snorkeling</span>
          <span class="font-extrabold text-ocean-900">{{ activeMonth.seaCondition }}</span>
        </div>
        <div class="flex items-center justify-between py-1.5 border-b border-sand-100">
          <span class="text-slate-500 font-semibold">Waterfalls Flow</span>
          <span class="font-extrabold text-jungle-800">{{ activeMonth.fallsFlow }}</span>
        </div>
        <div class="flex items-center justify-between py-1.5 border-b border-sand-100">
          <span class="text-slate-500 font-semibold">Crowd Level</span>
          <span class="font-extrabold text-slate-800">{{ activeMonth.crowds }}</span>
        </div>
        <div class="pt-2 flex flex-wrap gap-2">
          <RouterLink
            to="/tours"
            class="flex-1 py-2 px-3 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-center transition-colors"
          >
            Browse Tours
          </RouterLink>
          <RouterLink
            to="/customize-itinerary"
            class="flex-1 py-2 px-3 rounded-xl bg-sand-100 hover:bg-sand-200 text-ocean-950 font-bold text-center transition-colors"
          >
            Plan This Month
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { Calendar } from 'lucide-vue-next'

interface MonthGuide {
  short: string
  name: string
  seasonLabel: string
  seasonClass: string
  summary: string
  bestFor: string[]
  seaCondition: string
  fallsFlow: string
  crowds: string
}

const months: MonthGuide[] = [
  {
    short: 'Jan',
    name: 'January',
    seasonLabel: 'Cool Dry (Amihan)',
    seasonClass: 'bg-sky-50 text-sky-800 border-sky-200',
    summary: 'Cooler mornings with steady breezes and Sinulog festivities in Cebu City. Great for highland drives, Chocolate Hills, and early Oslob departures.',
    bestFor: ['Cebu City & Sinulog', 'Bohol Countryside', 'Oslob Whale Sharks', 'Moalboal Sardines'],
    seaCondition: 'Good (breezy east coast)',
    fallsFlow: 'Strong & clear',
    crowds: 'High (festivals)'
  },
  {
    short: 'Feb',
    name: 'February',
    seasonLabel: 'Prime Dry Season',
    seasonClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    summary: 'One of the most balanced travel months across all four islands: low rainfall, mild heat, and reliable ferry crossings between Cebu, Bohol, Dumaguete, and Siquijor.',
    bestFor: ['Multi-Island Combos', 'Siquijor Loop', 'Kawasan Canyoneering', 'Apo Island Turtles'],
    seaCondition: 'Calm & clear',
    fallsFlow: 'Strong & turquoise',
    crowds: 'Moderate'
  },
  {
    short: 'Mar',
    name: 'March',
    seasonLabel: 'Summer Peak Begins',
    seasonClass: 'bg-amber-50 text-amber-800 border-amber-200',
    summary: 'Warm sunny days and glassy seas make March ideal for snorkeling in Moalboal, Balicasag, Apo Island, and long coastal drives to Sipalay.',
    bestFor: ['Moalboal & Pescador', 'Sipalay Sugar Beach', 'Panglao Island Hopping', 'Paliton Sunset'],
    seaCondition: 'Glassy & high visibility',
    fallsFlow: 'Clear & refreshing',
    crowds: 'Moderate-High'
  },
  {
    short: 'Apr',
    name: 'April',
    seasonLabel: 'Peak Summer Clarity',
    seasonClass: 'bg-amber-50 text-amber-800 border-amber-200',
    summary: 'Peak dry season with brightest skies and warmest water. Book Holy Week and Easter dates early to lock in preferred vans and Bohol ferry seats.',
    bestFor: ['Sumilon Sandbar', 'Balicasag Snorkeling', 'Sipalay Perth Paradise', 'Siquijor Beaches'],
    seaCondition: 'Excellent visibility',
    fallsFlow: 'Moderate & bright blue',
    crowds: 'Peak (Holy Week)'
  },
  {
    short: 'May',
    name: 'May',
    seasonLabel: 'Warm Dry Finale',
    seasonClass: 'bg-amber-50 text-amber-800 border-amber-200',
    summary: 'Hot sunny mornings with occasional late-afternoon showers toward late May. Ideal for early-morning marine trips and waterfall cool-downs.',
    bestFor: ['Kawasan Canyoneering', 'Cambugahay Falls', 'Oslob & Tumalog', 'Dumaguete & Valencia'],
    seaCondition: 'Very good mornings',
    fallsFlow: 'Moderate',
    crowds: 'High (local summer)'
  },
  {
    short: 'Jun',
    name: 'June',
    seasonLabel: 'Early Green Season',
    seasonClass: 'bg-jungle-50 text-jungle-800 border-jungle-200',
    summary: 'Fewer crowds and lush green Chocolate Hills. Morning tours usually stay bright before brief afternoon tropical showers.',
    bestFor: ['Lush Chocolate Hills', 'Kawasan Falls', 'Cebu Heritage & Safari', 'Quiet Siquijor'],
    seaCondition: 'Good (check morning wind)',
    fallsFlow: 'Full & lively',
    crowds: 'Low-Moderate'
  },
  {
    short: 'Jul',
    name: 'July',
    seasonLabel: 'Green Season (Habagat)',
    seasonClass: 'bg-jungle-50 text-jungle-800 border-jungle-200',
    summary: 'Lush mountain scenery and quiet roads. Private vans make flexible scheduling easy around passing rain showers.',
    bestFor: ['Bohol Countryside', 'Cebu City & Unli Lechon', 'Valencia Hot Springs', 'Oslob Early Trips'],
    seaCondition: 'Variable (west coast breezy)',
    fallsFlow: 'Strong flow',
    crowds: 'Low'
  },
  {
    short: 'Aug',
    name: 'August',
    seasonLabel: 'Green Season (Habagat)',
    seasonClass: 'bg-jungle-50 text-jungle-800 border-jungle-200',
    summary: 'Quiet beaches and easy availability. Keep flexible buffer time for boat trips when southwest winds pick up.',
    bestFor: ['Cebu Twin City', 'Loboc River & Tarsiers', 'Dumaguete & Valencia', 'Flexible Custom Trips'],
    seaCondition: 'Variable (morning best)',
    fallsFlow: 'Strong flow',
    crowds: 'Low'
  },
  {
    short: 'Sep',
    name: 'September',
    seasonLabel: 'Quiet Shoulder',
    seasonClass: 'bg-teal-50 text-teal-800 border-teal-200',
    summary: 'Unhurried pace at major spots like Oslob, Kawasan, and Cambugahay Falls. Great value if you keep island-hop days flexible.',
    bestFor: ['Cebu Safari', 'Bohol Day Tour', 'Siquijor Waterfalls', 'Private Photo Tours'],
    seaCondition: 'Fair-Good (weather dependent)',
    fallsFlow: 'Full & turquoise',
    crowds: 'Low'
  },
  {
    short: 'Oct',
    name: 'October',
    seasonLabel: 'Transition Shoulder',
    seasonClass: 'bg-teal-50 text-teal-800 border-teal-200',
    summary: 'Winds begin shifting back toward calmer conditions while crowds stay light. A favorite month for Moalboal sardines and South Cebu combos.',
    bestFor: ['2D1N Moalboal & Oslob', 'Apo Island Turtles', 'Bohol Countryside', 'Siquijor Highlights'],
    seaCondition: 'Improving & calm days',
    fallsFlow: 'Strong & clear',
    crowds: 'Low-Moderate'
  },
  {
    short: 'Nov',
    name: 'November',
    seasonLabel: 'Pre-Peak Dry',
    seasonClass: 'bg-sky-50 text-sky-800 border-sky-200',
    summary: 'Cooler evenings return and clear skies become more frequent across Cebu, Bohol, Negros, and Siquijor before December holiday crowds arrive.',
    bestFor: ['3D2N Cebu & Bohol', 'Siquijor Coastal Escape', 'Sipalay Road Trip', 'Kawasan Canyoneering'],
    seaCondition: 'Good & clearing',
    fallsFlow: 'Strong & bright blue',
    crowds: 'Moderate'
  },
  {
    short: 'Dec',
    name: 'December',
    seasonLabel: 'Cool Holiday Dry',
    seasonClass: 'bg-sky-50 text-sky-800 border-sky-200',
    summary: 'Festive atmosphere, pleasant breezes, and clear dry-season mornings. Reserve Christmas and New Year week vans and ferries early.',
    bestFor: ['4D3N Grand Tour', 'Family Bohol Trips', 'Oslob + Sumilon', 'Dumaguete & Siquijor'],
    seaCondition: 'Good (early start ideal)',
    fallsFlow: 'Strong & refreshing',
    crowds: 'Peak (late Dec)'
  }
]

const defaultMonth = new Date().getMonth()
const selectedMonthIdx = ref<number>(defaultMonth >= 0 && defaultMonth < 12 ? defaultMonth : 0)
const activeMonth = computed(() => months[selectedMonthIdx.value] || months[0])
</script>
