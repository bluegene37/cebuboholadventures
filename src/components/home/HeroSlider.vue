<template>
  <!-- Gene - Oct 1, 2026: Authentic Sydney theme full-width hero slider component reproducing the 4 original slides, 5000ms auto-rotation, glassmorphic controls, and touch navigation from WordPress backup. -->
  <!-- Gene - Dec, 24, 2026: expand hero to full viewport height without max-h cap and track cursor for particles -->
  <!--
  <section
    class="relative w-full min-h-[620px] lg:min-h-[720px] h-[85vh] max-h-[860px] flex items-center justify-center overflow-hidden bg-slate-950 select-none"
    role="region"
    aria-roledescription="carousel"
    aria-label="Genexis Travel Featured Highlights"
    tabindex="0"
    @keydown.left="prevSlide"
    @keydown.right="nextSlide"
    @mouseenter="pauseAutoplay"
    @mouseleave="startAutoplay"
    @touchstart="onTouchStart"
    @touchend="onTouchEnd"
  >
  -->
  <!-- Gene - Dec, 24, 2026: expand hero to true 100svh full screen behind transparent header -->
  <!--
  <section
    ref="heroSectionRef"
    class="relative w-full min-h-[calc(100svh-5rem)] md:min-h-[calc(100svh-7.5rem)] flex items-center justify-center overflow-hidden bg-slate-950 select-none"
  -->
  <section
    ref="heroSectionRef"
    class="relative w-full min-h-screen min-h-[100svh] flex items-center justify-center overflow-hidden bg-slate-950 select-none"
    role="region"
    aria-roledescription="carousel"
    aria-label="Genexis Travel Featured Highlights"
    tabindex="0"
    @keydown.left="prevSlide"
    @keydown.right="nextSlide"
    @mouseenter="pauseAutoplay"
    @mousemove="onPointerMove"
    @mouseleave="onPointerLeave"
    @touchstart="onTouchStart"
    @touchend="onTouchEnd"
  >
    <!-- Gene - Dec, 25, 2026: announce slide transitions politely for screen readers -->
    <p class="sr-only" aria-live="polite">
      Slide {{ currentSlideIndex + 1 }} of {{ slides.length }}: {{ currentSlide.title }}
    </p>

    <!-- Slides Track / Transition Container -->
    <div class="absolute inset-0 z-0">
      <div
        v-for="(slide, index) in slides"
        :key="slide.id"
        class="absolute inset-0 transition-opacity duration-1000 ease-in-out"
        :class="currentSlideIndex === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'"
        :aria-hidden="currentSlideIndex !== index"
      >
        <!-- Gene - Dec, 24, 2026: brighten hero photo and soften scrim so slides stay crisp and vivid -->
        <!--
        <img
          :src="slide.image"
          :alt="slide.title"
          class="w-full h-full object-cover object-center filter brightness-[0.82] transition-transform duration-[6000ms] ease-out"
          :class="currentSlideIndex === index ? 'scale-105' : 'scale-100'"
          :loading="index === 0 ? 'eager' : 'lazy'"
        />

        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-black/35"></div>
        <div class="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-slate-950/70"></div>
        -->
        <!-- Gene - Dec, 24, 2026: alternate slow Ken Burns zoom-in and zoom-out across hero slides -->
        <!--
        <img
          :src="slide.image"
          :alt="slide.title"
          class="w-full h-full object-cover object-center brightness-[1.03] contrast-[1.05] saturate-[1.08] transition-transform duration-[7000ms] ease-out"
          :class="currentSlideIndex === index ? 'scale-[1.02]' : 'scale-100'"
          :loading="index === 0 ? 'eager' : 'lazy'"
        />
        -->
        <!-- Gene - Dec, 24, 2026: defer off-screen slides and serve WebP via picture for faster LCP -->
        <!--
        <img
          :src="slide.image"
          :alt="slide.title"
          class="w-full h-full object-cover object-center brightness-[1.03] contrast-[1.05] saturate-[1.08] will-change-transform"
          :class="slideZoomClass(index)"
          :loading="index === 0 ? 'eager' : 'lazy'"
        />
        -->
        <picture v-if="loadedSlides.has(index)" class="block w-full h-full">
          <source :srcset="slide.webpImage" type="image/webp" />
          <img
            :src="slide.image"
            :alt="slide.title"
            width="1024"
            height="576"
            class="w-full h-full object-cover object-center brightness-[1.03] contrast-[1.05] saturate-[1.08] will-change-transform"
            :class="slideZoomClass(index)"
            :loading="index === 0 ? 'eager' : 'lazy'"
            :fetchpriority="index === 0 ? 'high' : 'low'"
            :decoding="index === 0 ? 'sync' : 'async'"
          />
        </picture>

        <!-- Light Sydney-style scrim with slightly darker top band for transparent nav contrast -->
        <!--
        <div class="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-slate-950/12 to-slate-950/55"></div>
        -->
        <!-- Gene - Dec, 24, 2026: soft deep-lagoon atmospheric tint keeps blue ocean photos vivid -->
        <!-- <div class="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-950/12 to-slate-950/55"></div> -->
        <!-- Gene - Dec, 25, 2026: deepen mid/bottom scrim slightly so hero copy and buttons stay clear over bright sand -->
        <!-- <div class="absolute inset-0 bg-gradient-to-b from-ocean-950/45 via-ocean-950/10 to-ocean-950/60"></div> -->
        <div class="absolute inset-0 bg-gradient-to-b from-ocean-950/55 via-ocean-950/20 to-ocean-950/75"></div>
      </div>
    </div>

    <!-- Gene - Dec, 24, 2026: pass active slide particle theme (ocean bubbles or sunset bokeh/fireflies) -->
    <!--
    <HeroParticles :pointer-x="pointerX" :pointer-y="pointerY" />
    -->
    <HeroParticles :pointer-x="pointerX" :pointer-y="pointerY" :theme="currentSlide.particleTheme" />

    <!-- Active Slide Content Overlay -->
    <!-- Gene - Dec, 24, 2026: widen Sydney-style hero container to 1440px -->
    <!--
    <div class="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center flex flex-col items-center justify-center w-full h-full">
    -->
    <!-- Gene - Dec, 24, 2026: extra top padding keeps headline clear of the fixed transparent header -->
    <!--
    <div class="relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-20 text-center flex flex-col items-center justify-center">
    -->
    <div class="relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-28 sm:pt-32 md:pt-36 pb-20 sm:pb-24 text-center flex flex-col items-center justify-center">
      <!-- Trust Pill -->
      <!-- Gene - Dec, 24, 2026: replace unverified DOT badge with authentic founding year and regions -->
      <!--
      <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-semibold mb-6 shadow-sm animate-fade-in">
        <ShieldCheck class="w-4 h-4 text-emerald-400" />
        <span>DOT-Accredited Tour Operator</span>
        <span class="w-1.5 h-1.5 rounded-full bg-white/40"></span>
        <span class="text-ocean-200">100% Private Charters</span>
      </div>
      -->
      <!-- Gene - Dec, 24, 2026: show verified DOT accreditation under E.S. Happy Tours, Est. 2017, and Siquijor coverage -->
      <!--
      <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-semibold mb-6 shadow-sm animate-fade-in">
        <ShieldCheck class="w-4 h-4 text-emerald-400" />
        <span>Est. 2016 - Cebu, Bohol &amp; Negros</span>
        <span class="w-1.5 h-1.5 rounded-full bg-white/40"></span>
        <span class="text-ocean-200">100% Private Tours</span>
      </div>
      -->
      <!-- Gene - Dec, 24, 2026: include Negros in hero trust pill -->
      <!--
      <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-semibold mb-6 shadow-sm animate-fade-in">
        <ShieldCheck class="w-4 h-4 text-emerald-400" />
        <span>DOT-Accredited · Est. 2017 · Cebu, Bohol &amp; Siquijor</span>
        <span class="w-1.5 h-1.5 rounded-full bg-white/40"></span>
        <span class="text-ocean-200">100% Private Tours</span>
      </div>
      -->
      <!-- Gene - Dec, 24, 2026: frosted pill backing keeps badge clear over bright photos -->
      <!--
      <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-semibold mb-6 shadow-sm animate-fade-in">
        <ShieldCheck class="w-4 h-4 text-emerald-400" />
        <span>DOT-Accredited · Est. 2017 · Cebu, Bohol, Negros &amp; Siquijor</span>
        <span class="w-1.5 h-1.5 rounded-full bg-white/40"></span>
        <span class="text-ocean-200">100% Private Tours</span>
      </div>
      -->
      <!-- Gene - Dec, 25, 2026: wrap hero trust pill cleanly on small mobile viewports without stray separator dots -->
      <!--
      <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ocean-950/40 backdrop-blur-md border border-white/25 text-white text-xs sm:text-sm font-semibold mb-6 shadow-sm animate-fade-in">
        <ShieldCheck class="w-4 h-4 text-emerald-400" />
        <span>Private Visayas Tours · Cebu, Bohol, Negros &amp; Siquijor</span>
        <span class="w-1.5 h-1.5 rounded-full bg-white/50"></span>
        <span class="text-ocean-200">Partnered with Local Operators</span>
      </div>
      -->
      <div class="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 py-1.5 rounded-full bg-ocean-950/55 backdrop-blur-md border border-white/25 text-white text-[11px] sm:text-sm font-semibold mb-6 shadow-md animate-fade-in">
        <span class="inline-flex items-center gap-1.5">
          <ShieldCheck class="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Private Visayas Tours · Cebu, Bohol, Negros &amp; Siquijor</span>
        </span>
        <span class="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-white/50"></span>
        <span class="text-ocean-200">Partnered with Local Operators</span>
      </div>

      <!-- Slide Title & Subtitle Transition -->
      <Transition name="slide-fade" mode="out-in">
        <!-- Gene - Dec, 24, 2026: wider Sydney-style headline block with coral accent rule and crisp text shadow -->
        <!--
        <div :key="currentSlideIndex" class="flex flex-col items-center text-center max-w-4xl">
          <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] drop-shadow-md">
            {{ currentSlide.title }}
          </h1>

          <p class="mt-4 sm:mt-5 text-base sm:text-xl lg:text-2xl text-ocean-100 max-w-2xl font-medium leading-relaxed drop-shadow">
            {{ currentSlide.subtitle }}
          </p>
        -->
        <div :key="currentSlideIndex" class="flex flex-col items-center text-center max-w-5xl">
          <!-- Gene - Dec, 24, 2026: editorial serif hero headline with lagoon-emerald-coral accent bar -->
          <!-- <h1 class="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white tracking-tight leading-[1.1] [text-shadow:0_2px_20px_rgba(0,0,0,0.65)]"> -->
          <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white tracking-tight leading-[1.08] [text-shadow:0_2px_22px_rgba(6,50,64,0.65)]">
            {{ currentSlide.title }}
          </h1>

          <!-- <div class="w-20 h-1 bg-coral-500 rounded-full my-5 shadow-md" aria-hidden="true"></div> -->
          <div class="w-24 h-1 bg-gradient-to-r from-ocean-300 via-jungle-300 to-coral-400 rounded-full my-5 shadow-md" aria-hidden="true"></div>

          <p class="text-lg sm:text-xl lg:text-2xl text-white/95 max-w-3xl font-medium leading-relaxed [text-shadow:0_2px_14px_rgba(6,50,64,0.65)]">
            {{ currentSlide.subtitle }}
          </p>

          <!-- Slide Action Buttons -->
          <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            <RouterLink
              :to="currentSlide.primaryBtnUrl"
              class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 active:scale-95 text-white font-bold text-base shadow-lg sunset-btn-glow transition-all duration-200 flex items-center justify-center gap-2"
            >
              <span>{{ currentSlide.primaryBtnText }}</span>
              <ArrowRight class="w-5 h-5" />
            </RouterLink>

            <!-- Gene - Dec, 25, 2026: fix invalid Tailwind bg-white/18 class and give secondary CTA clear dark frosted backing -->
            <!--
            <button
              v-if="currentSlide.secondaryBtnAction === 'modal'"
              type="button"
              class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/18 hover:bg-white/28 active:scale-95 text-white font-bold text-base backdrop-blur-md border border-white/35 shadow-md transition-all duration-200 flex items-center justify-center gap-2"
              @click="openBookingModal()"
            >
              <Calendar class="w-5 h-5 text-ocean-200" />
              <span>{{ currentSlide.secondaryBtnText }}</span>
            </button>

            <RouterLink
              v-else-if="currentSlide.secondaryBtnUrl"
              :to="currentSlide.secondaryBtnUrl"
              class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/18 hover:bg-white/28 active:scale-95 text-white font-bold text-base backdrop-blur-md border border-white/35 shadow-md transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Sparkles class="w-5 h-5 text-amber-200" />
              <span>{{ currentSlide.secondaryBtnText }}</span>
            </RouterLink>
            -->
            <button
              v-if="currentSlide.secondaryBtnAction === 'modal'"
              type="button"
              class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-ocean-950/55 hover:bg-ocean-950/75 active:scale-95 text-white font-bold text-base backdrop-blur-md border border-white/40 shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
              @click="openBookingModal()"
            >
              <Calendar class="w-5 h-5 text-ocean-200" />
              <span>{{ currentSlide.secondaryBtnText }}</span>
            </button>

            <RouterLink
              v-else-if="currentSlide.secondaryBtnUrl"
              :to="currentSlide.secondaryBtnUrl"
              class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-ocean-950/55 hover:bg-ocean-950/75 active:scale-95 text-white font-bold text-base backdrop-blur-md border border-white/40 shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Sparkles class="w-5 h-5 text-amber-200" />
              <span>{{ currentSlide.secondaryBtnText }}</span>
            </RouterLink>
          </div>
        </div>
      </Transition>

      <!-- Trust Badges Overlay Bar at Bottom -->
      <!-- Gene - Dec, 24, 2026: give trust strip a light frosted backing so labels read cleanly over bright photos -->
      <!--
      <div class="mt-12 sm:mt-16 pt-6 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 max-w-4xl text-left w-full">
      -->
      <div class="mt-12 sm:mt-16 bg-ocean-950/40 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-4 sm:px-6 sm:py-5 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 max-w-5xl text-left w-full shadow-lg">
        <!-- Gene - Dec, 25, 2026: replace unverified 5,000+ / all-included / 48h free cancellation claims -->
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-ocean-300 shrink-0">
            <CheckCircle class="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <p class="text-white text-xs sm:text-sm font-bold">100% Private</p>
            <!-- <p class="text-slate-300 text-[11px]">No sharing with strangers</p> -->
            <p class="text-slate-300 text-[11px]">Dedicated vehicle for your group</p>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-amber-300 shrink-0">
            <Sparkles class="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <!-- <p class="text-white text-xs sm:text-sm font-bold">Zero Hidden Fees</p> -->
            <!-- <p class="text-slate-300 text-[11px]">All permits & gear included</p> -->
            <p class="text-white text-xs sm:text-sm font-bold">Clear Package Rates</p>
            <!-- Gene - Dec, 25, 2026: tighten mobile subtitle so add-ons never hyphen-breaks mid-word -->
            <!-- <p class="text-slate-300 text-[11px]">Inclusions &amp; add-ons listed upfront</p> -->
            <p class="text-slate-200 text-[11px]">Inclusions &amp; fees listed upfront</p>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-emerald-300 shrink-0">
            <Star class="w-4 h-4 sm:w-5 sm:h-5 fill-emerald-300" />
          </div>
          <div>
            <!-- <p class="text-white text-xs sm:text-sm font-bold">5.0 ★ Rated</p> -->
            <!-- <p class="text-slate-300 text-[11px]">5,000+ happy adventurers</p> -->
            <p class="text-white text-xs sm:text-sm font-bold">4 Visayas Islands</p>
            <p class="text-slate-300 text-[11px]">Cebu, Bohol, Negros &amp; Siquijor</p>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-sky-300 shrink-0">
            <Clock class="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <!-- <p class="text-white text-xs sm:text-sm font-bold">Free Cancellation</p> -->
            <!-- <p class="text-slate-300 text-[11px]">Up to 48 hours prior</p> -->
            <p class="text-white text-xs sm:text-sm font-bold">No Card Required</p>
            <p class="text-slate-300 text-[11px]">Confirm dates before any deposit</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Navigation Arrows (Left / Right) - desktop/tablet only so mobile CTAs stay unobstructed -->
    <!-- Gene - Dec, 25, 2026: hide side arrows on small mobile screens where they overlapped the main CTA button -->
    <!--
    <button
      type="button"
      class="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-200 transform hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-ocean-400"
      aria-label="Previous Slide"
      @click="prevSlide"
    >
      <ChevronLeft class="w-6 h-6 sm:w-7 sm:h-7" />
    </button>

    <button
      type="button"
      class="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-200 transform hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-ocean-400"
      aria-label="Next Slide"
      @click="nextSlide"
    >
      <ChevronRight class="w-6 h-6 sm:w-7 sm:h-7" />
    </button>
    -->
    <button
      type="button"
      class="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-ocean-950/45 hover:bg-ocean-950/70 text-white backdrop-blur-md border border-white/25 items-center justify-center transition-all duration-200 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-ocean-400"
      aria-label="Previous Slide"
      @click="prevSlide"
    >
      <ChevronLeft class="w-6 h-6" />
    </button>

    <button
      type="button"
      class="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-ocean-950/45 hover:bg-ocean-950/70 text-white backdrop-blur-md border border-white/25 items-center justify-center transition-all duration-200 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-ocean-400"
      aria-label="Next Slide"
      @click="nextSlide"
    >
      <ChevronRight class="w-6 h-6" />
    </button>

    <!-- Pagination Dots & Scroll Down Cue -->
    <!-- Gene - Dec, 25, 2026: raise pagination dots above the tucked Trip Vibe dock on homepage -->
    <!-- <div class="absolute bottom-4 z-30 flex flex-col items-center gap-2"> -->
    <div class="absolute bottom-10 sm:bottom-14 z-30 flex flex-col items-center gap-2">
      <button
        type="button"
        class="w-9 h-9 rounded-full bg-slate-950/30 hover:bg-slate-950/55 border border-white/25 text-white backdrop-blur-sm flex items-center justify-center transition-all hover:translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-ocean-400"
        aria-label="Scroll to overview"
        @click="scrollToIntro"
      >
        <ChevronDown class="w-4 h-4" />
      </button>
      <div class="flex items-center gap-2.5" role="tablist" aria-label="Slider Pagination">
        <button
          v-for="(slide, index) in slides"
          :key="'dot-' + slide.id"
          type="button"
          role="tab"
          :aria-selected="currentSlideIndex === index"
          :aria-label="'Go to slide ' + (index + 1) + ': ' + slide.title"
          class="h-2.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ocean-400"
          :class="currentSlideIndex === index ? 'w-8 bg-coral-500' : 'w-2.5 bg-white/50 hover:bg-white/80'"
          @click="goToSlide(index)"
        ></button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Gene - Oct 1, 2026: HeroSlider script setup handling Sydney theme slides, 5-second interval timer, touch swipe detection, and booking modal triggers.
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  CheckCircle,
  Sparkles,
  Star,
  Clock,
  ArrowRight,
  Calendar
} from 'lucide-vue-next'
import { useBookingModal } from '../../composables/useBookingModal'
// Gene - Dec, 24, 2026: import lightweight particle overlay
import HeroParticles from './HeroParticles.vue'

const { openBookingModal } = useBookingModal()
const heroSectionRef = ref<HTMLElement | null>(null)
const pointerX = ref<number | null>(null)
const pointerY = ref<number | null>(null)

function onPointerMove(e: MouseEvent) {
  const rect = heroSectionRef.value?.getBoundingClientRect()
  if (!rect) return
  pointerX.value = e.clientX - rect.left
  pointerY.value = e.clientY - rect.top
}

function onPointerLeave() {
  pointerX.value = null
  pointerY.value = null
  startAutoplay()
}

function scrollToIntro() {
  const el = document.getElementById('home-intro')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

interface Slide {
  id: number
  image: string
  // Gene - Dec, 24, 2026: WebP hero sibling for faster LCP
  webpImage: string
  title: string
  subtitle: string
  primaryBtnText: string
  primaryBtnUrl: string
  secondaryBtnText?: string
  secondaryBtnUrl?: string
  secondaryBtnAction?: 'modal' | 'link'
  particleTheme: 'ocean' | 'sunset'
}

// Authentic 4 slides extracted from WordPress Sydney theme configuration in database.sql
const slides: Slide[] = [
  {
    id: 1,
    image: '/images/slider/slide-1-welcome.jpg',
    webpImage: '/images/slider/slide-1-welcome.webp',
    // Gene - Dec, 24, 2026: rebrand hero slide 1 and slide 2 titles to Genexis Travel across 4 islands
    // title: 'Welcome to Cebu Bohol Adventure',
    title: 'Welcome to Genexis Travel',
    subtitle: 'Private tours across Cebu, Bohol, Negros & Siquijor',
    primaryBtnText: 'Check Rates & Packages',
    primaryBtnUrl: '/tours',
    secondaryBtnText: 'Customize Itinerary',
    secondaryBtnUrl: '/customize-itinerary',
    secondaryBtnAction: 'link',
    particleTheme: 'ocean'
  },
  {
    id: 2,
    image: '/images/slider/slide-2-kawasan.jpg',
    webpImage: '/images/slider/slide-2-kawasan.webp',
    // title: 'We Offer Cebu Tour Packages & Car Rental',
    title: 'We Offer Visayas Tour Packages & Car Rental',
    subtitle: 'The More... The Cheaper...',
    primaryBtnText: 'View All Rates',
    primaryBtnUrl: '/tours',
    secondaryBtnText: 'Request Custom Quote',
    secondaryBtnAction: 'modal',
    particleTheme: 'sunset'
  },
  {
    id: 3,
    image: '/images/slider/slide-3-whaleshark.jpg',
    webpImage: '/images/slider/slide-3-whaleshark.webp',
    // Gene - Dec, 24, 2026: list all 4 islands in slide 3 headline
    // title: 'We Customize Your Itinerary to Cebu, Bohol & Neighboring Islands',
    title: 'We Customize Your Itinerary to Cebu, Bohol, Negros & Siquijor',
    subtitle: 'Tell us your travel concerns, your budget, your needs.',
    primaryBtnText: 'Design Your Itinerary',
    primaryBtnUrl: '/customize-itinerary',
    secondaryBtnText: 'Book Private Charter',
    secondaryBtnAction: 'modal',
    particleTheme: 'ocean'
  },
  {
    id: 4,
    image: '/images/slider/slide-4-chocohills.jpg',
    webpImage: '/images/slider/slide-4-chocohills.webp',
    // Gene - Dec, 25, 2026: keep slide 4 aligned with current Genexis Travel partner setup
    // title: 'Years of Experience Traveling with Hundreds of Adventurers',
    // subtitle: 'We want you also in our adventure',
    title: 'Explore Cebu, Bohol, Negros & Siquijor Your Way',
    subtitle: 'Private vehicles, flexible pacing, and trusted local partners',
    primaryBtnText: 'Explore Tour Packages',
    primaryBtnUrl: '/tours',
    secondaryBtnText: 'Know Us More',
    secondaryBtnUrl: '/about',
    secondaryBtnAction: 'link',
    particleTheme: 'sunset'
  }
]

const currentSlideIndex = ref(0)
// Gene - Dec, 24, 2026: keep outgoing slide zoomed while it fades out so scale never snaps
const leavingSlideIndex = ref<number | null>(null)
// Gene - Dec, 24, 2026: load only slide 0 up front so slides 1-3 do not fight for bandwidth
const loadedSlides = ref<Set<number>>(new Set([0]))
const currentSlide = computed(() => slides[currentSlideIndex.value])

let autoplayTimer: ReturnType<typeof setInterval> | null = null
let leaveTimer: ReturnType<typeof setTimeout> | null = null
let preloadTimer: ReturnType<typeof setTimeout> | null = null
const SLIDER_SPEED = 5000 // 5000ms authentic Sydney slider speed

function ensureSlideLoaded(idx: number) {
  if (!loadedSlides.value.has(idx)) {
    const next = new Set(loadedSlides.value)
    next.add(idx)
    loadedSlides.value = next
  }
}

function transitionToSlide(nextIndex: number) {
  if (nextIndex === currentSlideIndex.value) return
  ensureSlideLoaded(nextIndex)
  ensureSlideLoaded((nextIndex + 1) % slides.length)
  leavingSlideIndex.value = currentSlideIndex.value
  currentSlideIndex.value = nextIndex
  if (leaveTimer) {
    clearTimeout(leaveTimer)
  }
  leaveTimer = setTimeout(() => {
    leavingSlideIndex.value = null
    leaveTimer = null
  }, 1050)
}

function slideZoomClass(index: number): string {
  if (index !== currentSlideIndex.value && index !== leavingSlideIndex.value) {
    return index % 2 === 0 ? 'scale-100' : 'scale-[1.14]'
  }
  return index % 2 === 0 ? 'hero-zoom-in' : 'hero-zoom-out'
}

/*
function nextSlide() {
  currentSlideIndex.value = (currentSlideIndex.value + 1) % slides.length
}

function prevSlide() {
  currentSlideIndex.value = (currentSlideIndex.value - 1 + slides.length) % slides.length
}

function goToSlide(index: number) {
  currentSlideIndex.value = index
}
*/
function nextSlide() {
  transitionToSlide((currentSlideIndex.value + 1) % slides.length)
}

function prevSlide() {
  transitionToSlide((currentSlideIndex.value - 1 + slides.length) % slides.length)
}

function goToSlide(index: number) {
  transitionToSlide(index)
}

function startAutoplay() {
  stopAutoplay()
  autoplayTimer = setInterval(() => {
    nextSlide()
  }, SLIDER_SPEED)
}

function stopAutoplay() {
  if (autoplayTimer) {
    clearInterval(autoplayTimer)
    autoplayTimer = null
  }
}

function pauseAutoplay() {
  stopAutoplay()
}

// Touch swipe gestures for mobile
let touchStartX = 0
let touchEndX = 0

function onTouchStart(e: TouchEvent) {
  touchStartX = e.changedTouches[0].screenX
  pauseAutoplay()
}

function onTouchEnd(e: TouchEvent) {
  touchEndX = e.changedTouches[0].screenX
  handleSwipe()
  startAutoplay()
}

function handleSwipe() {
  const diff = touchEndX - touchStartX
  if (diff > 50) {
    prevSlide()
  } else if (diff < -50) {
    nextSlide()
  }
}

onMounted(() => {
  startAutoplay()
  // Gene - Dec, 24, 2026: warm up slide 1 after initial paint settles
  preloadTimer = setTimeout(() => {
    ensureSlideLoaded(1)
    preloadTimer = null
  }, 1800)
})

onUnmounted(() => {
  stopAutoplay()
  if (leaveTimer) {
    clearTimeout(leaveTimer)
    leaveTimer = null
  }
  if (preloadTimer) {
    clearTimeout(preloadTimer)
    preloadTimer = null
  }
})
</script>

<style scoped>
/* Gene - Dec, 24, 2026: slow Ken Burns zoom-in and zoom-out keyframes for hero slides */
@keyframes heroKenBurnsIn {
  from {
    transform: scale(1) translate3d(0, 0, 0);
  }
  to {
    transform: scale(1.14) translate3d(0, -1.2%, 0);
  }
}

@keyframes heroKenBurnsOut {
  from {
    transform: scale(1.14) translate3d(0, -1%, 0);
  }
  to {
    transform: scale(1) translate3d(0, 0, 0);
  }
}

.hero-zoom-in {
  animation: heroKenBurnsIn 9s ease-in-out infinite alternate;
}

.hero-zoom-out {
  animation: heroKenBurnsOut 9s ease-in-out infinite alternate;
}

@media (prefers-reduced-motion: reduce) {
  .hero-zoom-in,
  .hero-zoom-out {
    animation: none;
  }
}

.slide-fade-enter-active {
  transition: all 0.5s ease-out;
}
.slide-fade-leave-active {
  transition: all 0.3s ease-in;
}
.slide-fade-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
