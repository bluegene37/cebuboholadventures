<!-- Gene - Dec, 24, 2026: restore missing WordPress homepage sections (Who We Are, 4 Easy Steps, Popular Spot videos, real reviews, blog preview) -->
<!--
Previous HomeView.vue replaced to bring back authentic WordPress homepage sections and swap placeholder contacts/DOT license.
-->
<template>
  <div class="space-y-16 sm:space-y-24 pb-16">
    <!-- Hero Slider -->
    <HeroSlider />

    <!-- Gene - Dec, 24, 2026: boutique Trip Vibe quick-picks for effortless trip planning -->
    <!-- Gene - Dec, 25, 2026: tuck Trip Vibe dock gently over hero bottom edge with subtle lagoon elevation -->
    <!--
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 !mt-8 sm:!mt-10">
      <div class="bg-white/95 backdrop-blur-md rounded-3xl border border-ocean-100/90 shadow-lg p-5 sm:p-7 space-y-4">
    -->
    <section class="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 !-mt-6 sm:!-mt-10">
      <div class="bg-white/[0.97] backdrop-blur-md rounded-3xl border border-ocean-100 shadow-xl shadow-ocean-950/10 p-5 sm:p-7 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-[0.14em] text-jungle-700">Curated Experiences</span>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ocean-950 tracking-tight">
              Pick Your Trip Vibe
            </h2>
          </div>
          <p class="text-xs sm:text-sm text-slate-500">Jump straight to the mood that fits your getaway.</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <RouterLink
            v-for="vibe in tripVibes"
            :key="vibe.id"
            :to="vibe.link"
            class="group rounded-2xl p-4 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex items-center gap-3.5"
            :class="vibe.bgClass"
          >
            <div
              class="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-sm bg-white/95 group-hover:scale-105 transition-transform"
              :class="vibe.iconClass"
            >
              <component :is="vibe.icon" class="w-5 h-5" />
            </div>
            <div class="min-w-0 flex-1">
              <p class="text-sm font-bold text-ocean-950 group-hover:text-ocean-700 transition-colors leading-snug">
                {{ vibe.title }}
              </p>
              <p class="text-[11px] text-slate-600 truncate">{{ vibe.subtitle }}</p>
            </div>
            <ChevronRight class="w-4 h-4 text-slate-400 group-hover:text-ocean-600 group-hover:translate-x-0.5 transition-all shrink-0" />
          </RouterLink>
        </div>

        <!-- Gene - Dec, 25, 2026: quick inline Trip Finder jumping straight to filtered tours with live group rates -->
        <form
          class="pt-4 border-t border-ocean-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 items-end"
          @submit.prevent="submitQuickFinder"
        >
          <div class="lg:col-span-4">
            <label for="home-finder-island" class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Island</label>
            <select
              id="home-finder-island"
              v-model="finderIsland"
              class="w-full px-3 py-2.5 rounded-xl border border-sand-200 bg-sand-50 text-xs sm:text-sm font-semibold text-ocean-950 focus:outline-none focus:ring-2 focus:ring-ocean-500"
            >
              <option value="all">All 4 Visayas Islands</option>
              <option value="cebu">Cebu</option>
              <option value="bohol">Bohol</option>
              <option value="negros">Negros (Dumaguete &amp; Sipalay)</option>
              <option value="siquijor">Siquijor</option>
              <option value="combo">Multi-Day Island Combos</option>
            </select>
          </div>
          <div class="lg:col-span-3">
            <label for="home-finder-duration" class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Trip Length</label>
            <select
              id="home-finder-duration"
              v-model="finderDuration"
              class="w-full px-3 py-2.5 rounded-xl border border-sand-200 bg-sand-50 text-xs sm:text-sm font-semibold text-ocean-950 focus:outline-none focus:ring-2 focus:ring-ocean-500"
            >
              <option value="all">Any Length</option>
              <option value="day">Day Tours (1 Day)</option>
              <option value="multi-day">Multi-Day (2D to 4D)</option>
            </select>
          </div>
          <div class="lg:col-span-2">
            <label for="home-finder-guests" class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Group Size</label>
            <select
              id="home-finder-guests"
              v-model.number="finderGuests"
              class="w-full px-3 py-2.5 rounded-xl border border-sand-200 bg-sand-50 text-xs sm:text-sm font-semibold text-ocean-950 focus:outline-none focus:ring-2 focus:ring-ocean-500"
            >
              <option :value="2">2 Guests</option>
              <option :value="4">4 Guests</option>
              <option :value="6">6 Guests</option>
              <option :value="8">8 Guests</option>
              <option :value="10">10 Guests</option>
              <option :value="12">12 Guests</option>
            </select>
          </div>
          <div class="lg:col-span-3">
            <button
              type="submit"
              class="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-ocean-600 to-jungle-600 hover:from-ocean-700 hover:to-jungle-700 text-white font-bold text-xs sm:text-sm shadow-sm flex items-center justify-center gap-1.5 transition-all"
            >
              <span>See Live Group Rates</span>
              <ArrowRight class="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </section>

    <!-- WHO WE ARE & MISSION / VISION -->
    <section id="home-intro" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-36">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div class="lg:col-span-7 space-y-4">
          <span class="text-xs font-bold uppercase tracking-wider text-ocean-700 bg-ocean-50 border border-ocean-100 px-3 py-1 rounded-full">
            Who We Are & What We Do
          </span>
          <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ocean-950 tracking-tight leading-tight">
            Affordable Private Tours Across Cebu, Bohol, Negros &amp; Siquijor
          </h2>
          <!-- Gene - Dec, 25, 2026: explain Genexis Travel coordinates through regional ground partners -->
          <!--
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
            Operated by {{ siteConfig.legalOperator }} since {{ siteConfig.foundedYear }}, we arrange private tour packages, car and van rentals, and custom itineraries across Cebu, Bohol, Siquijor, and Negros. Pickups cover Cebu City, Mactan / Lapu-Lapu, and Tagbilaran so you can enjoy a safe, flexible trip with plenty of great selfies to bring home.
          </p>
          -->
          <!-- Gene - Dec, 30, 2026: focus homepage intro on exclusive ground partners Cebu Bohol Adventure and E.S. Happy Tours -->
          <!--
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
            Run independently by Gene and Bry, Genexis Travel plans private tour packages, vehicle charters, and custom itineraries across Cebu, Bohol, Negros (Dumaguete &amp; Sipalay), and Siquijor. On the ground, we coordinate every trip directly with our regional partners: Cebu Bohol Adventure, E.S. Happy Tours and Transport Services, and Travel Star Tours.
          </p>
          -->
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
            Run independently by Gene and Bry, Genexis Travel plans private tour packages, vehicle charters, and custom itineraries across Cebu, Bohol, Negros (Dumaguete &amp; Sipalay), and Siquijor. On the ground, we work exclusively with our trusted local partners: Cebu Bohol Adventure and DOT-accredited E.S. Happy Tours and Transport Services.
          </p>
          <div class="pt-2 flex flex-wrap items-center gap-3">
            <RouterLink
              to="/about"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-sm shadow-sm transition-colors"
            >
              <span>Know Us More</span>
              <ArrowRight class="w-4 h-4" />
            </RouterLink>
            <RouterLink
              to="/customize-itinerary"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm transition-colors"
            >
              <span>Customize Your Trip</span>
            </RouterLink>
          </div>
        </div>

        <div class="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          <div class="bg-white rounded-3xl p-6 border border-sand-200 shadow-sm space-y-2">
            <span class="text-xs font-bold uppercase tracking-wider text-jungle-700">Mission</span>
            <p class="text-sm text-slate-700 leading-relaxed">{{ siteConfig.mission }}</p>
          </div>
          <div class="bg-gradient-to-br from-ocean-950 via-ocean-900 to-jungle-900 text-white rounded-3xl p-6 shadow-md space-y-2">
            <span class="text-xs font-bold uppercase tracking-wider text-ocean-200">Vision</span>
            <p class="text-sm text-ocean-50 leading-relaxed">{{ siteConfig.vision }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SIGNATURE FEATURED TOURS SECTION -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
            Best Seller Packages
          </span>
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-ocean-950 mt-2">
            Signature Adventures
          </h2>
          <!-- Gene - Dec, 24, 2026: mention all 4 islands under Signature Adventures -->
          <!--
          <p class="text-sm sm:text-base text-slate-600 mt-1 max-w-xl">
            Our most booked private day tours across Cebu and Bohol.
          </p>
          -->
          <p class="text-sm sm:text-base text-slate-600 mt-1 max-w-xl">
            Our most booked private tours across Cebu, Bohol, Negros, and Siquijor.
          </p>
        </div>

        <RouterLink
          to="/tours"
          class="inline-flex items-center gap-1.5 text-sm font-bold text-ocean-600 hover:text-ocean-700 hover:underline shrink-0"
        >
          <span>View All {{ tourPackages.length }} Packages</span>
          <ArrowRight class="w-4 h-4" />
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <TourCard
          v-for="tour in featuredTours"
          :key="tour.id"
          :tour="tour"
        />
      </div>

      <div class="mt-8 text-center md:hidden">
        <RouterLink
          to="/tours"
          class="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl bg-slate-900 text-white font-bold text-sm shadow"
        >
          <span>Browse All {{ tourPackages.length }} Packages</span>
          <ArrowRight class="w-4 h-4" />
        </RouterLink>
      </div>
    </section>

    <!-- 4 EASY STEPS -->
    <section class="bg-white py-16 border-y border-sand-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-12">
          <span class="text-xs font-bold uppercase tracking-wider text-coral-600 bg-coral-50 border border-coral-100 px-3 py-1 rounded-full">
            Simple Booking Flow
          </span>
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-ocean-950 mt-2">
            4 Easy Steps to Book Your Tour
          </h2>
        </div>

        <!-- Gene - Dec, 25, 2026: add subtle desktop step connector line and soft hover elevation -->
        <div class="relative">
          <div class="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-ocean-200 via-jungle-200 to-coral-200 pointer-events-none" aria-hidden="true"></div>
          <div class="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              v-for="item in siteConfig.easySteps"
              :key="item.step"
              class="bg-sand-50/90 rounded-3xl p-6 border border-sand-200/90 flex flex-col justify-between space-y-4 hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:shadow-ocean-950/5 hover:border-ocean-200 transition-all duration-300"
            >
              <div class="space-y-3">
                <div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-ocean-500 to-jungle-600 text-white font-black text-lg flex items-center justify-center shadow-md shadow-ocean-600/20 ring-4 ring-white">
                  {{ item.step }}
                </div>
                <h3 class="font-display text-lg font-bold text-ocean-950">{{ item.title }}</h3>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">{{ item.description }}</p>
              </div>
              <RouterLink
                :to="item.link"
                class="inline-flex items-center gap-1 text-xs font-bold text-ocean-600 hover:text-ocean-700"
              >
                <span>{{ item.linkLabel }}</span>
                <ChevronRight class="w-3.5 h-3.5" />
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- POPULAR SPOTS VIDEO HIGHLIGHTS -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
            Popular Spots Videos
          </span>
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-ocean-950 mt-2">
            See the Destinations in Motion
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-1 max-w-xl">
            Watch quick previews of Canyoneering, Sumilon Island, Oslob Whale Shark Watching, and Kawasan Falls.
          </p>
        </div>

        <RouterLink
          to="/destinations"
          class="inline-flex items-center gap-1.5 text-sm font-bold text-ocean-600 hover:text-ocean-700 hover:underline shrink-0"
        >
          <span>See All {{ popularSpotVideos.length }} Videos</span>
          <ArrowRight class="w-4 h-4" />
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <!-- Gene - Dec, 25, 2026: pass local poster photo so homepage video cards show sharp imagery immediately -->
        <VideoCard
          v-for="vid in popularSpotVideos.slice(0, 4)"
          :key="vid.id"
          :title="vid.title"
          :subtitle="vid.subtitle"
          :url="vid.url"
          :poster="vid.poster"
        />
      </div>
    </section>

    <!-- TOP DESTINATIONS SECTION -->
    <section class="bg-gradient-to-b from-ocean-50/70 via-jungle-50/40 to-sand-50 py-16 sm:py-20 border-y border-ocean-100/70">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <span class="text-xs font-bold uppercase tracking-wider text-ocean-700 bg-white/80 border border-ocean-100 px-3 py-1 rounded-full">
            Explore 4 Islands
          </span>
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-ocean-950 mt-2">
            Explore Cebu, Bohol, Negros &amp; Siquijor
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-2">
            Coastal sanctuaries, waterfalls, heritage landmarks, and white sandbars across Central Visayas.
          </p>
          <!-- Gene - Dec, 24, 2026: link directly to the interactive 4-island map -->
          <div class="pt-4">
            <RouterLink
              to="/maps"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white text-xs sm:text-sm font-bold shadow-sm hover:shadow-md transition-all"
            >
              <MapIcon class="w-4 h-4" />
              <span>Explore Interactive Island Map</span>
              <ChevronRight class="w-4 h-4" />
            </RouterLink>
          </div>
        </div>

        <!-- 4-Island Explorer Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <RouterLink
            v-for="island in fourIslands"
            :key="island.id"
            :to="island.link"
            class="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <img
              :src="island.image"
              :alt="island.name"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              @error="handleImageError"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent"></div>
            <div class="absolute top-3 left-3">
              <span class="px-2.5 py-1 rounded-lg bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold">
                {{ island.badge }}
              </span>
            </div>
            <div class="absolute bottom-3.5 left-4 right-4 text-white space-y-0.5">
              <h3 class="text-xl font-black tracking-tight group-hover:text-ocean-200 transition-colors">
                {{ island.name }}
              </h3>
              <p class="text-xs text-slate-200 line-clamp-1">{{ island.tagline }}</p>
              <span class="inline-flex items-center gap-1 text-[11px] font-bold text-ocean-300 pt-1">
                <span>View {{ island.name }} Tours</span>
                <ChevronRight class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </RouterLink>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <!--
          <RouterLink
            v-for="dest in destinations.slice(0, 6)"
            :key="dest.id"
          -->
          <RouterLink
            v-for="dest in featuredDestinations"
            :key="dest.id"
            :to="dest.tourLink"
            class="group relative rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col"
          >
            <div class="relative aspect-[16/11] overflow-hidden bg-slate-900">
              <img
                :src="dest.image"
                :alt="dest.name"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                @error="handleImageError"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent"></div>

              <div v-if="dest.tourCount" class="absolute top-3.5 right-3.5 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                {{ dest.tourCount }} {{ dest.tourCount === 1 ? 'Tour' : 'Tours' }}
              </div>

              <div class="absolute bottom-3 left-4 right-4 text-white">
                <span class="text-[11px] font-bold uppercase tracking-wider text-ocean-300 block">
                  {{ dest.tag }}
                </span>
                <h3 class="text-xl font-black tracking-tight text-white group-hover:text-ocean-200 transition-colors">
                  {{ dest.name }}
                </h3>
              </div>
            </div>

            <div class="p-5 flex-1 flex flex-col justify-between">
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {{ dest.description }}
              </p>
              <div class="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-bold text-ocean-600 group-hover:text-ocean-700">
                <span>View {{ dest.name }} Tours</span>
                <ChevronRight class="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </RouterLink>
        </div>

        <div class="mt-10 text-center">
          <RouterLink
            to="/destinations"
            class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors"
          >
            <span>Explore All {{ destinations.length }} Destinations &amp; Travel Helps</span>
            <ArrowRight class="w-4 h-4" />
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- WHY CHOOSE US -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-3xl mx-auto mb-12">
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
          Why Choose Us
        </span>
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-ocean-950 mt-2">
          Built Around Comfortable, Flexible Travel
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        <div class="bg-white p-7 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-ocean-50 text-ocean-600 flex items-center justify-center">
            <Sparkles class="w-6 h-6" />
          </div>
          <h3 class="text-lg font-bold text-slate-900">Best Rates Ever</h3>
          <!-- Gene - Dec, 24, 2026: update code range to GENE-TP01..GENE-TP26 -->
          <!--
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The more people in your group, the cheaper the per-head rate. Clear per-pax tables with zero guesswork across TP01 to TP10.
          </p>
          -->
          <!-- Gene - Dec, 24, 2026: shorten package code range to GTP01..GTP26 -->
          <!--
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The more people in your group, the cheaper the per-head rate. Clear per-pax tables with zero guesswork across GENE-TP01 to GENE-TP26.
          </p>
          -->
          <!-- Gene - Dec, 24, 2026: match active 2026 GTP package lineup copy -->
          <!--
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The more people in your group, the cheaper the per-head rate. Clear per-pax tables with zero guesswork across GTP01 to GTP26.
          </p>
          -->
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The more people in your group, the cheaper the per-head rate. Clear 2026 per-pax tables with zero guesswork across our active GTP packages.
          </p>
          <RouterLink to="/tours" class="inline-flex items-center gap-1 text-xs font-bold text-ocean-600 hover:underline pt-1">
            <span>View Rates</span>
            <ChevronRight class="w-3.5 h-3.5" />
          </RouterLink>
        </div>

        <div class="bg-white p-7 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Car class="w-6 h-6" />
          </div>
          <h3 class="text-lg font-bold text-slate-900">Customizable Tours &amp; Fleet</h3>
          <!-- Gene - Dec, 25, 2026: remove unverified 50-unit fleet count -->
          <!--
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Pick your own stops, request a Sedan, Innova, Hi-Ace Van, or Coaster from our {{ totalFleetUnits }}-unit fleet, and tell us your target budget.
          </p>
          -->
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Pick your own stops, request a Sedan, Innova, Hi-Ace Van, or Coaster through our transport partners, and tell us your target budget.
          </p>
          <RouterLink to="/customize-itinerary" class="inline-flex items-center gap-1 text-xs font-bold text-ocean-600 hover:underline pt-1">
            <span>Customize Itinerary</span>
            <ChevronRight class="w-3.5 h-3.5" />
          </RouterLink>
        </div>

        <div class="bg-white p-7 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Users class="w-6 h-6" />
          </div>
          <!-- Gene - Dec, 25, 2026: remove unverified 15+ years claim and clarify Gene & Bry partner setup -->
          <!--
          <h3 class="text-lg font-bold text-slate-900">Credibility &amp; Experience</h3>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Over 15 years of collective experience in travel management and operations, with friendly local drivers who help make every stop easy.
          </p>
          -->
          <h3 class="text-lg font-bold text-slate-900">Direct Coordination &amp; Local Partners</h3>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Coordinated directly by Gene &amp; Bry with vetted ground partners across Cebu, Bohol, Negros, and Siquijor.
          </p>
          <RouterLink to="/about" class="inline-flex items-center gap-1 text-xs font-bold text-ocean-600 hover:underline pt-1">
            <span>Meet Our Team</span>
            <ChevronRight class="w-3.5 h-3.5" />
          </RouterLink>
        </div>
      </div>

      <!-- Gene - Dec, 25, 2026: compact partner trust strip linked to About #partners -->
      <div class="mt-8 bg-gradient-to-r from-ocean-50/90 via-white to-jungle-50/90 rounded-3xl border border-ocean-200/70 p-5 sm:p-6 shadow-sm">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-ocean-100">
          <div class="flex items-start sm:items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-ocean-100 text-ocean-700 flex items-center justify-center shrink-0">
              <Handshake class="w-5 h-5" />
            </div>
            <div>
              <h3 class="text-base font-extrabold text-ocean-950">Exclusive Local Tour Partners</h3>
              <p class="text-xs text-slate-600">
                Vetted ground operations and DOT-accredited private transport across Cebu, Bohol, Siquijor, and neighboring Visayas routes.
              </p>
            </div>
          </div>

          <RouterLink
            to="/about#partners"
            class="inline-flex items-center gap-1 text-xs font-bold text-ocean-700 hover:text-ocean-900 hover:underline shrink-0 pl-[52px] sm:pl-0"
          >
            <span>Partner Details</span>
            <ChevronRight class="w-3.5 h-3.5" />
          </RouterLink>
        </div>

        <!-- Gene - Dec, 30, 2026: switch to clean 2-column grid for exclusive partners Cebu Bohol Adventure and E.S. Happy Tours -->
        <!-- <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4"> -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          <!--
          <template v-for="partner in siteConfig.partners" :key="partner.id">
            <a
              v-if="partner.url"
              :href="partner.url"
              target="_blank"
              rel="noopener noreferrer"
              class="group flex items-center justify-between gap-3 rounded-2xl bg-white/90 hover:bg-white border border-slate-200/80 hover:border-ocean-300 p-4 transition-all"
            >
              ...
            </a>
          </template>
          -->
          <RouterLink
            v-for="partner in siteConfig.partners"
            :key="partner.id"
            to="/about#partners"
            class="group flex items-center justify-between gap-3 rounded-2xl bg-white/90 hover:bg-white border border-slate-200/80 hover:border-ocean-300 p-4 transition-all"
          >
            <div class="min-w-0 space-y-0.5">
              <p class="text-sm font-extrabold text-slate-900 group-hover:text-ocean-700 transition-colors truncate">
                {{ partner.name }}
              </p>
              <p class="text-xs font-semibold text-ocean-700 truncate">{{ partner.regionLabel }}</p>
              <p class="text-[11px] text-slate-500 truncate">{{ partner.credential || 'Verified Regional Ground Partner' }}</p>
            </div>
            <div class="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-ocean-50 text-slate-500 group-hover:text-ocean-700 flex items-center justify-center shrink-0 transition-colors">
              <ChevronRight class="w-4 h-4" />
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- BOOKING STANDARDS & ARCHIVED PARTNER REVIEWS SECTION -->
    <!-- Gene - Dec, 24, 2026: wrap wave divider and twilight section together so space-y does not add a gap -->
    <!-- Gene - Dec, 30, 2026: lead with verifiable 2026 booking guarantees and keep archived 2016-2018 partner reviews behind a toggle -->
    <div>
    <div class="relative overflow-hidden leading-none text-ocean-950" aria-hidden="true">
      <svg viewBox="0 0 1440 72" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-10 sm:h-16 block -mb-px" preserveAspectRatio="none">
        <path d="M0 36C240 72 480 0 720 36C960 72 1200 0 1440 36V72H0V36Z" fill="currentColor" />
      </svg>
    </div>
    <section class="bg-gradient-to-br from-ocean-950 via-[#093c4c] to-jungle-950 text-white py-16 sm:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <span class="text-xs font-bold uppercase tracking-wider text-ocean-200 bg-white/10 border border-white/15 px-3 py-1 rounded-full">
            Why Book Through Genexis Travel
          </span>
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
            Clear Rates, Private Vans &amp; Direct Island Coordination
          </h2>
          <p class="text-sm sm:text-base text-ocean-100/90 mt-2">
            One coordinator across Cebu, Bohol, Negros, and Siquijor, backed by DOT-accredited local land transport and regional ground teams.
          </p>
        </div>

        <!-- 4 Verifiable Direct-Booking Standards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div class="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/15 space-y-2.5">
            <div class="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center">
              <ShieldCheck class="w-5 h-5" />
            </div>
            <h3 class="text-base font-extrabold text-white">Confirm Before You Pay</h3>
            <p class="text-xs sm:text-sm text-ocean-100/85 leading-relaxed">
              No card required to inquire. We check real vehicle availability and confirm the exact rate before any 20% deposit.
            </p>
          </div>

          <div class="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/15 space-y-2.5">
            <div class="w-10 h-10 rounded-xl bg-ocean-500/20 border border-ocean-400/30 text-ocean-200 flex items-center justify-center">
              <Car class="w-5 h-5" />
            </div>
            <h3 class="text-base font-extrabold text-white">100% Private Group Rates</h3>
            <p class="text-xs sm:text-sm text-ocean-100/85 leading-relaxed">
              Dedicated air-conditioned sedan, SUV, or Toyota Hi-Ace for your group only. Keep luggage in the van and travel at your own pace.
            </p>
          </div>

          <div class="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/15 space-y-2.5">
            <div class="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-300 flex items-center justify-center">
              <Handshake class="w-5 h-5" />
            </div>
            <h3 class="text-base font-extrabold text-white">Vetted Ground Partners</h3>
            <p class="text-xs sm:text-sm text-ocean-100/85 leading-relaxed">
              Operated on the ground by our long-standing Cebu, Bohol, Siquijor, and Dumaguete partners. Permit copies shared on request.
            </p>
          </div>

          <div class="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/15 space-y-2.5">
            <div class="w-10 h-10 rounded-xl bg-coral-500/20 border border-coral-400/30 text-coral-300 flex items-center justify-center">
              <Users class="w-5 h-5" />
            </div>
            <h3 class="text-base font-extrabold text-white">Built for Multi-Island Trips</h3>
            <p class="text-xs sm:text-sm text-ocean-100/85 leading-relaxed">
              Connect Cebu, Bohol, Siquijor, and Dumaguete/Sipalay with timed ferry crossings and port pickups instead of juggling separate apps.
            </p>
          </div>
        </div>

        <!-- Google Reviews CTA & Collapsible Archived Partner Feedback -->
        <div class="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            v-if="siteConfig.googleReviewsUrl"
            :href="siteConfig.googleReviewsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm inline-flex items-center gap-2 shadow-sm transition-colors"
          >
            <Star class="w-4 h-4 fill-white" />
            <span>Read or Leave a Google Review</span>
          </a>

          <button
            type="button"
            class="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-colors"
            :aria-expanded="showArchivedReviews"
            @click="showArchivedReviews = !showArchivedReviews"
          >
            {{ showArchivedReviews ? 'Hide Archived Partner Feedback' : `View Archived Partner Guest Notes (${reviews.length})` }}
          </button>
        </div>

        <!-- Archived Cebu & Bohol Partner Guest Notes (Collapsed by Default) -->
        <div v-if="showArchivedReviews" class="mt-10 space-y-6">
          <p class="text-center text-xs sm:text-sm text-ocean-200/85 max-w-2xl mx-auto">
            Historical 2016-2018 guest feedback from travelers who toured with our Cebu &amp; Bohol ground partner (Ely &amp; Rose).
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div
              v-for="review in visibleReviews"
              :key="review.id"
              class="bg-white/10 backdrop-blur-sm rounded-3xl p-6 sm:p-7 border border-white/15 flex flex-col justify-between"
            >
              <div>
                <div class="flex items-center justify-between gap-2 mb-4">
                  <div class="flex items-center gap-1 text-amber-400">
                    <Star v-for="s in review.rating" :key="s" class="w-4 h-4 fill-amber-400" />
                  </div>
                  <span
                    class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border"
                    :class="review.source === 'Google'
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                      : 'bg-amber-500/15 text-amber-300 border-amber-500/30'"
                  >
                    {{ displayReviewSource(review.source) }}
                  </span>
                </div>

                <p class="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                  "{{ review.comment }}"
                </p>
              </div>

              <div class="mt-6 pt-4 border-t border-white/15 flex items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                  <img
                    v-if="review.avatar"
                    :src="review.avatar"
                    :alt="review.name"
                    loading="lazy"
                    decoding="async"
                    class="w-10 h-10 rounded-full object-cover border border-white/25 shrink-0"
                  />
                  <div
                    v-else
                    class="w-10 h-10 rounded-full bg-ocean-700/80 text-ocean-100 border border-white/20 font-bold text-sm flex items-center justify-center shrink-0"
                  >
                    {{ review.name.charAt(0) }}
                  </div>
                  <div class="min-w-0">
                    <p class="text-sm font-bold text-white truncate">{{ review.name }}</p>
                    <p class="text-xs text-ocean-200/85 truncate">{{ displayReviewSubtitle(review.role || review.location) }}</p>
                  </div>
                </div>

                <span v-if="review.date" class="text-[11px] text-ocean-200/75 font-medium shrink-0">
                  {{ review.date }}
                </span>
              </div>
            </div>
          </div>

          <div v-if="reviews.length > 6" class="text-center">
            <button
              type="button"
              class="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-colors"
              @click="showAllReviews = !showAllReviews"
            >
              {{ showAllReviews ? 'Show Fewer Archived Notes' : `Show All ${reviews.length} Archived Notes` }}
            </button>
          </div>
        </div>
      </div>
    </section>
    </div>

    <!-- LATEST BLOG & NEWS PREVIEW -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
            Blog, News &amp; Guests Corner
          </span>
          <h2 class="font-display text-3xl sm:text-4xl font-bold text-ocean-950 mt-2">
            Latest Stories &amp; Travel Guides
          </h2>
        </div>

        <RouterLink
          to="/blog"
          class="inline-flex items-center gap-1.5 text-sm font-bold text-ocean-600 hover:text-ocean-700 hover:underline shrink-0"
        >
          <!-- Gene - Dec, 24, 2026: use lightweight blog preview count instead of full blogPosts bundle -->
          <!-- <span>Read All {{ blogPosts.length }} Articles</span> -->
          <span>Read All {{ totalBlogPostsCount }} Articles</span>
          <ArrowRight class="w-4 h-4" />
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        <!--
        <RouterLink
          v-for="post in blogPosts.slice(0, 3)"
          :key="post.id"
          :to="`/blog/${post.slug}`"
          class="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
        >
        -->
        <RouterLink
          v-for="post in featuredBlogPreviews"
          :key="post.id"
          :to="`/blog/${post.slug}`"
          class="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
        >
          <div class="relative aspect-[16/10] overflow-hidden bg-slate-100">
            <img
              :src="post.image"
              :alt="post.title"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              @error="handleImageError"
            />
            <span class="absolute top-3 left-3 bg-slate-900/80 backdrop-blur text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
              {{ post.category }}
            </span>
          </div>
          <div class="p-5 flex-1 flex flex-col justify-between space-y-3">
            <div class="space-y-1.5">
              <p class="text-[11px] text-slate-400 font-medium">{{ post.date }} - {{ post.readTime }}</p>
              <h3 class="text-base font-bold text-slate-900 group-hover:text-ocean-600 transition-colors line-clamp-2">
                {{ post.title }}
              </h3>
              <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {{ post.excerpt }}
              </p>
            </div>
            <span class="inline-flex items-center gap-1 text-xs font-bold text-ocean-600 pt-2 border-t border-slate-100">
              <span>Read Article</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </span>
          </div>
        </RouterLink>
      </div>
    </section>

    <!-- WHATSAPP & MESSENGER CTA BANNER -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-ocean-700 via-teal-600 to-jungle-700 text-white p-8 sm:p-12 shadow-xl">
        <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div class="max-w-2xl space-y-3">
            <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-200 bg-white/15 px-3 py-1 rounded-full border border-white/25">
              <Sparkles class="w-3.5 h-3.5" />
              <span>Plan With Our Team</span>
            </span>
            <h2 class="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Ready for Your Next Cebu, Bohol, Negros or Siquijor Trip?
            </h2>
            <!-- Gene - Dec, 24, 2026: replace partner Messenger CTA with direct Call Hotline button -->
            <!--
            <p class="text-sm sm:text-base text-ocean-100 leading-relaxed">
              Message us on WhatsApp or Facebook Messenger for routes, vehicle quotes, and customized itineraries.
            </p>
            -->
            <!-- Gene - Dec, 24, 2026: hide WhatsApp CTA and focus on phone hotlines and email -->
            <!--
            <p class="text-sm sm:text-base text-ocean-100 leading-relaxed">
              Message us on WhatsApp, call our hotline, or send a web inquiry for routes, vehicle quotes, and customized itineraries.
            </p>
            -->
            <!-- Gene - Dec, 30, 2026: mention WhatsApp when configured in env alongside phone and web inquiry -->
            <p class="text-sm sm:text-base text-ocean-100 leading-relaxed">
              {{ whatsappUrl ? 'Message us on WhatsApp, call our hotlines, or send a web inquiry for routes, vehicle quotes, and customized itineraries.' : 'Call our phone hotlines, email our team, or send a web inquiry for routes, vehicle quotes, and customized itineraries.' }}
            </p>
          </div>

          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              v-if="whatsappUrl"
              :href="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="px-6 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white font-extrabold text-sm sm:text-base shadow-lg flex items-center justify-center gap-2 transition-all"
              @click="trackEvent('whatsapp_click', { placement: 'home_cta_banner' })"
            >
              <MessageSquare class="w-5 h-5" />
              <span>WhatsApp</span>
            </a>

            <!-- Gene - Dec, 24, 2026: hide call CTA if env phone is unset -->
            <a
              v-if="siteConfig.primaryPhone"
              :href="`tel:+${siteConfig.primaryDigits}`"
              class="px-6 py-4 rounded-2xl bg-ocean-500 hover:bg-ocean-400 active:scale-95 text-white font-extrabold text-sm sm:text-base shadow-lg flex items-center justify-center gap-2 transition-all"
            >
              <Phone class="w-5 h-5" />
              <span>Call Hotline</span>
            </a>

            <!-- Gene - Dec, 24, 2026: hide email CTA if env email is unset -->
            <a
              v-if="siteConfig.email"
              :href="siteConfig.buildMailtoUrl('Tour Inquiry from Genexis Travel Website')"
              class="px-6 py-4 rounded-2xl bg-coral-500 hover:bg-coral-600 active:scale-95 text-white font-extrabold text-sm sm:text-base shadow-lg flex items-center justify-center gap-2 transition-all"
            >
              <Mail class="w-5 h-5" />
              <span>Email Us</span>
            </a>

            <button
              type="button"
              class="px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/20 active:scale-95 text-white font-bold text-sm sm:text-base border border-white/20 transition-all flex items-center justify-center gap-2"
              @click="openBookingModal()"
            >
              <Calendar class="w-5 h-5 text-ocean-200" />
              <span>Web Inquiry</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: wire HomeView to real tours, videos, reviews, blog posts, fleet total, and siteConfig
import { ref, computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import {
  ArrowRight,
  Calendar,
  Sparkles,
  Star,
  Car,
  Users,
  // Gene - Dec, 30, 2026: add MessageSquare and ShieldCheck for WhatsApp CTA and booking guarantees
  MessageSquare,
  ShieldCheck,
  Mail,
  Phone,
  ChevronRight,
  // Gene - Dec, 24, 2026: icons for interactive map button and Trip Vibe quick-picks
  // Gene - Dec, 25, 2026: add Handshake and ExternalLink for the partner strip
  /*
  Map as MapIcon,
  Droplets,
  Palmtree,
  Camera,
  SunMedium
  */
  Map as MapIcon,
  Droplets,
  Palmtree,
  Camera,
  SunMedium,
  Handshake
  // ExternalLink
} from 'lucide-vue-next'
import TourCard from '../components/tours/TourCard.vue'
import HeroSlider from '../components/home/HeroSlider.vue'
import VideoCard from '../components/common/VideoCard.vue'
import { useTours } from '../composables/useTours'
import { useBookingModal } from '../composables/useBookingModal'
import { tourPackages } from '../data/tours'
import { destinations, popularSpotVideos } from '../data/destinations'
import { reviews } from '../data/reviews'
// Gene - Dec, 24, 2026: import 3 preview entries instead of all 15 full blog post bodies
// import { blogPosts } from '../data/blog'
import { featuredBlogPreviews, totalBlogPostsCount } from '../data/blogPreviews'
// Gene - Dec, 25, 2026: drop unused totalFleetUnits import
// import { totalFleetUnits } from '../data/fleet'
import { siteConfig } from '../data/siteConfig'
// Gene - Dec, 30, 2026: track homepage WhatsApp CTA clicks
import { trackEvent } from '../composables/useAnalytics'

const router = useRouter()
const { getFeaturedTours } = useTours()
const { openBookingModal } = useBookingModal()

// Gene - Dec, 25, 2026: quick Trip Finder form state inside the Trip Vibe dock
const finderIsland = ref('all')
const finderDuration = ref('all')
const finderGuests = ref(4)

function submitQuickFinder() {
  const query: Record<string, string> = {}
  if (finderIsland.value !== 'all') query.category = finderIsland.value
  if (finderDuration.value !== 'all') query.duration = finderDuration.value
  query.guests = String(finderGuests.value)
  router.push({ path: '/tours', query })
}

const featuredTours = getFeaturedTours()
// Gene - Dec, 30, 2026: keep historical 2016-2018 partner guest notes collapsed by default
const showArchivedReviews = ref(false)
const showAllReviews = ref(false)
const visibleReviews = computed(() => (showAllReviews.value ? reviews : reviews.slice(0, 6)))

// Gene - Dec, 24, 2026: quick-pick mood links on the homepage
const tripVibes = [
  {
    id: 'lagoons-falls',
    title: 'Turquoise Lagoons & Falls',
    subtitle: 'Kawasan, Tumalog & Cambugahay',
    link: '/tours?search=Falls',
    icon: Droplets,
    bgClass: 'bg-gradient-to-br from-ocean-50 to-jungle-50 border-ocean-200/70',
    iconClass: 'text-ocean-600'
  },
  {
    id: 'island-hopping',
    title: 'Island Hopping & Reefs',
    // Gene - Dec, 25, 2026: match active island-hopping package (no Mactan boat tour active)
    // subtitle: 'Mactan, Sumilon & Pescador',
    subtitle: 'Moalboal, Pescador & Reef Snorkeling',
    link: '/tours?category=island-hopping',
    icon: Palmtree,
    bgClass: 'bg-gradient-to-br from-jungle-50 to-ocean-50 border-jungle-200/70',
    iconClass: 'text-jungle-600'
  },
  {
    id: 'instagram-views',
    title: 'Instagram & Mountain Views',
    subtitle: 'Sirao, Temple of Leah & Heritage',
    link: '/tours?search=Sirao',
    icon: Camera,
    bgClass: 'bg-gradient-to-br from-coral-50 to-amber-50 border-coral-200/70',
    iconClass: 'text-coral-500'
  },
  {
    id: 'multi-day',
    title: 'Multi-Day Island Escapes',
    subtitle: '2D1N to 4D3N private combos',
    link: '/tours?category=combo',
    icon: SunMedium,
    bgClass: 'bg-gradient-to-br from-sand-100 to-ocean-50 border-sand-200',
    iconClass: 'text-ocean-700'
  }
]

// Gene - Dec, 24, 2026: highlight all 4 islands and mix 6 destinations across Cebu, Bohol, Negros, and Siquijor
const fourIslands = [
  {
    id: 'cebu',
    name: 'Cebu',
    badge: 'Day & Multi-Day',
    tagline: 'Oslob, Kawasan, Moalboal & City',
    image: '/images/tours/whale-shark.jpg',
    link: '/tours?category=cebu'
  },
  {
    id: 'bohol',
    name: 'Bohol',
    badge: 'Countryside & Panglao',
    tagline: 'Chocolate Hills, Tarsiers & Loboc',
    image: '/images/tours/chocolate-hills.jpg',
    link: '/tours?category=bohol'
  },
  // Gene - Dec, 24, 2026: focus Negros island card on Dumaguete and Sipalay
  /*
  {
    id: 'negros',
    name: 'Negros',
    badge: 'Custom Quote',
    tagline: 'Manjuyod Sand Bar, Apo Island & Valencia',
    image: '/images/blog/manjuyod-sandbar.jpg',
    link: '/tours?category=negros'
  },
  */
  {
    id: 'negros',
    name: 'Negros',
    badge: 'Custom Quote',
    tagline: 'Dumaguete, Valencia & Sipalay',
    // Gene - Dec, 25, 2026: swap 640px Valencia photo for sharper Sipalay Perth Paradise shot
    // image: '/images/blog/valencia-pulang-bato.jpg',
    image: '/images/destinations/sipalay-perth-paradise-2026.jpg',
    link: '/tours?category=negros'
  },
  {
    id: 'siquijor',
    name: 'Siquijor',
    badge: 'Custom Quote',
    tagline: 'Paliton Beach, Cambugahay & Lazi',
    image: '/images/destinations/siquijor-paliton.jpg',
    link: '/tours?category=siquijor'
  }
]

const featuredDestinationIds = ['oslob', 'badian', 'moalboal', 'bohol', 'negros-siquijor', 'siquijor']
const featuredDestinations = computed(() =>
  featuredDestinationIds
    .map(id => destinations.find(d => d.id === id))
    .filter((d): d is (typeof destinations)[number] => Boolean(d))
)

// Gene - Dec, 24, 2026: mask Facebook source labels in visible review cards while keeping source data intact
function displayReviewSource(source: string): string {
  return source === 'Facebook' ? 'Verified Guest' : source
}

function displayReviewSubtitle(text: string): string {
  return text.replace(/Facebook Review/gi, 'Verified Guest Review')
}

// Gene - Dec, 30, 2026: restore env-driven WhatsApp CTA using Genexis Travel greeting
// const whatsappUrl = siteConfig.buildWhatsAppUrl(
//   'Hello Cebu Bohol Adventure! I would like to plan a private tour.'
// )
const whatsappUrl = siteConfig.buildWhatsAppUrl(
  'Hello Genexis Travel! I would like to plan a private tour.'
)

const FALLBACK_IMAGE = '/images/hero/cebu-hero.jpg'

function handleImageError(event: Event) {
  const target = event.target as HTMLImageElement
  if (target && target.src !== FALLBACK_IMAGE) {
    target.src = FALLBACK_IMAGE
  }
}
</script>
