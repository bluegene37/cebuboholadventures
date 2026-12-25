<!-- Gene - Dec, 24, 2026: restore WP page 922 regional guides, all 10 popular spot videos, 10 destinations, and photo gallery lightbox -->
<!--
Previous DestinationsView.vue replaced to match full WordPress Travel Helps & Popular Destinations page.
-->
<template>
  <!-- Gene - Dec, 25, 2026: add tropical wash header band, pass local posters to VideoCards, and unify display headings -->
  <div>
  <section class="tropical-page-band border-b border-ocean-100/70">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 sm:pb-10 text-center">
      <div class="max-w-3xl mx-auto">
        <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ocean-700 bg-white/90 px-4 py-1.5 rounded-full border border-ocean-200/70 shadow-sm">
          Visitor Guides &amp; Travel Helps
        </span>
        <h1 class="font-display text-3xl sm:text-5xl font-bold text-ocean-950 mt-4 tracking-tight">
          Popular Destinations &amp; Travel Helps
        </h1>
        <p class="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Regional guides, video previews, photo gallery, and practical tips for planning your trip around Cebu, Bohol, Negros, and Siquijor.
        </p>
      </div>
    </div>
  </section>

  <div class="py-10 sm:py-14 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <!-- Cebu & Bohol Regional Guides (WP page 922) -->
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div
        v-for="guide in regionalGuides"
        :key="guide.id"
        class="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm flex flex-col"
      >
        <div class="h-52 overflow-hidden bg-slate-100">
          <img :src="guide.image" :alt="guide.title" class="w-full h-full object-cover" loading="lazy" decoding="async" />
        </div>
        <div class="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
          <div class="space-y-2">
            <h2 class="text-2xl font-black text-slate-900">{{ guide.title }}</h2>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">{{ guide.summary }}</p>
          </div>
          <div class="pt-4 border-t border-slate-100 flex flex-wrap gap-2">
            <a
              v-for="link in guide.links"
              :key="link.label"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-ocean-50 text-slate-700 hover:text-ocean-700 text-xs font-bold inline-flex items-center gap-1 transition-colors"
            >
              <span>{{ link.label }}</span>
              <ExternalLink class="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Practical Travel Helps Cards -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
        <div class="w-10 h-10 rounded-xl bg-ocean-100 text-ocean-600 flex items-center justify-center">
          <Sun class="w-5 h-5" />
        </div>
        <h3 class="text-base font-bold text-slate-900">Best Time to Visit</h3>
        <p class="text-xs text-slate-600 leading-relaxed">
          The dry season runs from <strong>December to May</strong> with calmer seas and sunny skies. Whale sharks in Oslob and sardines in Moalboal can be seen year-round.
        </p>
      </div>

      <div class="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
        <div class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
          <Ship class="w-5 h-5" />
        </div>
        <!-- Gene - Dec, 24, 2026: expand ferry tips to cover Bohol, Negros, and Siquijor -->
        <!--
        <h3 class="text-base font-bold text-slate-900">Cebu to Bohol Ferries</h3>
        <p class="text-xs text-slate-600 leading-relaxed">
          Fastcraft ferries (OceanJet, SuperCat) run from Cebu Pier 1 to Tagbilaran Port in about 2 hours. Our team can coordinate ferry tickets with your Bohol day tour.
        </p>
        -->
        <h3 class="text-base font-bold text-slate-900">Inter-Island Ferries (Bohol, Negros &amp; Siquijor)</h3>
        <p class="text-xs text-slate-600 leading-relaxed">
          Fastcraft ferries run from Cebu Pier 1 to Tagbilaran (Bohol), with onward sea links connecting Bohol, Dumaguete (Negros Oriental), and Siquijor, plus RoRo crossings from South Cebu. Our team can line up pickup timing with your ferry arrival.
        </p>
      </div>

      <div class="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
        <div class="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
          <Luggage class="w-5 h-5" />
        </div>
        <h3 class="text-base font-bold text-slate-900">What to Bring</h3>
        <p class="text-xs text-slate-600 leading-relaxed">
          Aqua shoes or sandals, extra shirts and shorts, bottled water, waterproof pouch or dry bag, and cash for small shops and optional rentals.
        </p>
      </div>
    </section>

    <!-- Gene - Dec, 25, 2026: interactive 12-month Visayas seasons and best-months planner -->
    <VisayasSeasonsGuide />

    <!-- Popular Spots Video Gallery (all 10 videos from WP page 922) -->
    <section class="space-y-6">
      <div class="border-b border-sand-200 pb-4">
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600">Watch Before You Go</span>
        <h2 class="font-display text-2xl sm:text-3xl font-bold text-ocean-950 mt-1">Popular Spots Video Gallery</h2>
        <p class="text-xs sm:text-sm text-slate-500">Click any card to play without slowing down page load.</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Gene - Dec, 25, 2026: pass local poster photo so every destination video card loads crisp -->
        <VideoCard
          v-for="vid in popularSpotVideos"
          :key="vid.id"
          :title="vid.title"
          :subtitle="vid.subtitle"
          :url="vid.url"
          :poster="vid.poster"
        />
      </div>
    </section>

    <!-- Destination Profiles -->
    <section class="space-y-8">
      <div class="border-b border-sand-200 pb-4">
        <h2 class="font-display text-2xl sm:text-3xl font-bold text-ocean-950">Featured Destination Profiles</h2>
        <p class="text-xs sm:text-sm text-slate-500">Jump straight to private tours for any destination below.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="dest in destinations"
          :key="dest.id"
          class="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
        >
          <div class="relative h-60 overflow-hidden bg-slate-100">
            <img
              :src="dest.image"
              :alt="dest.name"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              decoding="async"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
            <div class="absolute bottom-4 left-4 right-4 text-white">
              <span class="text-[11px] font-bold uppercase tracking-wider text-ocean-300">
                {{ dest.tag }}
              </span>
              <h3 class="text-xl font-extrabold text-white">
                {{ dest.name }}
              </h3>
            </div>
          </div>

          <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {{ dest.description }}
            </p>

            <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <span class="text-xs font-semibold text-slate-500">
                {{ dest.tourCount }} {{ dest.tourCount === 1 ? 'Tour' : 'Tours' }} Available
              </span>
              <div class="flex items-center gap-3">
                <RouterLink
                  :to="destinationMapLink(dest.id)"
                  class="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-ocean-700 transition-colors"
                >
                  <MapPin class="w-3.5 h-3.5 text-ocean-600" />
                  <span>Map</span>
                </RouterLink>
                <RouterLink
                  :to="dest.tourLink"
                  class="inline-flex items-center gap-1 text-xs font-bold text-ocean-600 hover:text-ocean-700 transition-colors"
                >
                  <span>View Tours</span>
                  <ArrowRight class="w-3.5 h-3.5" />
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Tourist Spots Photo Gallery with Lightbox -->
    <section class="space-y-6">
      <div class="border-b border-sand-200 pb-4">
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600">Snapshots from the Road</span>
        <h2 class="font-display text-2xl sm:text-3xl font-bold text-ocean-950 mt-1">Tourist Spots Photo Gallery</h2>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        <button
          v-for="(photo, idx) in spotGalleryPhotos"
          :key="photo.src + idx"
          type="button"
          class="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-500"
          @click="activePhoto = photo"
        >
          <img
            :src="photo.src"
            :alt="photo.title"
            loading="lazy"
            decoding="async"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <!-- Gene - Dec, 25, 2026: show gallery captions on mobile while keeping hover reveal on desktop -->
          <!-- <div class="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/75 to-transparent text-left text-white opacity-0 group-hover:opacity-100 transition-opacity"> -->
          <div class="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/75 to-transparent text-left text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
            <p class="text-[11px] font-bold truncate">{{ photo.title }}</p>
            <p class="text-[10px] text-slate-200 truncate">{{ photo.location }}</p>
          </div>
        </button>
      </div>
    </section>

    <!-- Lightbox Modal -->
    <!-- Gene - Dec, 25, 2026: teleport lightbox to body so sticky headers stay underneath -->
    <Teleport to="body">
    <div
      v-if="activePhoto"
      ref="lightboxRef"
      class="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      @click="activePhoto = null"
    >
      <div class="relative max-w-4xl w-full space-y-3" @click.stop>
        <button
          type="button"
          class="absolute -top-12 right-0 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
          aria-label="Close photo"
          @click="activePhoto = null"
        >
          <X class="w-6 h-6" />
        </button>
        <img :src="activePhoto.src" :alt="activePhoto.title" class="w-full max-h-[80vh] object-contain rounded-2xl" />
        <div class="text-center text-white">
          <p class="text-sm font-bold">{{ activePhoto.title }}</p>
          <p class="text-xs text-slate-300">{{ activePhoto.location }}</p>
        </div>
      </div>
    </div>
    </Teleport>

    <!-- Customized Request CTA -->
    <div class="bg-gradient-to-r from-ocean-700 via-teal-600 to-jungle-700 rounded-3xl p-8 sm:p-12 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
      <div class="space-y-2 text-center sm:text-left">
        <h3 class="text-2xl sm:text-3xl font-black text-white">Have More Questions?</h3>
        <p class="text-xs sm:text-sm text-ocean-100 max-w-xl">
          Combine destinations across Cebu, Bohol, Negros, and Siquijor and our team will suggest the best route for your dates.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-3 shrink-0">
        <RouterLink
          to="/customize-itinerary"
          class="px-7 py-3.5 rounded-2xl bg-coral-500 hover:bg-coral-600 text-white font-extrabold text-sm shadow-lg transition-all"
        >
          Customize Your Route
        </RouterLink>
        <RouterLink
          to="/contact"
          class="px-6 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm border border-white/25 transition-all"
        >
          Contact Us
        </RouterLink>
      </div>
    </div>
  </div>
  </div>
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: wire regionalGuides, 10 spot videos, destinations, and lightbox photo gallery
// Gene - Dec, 24, 2026: close lightbox with Escape and lock background scroll while open
// Gene - Dec, 25, 2026: add VisayasSeasonsGuide, map deep links, and lightbox focus trap
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { Sun, Ship, Luggage, ArrowRight, ExternalLink, X, MapPin } from 'lucide-vue-next'
import VideoCard from '../components/common/VideoCard.vue'
import VisayasSeasonsGuide from '../components/destinations/VisayasSeasonsGuide.vue'
import { useFocusTrap } from '../composables/useFocusTrap'
import {
  destinations,
  regionalGuides,
  popularSpotVideos,
  spotGalleryPhotos,
  type GalleryPhoto
} from '../data/destinations'

const activePhoto = ref<GalleryPhoto | null>(null)
const lightboxRef = ref<HTMLElement | null>(null)
const isLightboxOpen = computed(() => Boolean(activePhoto.value))
useFocusTrap(lightboxRef, isLightboxOpen)

function destinationMapLink(destId: string): string {
  const spotMap: Record<string, string> = {
    oslob: '/maps?spot=oslob-whale-shark',
    badian: '/maps?spot=kawasan-falls',
    moalboal: '/maps?spot=moalboal-pescador',
    'cebu-city': '/maps?spot=cebu-city-heritage',
    bohol: '/maps?island=bohol',
    simala: '/maps?spot=simala-shrine',
    sumilon: '/maps?spot=sumilon-island',
    'negros-siquijor': '/maps?island=negros',
    siquijor: '/maps?island=siquijor'
  }
  return spotMap[destId] || '/maps'
}

function onLightboxKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && activePhoto.value) {
    activePhoto.value = null
  }
}

watch(activePhoto, (photo) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = photo ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('keydown', onLightboxKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onLightboxKeyDown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>
