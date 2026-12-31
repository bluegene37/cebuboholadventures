<!-- Gene - Dec, 24, 2026: use real WhatsApp number and restore floating Facebook Messenger chat button -->
<!--
Previous FloatingContact.vue replaced to fix the placeholder WhatsApp number and bring back Messenger chat.
-->
<template>
  <!-- Gene - Dec, 25, 2026: hide floating contact dock and mobile quick bar in print-to-PDF view -->
  <div class="no-print">
    <!-- Desktop Floating Contact Dock (Compact Collapsible Pill so it never covers cards or pricing tables) -->
    <!-- Gene - Dec, 25, 2026: replace bulky stacked desktop FABs with compact expandable Quick Contact dock -->
    <!--
    <aside
      class="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3"
      aria-label="Quick contact options"
    >
      <div v-if="siteConfig.primaryPhone" class="relative flex items-center group">
        <a :href="`tel:+${siteConfig.primaryDigits}`">Call</a>
      </div>
      <div v-if="siteConfig.email" class="relative flex items-center group">
        <a :href="siteConfig.buildMailtoUrl('Tour Inquiry from Genexis Travel Website')">Email</a>
      </div>
    </aside>
    -->
    <aside
      class="hidden md:flex fixed bottom-5 right-5 z-40 flex-col items-end gap-2.5"
      aria-label="Quick contact options"
    >
      <!-- Expandable Contact Popover -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-2 scale-95"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0 scale-100"
        leave-to-class="opacity-0 translate-y-2 scale-95"
      >
        <div
          v-if="isDockOpen"
          class="w-64 rounded-2xl bg-white/[0.98] backdrop-blur-md border border-ocean-100 shadow-2xl shadow-ocean-950/15 p-3 space-y-2"
        >
          <div class="flex items-center justify-between px-1.5 pb-1.5 border-b border-sand-200">
            <span class="text-[11px] font-bold uppercase tracking-wider text-ocean-700">Need Help Planning?</span>
            <span class="text-[10px] text-slate-400">6 AM - 10 PM</span>
          </div>

          <button
            type="button"
            class="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 text-white text-xs font-bold shadow-sm transition-all"
            @click="handleOpenModalFromDock"
          >
            <Calendar class="w-4 h-4 shrink-0" />
            <span>Send Tour Inquiry</span>
          </button>

          <!-- Gene - Dec, 30, 2026: add env-driven WhatsApp and Messenger actions inside Quick Contact popover -->
          <a
            v-if="whatsappUrl"
            :href="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
            aria-label="Chat on WhatsApp"
            @click="handleFloatingWhatsApp('floating_desktop')"
          >
            <MessageSquare class="w-4 h-4 shrink-0" />
            <span>Chat on WhatsApp</span>
          </a>

          <a
            v-if="siteConfig.messengerUrl"
            :href="siteConfig.messengerUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#0084FF] hover:bg-[#0073e6] text-white text-xs font-bold transition-colors"
            aria-label="Message on Facebook"
          >
            <Send class="w-4 h-4 shrink-0" />
            <span>Facebook Messenger</span>
          </a>

          <a
            v-if="siteConfig.primaryPhone"
            :href="`tel:+${siteConfig.primaryDigits}`"
            class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl bg-sand-50 hover:bg-ocean-50 text-ocean-950 text-xs font-semibold border border-sand-200 transition-colors"
            aria-label="Call booking hotline"
          >
            <Phone class="w-4 h-4 text-ocean-600 shrink-0" />
            <span class="tabular-nums truncate">{{ siteConfig.primaryPhone }}</span>
          </a>

          <a
            v-if="siteConfig.email"
            :href="siteConfig.buildMailtoUrl('Tour Inquiry from Genexis Travel Website')"
            class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl bg-sand-50 hover:bg-ocean-50 text-ocean-950 text-xs font-semibold border border-sand-200 transition-colors"
            aria-label="Email Genexis Travel"
          >
            <Mail class="w-4 h-4 text-coral-500 shrink-0" />
            <span class="truncate">{{ siteConfig.email }}</span>
          </a>
        </div>
      </Transition>

      <div class="flex items-center gap-2">
        <button
          v-if="showBackToTop"
          type="button"
          class="w-10 h-10 rounded-full bg-white/95 hover:bg-white text-ocean-900 border border-ocean-200/80 shadow-md hover:shadow-lg flex items-center justify-center transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-400"
          aria-label="Scroll back to top"
          @click="scrollToTop"
        >
          <ChevronUp class="w-4 h-4" />
        </button>

        <button
          type="button"
          class="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-gradient-to-r from-ocean-900 to-jungle-800 hover:from-ocean-800 hover:to-jungle-700 text-white text-xs font-bold shadow-lg shadow-ocean-950/20 border border-white/15 transition-all hover:-translate-y-0.5 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-400"
          :aria-expanded="isDockOpen"
          aria-label="Toggle quick contact menu"
          @click="isDockOpen = !isDockOpen"
        >
          <X v-if="isDockOpen" class="w-4 h-4" />
          <Phone v-else class="w-4 h-4 text-ocean-300" />
          <span>{{ isDockOpen ? 'Close' : 'Quick Contact' }}</span>
        </button>
      </div>
    </aside>

    <!-- Mobile Persistent Quick-Action Bottom Bar -->
    <!-- Gene - Dec, 24, 2026: warm pearl frosted bottom action bar -->
    <!-- <nav class="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-slate-200 px-3 py-2 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]" aria-label="Mobile Quick Actions"> -->
    <nav
      class="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-ocean-100 px-3 py-2 flex items-center gap-2 shadow-[0_-4px_16px_rgba(6,50,64,0.08)]"
      aria-label="Mobile Quick Actions"
    >
      <RouterLink
        to="/tours"
        class="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border border-sand-200 bg-sand-50 active:bg-sand-100 text-ocean-950 font-bold text-xs transition-colors"
      >
        <Compass class="w-4 h-4 text-ocean-600" />
        <span>Tours</span>
      </RouterLink>

      <!-- Gene - Dec, 24, 2026: one-tap mobile Book button opening BookingModal from any page -->
      <button
        type="button"
        class="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 text-white font-bold text-xs shadow-sm transition-colors"
        @click="openBookingModal()"
      >
        <Calendar class="w-4 h-4" />
        <span>Book</span>
      </button>

      <!-- Gene - Dec, 30, 2026: prioritize WhatsApp in mobile quick bar when configured, falling back to Email -->
      <a
        v-if="whatsappUrl"
        :href="whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-colors"
        @click="handleFloatingWhatsApp('floating_mobile')"
      >
        <MessageSquare class="w-4 h-4" />
        <span>WhatsApp</span>
      </a>

      <!-- Gene - Dec, 24, 2026: replace mobile Messenger shortcut with direct Call button -->
      <a
        v-if="siteConfig.primaryPhone"
        :href="`tel:+${siteConfig.primaryDigits}`"
        class="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-gradient-to-r from-ocean-600 to-jungle-600 hover:from-ocean-700 hover:to-jungle-700 text-white font-bold text-xs shadow-sm transition-colors"
      >
        <Phone class="w-4 h-4" />
        <span>Call</span>
      </a>

      <!-- Gene - Dec, 24, 2026: replace mobile WhatsApp shortcut with Email button -->
      <!-- Gene - Dec, 25, 2026: update mobile mailto subject to Genexis Travel -->
      <!-- :href="siteConfig.buildMailtoUrl('Tour Inquiry from Cebu Bohol Adventure Website')" -->
      <a
        v-if="!whatsappUrl && siteConfig.email"
        :href="siteConfig.buildMailtoUrl('Tour Inquiry from Genexis Travel Website')"
        class="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-jungle-600 hover:bg-jungle-700 text-white font-bold text-xs shadow-sm transition-colors"
      >
        <Mail class="w-4 h-4" />
        <span>Email</span>
      </a>
    </nav>
  </div>
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: route floating buttons to direct phone and email (WhatsApp hidden for now)
// Gene - Dec, 25, 2026: add collapsible Quick Contact dock state and scroll-to-top toggle
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
// Gene - Dec, 24, 2026: add Calendar icon and booking modal launcher for mobile quick bar
// Gene - Dec, 30, 2026: add MessageSquare and Send for env-driven WhatsApp and Messenger actions
import { Compass, Calendar, Mail, Phone, ChevronUp, X, MessageSquare, Send } from 'lucide-vue-next'
import { siteConfig } from '../../data/siteConfig'
import { useBookingModal } from '../../composables/useBookingModal'
// Gene - Dec, 30, 2026: track floating WhatsApp clicks
import { trackEvent } from '../../composables/useAnalytics'
// Gene - Dec, 31, 2026: log quick-bar WhatsApp inquiry clicks to Supabase ledger
import { captureWhatsAppLead } from '../../composables/useLeadCapture'

const { openBookingModal } = useBookingModal()
const isDockOpen = ref(false)
const showBackToTop = ref(false)
const whatsappUrl = siteConfig.buildWhatsAppUrl(
  'Hello Genexis Travel! I would like to plan a private tour.'
)

function handleOpenModalFromDock() {
  isDockOpen.value = false
  openBookingModal()
}

function handleFloatingWhatsApp(placement: 'floating_desktop' | 'floating_mobile') {
  trackEvent('whatsapp_click', { placement })
  void captureWhatsAppLead({
    tourTitle: `Quick Contact WhatsApp (${placement === 'floating_mobile' ? 'Mobile' : 'Desktop'})`,
    guests: 2
  })
}

function scrollToTop() {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function handleScroll() {
  if (typeof window === 'undefined') return
  showBackToTop.value = window.scrollY > 520
}

function handleKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isDockOpen.value) {
    isDockOpen.value = false
  }
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeyDown)
})
</script>
