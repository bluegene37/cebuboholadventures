<!-- Gene - Dec, 24, 2026: use real WhatsApp number and restore floating Facebook Messenger chat button -->
<!--
Previous FloatingContact.vue replaced to fix the placeholder WhatsApp number and bring back Messenger chat.
-->
<template>
  <div>
    <!-- Desktop Floating Contact Stack (Bottom-Right) -->
    <!--
    <aside
      class="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3"
      aria-label="Quick chat options"
    >
    -->
    <aside
      class="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3"
      aria-label="Quick contact options"
    >
      <!-- Gene - Dec, 24, 2026: replace partner FB Messenger with direct Call Hotline button -->
      <!--
      <div class="relative flex items-center group">
        <div
          class="opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 transform translate-x-1 group-hover:translate-x-0 absolute right-full mr-3 whitespace-nowrap bg-slate-900/95 backdrop-blur text-white text-xs font-semibold px-3 py-2 rounded-xl shadow-lg border border-slate-700/50"
          role="tooltip"
        >
          Message us on FB Messenger
        </div>

        <a
          :href="siteConfig.social.messenger"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-center w-12 h-12 rounded-full bg-[#0084FF] hover:bg-[#0073e6] text-white shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-400/40"
          aria-label="Open Facebook Messenger chat"
        >
          <Send class="w-5 h-5" />
        </a>
      </div>
      -->
      <!-- Gene - Dec, 24, 2026: show both phone numbers in tooltip and swap WhatsApp for Email -->
      <!--
      <div class="relative flex items-center group">
        <div
          class="opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 transform translate-x-1 group-hover:translate-x-0 absolute right-full mr-3 whitespace-nowrap bg-slate-900/95 backdrop-blur text-white text-xs font-semibold px-3 py-2 rounded-xl shadow-lg border border-slate-700/50"
          role="tooltip"
        >
          Call Hotline ({{ siteConfig.whatsappDisplay }})
        </div>

        <a
          :href="`tel:+${siteConfig.whatsappNumber}`"
          class="flex items-center justify-center w-12 h-12 rounded-full bg-ocean-600 hover:bg-ocean-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-ocean-400/40"
          aria-label="Call booking hotline"
        >
          <Phone class="w-5 h-5" />
        </a>
      </div>
      -->
      <!-- Gene - Dec, 24, 2026: guard call button if env phone numbers are unset -->
      <div v-if="siteConfig.primaryPhone" class="relative flex items-center group">
        <div
          class="opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 transform translate-x-1 group-hover:translate-x-0 absolute right-full mr-3 whitespace-nowrap bg-slate-900/95 backdrop-blur text-white text-xs font-semibold px-3 py-2 rounded-xl shadow-lg border border-slate-700/50"
          role="tooltip"
        >
          Call Us ({{ siteConfig.phoneNumbers.join(' / ') }})
        </div>

        <a
          :href="`tel:+${siteConfig.primaryDigits}`"
          class="flex items-center justify-center w-12 h-12 rounded-full bg-ocean-600 hover:bg-ocean-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-ocean-400/40"
          aria-label="Call booking hotline"
        >
          <Phone class="w-5 h-5" />
        </a>
      </div>

      <!-- Gene - Dec, 24, 2026: hide floating WhatsApp button for now -->
      <!--
      <div class="relative flex items-center group">
        <div
          class="opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 transform translate-x-1 group-hover:translate-x-0 absolute right-full mr-3 whitespace-nowrap bg-slate-900/95 backdrop-blur text-white text-xs font-semibold px-3 py-2 rounded-xl shadow-lg border border-slate-700/50 flex items-center gap-2"
          role="tooltip"
        >
          <span class="w-2 h-2 rounded-full bg-jungle-500 animate-pulse"></span>
          <span>Chat on WhatsApp ({{ siteConfig.whatsappDisplay }})</span>
        </div>

        <a
          :href="whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-emerald-400/40"
          aria-label="Open WhatsApp conversation"
        >
          <span class="absolute top-0 right-0 flex h-3.5 w-3.5">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span class="relative inline-flex rounded-full h-3.5 w-3.5 bg-jungle-500 border-2 border-white"></span>
          </span>
          <MessageSquare class="w-7 h-7" />
        </a>
      </div>
      -->
      <!-- Gene - Dec, 24, 2026: hide floating email button if env email is unset -->
      <div v-if="siteConfig.email" class="relative flex items-center group">
        <div
          class="opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 transform translate-x-1 group-hover:translate-x-0 absolute right-full mr-3 whitespace-nowrap bg-slate-900/95 backdrop-blur text-white text-xs font-semibold px-3 py-2 rounded-xl shadow-lg border border-slate-700/50"
          role="tooltip"
        >
          Email Us ({{ siteConfig.email }})
        </div>

        <a
          :href="siteConfig.buildMailtoUrl('Tour Inquiry from Cebu Bohol Adventure Website')"
          class="flex items-center justify-center w-14 h-14 rounded-full bg-coral-500 hover:bg-coral-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-coral-400/40"
          aria-label="Email Cebu Bohol Adventure"
        >
          <Mail class="w-6 h-6" />
        </a>
      </div>
    </aside>

    <!-- Mobile Persistent Quick-Action Bottom Bar -->
    <nav
      class="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-slate-200 px-3 py-2 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]"
      aria-label="Mobile Quick Actions"
    >
      <RouterLink
        to="/tours"
        class="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border border-slate-200 bg-slate-50 active:bg-slate-100 text-slate-800 font-bold text-xs transition-colors"
      >
        <Compass class="w-4 h-4 text-ocean-600" />
        <span>Tours</span>
      </RouterLink>

      <!-- Gene - Dec, 24, 2026: one-tap mobile Book button opening BookingModal from any page -->
      <button
        type="button"
        class="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-sm transition-colors"
        @click="openBookingModal()"
      >
        <Calendar class="w-4 h-4" />
        <span>Book</span>
      </button>

      <!-- Gene - Dec, 24, 2026: replace mobile Messenger shortcut with direct Call button -->
      <!--
      <a
        :href="siteConfig.social.messenger"
        target="_blank"
        rel="noopener noreferrer"
        class="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#0084FF] hover:bg-[#0073e6] text-white font-bold text-xs shadow-sm transition-colors"
      >
        <Send class="w-4 h-4" />
        <span>Messenger</span>
      </a>
      -->
      <a
        v-if="siteConfig.primaryPhone"
        :href="`tel:+${siteConfig.primaryDigits}`"
        class="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-xs shadow-sm transition-colors"
      >
        <Phone class="w-4 h-4" />
        <span>Call</span>
      </a>

      <!-- Gene - Dec, 24, 2026: replace mobile WhatsApp shortcut with Email button -->
      <!--
      <a
        :href="whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs shadow-sm transition-colors"
      >
        <MessageSquare class="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
      -->
      <a
        v-if="siteConfig.email"
        :href="siteConfig.buildMailtoUrl('Tour Inquiry from Cebu Bohol Adventure Website')"
        class="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-coral-500 hover:bg-coral-600 text-white font-bold text-xs shadow-sm transition-colors"
      >
        <Mail class="w-4 h-4" />
        <span>Email</span>
      </a>
    </nav>
  </div>
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: route floating buttons to direct phone and email (WhatsApp hidden for now)
import { RouterLink } from 'vue-router'
// Gene - Dec, 24, 2026: add Calendar icon and booking modal launcher for mobile quick bar
import { Compass, Calendar, Mail, Phone } from 'lucide-vue-next'
// import { MessageSquare } from 'lucide-vue-next'
import { siteConfig } from '../../data/siteConfig'
import { useBookingModal } from '../../composables/useBookingModal'

const { openBookingModal } = useBookingModal()

// const whatsappUrl = siteConfig.buildWhatsAppUrl(
//   'Hello Cebu Bohol Adventure! I would like to inquire about your private tour packages.'
// )
</script>
