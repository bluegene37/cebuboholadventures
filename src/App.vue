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

    <!-- Floating phone/email buttons (desktop) and Quick Action Bar (mobile) -->
    <FloatingContact />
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
import { defineAsyncComponent, ref, watch } from 'vue'
import Navbar from './components/layout/Navbar.vue'
import Footer from './components/layout/Footer.vue'
import FloatingContact from './components/layout/FloatingContact.vue'
import { useBookingModal } from './composables/useBookingModal'
// Gene - Dec, 24, 2026: lazy-load Saved Trips drawer on first open
import { useFavorites } from './composables/useFavorites'

const BookingModal = defineAsyncComponent(() => import('./components/common/BookingModal.vue'))
const FavoritesDrawer = defineAsyncComponent(() => import('./components/common/FavoritesDrawer.vue'))
const { isModalOpen } = useBookingModal()
const { isFavoritesOpen } = useFavorites()
const hasOpenedModal = ref(false)
const hasOpenedFavorites = ref(false)

watch(isModalOpen, (open) => {
  if (open) {
    hasOpenedModal.value = true
  }
})

watch(isFavoritesOpen, (open) => {
  if (open) {
    hasOpenedFavorites.value = true
  }
})
</script>

