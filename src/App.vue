<!-- Gene - Oct 1, 2026: Wrapped application with Navbar, responsive main routed view, Footer, BookingModal, and FloatingContact. -->
<!--
<template>
  <div class="min-h-screen flex flex-col bg-slate-50">
    <router-view />
  </div>
</template>

<script setup lang="ts">
</script>
-->

<template>
  <!-- Gene - Dec, 24, 2026: warm pearl-sand shell and lazy-mounted Saved Trips drawer -->
  <!-- <div class="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-ocean-500 selection:text-white"> -->
  <div class="min-h-screen flex flex-col bg-sand-50 text-slate-900 font-sans antialiased selection:bg-ocean-500 selection:text-white">
    <!-- Gene - Dec, 24, 2026: skip link for keyboard users and lazy-mount BookingModal on first open -->
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-ocean-700 focus:text-white focus:font-bold focus:shadow-lg"
    >
      Skip to main content
    </a>

    <!-- Sticky Glassmorphic Navbar -->
    <Navbar />

    <!-- Gene - Dec, 25, 2026: subtle offline banner when browsing cached itineraries without signal -->
    <OfflineBanner />

    <!-- Main Content Routed View with bottom padding for mobile quick contact bar -->
    <!-- <main class="flex-grow pb-16 md:pb-0"> -->
    <main id="main-content" tabindex="-1" class="flex-grow pb-16 md:pb-0">
      <router-view />
    </main>

    <!-- 4-Column Footer -->
    <Footer />

    <!-- Global Accessible Booking Modal -->
    <!-- <BookingModal /> -->
    <BookingModal v-if="hasOpenedModal" />

    <!-- Saved Trips Wishlist Drawer -->
    <FavoritesDrawer v-if="hasOpenedFavorites" />

    <!-- Gene - Dec, 25, 2026: lazy global Cmd+K search palette and tour comparison UI -->
    <CommandPalette v-if="hasOpenedSearch" />
    <CompareBar v-if="compareCount > 0" />
    <CompareModal v-if="hasOpenedCompare" />

    <!-- Floating phone/email buttons (desktop) and Quick Action Bar (mobile) -->
    <FloatingContact />

    <!-- Gene - Dec, 30, 2026: Vercel Web Analytics for page views and booking conversion events -->
    <!-- Gene - Dec, 31, 2026: mount Analytics only on client after hydration so SSR markup matches cleanly -->
    <!-- <Analytics /> -->
    <Analytics v-if="isClientMounted" />
  </div>
</template>

<script setup lang="ts">
// Gene - Oct 1, 2026: Layout shell integration with Navbar, Footer, BookingModal, and FloatingContact.
// Gene - Dec, 24, 2026: defer BookingModal chunk until a visitor opens it
/*
import Navbar from './components/layout/Navbar.vue'
import Footer from './components/layout/Footer.vue'
import BookingModal from './components/common/BookingModal.vue'
import FloatingContact from './components/layout/FloatingContact.vue'
*/
import { defineAsyncComponent, ref, watch, onMounted, onUnmounted } from 'vue'
import Navbar from './components/layout/Navbar.vue'
import Footer from './components/layout/Footer.vue'
import FloatingContact from './components/layout/FloatingContact.vue'
import OfflineBanner from './components/common/OfflineBanner.vue'
import { useBookingModal } from './composables/useBookingModal'
// Gene - Dec, 24, 2026: lazy-load Saved Trips drawer on first open
import { useFavorites } from './composables/useFavorites'
// Gene - Dec, 25, 2026: wire global Cmd+K command search and compare modal
import { useGlobalSearch } from './composables/useGlobalSearch'
import { useCompare } from './composables/useCompare'
// Gene - Dec, 30, 2026: mount Vercel Web Analytics in root layout
import { Analytics } from '@vercel/analytics/vue'

const BookingModal = defineAsyncComponent(() => import('./components/common/BookingModal.vue'))
const FavoritesDrawer = defineAsyncComponent(() => import('./components/common/FavoritesDrawer.vue'))
const CommandPalette = defineAsyncComponent(() => import('./components/common/CommandPalette.vue'))
const CompareBar = defineAsyncComponent(() => import('./components/tours/CompareBar.vue'))
const CompareModal = defineAsyncComponent(() => import('./components/tours/CompareModal.vue'))

const { isModalOpen } = useBookingModal()
const { isFavoritesOpen } = useFavorites()
const { isSearchOpen, toggleSearch } = useGlobalSearch()
const { compareCount, isCompareModalOpen } = useCompare()

const hasOpenedModal = ref(false)
const hasOpenedFavorites = ref(false)
const hasOpenedSearch = ref(false)
const hasOpenedCompare = ref(false)
// Gene - Dec, 31, 2026: track client mount for hydration-safe Analytics rendering
const isClientMounted = ref(false)

watch(isModalOpen, (open) => {
  if (open) hasOpenedModal.value = true
})

watch(isFavoritesOpen, (open) => {
  if (open) hasOpenedFavorites.value = true
})

watch(isSearchOpen, (open) => {
  if (open) hasOpenedSearch.value = true
})

watch(isCompareModalOpen, (open) => {
  if (open) hasOpenedCompare.value = true
})

function handleGlobalShortcut(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    hasOpenedSearch.value = true
    toggleSearch()
  }
}

onMounted(() => {
  // Gene - Dec, 31, 2026: flip client-mounted flag after hydration
  isClientMounted.value = true
  window.addEventListener('keydown', handleGlobalShortcut)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleGlobalShortcut)
})
</script>

