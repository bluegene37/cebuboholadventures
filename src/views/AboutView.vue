<!-- Gene - Dec, 24, 2026: replace placeholder About content with real story, Mission/Vision, team photos, 50-unit fleet, and social links -->
<!--
Previous AboutView.vue replaced to match authentic WordPress About page (post 1021) without fabricated DOT numbers.
-->
<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 sm:space-y-24">
    <!-- HERO HEADER -->
    <div class="text-center max-w-3xl mx-auto space-y-4">
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ocean-50 text-ocean-700 text-xs sm:text-sm font-bold border border-ocean-200/60">
        <ShieldCheck class="w-4 h-4 text-emerald-600" />
        <span>Est. {{ siteConfig.foundedYear }} - Cebu, Bohol, Negros &amp; Siquijor</span>
      </div>
      <h1 class="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
        Who We Are: <span class="text-ocean-600">{{ siteConfig.brandName }}</span>
      </h1>
      <p class="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
        Fun-loving locals who enjoy exciting adventures with safe, reliable travel. We arrange affordable private tours and car services across Cebu and neighboring islands.
      </p>
    </div>

    <!-- STATS BAR -->
    <div class="bg-gradient-to-r from-slate-900 to-ocean-950 text-white rounded-3xl p-6 sm:p-10 shadow-lg grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
      <div class="space-y-1">
        <p class="text-3xl sm:text-4xl font-black text-ocean-300">15+ Yrs</p>
        <p class="text-xs sm:text-sm font-semibold text-slate-200">Collective Experience</p>
        <p class="text-[11px] text-slate-400">Operations &amp; tour management</p>
      </div>

      <div class="space-y-1">
        <p class="text-3xl sm:text-4xl font-black text-amber-300">{{ totalFleetUnits }}</p>
        <p class="text-xs sm:text-sm font-semibold text-slate-200">Fleet Vehicles</p>
        <p class="text-[11px] text-slate-400">Vans, SUVs, sedans &amp; coasters</p>
      </div>

      <div class="space-y-1">
        <p class="text-3xl sm:text-4xl font-black text-emerald-300">{{ siteConfig.foundedYear }}</p>
        <p class="text-xs sm:text-sm font-semibold text-slate-200">Launched</p>
        <p class="text-[11px] text-slate-400">Lapu-Lapu City, Cebu</p>
      </div>

      <div class="space-y-1">
        <p class="text-3xl sm:text-4xl font-black text-sky-300">4</p>
        <p class="text-xs sm:text-sm font-semibold text-slate-200">Visayas Provinces</p>
        <p class="text-[11px] text-slate-400">Cebu, Bohol, Negros &amp; Siquijor</p>
      </div>
    </div>

    <!-- STORY & MISSION / VISION -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div class="lg:col-span-7 space-y-5">
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
          Our Story
        </span>
        <h2 class="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
          Built from the Ground Up by Local Drivers &amp; Planners
        </h2>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          Cebu Bohol Adventure was officially launched in December {{ siteConfig.foundedYear }} by Ely Boy Sumaya (also behind ES-Happy Tours). Back in the early 2000s, Kuya Ely started out driving a taxi cab in Cebu. After meeting repeat visitors who trusted him with their trips, he turned that hands-on driving experience into a dedicated private tour and car rental service.
        </p>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          With over 15 years of collective experience in management and travel operations (from driving tours ourselves to coordinating online bookings for guests from different countries), our goal stays simple: give you a safe, convenient, and affordable ride with plenty of great selfies to bring home.
        </p>

        <div class="pt-2 flex flex-wrap items-center gap-3">
          <RouterLink
            to="/tours"
            class="px-6 py-3.5 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-sm shadow transition-all inline-flex items-center gap-2"
          >
            <span>Check Our Tour Packages</span>
            <ArrowRight class="w-4 h-4" />
          </RouterLink>
          <RouterLink
            :to="`/blog/cebu-bohol-adventure-know-your-agency-know-their-history`"
            class="px-5 py-3.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm transition-colors"
          >
            Read Full History Story
          </RouterLink>
        </div>
      </div>

      <div class="lg:col-span-5 space-y-4">
        <div class="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-2">
          <span class="text-xs font-bold uppercase tracking-wider text-ocean-600">Mission</span>
          <h3 class="text-lg font-extrabold text-slate-900">Sharing the Philippines</h3>
          <p class="text-sm text-slate-600 leading-relaxed">{{ siteConfig.mission }}</p>
        </div>

        <div class="bg-ocean-900 text-white rounded-3xl p-6 sm:p-7 shadow-sm space-y-2">
          <span class="text-xs font-bold uppercase tracking-wider text-ocean-300">Vision</span>
          <h3 class="text-lg font-extrabold text-white">Your Travel Companion</h3>
          <p class="text-sm text-ocean-100 leading-relaxed">{{ siteConfig.vision }}</p>
        </div>
      </div>
    </section>

    <!-- MEET OUR TEAM -->
    <section class="space-y-8">
      <div class="text-center max-w-2xl mx-auto space-y-2">
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
          Meet Our Team
        </span>
        <h2 class="text-2xl sm:text-4xl font-black text-slate-900">
          The People Behind Your Trip
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        <div
          v-for="member in teamMembers"
          :key="member.id"
          class="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col"
        >
          <div class="aspect-[4/3] bg-slate-100 overflow-hidden">
            <img
              :src="member.image"
              :alt="member.name"
              class="w-full h-full object-cover object-top"
              loading="lazy"
            />
          </div>
          <div class="p-6 flex-1 flex flex-col justify-between space-y-3">
            <div class="space-y-1.5">
              <h3 class="text-xl font-black text-slate-900">{{ member.name }}</h3>
              <p class="text-xs font-bold uppercase tracking-wider text-ocean-600">{{ member.role }}</p>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">{{ member.bio }}</p>
            </div>
            <a
              v-if="member.link"
              :href="member.link"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-xs font-bold text-[#1877F2] hover:underline pt-2 border-t border-slate-100"
            >
              <Facebook class="w-3.5 h-3.5" />
              <span>Connect on Facebook</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- OUR FLEET -->
    <section class="space-y-8">
      <div class="text-center max-w-3xl mx-auto space-y-2">
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
          Our Fleet - {{ totalFleetUnits }} Units Total
        </span>
        <h2 class="text-2xl sm:text-4xl font-black text-slate-900">
          Private Air-Conditioned Vehicles
        </h2>
        <p class="text-sm sm:text-base text-slate-600">
          We run private sedans, SUVs, Hi-Ace vans, and mini-buses across Cebu, Bohol, Negros Oriental, and Negros Occidental.
        </p>
      </div>

      <!-- Fleet Summary Counts -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          v-for="cat in fleetCategories"
          :key="cat.label"
          class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-1"
        >
          <div class="flex items-center justify-between">
            <Car class="w-5 h-5 text-ocean-600" />
            <span class="text-xs font-bold text-slate-400">{{ cat.capacity }}</span>
          </div>
          <p class="text-3xl font-black text-slate-900 pt-2">{{ cat.units }} units</p>
          <p class="text-sm font-bold text-ocean-700">{{ cat.label }}</p>
          <p class="text-xs text-slate-500">{{ cat.models }}</p>
        </div>
      </div>

      <!-- Sample Fleet Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        <div
          v-for="vehicle in fleetVehicles"
          :key="vehicle.id"
          class="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col"
        >
          <div class="aspect-[16/10] bg-slate-100 overflow-hidden">
            <img
              :src="vehicle.image"
              :alt="vehicle.name"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
            <div class="space-y-2">
              <h3 class="text-lg font-extrabold text-slate-900">{{ vehicle.name }}</h3>
              <ul class="space-y-1 text-xs text-slate-600">
                <li><strong>Brand / Type:</strong> {{ vehicle.brandType }}</li>
                <li><strong>Year Model:</strong> {{ vehicle.yearModel }}</li>
                <li><strong>Transmission:</strong> {{ vehicle.transmission }}</li>
                <li><strong>Condition:</strong> {{ vehicle.mileage }}</li>
              </ul>
              <p class="text-xs text-slate-500 pt-1">{{ vehicle.features }}</p>
            </div>

            <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <span v-if="vehicle.fullDayRental" class="text-xs font-bold text-slate-800">
                From PHP {{ vehicle.fullDayRental.toLocaleString() }}/day*
              </span>
              <span v-else class="text-xs font-semibold text-slate-500">Custom route quote</span>
              <button
                type="button"
                class="px-3.5 py-2 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white text-xs font-bold transition-colors"
                @click="openBookingModal(undefined, 4, `Vehicle Rental Inquiry: ${vehicle.name}`)"
              >
                Ask Quote
              </button>
            </div>
          </div>
        </div>
      </div>

      <p class="text-xs text-slate-500 text-center">
        * Reference full-day rental rate shown from our standard Cebu lineup. Actual quotes depend on route, hours, and current fuel prices.
      </p>
    </section>

    <!-- CONNECT ON SOCIAL -->
    <section class="bg-slate-100 rounded-3xl p-8 sm:p-10 border border-slate-200 space-y-6 text-center">
      <div class="space-y-2">
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600">Our Social</span>
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900">Follow Our Trips &amp; Updates</h2>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
        <a
          :href="siteConfig.social.facebook"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-white rounded-2xl p-4 border border-slate-200 hover:border-blue-400 flex items-center justify-center gap-2.5 text-sm font-bold text-slate-800 transition-colors"
        >
          <Facebook class="w-5 h-5 text-[#1877F2]" />
          <span>Facebook Page</span>
        </a>
        <a
          :href="siteConfig.social.instagram"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-white rounded-2xl p-4 border border-slate-200 hover:border-pink-400 flex items-center justify-center gap-2.5 text-sm font-bold text-slate-800 transition-colors"
        >
          <Instagram class="w-5 h-5 text-pink-600" />
          <span>Instagram</span>
        </a>
        <a
          :href="siteConfig.social.twitter"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-white rounded-2xl p-4 border border-slate-200 hover:border-sky-400 flex items-center justify-center gap-2.5 text-sm font-bold text-slate-800 transition-colors"
        >
          <Twitter class="w-5 h-5 text-sky-500" />
          <span>{{ siteConfig.social.twitterHandle }}</span>
        </a>
        <a
          :href="siteConfig.social.youtube"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-white rounded-2xl p-4 border border-slate-200 hover:border-red-400 flex items-center justify-center gap-2.5 text-sm font-bold text-slate-800 transition-colors"
        >
          <Youtube class="w-5 h-5 text-red-600" />
          <span>YouTube Channel</span>
        </a>
      </div>
    </section>

    <!-- BOTTOM CTA BANNER -->
    <section class="bg-ocean-900 text-white rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-5 shadow-xl">
      <h2 class="text-2xl sm:text-4xl font-black tracking-tight">
        Ready to Plan Your Cebu or Bohol Trip?
      </h2>
      <p class="text-sm sm:text-base text-ocean-200 max-w-xl mx-auto leading-relaxed">
        Reach out to our team for tour packages, custom multi-island routes, or private vehicle rentals.
      </p>

      <div class="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
        <RouterLink
          to="/tours"
          class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-coral-500 hover:bg-coral-600 font-bold text-sm transition-all"
        >
          View All Tour Packages
        </RouterLink>
        <RouterLink
          to="/contact"
          class="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 font-bold text-sm border border-white/20 transition-all"
        >
          Contact Our Team
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: wire AboutView to teamMembers, fleet data, siteConfig, and booking modal
import { RouterLink } from 'vue-router'
import {
  ShieldCheck,
  ArrowRight,
  Car,
  Facebook,
  Instagram,
  Twitter,
  Youtube
} from 'lucide-vue-next'
import { siteConfig } from '../data/siteConfig'
import { teamMembers, fleetCategories, fleetVehicles, totalFleetUnits } from '../data/fleet'
import { useBookingModal } from '../composables/useBookingModal'

const { openBookingModal } = useBookingModal()
</script>
