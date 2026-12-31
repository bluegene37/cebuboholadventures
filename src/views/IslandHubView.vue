<template>
  <!-- Gene - Dec, 31, 2026: dedicated SEO pillar landing page for primary island hubs and sub-hubs -->
  <div v-if="hub" class="bg-sand-50">
    <!-- Hero Band -->
    <section class="relative overflow-hidden bg-ocean-950 text-white">
      <img
        :src="hub.heroImage"
        :alt="hub.heroImageAlt"
        class="absolute inset-0 w-full h-full object-cover opacity-35"
        fetchpriority="high"
        decoding="async"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-ocean-950/95 via-ocean-950/80 to-jungle-950/75"></div>

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 space-y-6">
        <!-- Breadcrumb -->
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-ocean-200/90">
          <RouterLink to="/" class="hover:text-white transition-colors">Home</RouterLink>
          <span aria-hidden="true">/</span>
          <RouterLink to="/tours" class="hover:text-white transition-colors">Tours</RouterLink>
          <span aria-hidden="true">/</span>
          <span class="text-white font-semibold">{{ hub.shortName }}</span>
        </nav>

        <div class="max-w-3xl space-y-4">
          <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-amber-300 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15">
            <MapPin class="w-3.5 h-3.5" />
            <span>{{ hub.eyebrow }}</span>
          </span>

          <h1 class="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {{ hub.h1 }}
          </h1>

          <p class="text-sm sm:text-base text-slate-200 leading-relaxed">
            {{ hub.introSummary }}
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              class="px-6 py-3.5 rounded-xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 text-white font-bold text-sm shadow-lg transition-all inline-flex items-center gap-2"
              @click="openBookingModal(matchedTours[0], 4, `${hub.shortName} Private Inquiry`)"
            >
              <Sparkles class="w-4 h-4" />
              <span>Check Availability &amp; Rates</span>
            </button>

            <RouterLink
              to="/customize-itinerary"
              class="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-colors inline-flex items-center gap-2"
            >
              <Calendar class="w-4 h-4" />
              <span>Build Custom {{ hub.shortName.replace(' Tours', '') }} Trip</span>
            </RouterLink>

            <RouterLink
              to="/maps"
              class="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-ocean-100 font-semibold text-sm transition-colors inline-flex items-center gap-2"
            >
              <Compass class="w-4 h-4" />
              <span>4-Island Route Map</span>
            </RouterLink>
          </div>
        </div>

        <!-- Quick Facts Strip -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4">
          <div
            v-for="fact in hub.quickFacts"
            :key="fact.label"
            class="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm p-4"
          >
            <span class="block text-[11px] font-bold uppercase tracking-wider text-ocean-200">
              {{ fact.label }}
            </span>
            <span class="block text-sm font-semibold text-white mt-1">
              {{ fact.value }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <!-- Quick Comparison Rate Table -->
      <section class="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div class="p-6 sm:p-8 border-b border-slate-100 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-ocean-600">
              Compare Private Packages
            </span>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ocean-950 mt-1">
              {{ hub.shortName }} Price &amp; Duration Guide
            </h2>
            <p class="text-xs sm:text-sm text-slate-600 mt-1">
              All rates are for 100% private vehicles with local drivers. Larger groups enjoy lower per-person rates.
            </p>
          </div>
          <span v-if="isForeignCurrency" class="text-[11px] text-ocean-800 bg-ocean-50 border border-ocean-100 px-3 py-1.5 rounded-lg shrink-0">
            {{ referenceNote }}
          </span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600 border-b border-slate-200/70">
              <tr>
                <th class="py-3.5 px-4 sm:px-6">Package</th>
                <th class="py-3.5 px-4">Duration</th>
                <th class="py-3.5 px-4 hidden md:table-cell">Pickup</th>
                <th class="py-3.5 px-4">Starting Rate</th>
                <th class="py-3.5 px-4 sm:px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr
                v-for="tour in matchedTours"
                :key="tour.id"
                class="hover:bg-ocean-50/40 transition-colors"
              >
                <td class="py-4 px-4 sm:px-6">
                  <div class="flex flex-col">
                    <div class="flex items-center gap-2">
                      <span v-if="tour.code" class="text-[10px] font-bold px-2 py-0.5 rounded bg-ocean-100 text-ocean-800">
                        {{ tour.code }}
                      </span>
                      <RouterLink
                        :to="`/tours/${tour.slug}`"
                        class="font-bold text-slate-900 hover:text-ocean-700 transition-colors"
                      >
                        {{ tour.title }}
                      </RouterLink>
                    </div>
                    <span class="text-xs text-slate-500 line-clamp-1 mt-0.5">{{ tour.tagline }}</span>
                  </div>
                </td>
                <td class="py-4 px-4 text-xs font-semibold text-slate-700 whitespace-nowrap">
                  {{ tour.duration }}
                </td>
                <td class="py-4 px-4 text-xs text-slate-600 hidden md:table-cell max-w-xs truncate">
                  {{ tour.pickupLocation }}
                </td>
                <td class="py-4 px-4 whitespace-nowrap">
                  <span v-if="tour.quoteOnly || tour.priceFrom <= 0" class="text-xs font-bold text-ocean-700">
                    Custom Private Quote
                  </span>
                  <div v-else class="flex flex-col">
                    <span class="font-extrabold text-ocean-800 tabular-nums">
                      {{ isEstimatedTour(tour) ? 'Est. from ' : 'From ' }}{{ formatMoney(tour.priceFrom) }}/pax
                    </span>
                    <span v-if="isEstimatedTour(tour)" class="text-[10px] text-amber-700 font-medium">
                      Partner rate confirmed on inquiry
                    </span>
                  </div>
                </td>
                <td class="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                  <div class="inline-flex items-center gap-2">
                    <RouterLink
                      :to="`/tours/${tour.slug}`"
                      class="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-ocean-400 text-xs font-bold text-slate-700 hover:text-ocean-700 transition-colors"
                    >
                      Itinerary
                    </RouterLink>
                    <button
                      type="button"
                      class="px-3 py-1.5 rounded-lg bg-ocean-600 hover:bg-ocean-700 text-white text-xs font-bold transition-colors"
                      @click="openBookingModal(tour, 4)"
                    >
                      Inquire
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Tour Cards Grid -->
      <section class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-ocean-600">
              Full Itineraries &amp; Inclusions
            </span>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ocean-950 mt-1">
              Featured {{ hub.shortName }} ({{ matchedTours.length }})
            </h2>
          </div>
          <RouterLink
            to="/tours"
            class="text-xs sm:text-sm font-bold text-ocean-700 hover:text-ocean-800 inline-flex items-center gap-1"
          >
            <span>Browse All {{ allToursCount }} Visayas Packages</span>
            <ArrowRight class="w-4 h-4" />
          </RouterLink>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <TourCard
            v-for="tour in matchedTours"
            :key="tour.id"
            :tour="tour"
          />
        </div>
      </section>

      <!-- Arrival, Ferry & Pickup Logistics -->
      <section class="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10 space-y-6">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-jungle-700">
            Local Transfer &amp; Ferry Planning
          </span>
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-ocean-950 mt-1">
            How to Plan Your {{ hub.shortName.replace(' Tours', '') }} Route
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="block in hub.logisticsGuide"
            :key="block.title"
            class="rounded-2xl bg-sand-50 border border-sand-200/80 p-5 sm:p-6 space-y-2"
          >
            <h3 class="text-base sm:text-lg font-bold text-ocean-950">
              {{ block.title }}
            </h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {{ block.detail }}
            </p>
          </div>
        </div>
      </section>

      <!-- Related Planning Guides -->
      <section v-if="relatedGuides.length > 0" class="space-y-6">
        <div class="flex items-end justify-between gap-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-ocean-600">
              Practical Travel Guides
            </span>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ocean-950 mt-1">
              {{ hub.shortName.replace(' Tours', '') }} Ferry, Transfer &amp; Cost Guides
            </h2>
          </div>
          <RouterLink to="/blog" class="text-xs sm:text-sm font-bold text-ocean-700 hover:underline">
            All Guides
          </RouterLink>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <RouterLink
            v-for="guide in relatedGuides"
            :key="guide.slug"
            :to="`/blog/${guide.slug}`"
            class="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg transition-all flex flex-col group"
          >
            <div class="h-44 overflow-hidden bg-slate-100">
              <img
                :src="guide.image"
                :alt="guide.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div class="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div class="space-y-1.5">
                <span class="text-[11px] font-bold uppercase tracking-wider text-ocean-600">
                  {{ guide.category }}
                </span>
                <h3 class="text-base font-bold text-slate-900 group-hover:text-ocean-700 transition-colors">
                  {{ guide.title }}
                </h3>
                <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {{ guide.excerpt }}
                </p>
              </div>
              <span class="text-xs font-bold text-ocean-700 inline-flex items-center gap-1">
                <span>Read Guide</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </span>
            </div>
          </RouterLink>
        </div>
      </section>

      <!-- Guest Reviews Strip -->
      <section class="space-y-6">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-ocean-600">
            Verified Guest Feedback
          </span>
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-ocean-950 mt-1">
            What Travelers Say About Our Regional Drivers &amp; Partners
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="rev in featuredReviews"
            :key="rev.id"
            class="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between space-y-4"
          >
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
              "{{ rev.comment }}"
            </p>
            <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <div>
                <span class="font-bold text-slate-900 block">{{ rev.name }}</span>
                <span class="text-slate-500">{{ rev.source }} · {{ rev.date }}</span>
              </div>
              <span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 font-bold border border-amber-200">
                5.0 ★
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Hub-Specific FAQ Accordion -->
      <section class="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10 space-y-6">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-ocean-600">
            Frequently Asked Questions
          </span>
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-ocean-950 mt-1">
            {{ hub.shortName }} Booking &amp; Logistics FAQs
          </h2>
        </div>

        <div class="divide-y divide-slate-200/80">
          <details
            v-for="(faq, idx) in hub.faqs"
            :key="faq.question"
            class="group py-4"
            :open="idx === 0"
          >
            <summary class="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-sm sm:text-base text-slate-900 hover:text-ocean-700">
              <span>{{ faq.question }}</span>
              <span class="text-ocean-600 text-lg font-bold group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p class="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed pr-6">
              {{ faq.answer }}
            </p>
          </details>
        </div>
      </section>

      <!-- Neighboring Island Hub Cross-Links -->
      <section class="bg-gradient-to-r from-ocean-950 via-ocean-900 to-jungle-950 rounded-3xl text-white p-6 sm:p-10 space-y-5">
        <div class="max-w-2xl space-y-1.5">
          <span class="text-xs font-bold uppercase tracking-wider text-amber-300">
            Central Visayas 4-Island Loop
          </span>
          <h2 class="font-display text-2xl sm:text-3xl font-bold">
            Combine {{ hub.shortName.replace(' Tours', '') }} With Neighboring Islands
          </h2>
          <p class="text-xs sm:text-sm text-slate-300">
            Explore our dedicated private-tour hubs across Cebu, Bohol, Siquijor, and Dumaguete.
          </p>
        </div>

        <div class="flex flex-wrap gap-2.5">
          <RouterLink
            v-for="rel in relatedHubs"
            :key="rel.slug"
            :to="`/${rel.slug}`"
            class="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs sm:text-sm font-bold text-white transition-colors inline-flex items-center gap-2"
          >
            <MapPin class="w-3.5 h-3.5 text-ocean-300" />
            <span>{{ rel.shortName }}</span>
          </RouterLink>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { MapPin, Sparkles, Calendar, Compass, ArrowRight } from 'lucide-vue-next'
import TourCard from '../components/tours/TourCard.vue'
import { seoHubs, getSeoHubBySlug, getToursForSeoHub } from '../data/seoHubs'
import { tourPackages, type TourPackage } from '../data/tours'
import { blogPosts } from '../data/blog'
import { reviews } from '../data/reviews'
import { useCurrency } from '../composables/useCurrency'
import { useBookingModal } from '../composables/useBookingModal'
import { applySeo, buildIslandHubSchema } from '../composables/useSeo'

const props = defineProps<{
  hubSlug?: string
}>()

const route = useRoute()
const { formatMoney, isForeignCurrency, referenceNote } = useCurrency()
const { openBookingModal } = useBookingModal()

const activeSlug = computed(() => {
  if (props.hubSlug) return props.hubSlug
  const param = route.params.hubSlug
  if (typeof param === 'string' && param) return param
  return route.path.replace(/^\/+|\/+$/g, '')
})

const hub = computed(() => getSeoHubBySlug(activeSlug.value))
const allToursCount = computed(() => tourPackages.length)

const matchedTours = computed(() => {
  if (!hub.value) return []
  return getToursForSeoHub(hub.value, tourPackages)
})

const relatedGuides = computed(() => {
  if (!hub.value) return []
  return hub.value.relatedBlogSlugs
    .map(slug => blogPosts.find(p => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 3)
})

const relatedHubs = computed(() => {
  if (!hub.value) return []
  const explicit = hub.value.relatedHubSlugs
    .map(slug => getSeoHubBySlug(slug))
    .filter((h): h is NonNullable<typeof h> => Boolean(h))
  if (explicit.length > 0) return explicit
  return seoHubs.filter(h => h.slug !== hub.value?.slug).slice(0, 5)
})

const featuredReviews = computed(() => reviews.slice(0, 3))

function isEstimatedTour(tour: TourPackage): boolean {
  return Boolean((tour as TourPackage & { isEstimatedRate?: boolean }).isEstimatedRate)
}

watchEffect(() => {
  if (!hub.value) return
  applySeo({
    title: hub.value.metaTitle,
    description: hub.value.metaDescription,
    canonicalPath: `/${hub.value.slug}`,
    image: hub.value.heroImage,
    imageAlt: hub.value.heroImageAlt,
    schema: buildIslandHubSchema(hub.value, matchedTours.value)
  })
})
</script>
