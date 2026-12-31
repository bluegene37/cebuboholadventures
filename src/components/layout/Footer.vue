<!-- Gene - Dec, 24, 2026: update Footer with real contact numbers, email, address, social links, and TP01-TP09 links -->
<!--
Previous Footer.vue replaced to swap out placeholder phone/email/DOT license numbers for authentic WordPress details.
-->
<template>
  <!-- Gene - Dec, 24, 2026: deep lagoon-to-emerald twilight footer -->
  <!-- Gene - Dec, 25, 2026: add extra bottom spacing on desktop so the floating Quick Contact dock stays clear of footer meta -->
  <!-- <footer class="bg-gradient-to-br from-ocean-950 via-[#083847] to-jungle-950 text-ocean-100/85 pt-16 pb-12 border-t border-ocean-900/70" aria-labelledby="footer-heading"> -->
  <footer class="bg-gradient-to-br from-ocean-950 via-[#083847] to-jungle-950 text-ocean-100/85 pt-16 pb-16 md:pb-20 border-t border-ocean-900/70" aria-labelledby="footer-heading">
    <h2 id="footer-heading" class="sr-only">Footer</h2>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- 4-Column Grid on Desktop, 1-Column on Mobile -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-white/10">
        <!-- Column 1: Brand Overview & Social Links -->
        <div class="flex flex-col gap-4">
          <!-- Gene - Dec, 24, 2026: show the refined horizontal logo on a clean light badge for dark-footer contrast -->
          <!--
          <RouterLink to="/" class="flex items-center gap-3 group w-fit">
            <img src="/images/logo.png" alt="Cebu Bohol Adventure Logo" class="w-10 h-10 object-contain drop-shadow" />
            <div class="flex flex-col">
              <span class="text-lg font-extrabold text-white tracking-tight">
                Cebu Bohol <span class="text-ocean-400">Adventure</span>
              </span>
              <span class="text-[10px] font-bold tracking-widest uppercase text-slate-400">
                Est. {{ siteConfig.foundedYear }} - Private Tours
              </span>
            </div>
          </RouterLink>
          -->
          <!-- Gene - Dec, 24, 2026: restore original palm-tree logo + Est. 2016 wordmark in footer -->
          <!--
          <RouterLink to="/" class="flex flex-col items-start gap-2 group w-fit" aria-label="Cebu Bohol Adventure Home">
            <div class="bg-white/95 group-hover:bg-white rounded-2xl px-3.5 py-2 shadow-sm transition-colors">
              <img
                src="/images/cba-logo-horizontal.png"
                alt="Cebu Bohol Adventure"
                width="720"
                height="249"
                class="h-10 sm:h-11 w-auto object-contain"
              />
            </div>
            <span class="text-[10px] font-bold tracking-widest uppercase text-slate-400 pl-1">
              Est. {{ siteConfig.foundedYear }} - Private Tours
            </span>
          </RouterLink>
          -->
          <RouterLink to="/" class="flex items-center gap-3 group w-fit" aria-label="Genexis Travel Home">
            <!-- Gene - Dec, 24, 2026: rebrand footer logo alt text and wordmark to Genexis Travel -->
            <img src="/images/logo.png" alt="Genexis Travel Logo" width="44" height="44" loading="lazy" decoding="async" class="w-11 h-11 object-contain drop-shadow shrink-0" />
            <div class="flex flex-col">
              <span class="text-lg font-extrabold text-white tracking-tight">
                Genexis <span class="text-ocean-400">Travel</span>
              </span>
              <span class="text-[10px] font-bold tracking-widest uppercase text-slate-400">
                Est. {{ siteConfig.foundedYear }} - Visayas Private Tours
              </span>
            </div>
          </RouterLink>

          <p class="text-sm text-slate-400 leading-relaxed">
            Affordable private tour packages, car and van rentals, and custom itineraries across Cebu, Bohol, Negros, and Siquijor.
          </p>

          <div class="mt-1 space-y-2.5">
            <!-- Gene - Dec, 25, 2026: clarify Genexis Travel coordinates through partners instead of claiming E.S. Happy Tours ownership or 50-unit fleet -->
            <!--
            <div class="flex items-start gap-2.5 p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm">
              <ShieldCheck class="w-5 h-5 text-jungle-400 shrink-0 mt-0.5" />
              <div class="text-xs">
                <span class="font-bold text-white block">DOT-Accredited · {{ siteConfig.legalOperator }}</span>
                <span class="text-slate-400">{{ totalFleetUnits }}-Unit Private Fleet - 100% Private Tours</span>
              </div>
            </div>
            -->
            <div class="flex items-start gap-2.5 p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm">
              <ShieldCheck class="w-5 h-5 text-jungle-400 shrink-0 mt-0.5" />
              <div class="text-xs">
                <span class="font-bold text-white block">100% Private Tours · {{ siteConfig.brandName }}</span>
                <span class="text-slate-400">Coordinated directly with regional ground partners</span>
              </div>
            </div>

            <!-- Gene - Dec, 25, 2026: sitewide links to regional ground partners -->
            <!-- Gene - Dec, 30, 2026: route partner links to /about#partners so visitors stay on Genexis Travel to inquire -->
            <div class="p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm space-y-2">
              <!-- Gene - Dec, 30, 2026: label Cebu Bohol Adventure and E.S. Happy Tours as exclusive local partners -->
              <span class="block text-[10px] font-bold uppercase tracking-wider text-ocean-200/80">
                Exclusive Local Partners
              </span>
              <div class="space-y-2">
                <div v-for="partner in siteConfig.partners" :key="partner.id" class="text-xs">
                  <span class="block text-[11px] text-slate-400">{{ partner.regionLabel }}</span>
                  <!--
                  <a
                    v-if="partner.url"
                    :href="partner.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 font-semibold text-white hover:text-ocean-300 transition-colors"
                  >
                    <span>{{ partner.name }}</span>
                    <ExternalLink class="w-3 h-3 shrink-0" />
                  </a>
                  -->
                  <RouterLink
                    to="/about#partners"
                    class="inline-flex items-center gap-1 font-semibold text-white hover:text-ocean-300 transition-colors"
                  >
                    <span>{{ partner.name }}</span>
                  </RouterLink>
                </div>
              </div>
            </div>

            <!-- Gene - Dec, 24, 2026: remove partner social links from footer -->
            <!--
            <div class="flex items-center gap-2 pt-1">
              <a
                :href="siteConfig.social.facebook"
                target="_blank"
                rel="noopener noreferrer"
                class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-[#1877F2] text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Facebook Page"
              >
                <Facebook class="w-4 h-4" />
              </a>
              <a
                :href="siteConfig.social.instagram"
                target="_blank"
                rel="noopener noreferrer"
                class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-pink-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram class="w-4 h-4" />
              </a>
              <a
                :href="siteConfig.social.twitter"
                target="_blank"
                rel="noopener noreferrer"
                class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-sky-500 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Twitter @TravelWithCBA"
              >
                <Twitter class="w-4 h-4" />
              </a>
              <a
                :href="siteConfig.social.youtube"
                target="_blank"
                rel="noopener noreferrer"
                class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="YouTube Channel"
              >
                <Youtube class="w-4 h-4" />
              </a>
            </div>
            -->
          </div>
        </div>

        <!-- Column 2: Signature Adventures -->
        <div>
          <h3 class="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Tour Packages
          </h3>
          <ul class="space-y-2.5 text-sm" role="list">
            <li v-for="tour in signatureTours" :key="tour.slug">
              <RouterLink
                :to="`/tours/${tour.slug}`"
                class="flex items-center justify-between group text-slate-400 hover:text-ocean-400 transition-colors py-0.5 gap-2"
              >
                <span class="truncate group-hover:translate-x-1 transition-transform duration-150">
                  {{ tour.name }}
                </span>
                <span
                  v-if="tour.badge"
                  class="px-1.5 py-0.5 text-[10px] font-semibold rounded bg-ocean-900 text-ocean-300 border border-ocean-800 shrink-0"
                >
                  {{ tour.badge }}
                </span>
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Column 3: Top Destinations -->
        <div>
          <h3 class="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Destinations
          </h3>
          <ul class="space-y-2.5 text-sm" role="list">
            <li v-for="dest in destinationsList" :key="dest.name">
              <RouterLink
                :to="dest.link"
                class="flex flex-col group text-slate-400 hover:text-ocean-400 transition-colors py-0.5"
              >
                <span class="font-medium text-slate-300 group-hover:text-ocean-300 group-hover:translate-x-1 transition-all duration-150">
                  {{ dest.name }}
                </span>
                <span class="text-xs text-slate-500">
                  {{ dest.tag }}
                </span>
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Column 4: Contact & Office Info -->
        <div>
          <h3 class="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Contact & Office
          </h3>
          <ul class="space-y-3.5 text-sm text-slate-400" role="list">
            <!-- Phone Lines -->
            <!-- Gene - Dec, 24, 2026: make both phone numbers clickable and guard when env vars are unset -->
            <li v-if="siteConfig.primaryPhone">
              <!--
              <a
                :href="`tel:+${siteConfig.whatsappNumber}`"
                class="flex items-start gap-3 hover:text-ocean-400 transition-colors group"
              >
                <div class="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 group-hover:bg-ocean-600 group-hover:text-white transition-colors shrink-0">
                  <Phone class="w-4 h-4" />
                </div>
                <div>
                  <span class="block text-xs text-slate-500">Call Us</span>
                  <span class="font-semibold text-slate-200 group-hover:text-white tabular-nums block text-xs">
                    {{ siteConfig.primaryPhone }}
                  </span>
                  <span class="text-[11px] text-slate-400 tabular-nums block">
                    {{ siteConfig.secondaryPhone }}
                  </span>
                </div>
              </a>
              -->
              <div class="flex items-start gap-3 group">
                <div class="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 shrink-0">
                  <Phone class="w-4 h-4" />
                </div>
                <div>
                  <span class="block text-xs text-slate-500">Call Us</span>
                  <a
                    :href="`tel:+${siteConfig.primaryDigits}`"
                    class="font-semibold text-slate-200 hover:text-ocean-400 tabular-nums block text-xs transition-colors"
                  >
                    {{ siteConfig.primaryPhone }}
                  </a>
                  <a
                    v-if="siteConfig.secondaryPhone"
                    :href="`tel:+${siteConfig.secondaryDigits}`"
                    class="text-[11px] text-slate-400 hover:text-ocean-400 tabular-nums block transition-colors"
                  >
                    {{ siteConfig.secondaryPhone }}
                  </a>
                </div>
              </div>
            </li>

            <!-- Gene - Dec, 30, 2026: restore env-driven WhatsApp and optional Messenger / Google Business links in footer -->
            <li v-if="whatsappUrl">
              <a
                :href="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-start gap-3 hover:text-jungle-400 transition-colors group"
              >
                <div class="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 group-hover:bg-jungle-600 group-hover:text-white transition-colors shrink-0">
                  <MessageSquare class="w-4 h-4" />
                </div>
                <div>
                  <span class="block text-xs text-slate-500">WhatsApp Chat</span>
                  <span class="font-semibold text-slate-200 group-hover:text-white tabular-nums text-xs">
                    {{ siteConfig.whatsappDisplay }}
                  </span>
                </div>
              </a>
            </li>

            <li v-if="siteConfig.messengerUrl">
              <a
                :href="siteConfig.messengerUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-start gap-3 hover:text-sky-400 transition-colors group"
              >
                <div class="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 group-hover:bg-[#0084FF] group-hover:text-white transition-colors shrink-0">
                  <Send class="w-4 h-4" />
                </div>
                <div>
                  <span class="block text-xs text-slate-500">Messenger</span>
                  <span class="font-semibold text-slate-200 group-hover:text-white text-xs">
                    Message Genexis Travel
                  </span>
                </div>
              </a>
            </li>

            <li v-if="siteConfig.googleBusinessUrl">
              <a
                :href="siteConfig.googleBusinessUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-start gap-3 hover:text-ocean-400 transition-colors group"
              >
                <div class="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 group-hover:bg-ocean-600 group-hover:text-white transition-colors shrink-0">
                  <ExternalLink class="w-4 h-4" />
                </div>
                <div>
                  <span class="block text-xs text-slate-500">Google Profile</span>
                  <span class="font-semibold text-slate-200 group-hover:text-white text-xs">
                    View on Google Maps
                  </span>
                </div>
              </a>
            </li>

            <!-- Email -->
            <!-- Gene - Dec, 24, 2026: hide email row when env email is unset -->
            <li v-if="siteConfig.email">
              <a
                :href="siteConfig.buildMailtoUrl('Tour Inquiry from Genexis Travel Website')"
                class="flex items-start gap-3 hover:text-ocean-400 transition-colors group"
              >
                <div class="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 group-hover:bg-ocean-600 group-hover:text-white transition-colors shrink-0">
                  <Mail class="w-4 h-4" />
                </div>
                <div class="min-w-0">
                  <span class="block text-xs text-slate-500">Email Inquiries</span>
                  <!-- Gene - Dec, 24, 2026: show primary and CC inquiry addresses from siteConfig -->
                  <!--
                  <span class="font-medium text-slate-200 group-hover:text-white text-xs break-all">
                    {{ siteConfig.email }}
                  </span>
                  -->
                  <span class="font-medium text-slate-200 group-hover:text-white text-xs break-all block">
                    {{ siteConfig.inquiryEmailTo }}
                  </span>
                  <span
                    v-for="ccEmail in siteConfig.inquiryEmailCcList"
                    :key="ccEmail"
                    class="block text-[11px] text-slate-400 break-all"
                  >
                    {{ ccEmail }}
                  </span>
                </div>
              </a>
            </li>

            <!-- Operating Hours -->
            <li class="flex items-start gap-3">
              <div class="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                <Clock class="w-4 h-4" />
              </div>
              <div>
                <span class="block text-xs text-slate-500">Operating Hours</span>
                <span class="text-xs text-slate-300">{{ siteConfig.operatingHours }}</span>
              </div>
            </li>

            <!-- Service Areas -->
            <!-- Gene - Dec, 25, 2026: show service coverage instead of partner street address -->
            <li class="flex items-start gap-3">
              <div class="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                <MapPin class="w-4 h-4" />
              </div>
              <div>
                <!-- <span class="block text-xs text-slate-500">Address</span> -->
                <!-- <span class="text-xs text-slate-300 leading-relaxed">{{ siteConfig.address }}</span> -->
                <span class="block text-xs text-slate-500">Service Areas</span>
                <span class="text-xs text-slate-300 leading-relaxed">Cebu, Bohol, Negros (Dumaguete &amp; Sipalay) &amp; Siquijor</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Bar -->
      <!-- Gene - Dec, 25, 2026: raise footer bottom bar link contrast against dark lagoon background -->
      <!-- <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500"> -->
      <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ocean-200/75">
        <div>
          <span>&copy; {{ siteConfig.foundedYear }} - 2026 {{ siteConfig.brandName }}. All rights reserved.</span>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <RouterLink to="/" class="hover:text-slate-300 transition-colors">Home</RouterLink>
          <RouterLink to="/tours" class="hover:text-slate-300 transition-colors">Rates & Packages</RouterLink>
          <RouterLink to="/customize-itinerary" class="hover:text-slate-300 transition-colors">Customize Itinerary</RouterLink>
          <!-- Gene - Dec, 24, 2026: add interactive Maps link and keep Pay Here hidden for now -->
          <!-- <RouterLink to="/payment" class="hover:text-slate-300 transition-colors">Pay Here</RouterLink> -->
          <RouterLink to="/maps" class="hover:text-slate-300 transition-colors">Maps</RouterLink>
          <RouterLink to="/blog" class="hover:text-slate-300 transition-colors">Blog</RouterLink>
          <RouterLink to="/destinations" class="hover:text-slate-300 transition-colors">Travel Helps</RouterLink>
          <RouterLink to="/about" class="hover:text-slate-300 transition-colors">About Us</RouterLink>
          <RouterLink to="/contact" class="hover:text-slate-300 transition-colors">Contact</RouterLink>
        </div>
      </div>

      <!-- Gene - Dec, 24, 2026: creator credit, version number, and build release day/time -->
      <div class="mt-5 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-ocean-200/75">
        <p>
          Created by Gene ·
          <a
            href="https://genexis.dev/"
            target="_blank"
            rel="noopener noreferrer"
            class="text-ocean-300 hover:text-white font-semibold underline decoration-ocean-400/50 underline-offset-4 transition-colors"
          >
            genexis.dev
          </a>
        </p>

        <div class="flex flex-wrap items-center justify-center gap-2 tabular-nums">
          <span class="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-ocean-100 font-semibold">
            v{{ appVersion }}
          </span>
          <span v-if="appReleasedAt" class="text-ocean-200/75">
            Released {{ appReleasedAt }}
          </span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: wire footer links and contacts through siteConfig and fleet totals
import { RouterLink } from 'vue-router'
// Gene - Dec, 25, 2026: add ExternalLink icon for regional partner links
/*
import {
  ShieldCheck,
  Phone,
  // MessageSquare,
  Mail,
  Clock,
  MapPin
  // Gene - Dec, 24, 2026: unused after removing partner social links
  // Facebook,
  // Instagram,
  // Twitter,
  // Youtube
} from 'lucide-vue-next'
*/
// Gene - Dec, 30, 2026: bring back MessageSquare and Send icons for env-driven WhatsApp and Messenger footer links
import {
  ShieldCheck,
  Phone,
  MessageSquare,
  Send,
  Mail,
  Clock,
  MapPin,
  ExternalLink
} from 'lucide-vue-next'
import { siteConfig } from '../../data/siteConfig'
// Gene - Dec, 25, 2026: unused after removing unverified 50-unit fleet badge
// import { totalFleetUnits } from '../../data/fleet'

// Gene - Dec, 24, 2026: read build-time version and release day/time injected by Vite
const appVersion = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '1.0.0'
const appReleasedAt = typeof __APP_RELEASED_AT__ !== 'undefined' ? __APP_RELEASED_AT__ : ''

// Gene - Dec, 30, 2026: restore WhatsApp footer link using Genexis Travel greeting when env number is set
// const whatsappUrl = siteConfig.buildWhatsAppUrl(
//   'Hello Cebu Bohol Adventure! I would like to inquire about a tour.'
// )
const whatsappUrl = siteConfig.buildWhatsAppUrl(
  'Hello Genexis Travel! I would like to inquire about a private tour.'
)

// Gene - Dec, 24, 2026: update footer badges to GTP codes
const signatureTours = [
  {
    name: 'Oslob + Tumalog + Sumilon',
    slug: 'oslob-whale-shark-tumalog-falls',
    // badge: 'GENE-TP01'
    badge: 'GTP01'
  },
  // Gene - Dec, 24, 2026: swap hidden classic GTP02/GTP03 for active 2026 best-sellers GTP11/GTP21
  /*
  {
    name: 'Whale Shark + Canyoneering',
    slug: 'oslob-whale-shark-kawasan-canyoneering',
    // badge: 'GENE-TP02'
    badge: 'GTP02'
  },
  {
    name: 'Mactan Island Hopping',
    slug: 'mactan-island-hopping-day-tour',
    // badge: 'GENE-TP03'
    badge: 'GTP03'
  },
  */
  {
    name: '1 Day Cebu City (UNLI Lechon)',
    slug: '1-day-cebu-city-unli-lechon',
    badge: 'GTP11'
  },
  {
    name: '3D2N Moalboal, Oslob & Bohol',
    slug: '3d2n-cebu-bohol-twin-island-tour',
    badge: 'GTP21'
  },
  {
    name: 'Bohol Countryside Day Tour',
    slug: 'bohol-countryside-tour',
    // badge: 'GENE-TP06'
    badge: 'GTP06'
  },
  {
    name: 'Canyoneering + Kawasan Falls',
    slug: 'kawasan-falls-canyoneering',
    // badge: 'GENE-TP07'
    badge: 'GTP07'
  },
  {
    name: 'Cebu & Mactan Twin City',
    slug: 'cebu-mactan-twin-city-tour',
    // badge: 'GENE-TP08'
    badge: 'GTP08'
  },
  {
    name: 'Pescador + Sardine Run',
    slug: 'moalboal-sardine-run-turtle-snorkeling',
    // badge: 'GENE-TP09'
    badge: 'GTP09'
  }
]

// Gene - Dec, 24, 2026: split Negros and Siquijor into dedicated category links
/*
const destinationsList = [
  { name: 'Oslob & Sumilon', tag: 'Whale Sharks & Sandbar', link: '/tours?search=Oslob' },
  { name: 'Badian & Kawasan', tag: 'Canyoneering & Waterfalls', link: '/tours?search=Kawasan' },
  // Gene - Dec, 25, 2026: swap hidden Mactan island hopping link for active Cebu City & Highlands
  // { name: 'Mactan Islands', tag: 'Caohagan, Hilutungan & Nalusuan', link: '/tours?search=Mactan' },
  { name: 'Cebu City & Highlands', tag: 'Sirao, Temple of Leah & Heritage', link: '/tours?search=Cebu%20City' },
  { name: 'Bohol & Panglao', tag: 'Chocolate Hills & Tarsiers', link: '/tours?category=bohol' },
  { name: 'Negros & Siquijor', tag: 'Custom Neighboring Island Tours', link: '/customize-itinerary' }
]
*/
// Gene - Dec, 31, 2026: point footer destination links directly to dedicated indexable SEO hub URLs
/*
const destinationsList = [
  { name: 'Oslob & Sumilon', tag: 'Whale Sharks & Sandbar', link: '/tours?search=Oslob' },
  { name: 'Badian & Kawasan', tag: 'Canyoneering & Waterfalls', link: '/tours?search=Kawasan' },
  // Gene - Dec, 25, 2026: swap hidden Mactan island hopping link for active Cebu City & Highlands
  // { name: 'Mactan Islands', tag: 'Caohagan, Hilutungan & Nalusuan', link: '/tours?search=Mactan' },
  { name: 'Cebu City & Highlands', tag: 'Sirao, Temple of Leah & Heritage', link: '/tours?search=Cebu%20City' },
  { name: 'Bohol & Panglao', tag: 'Chocolate Hills & Tarsiers', link: '/tours?category=bohol' },
  // Gene - Dec, 24, 2026: scope Negros footer link to Dumaguete and Sipalay
  // { name: 'Negros & Dumaguete', tag: 'Manjuyod Sand Bar & Apo Island', link: '/tours?category=negros' },
  { name: 'Dumaguete & Sipalay', tag: 'Private Van Tours from Dumaguete', link: '/tours?category=negros' },
  { name: 'Siquijor Island', tag: 'Paliton Beach & Cambugahay Falls', link: '/tours?category=siquijor' }
]
*/
const destinationsList = [
  { name: 'Cebu Tours', tag: 'City, Highlands & South Cebu', link: '/cebu-tours' },
  { name: 'Bohol Tours', tag: 'Chocolate Hills, Tarsiers & Loboc', link: '/bohol-tours' },
  { name: 'Siquijor Tours', tag: 'Cambugahay Falls & Paliton Beach', link: '/siquijor-tours' },
  { name: 'Dumaguete Tours', tag: 'Valencia, Manjuyod & Heritage', link: '/dumaguete-tours' },
  { name: 'Oslob Whale Shark Tours', tag: 'Tan-awan, Tumalog & Sumilon', link: '/oslob-tours' },
  { name: 'Moalboal & Kawasan Tours', tag: 'Sardine Run & Canyoneering', link: '/moalboal-tours' },
  { name: 'Panglao & Balicasag Tours', tag: 'Dolphins & Turtle Reefs', link: '/panglao-tours' },
  { name: 'Apo Island & Sipalay Tours', tag: 'Sea Turtles & Tinagong Dagat', link: '/apo-island-tours' }
]
</script>
