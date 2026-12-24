<template>
  <!-- Gene - Dec, 24, 2026: float transparent top bar and header over homepage hero, retain colored bars on scroll -->
  <div :class="isHomeRoute ? 'fixed top-0 left-0 right-0 z-40 transition-all duration-300' : 'contents'">
  <!-- Gene - Dec, 24, 2026: add slim top contact bar and keep sticky header as a sibling so top-0 sticking stays intact -->
  <!--
  <div
    class="hidden md:block bg-ocean-950 text-slate-200 border-b border-ocean-900/80"
    aria-label="Contact and social information"
  >
  -->
  <!-- Gene - Dec, 24, 2026: hide WhatsApp chat and show both phone numbers plus email in top bar -->
  <!--
  <div
    class="hidden md:block transition-all duration-300"
    :class="isTransparent
      ? 'bg-slate-950/20 text-white border-b border-white/15 backdrop-blur-[2px] [text-shadow:0_1px_6px_rgba(0,0,0,0.45)]'
      : 'bg-ocean-950 text-slate-200 border-b border-ocean-900/80'"
    aria-label="Contact and social information"
  >
  -->
  <!-- Gene - Dec, 24, 2026: lagoon-to-emerald solid top bar gradient -->
  <div
    class="hidden md:block transition-all duration-300"
    :class="isTransparent
      ? 'bg-ocean-950/25 text-white border-b border-white/15 backdrop-blur-[2px] [text-shadow:0_1px_6px_rgba(0,0,0,0.45)]'
      : 'bg-gradient-to-r from-ocean-950 via-ocean-900 to-jungle-950 text-slate-100 border-b border-ocean-800/60'"
    aria-label="Contact information"
  >
    <div class="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 h-10 flex items-center justify-between gap-4 text-xs">
      <!-- Left Contact & Hours Cluster -->
      <div class="flex items-center gap-3 lg:gap-5 min-w-0">
        <!--
        <a
          :href="`tel:+${siteConfig.whatsappNumber}`"
          class="inline-flex items-center gap-1.5 text-slate-100 hover:text-ocean-300 font-semibold transition-colors whitespace-nowrap shrink-0"
          title="Call Booking Hotline"
        >
          <Phone class="w-3.5 h-3.5 text-ocean-400 shrink-0" />
          <span class="tabular-nums">{{ siteConfig.whatsappDisplay }}</span>
        </a>

        <a
          :href="whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <MessageSquare class="w-3.5 h-3.5 shrink-0" />
          <span>WhatsApp Chat</span>
        </a>
        -->
        <!-- Gene - Dec, 24, 2026: guard top bar phone links when env vars are unset -->
        <div v-if="siteConfig.primaryPhone" class="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
          <a
            :href="`tel:+${siteConfig.primaryDigits}`"
            class="inline-flex items-center gap-1.5 text-slate-100 hover:text-ocean-300 font-semibold transition-colors whitespace-nowrap shrink-0"
            title="Call Primary Hotline"
          >
            <Phone class="w-3.5 h-3.5 text-ocean-400 shrink-0" />
            <span class="tabular-nums">{{ siteConfig.primaryPhone }}</span>
          </a>
          <span v-if="siteConfig.secondaryPhone" class="text-slate-400/70" aria-hidden="true">/</span>
          <a
            v-if="siteConfig.secondaryPhone"
            :href="`tel:+${siteConfig.secondaryDigits}`"
            class="inline-flex items-center text-slate-100 hover:text-ocean-300 font-semibold transition-colors whitespace-nowrap shrink-0"
            title="Call Secondary Hotline"
          >
            <span class="tabular-nums">{{ siteConfig.secondaryPhone }}</span>
          </a>
        </div>

        <!-- Gene - Dec, 24, 2026: hide direct email link if env email is unset -->
        <a
          v-if="siteConfig.email"
          :href="siteConfig.buildMailtoUrl('Tour Inquiry from Cebu Bohol Adventure Website')"
          :title="`Email ${siteConfig.inquiryEmailDisplay}`"
          class="hidden lg:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          <Mail class="w-3.5 h-3.5 text-ocean-400 shrink-0" />
          <span>{{ siteConfig.email }}</span>
        </a>

        <div class="hidden xl:inline-flex items-center gap-1.5 text-slate-300 whitespace-nowrap shrink-0">
          <Clock class="w-3.5 h-3.5 text-ocean-400 shrink-0" />
          <span>{{ siteConfig.operatingHours }}</span>
        </div>
      </div>

      <!-- Right Regions & Social Cluster -->
      <div class="flex items-center gap-3 shrink-0">
        <div class="hidden 2xl:inline-flex items-center gap-1.5 text-ocean-200/90 font-medium whitespace-nowrap">
          <MapPin class="w-3.5 h-3.5 text-ocean-400 shrink-0" />
          <span>Cebu, Bohol, Negros &amp; Siquijor</span>
        </div>

        <!-- Gene - Dec, 24, 2026: remove partner social links so traffic stays on our phone/email -->
        <!--
        <span class="hidden 2xl:block h-3.5 w-px bg-ocean-800" aria-hidden="true"></span>

        <div class="flex items-center gap-1.5">
          <a
            :href="siteConfig.social.facebook"
            target="_blank"
            rel="noopener noreferrer"
            class="w-7 h-7 rounded-md text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
            aria-label="Facebook Page"
          >
            <Facebook class="w-3.5 h-3.5" />
          </a>
          <a
            :href="siteConfig.social.instagram"
            target="_blank"
            rel="noopener noreferrer"
            class="w-7 h-7 rounded-md text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
            aria-label="Instagram"
          >
            <Instagram class="w-3.5 h-3.5" />
          </a>
          <a
            :href="siteConfig.social.twitter"
            target="_blank"
            rel="noopener noreferrer"
            class="w-7 h-7 rounded-md text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
            aria-label="Twitter"
          >
            <Twitter class="w-3.5 h-3.5" />
          </a>
          <a
            :href="siteConfig.social.youtube"
            target="_blank"
            rel="noopener noreferrer"
            class="w-7 h-7 rounded-md text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
            aria-label="YouTube Channel"
          >
            <Youtube class="w-3.5 h-3.5" />
          </a>
        </div>
        -->
      </div>
    </div>
  </div>

  <!-- Gene - Oct 1, 2026: Glassmorphic sticky top navigation bar with brand logo, desktop links, mobile drawer, and booking modal trigger. -->
  <!-- Gene - Dec, 24, 2026: widen header container to 1600px so all 8 nav links fit on one row from 1200px up -->
  <!--
  <header class="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
  -->
  <!-- Gene - Dec, 24, 2026: transparent over hero at top of homepage, solid white with blur after scroll -->
  <!--
  <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm transition-all duration-200">
  -->
  <!-- Gene - Dec, 24, 2026: use solid color transitions so scrolled header never flashes transparent -->
  <header
    class="transition-colors duration-200"
    :class="[
      !isHomeRoute ? 'sticky top-0 z-40' : '',
      isTransparent
        ? 'bg-ocean-950/25 border-b border-white/10 shadow-none'
        : 'bg-white/[0.98] backdrop-blur-md border-b border-ocean-100 shadow-md'
    ]"
  >
    <div class="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
      <div class="flex items-center justify-between gap-4 xl:gap-6 h-20">
        <!-- Brand Logo & Name -->
        <RouterLink
          to="/"
          class="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-500 rounded-xl py-1"
          aria-label="Cebu Bohol Adventure Home"
          @click="closeMobileMenu"
        >
          <!-- Gene - Dec, 24, 2026: restore original palm-tree logo + Est. 2016 wordmark to match tab icon -->
          <!--
          <img
            src="/images/cba-logo-horizontal.png"
            alt="Cebu Bohol Adventure"
            width="720"
            height="249"
            class="h-11 sm:h-12 lg:h-[52px] w-auto shrink-0 object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
          />
          -->
          <div class="relative flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
            <!-- Gene - Dec, 24, 2026: explicit dimensions prevent navbar logo layout shift -->
            <!-- <img src="/images/logo.png" alt="Cebu Bohol Adventure Logo" class="w-11 h-11 shrink-0 object-contain drop-shadow-sm" /> -->
            <img src="/images/logo.png" alt="Cebu Bohol Adventure Logo" width="44" height="44" class="w-11 h-11 shrink-0 object-contain drop-shadow-sm" />
          </div>
          <div class="flex flex-col whitespace-nowrap">
            <span
              class="text-base sm:text-lg font-extrabold tracking-tight leading-none transition-colors"
              :class="isTransparent ? 'text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]' : 'text-slate-900 group-hover:text-ocean-600'"
            >
              Cebu Bohol <span :class="isTransparent ? 'text-ocean-300' : 'text-ocean-600'">Adventure</span>
            </span>
            <span
              class="text-[10px] font-bold tracking-widest uppercase mt-1 flex items-center gap-1.5 transition-colors"
              :class="isTransparent ? 'text-white/85' : 'text-slate-500'"
            >
              <span>Est. {{ siteConfig.foundedYear }}</span>
              <span class="w-1 h-1 rounded-full" :class="isTransparent ? 'bg-ocean-300' : 'bg-ocean-400'"></span>
              <span :class="isTransparent ? 'text-ocean-200' : 'text-ocean-700'">Private Tours</span>
            </span>
          </div>
          <!-- Gene - Dec, 24, 2026: previous icon + HTML wordmark kept commented out below -->
          <!--
          <div class="relative flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
            <img src="/images/logo.png" alt="Cebu Bohol Adventure Logo" class="w-11 h-11 shrink-0 object-contain drop-shadow-sm" />
          </div>
          -->
          <!-- Gene - Dec, 24, 2026: keep brand text from wrapping and pull Est. year from siteConfig -->
          <!--
          <div class="flex flex-col">

            <span class="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight leading-none group-hover:text-ocean-600 transition-colors">
              Cebu Bohol <span class="text-ocean-600">Adventure</span>
            </span>
          -->
          <!--
          <div class="flex flex-col whitespace-nowrap">
            <span class="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight leading-none group-hover:text-ocean-600 transition-colors">
              Cebu Bohol <span class="text-ocean-600">Adventure</span>
            </span>
            <span class="text-[10px] font-bold tracking-widest uppercase text-slate-500 mt-1 flex items-center gap-1.5">
              <span>Est. {{ siteConfig.foundedYear }}</span>
              <span class="w-1 h-1 rounded-full bg-ocean-400"></span>
              <span class="text-ocean-700">Private Tours</span>
            </span>
          </div>
          -->
        </RouterLink>

        <!--
        // Gene - Oct 1, 2026: Previous 4-link desktop navigation preserved below:
        <nav class="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main Navigation">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-ocean-600 hover:bg-ocean-50/70 transition-all duration-150"
            active-class="text-ocean-600 font-semibold bg-ocean-50/90"
          >
            {{ link.name }}
          </RouterLink>
        </nav>
        -->

        <!-- Gene - Oct 1, 2026: Restored all 8 authentic WordPress navigation items with responsive desktop view, dropdown for medium screens, and full mobile drawer. -->
        <!-- Gene - Dec, 24, 2026: show all 8 links inline from 1200px up, and keep More only on md/lg widths -->
        <!--
        <nav class="hidden md:flex items-center gap-0.5 lg:gap-1" aria-label="Main Navigation">
          <RouterLink
            v-for="link in primaryNavLinks"
            :key="link.to"
            :to="link.to"
            class="px-2.5 xl:px-3 py-2 rounded-lg text-xs xl:text-sm font-semibold text-slate-700 hover:text-ocean-600 hover:bg-ocean-50/80 transition-all duration-150 whitespace-nowrap"
            active-class="text-ocean-600 font-bold bg-ocean-50"
          >
            {{ link.name }}
          </RouterLink>
        -->
        <nav class="hidden md:flex items-center justify-center flex-1 min-w-0 gap-0.5 xl:gap-1 2xl:gap-2" aria-label="Main Navigation">
          <RouterLink
            v-for="link in primaryNavLinks"
            :key="link.to"
            :to="link.to"
            class="px-2 xl:px-2.5 2xl:px-3.5 py-2 rounded-lg text-[13px] 2xl:text-sm font-semibold transition-all duration-150 whitespace-nowrap"
            :class="desktopNavLinkClass"
            :active-class="desktopNavActiveClass"
          >
            {{ link.name }}
          </RouterLink>

          <!-- Displayed directly on XL screens -->
          <!--
          <template v-for="link in secondaryNavLinks" :key="link.to">
            <RouterLink
              :to="link.to"
              class="hidden xl:inline-flex px-2.5 xl:px-3 py-2 rounded-lg text-xs xl:text-sm font-semibold text-slate-700 hover:text-ocean-600 hover:bg-ocean-50/80 transition-all duration-150 whitespace-nowrap"
              active-class="text-ocean-600 font-bold bg-ocean-50"
            >
              {{ link.name }}
            </RouterLink>
          </template>
          -->
          <RouterLink
            v-for="link in midNavLinks"
            :key="link.to"
            :to="link.to"
            class="hidden lg:inline-flex px-2 xl:px-2.5 2xl:px-3.5 py-2 rounded-lg text-[13px] 2xl:text-sm font-semibold transition-all duration-150 whitespace-nowrap"
            :class="desktopNavLinkClass"
            :active-class="desktopNavActiveClass"
          >
            {{ link.name }}
          </RouterLink>

          <RouterLink
            v-for="link in extraNavLinks"
            :key="link.to"
            :to="link.to"
            class="hidden min-[1200px]:inline-flex px-2 xl:px-2.5 2xl:px-3.5 py-2 rounded-lg text-[13px] 2xl:text-sm font-semibold transition-all duration-150 whitespace-nowrap"
            :class="desktopNavLinkClass"
            :active-class="desktopNavActiveClass"
          >
            {{ link.name }}
          </RouterLink>

          <!-- 'More' Dropdown for 768px to 1199px screens -->
          <!--
          <div class="relative xl:hidden" @mouseenter="isMoreOpen = true" @mouseleave="isMoreOpen = false">
            <button
              type="button"
              class="px-2.5 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:text-ocean-600 hover:bg-ocean-50/80 transition-all flex items-center gap-1"
              :class="{ 'text-ocean-600 bg-ocean-50': isMoreOpen }"
              :aria-expanded="isMoreOpen"
              @click="isMoreOpen = !isMoreOpen"
            >
              <span>More</span>
              <ChevronDown class="w-3.5 h-3.5 transition-transform duration-200" :class="{ 'rotate-180': isMoreOpen }" />
            </button>

            <div
              v-if="isMoreOpen"
              class="absolute right-0 top-full mt-1 w-48 bg-white rounded-2xl border border-slate-200 shadow-xl py-2 z-50"
            >
              <RouterLink
                v-for="link in secondaryNavLinks"
                :key="link.to"
                :to="link.to"
                class="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:text-ocean-600 hover:bg-ocean-50 transition-colors"
                active-class="text-ocean-600 bg-ocean-50/70 font-bold"
                @click="isMoreOpen = false"
              >
                <component :is="link.icon" class="w-3.5 h-3.5 text-slate-400" />
                <span>{{ link.name }}</span>
              </RouterLink>
            </div>
          </div>
          -->
          <div
            class="relative min-[1200px]:hidden"
            @mouseenter="isMoreOpen = true"
            @mouseleave="isMoreOpen = false"
            @keydown.escape="isMoreOpen = false"
          >
            <button
              type="button"
              class="px-2.5 py-2 rounded-lg text-[13px] font-semibold transition-all flex items-center gap-1 whitespace-nowrap"
              :class="[
                desktopNavLinkClass,
                isMoreOpen ? (isTransparent ? 'bg-white/20 text-white' : 'text-ocean-600 bg-ocean-50') : ''
              ]"
              :aria-expanded="isMoreOpen"
              @click="isMoreOpen = !isMoreOpen"
            >
              <span>More</span>
              <ChevronDown class="w-3.5 h-3.5 transition-transform duration-200" :class="{ 'rotate-180': isMoreOpen }" />
            </button>

            <div
              v-if="isMoreOpen"
              class="absolute right-0 top-full mt-1 w-48 bg-white rounded-2xl border border-slate-200 shadow-xl py-2 z-50"
            >
              <RouterLink
                v-for="link in midNavLinks"
                :key="link.to"
                :to="link.to"
                class="flex lg:hidden items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:text-ocean-600 hover:bg-ocean-50 transition-colors"
                active-class="text-ocean-600 bg-ocean-50/70 font-bold"
                @click="isMoreOpen = false"
              >
                <component :is="link.icon" class="w-3.5 h-3.5 text-slate-400" />
                <span>{{ link.name }}</span>
              </RouterLink>
              <RouterLink
                v-for="link in extraNavLinks"
                :key="link.to"
                :to="link.to"
                class="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:text-ocean-600 hover:bg-ocean-50 transition-colors"
                active-class="text-ocean-600 bg-ocean-50/70 font-bold"
                @click="isMoreOpen = false"
              >
                <component :is="link.icon" class="w-3.5 h-3.5 text-slate-400" />
                <span>{{ link.name }}</span>
              </RouterLink>
            </div>
          </div>
        </nav>

        <!-- Right Action Items (Desktop) -->
        <!-- Gene - Dec, 24, 2026: hotline moved to the top bar to give the main nav links room -->
        <div class="hidden md:flex items-center gap-3 shrink-0">
          <!-- Hotline Phone Link -->
          <!-- Gene - Dec, 24, 2026: use real phone number from siteConfig -->
          <!--
          <a
            href="tel:+639171234567"
            class="hidden lg:flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-ocean-600 transition-colors px-2 py-1"
            title="Call 24/7 Booking Hotline"
          >
            <div class="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
              <Phone class="w-3.5 h-3.5" />
            </div>
            <span class="tabular-nums">+63 917 123 4567</span>
          </a>
          -->
          <!--
          <a
            :href="`tel:+${siteConfig.whatsappNumber}`"
            class="hidden lg:flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-ocean-600 transition-colors px-2 py-1"
            title="Call Booking Hotline"
          >
            <div class="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
              <Phone class="w-3.5 h-3.5" />
            </div>
            <span class="tabular-nums">{{ siteConfig.whatsappDisplay }}</span>
          </a>
          -->

          <!-- Gene - Dec, 24, 2026: Saved Trips heart button with badge on desktop -->
          <button
            type="button"
            class="relative inline-flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400"
            :class="isTransparent
              ? 'bg-white/15 hover:bg-white/25 text-white border border-white/25 backdrop-blur-sm'
              : 'bg-sand-100 hover:bg-coral-50 text-ocean-900 hover:text-coral-600 border border-sand-200'"
            aria-label="Open saved tours wishlist"
            @click="openFavoritesDrawer"
          >
            <Heart class="w-4 h-4" :class="favoriteCount > 0 ? 'fill-coral-500 text-coral-500' : ''" />
            <span
              v-if="favoriteCount > 0"
              class="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-coral-500 text-white text-[10px] font-bold flex items-center justify-center shadow-sm tabular-nums"
            >
              {{ favoriteCount }}
            </span>
          </button>

          <!-- Book Now Primary Action Button -->
          <!-- Gene - Dec, 24, 2026: sunset coral-rose gradient CTA -->
          <!-- <button type="button" class="inline-flex items-center gap-2 bg-coral-500 hover:bg-coral-600 active:bg-coral-700 text-white px-4 xl:px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-coral-500 focus:ring-offset-2 whitespace-nowrap shrink-0" @click="openBookingModal()"> -->
          <button
            type="button"
            class="inline-flex items-center gap-2 bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 text-white px-4 xl:px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm sunset-btn-glow transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-coral-500 focus:ring-offset-2 whitespace-nowrap shrink-0"
            @click="openBookingModal()"
          >
            <Calendar class="w-4 h-4 shrink-0" />
            <span>Book Now</span>
          </button>
        </div>

        <!-- Mobile Saved Trips & Hamburger Toggle -->
        <div class="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            class="relative p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-coral-400 transition-colors"
            :class="isTransparent ? 'text-white hover:bg-white/15' : 'text-ocean-900 hover:bg-coral-50 hover:text-coral-600'"
            aria-label="Open saved tours wishlist"
            @click="openFavoritesDrawer"
          >
            <Heart class="w-5 h-5" :class="favoriteCount > 0 ? 'fill-coral-500 text-coral-500' : ''" />
            <span
              v-if="favoriteCount > 0"
              class="absolute top-1 right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-coral-500 text-white text-[9px] font-bold flex items-center justify-center shadow-sm tabular-nums"
            >
              {{ favoriteCount }}
            </span>
          </button>
          <button
            type="button"
            class="p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-colors"
            :class="isTransparent ? 'text-white hover:bg-white/15' : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'"
            :aria-expanded="isMobileMenuOpen"
            aria-label="Toggle Navigation Menu"
            @click="toggleMobileMenu"
          >
            <Menu v-if="!isMobileMenuOpen" class="w-6 h-6" />
            <X v-else class="w-6 h-6" :class="isTransparent ? 'text-white' : 'text-slate-900'" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Drawer / Dropdown Menu -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="isMobileMenuOpen"
        class="md:hidden border-t border-slate-200 bg-white/98 backdrop-blur-lg px-4 pt-3 pb-6 shadow-xl"
      >
        <!--
        // Gene - Oct 1, 2026: Previous 4-link mobile navigation preserved below:
        <nav class="flex flex-col gap-1 pb-4" aria-label="Mobile Navigation">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="flex items-center justify-between px-3.5 py-3 rounded-xl text-base font-medium text-slate-800 hover:text-ocean-600 hover:bg-ocean-50 transition-colors"
            active-class="text-ocean-600 font-bold bg-ocean-50"
            @click="closeMobileMenu"
          >
            <span>{{ link.name }}</span>
            <Compass class="w-4 h-4 text-slate-400" />
          </RouterLink>
        </nav>
        -->

        <!-- Gene - Oct 1, 2026: Restored all 8 authentic WordPress navigation items with icons in mobile drawer -->
        <nav class="flex flex-col gap-1 pb-4 max-h-[60vh] overflow-y-auto" aria-label="Mobile Navigation">
          <RouterLink
            v-for="link in allNavLinks"
            :key="link.to"
            :to="link.to"
            class="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:text-ocean-600 hover:bg-ocean-50 transition-colors"
            active-class="text-ocean-600 font-bold bg-ocean-50"
            @click="closeMobileMenu"
          >
            <div class="flex items-center gap-3">
              <component :is="link.icon" class="w-4 h-4 text-ocean-600" />
              <span>{{ link.name }}</span>
            </div>
            <span class="text-xs text-slate-400 font-normal">→</span>
          </RouterLink>
        </nav>

        <div class="pt-3 border-t border-slate-100 flex flex-col gap-3">
          <!-- Mobile Book Now CTA -->
          <button
            type="button"
            class="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 text-white py-3 px-4 rounded-xl font-bold text-base shadow-sm active:scale-[0.99] transition-all"
            @click="handleMobileBookNow"
          >
            <Calendar class="w-5 h-5" />
            <span>Book Tour</span>
          </button>

          <!-- Direct Hotline Call Button -->
          <!-- Gene - Dec, 24, 2026: show both direct phone numbers and email link in mobile drawer when configured -->
          <a
            v-if="siteConfig.primaryPhone"
            :href="`tel:+${siteConfig.primaryDigits}`"
            class="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 transition-colors"
            @click="closeMobileMenu"
          >
            <Phone class="w-4 h-4 text-ocean-600" />
            <span>Call Hotline: {{ siteConfig.primaryPhone }}</span>
          </a>

          <a
            v-if="siteConfig.secondaryPhone"
            :href="`tel:+${siteConfig.secondaryDigits}`"
            class="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 transition-colors"
            @click="closeMobileMenu"
          >
            <Phone class="w-4 h-4 text-ocean-600" />
            <span>Call Hotline: {{ siteConfig.secondaryPhone }}</span>
          </a>

          <a
            v-if="siteConfig.email"
            :href="siteConfig.buildMailtoUrl('Tour Inquiry from Cebu Bohol Adventure Website')"
            class="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 transition-colors"
            @click="closeMobileMenu"
          >
            <Mail class="w-4 h-4 text-ocean-600" />
            <span>Email Us</span>
          </a>

          <div class="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
            <div class="flex items-center gap-1.5 min-w-0">
              <Clock class="w-3.5 h-3.5 text-ocean-600 shrink-0" />
              <span class="truncate">{{ siteConfig.operatingHours }}</span>
            </div>
            <!-- Gene - Dec, 24, 2026: remove partner social links from mobile drawer -->
            <!--
            <div class="flex items-center gap-1 shrink-0">
              <a
                :href="siteConfig.social.facebook"
                target="_blank"
                rel="noopener noreferrer"
                class="w-7 h-7 rounded-md text-slate-500 hover:text-ocean-600 hover:bg-ocean-50 flex items-center justify-center transition-colors"
                aria-label="Facebook Page"
              >
                <Facebook class="w-3.5 h-3.5" />
              </a>
              <a
                :href="siteConfig.social.instagram"
                target="_blank"
                rel="noopener noreferrer"
                class="w-7 h-7 rounded-md text-slate-500 hover:text-ocean-600 hover:bg-ocean-50 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram class="w-3.5 h-3.5" />
              </a>
              <a
                :href="siteConfig.social.twitter"
                target="_blank"
                rel="noopener noreferrer"
                class="w-7 h-7 rounded-md text-slate-500 hover:text-ocean-600 hover:bg-ocean-50 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter class="w-3.5 h-3.5" />
              </a>
              <a
                :href="siteConfig.social.youtube"
                target="_blank"
                rel="noopener noreferrer"
                class="w-7 h-7 rounded-md text-slate-500 hover:text-ocean-600 hover:bg-ocean-50 flex items-center justify-center transition-colors"
                aria-label="YouTube Channel"
              >
                <Youtube class="w-3.5 h-3.5" />
              </a>
            </div>
            -->
          </div>
        </div>
      </div>
    </Transition>
  </header>
  </div>
</template>

<script setup lang="ts">
// Gene - Oct 1, 2026: Responsive navigation bar component with glassmorphic styling, desktop links, mobile drawer, and booking modal trigger.
// Gene - Dec, 24, 2026: track scroll position and home route to swap transparent and solid header styles
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  Compass,
  Menu,
  X,
  Phone,
  Calendar,
  ChevronDown,
  Home,
  Sliders,
  // CreditCard,
  BookOpen,
  MapPin,
  Users,
  // Gene - Dec, 24, 2026: icon for interactive Maps menu link
  Map as MapIcon,
  // Gene - Dec, 24, 2026: icons for top contact bar and Saved Trips wishlist
  Mail,
  Clock,
  Heart
  // MessageSquare
  // Gene - Dec, 24, 2026: unused after removing partner social links
  // Facebook,
  // Instagram,
  // Twitter,
  // Youtube
} from 'lucide-vue-next'
import { useBookingModal } from '../../composables/useBookingModal'
// Gene - Dec, 24, 2026: connect navbar heart button to Saved Trips drawer
import { useFavorites } from '../../composables/useFavorites'
// Gene - Dec, 24, 2026: import shared siteConfig for hotline display
import { siteConfig } from '../../data/siteConfig'

const { openBookingModal } = useBookingModal()
const { favoriteCount, openFavoritesDrawer } = useFavorites()

// Gene - Dec, 24, 2026: hide WhatsApp shortcut in top bar for now
// const whatsappUrl = siteConfig.buildWhatsAppUrl(
//   'Hello Cebu Bohol Adventure! I would like to inquire about your private tour packages.'
// )

const route = useRoute()
const isMobileMenuOpen = ref(false)
const isMoreOpen = ref(false)
const isScrolled = ref(false)

const isHomeRoute = computed(() => route.name === 'home' || route.path === '/')
const isTransparent = computed(() => isHomeRoute.value && !isScrolled.value && !isMobileMenuOpen.value)

const desktopNavLinkClass = computed(() =>
  isTransparent.value
    ? 'text-white/95 hover:text-white hover:bg-white/15 [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]'
    : 'text-slate-700 hover:text-ocean-600 hover:bg-ocean-50/80'
)

const desktopNavActiveClass = computed(() =>
  isTransparent.value
    ? 'text-white font-bold bg-white/20 backdrop-blur-sm'
    : 'text-ocean-600 font-bold bg-ocean-50'
)

function handleScroll() {
  if (typeof window === 'undefined') return
  isScrolled.value = window.scrollY > 40
}

// Gene - Dec, 24, 2026: close mobile drawer and More menu with Escape
function handleKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && (isMobileMenuOpen.value || isMoreOpen.value)) {
    closeMobileMenu()
  }
}

watch(
  () => route.fullPath,
  () => {
    isMobileMenuOpen.value = false
    isMoreOpen.value = false
    handleScroll()
  }
)

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeyDown)
})

/*
// Gene - Oct 1, 2026: Previous 4 navLinks preserved below:
const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'All Tours', to: '/tours' },
  { name: 'About Us', to: '/about' },
  { name: 'Contact', to: '/contact' }
]
*/

// Gene - Oct 1, 2026: All 8 authentic WordPress menu items from backup
export interface NavItem {
  name: string
  to: string
  icon: any
}

const primaryNavLinks: NavItem[] = [
  { name: 'Home', to: '/', icon: Home },
  { name: 'Rates & Packages', to: '/tours', icon: Compass },
  { name: 'Customize Itinerary', to: '/customize-itinerary', icon: Sliders }
]

/*
// Gene - Dec, 24, 2026: split old secondaryNavLinks so lg shows 5 links and 1200px+ shows all 8
const secondaryNavLinks: NavItem[] = [
  { name: 'Pay Here', to: '/payment', icon: CreditCard },
  { name: 'Blog', to: '/blog', icon: BookOpen },
  { name: 'Travel Helps', to: '/destinations', icon: MapPin },
  { name: 'About', to: '/about', icon: Users },
  { name: 'Contact', to: '/contact', icon: Phone }
]

const allNavLinks: NavItem[] = [
  ...primaryNavLinks,
  ...secondaryNavLinks
]
*/

const midNavLinks: NavItem[] = [
  // Gene - Dec, 24, 2026: add interactive Maps menu item and keep Pay Here hidden for now
  // { name: 'Pay Here', to: '/payment', icon: CreditCard },
  { name: 'Maps', to: '/maps', icon: MapIcon },
  { name: 'Blog', to: '/blog', icon: BookOpen }
]

const extraNavLinks: NavItem[] = [
  { name: 'Travel Helps', to: '/destinations', icon: MapPin },
  { name: 'About', to: '/about', icon: Users },
  { name: 'Contact', to: '/contact', icon: Phone }
]

const allNavLinks: NavItem[] = [
  ...primaryNavLinks,
  ...midNavLinks,
  ...extraNavLinks
]

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false
  isMoreOpen.value = false
}

function handleMobileBookNow() {
  closeMobileMenu()
  openBookingModal()
}
</script>
