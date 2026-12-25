<!-- Gene - Dec, 24, 2026: interactive 4-island Leaflet map with photo pins, island highlight zones, travel arcs, rich popups, and spotlight gallery -->
<template>
  <div class="pb-16 sm:pb-24 space-y-8 sm:space-y-10">
    <!-- Hero Header Banner -->
    <section class="relative overflow-hidden bg-gradient-to-br from-ocean-950 via-ocean-900 to-jungle-900 text-white">
      <div
        class="pointer-events-none absolute inset-0 opacity-20"
        style="background-image: radial-gradient(circle at 20% 20%, #38bdf8 0, transparent 42%), radial-gradient(circle at 82% 72%, #f97316 0, transparent 36%);"
      ></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div class="space-y-3 max-w-xl">
          <span class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ocean-200 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
            <Compass class="w-3.5 h-3.5 text-coral-400" />
            <span>Interactive Island Map</span>
          </span>
          <h1 class="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
            Pin Your Next Visayas Adventure
          </h1>
          <!-- Gene - Dec, 24, 2026: mention arrival airports, seaports/RoRo, and hotels in hero copy -->
          <p class="text-sm sm:text-base text-ocean-100 leading-relaxed">
            Explore Cebu, Bohol, Negros (Dumaguete &amp; Sipalay), and Siquijor with 4 arrival airports, 8 seaports and RoRo terminals connecting all 4 islands, and 12 well-known hotels.
          </p>
        </div>

        <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-2.5 shrink-0">
          <div class="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-3 py-2.5 text-center">
            <p class="text-lg sm:text-2xl font-black text-white tabular-nums">{{ islandZones.length }}</p>
            <p class="text-[11px] font-semibold text-ocean-200">Islands</p>
          </div>
          <div class="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-3 py-2.5 text-center">
            <p class="text-lg sm:text-2xl font-black text-amber-300 tabular-nums">{{ mapSpots.length }}</p>
            <p class="text-[11px] font-semibold text-ocean-200">Spots</p>
          </div>
          <div class="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-3 py-2.5 text-center">
            <p class="text-lg sm:text-2xl font-black text-sky-300 tabular-nums">{{ mapAirports.length }}</p>
            <p class="text-[11px] font-semibold text-ocean-200">Airports</p>
          </div>
          <div class="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-3 py-2.5 text-center">
            <p class="text-lg sm:text-2xl font-black text-indigo-300 tabular-nums">{{ mapPorts.length }}</p>
            <p class="text-[11px] font-semibold text-ocean-200">Ports</p>
          </div>
          <div class="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-3 py-2.5 text-center">
            <p class="text-lg sm:text-2xl font-black text-coral-300 tabular-nums">{{ mapHotels.length }}</p>
            <p class="text-[11px] font-semibold text-ocean-200">Hotels</p>
          </div>
          <div class="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-3 py-2.5 text-center">
            <p class="text-lg sm:text-2xl font-black text-emerald-300 tabular-nums">{{ tourPackages.length }}</p>
            <p class="text-[11px] font-semibold text-ocean-200">Tours</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Interactive Explorer -->
    <section ref="mapExplorerRef" class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5 scroll-mt-24">
      <!-- Filter & Control Bar -->
      <div class="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-5 space-y-3.5">
        <!-- Gene - Dec, 24, 2026: split toolbar into 2 balanced rows so islands, categories, and all map layers stay crisp -->
        <!-- Row 1: Islands + Navigation / Reset -->
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <!-- Island Filter Pills -->
          <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by island">
            <button
              type="button"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border shrink-0 whitespace-nowrap"
              :class="activeIsland === 'all'
                ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100'"
              @click="selectIsland('all')"
            >
              <span>All Islands</span>
              <span
                class="px-1.5 py-0.5 rounded-md text-[10px] tabular-nums"
                :class="activeIsland === 'all' ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'"
              >
                {{ mapSpots.length }}
              </span>
            </button>

            <button
              v-for="zone in islandZones"
              :key="zone.id"
              type="button"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border shrink-0 whitespace-nowrap"
              :class="activeIsland === zone.id
                ? 'text-white shadow-sm border-transparent'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'"
              :style="activeIsland === zone.id ? { backgroundColor: zone.color } : undefined"
              @click="selectIsland(zone.id)"
            >
              <span
                class="w-2.5 h-2.5 rounded-full shrink-0"
                :style="{ backgroundColor: activeIsland === zone.id ? '#ffffff' : zone.color }"
              ></span>
              <span>{{ zone.name }}</span>
              <span
                class="px-1.5 py-0.5 rounded-md text-[10px] tabular-nums"
                :class="activeIsland === zone.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'"
              >
                {{ islandSpotCounts[zone.id] }}
              </span>
            </button>
          </div>

          <!-- Spot Navigation & Reset -->
          <div class="flex flex-wrap items-center gap-1.5 shrink-0">
            <button
              type="button"
              class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 disabled:opacity-40 transition-colors shrink-0 whitespace-nowrap"
              :disabled="filteredSpots.length === 0"
              title="Previous spot"
              @click="stepSpot(-1)"
            >
              <ChevronLeft class="w-4 h-4" />
              <span class="hidden sm:inline">Prev</span>
            </button>
            <button
              type="button"
              class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 disabled:opacity-40 transition-colors shrink-0 whitespace-nowrap"
              :disabled="filteredSpots.length === 0"
              title="Next spot"
              @click="stepSpot(1)"
            >
              <span class="hidden sm:inline">Next</span>
              <ChevronRight class="w-4 h-4" />
            </button>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors shrink-0 whitespace-nowrap"
              @click="resetView"
            >
              <RotateCcw class="w-3.5 h-3.5" />
              <span>Reset View</span>
            </button>
          </div>
        </div>

        <!-- Row 2: Spot Type Filters + Map Layer Toggles -->
        <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-2 pt-3 border-t border-slate-100">
          <div class="flex flex-wrap items-center gap-1" role="group" aria-label="Filter by category">
            <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-0.5">Spot Type:</span>
            <button
              type="button"
              class="px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors whitespace-nowrap"
              :class="activeCategory === 'all'
                ? 'bg-ocean-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
              @click="selectCategory('all')"
            >
              All
            </button>
            <button
              v-for="cat in spotCategories"
              :key="cat"
              type="button"
              class="px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors whitespace-nowrap"
              :class="activeCategory === cat
                ? 'bg-ocean-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
              @click="selectCategory(cat)"
            >
              {{ cat }}
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-1 shrink-0" role="group" aria-label="Toggle map layers">
            <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-0.5">Layers:</span>
            <button
              type="button"
              class="inline-flex items-center gap-1 px-2 py-1 rounded-xl text-xs font-bold border transition-colors shrink-0 whitespace-nowrap"
              :class="showRoutes
                ? 'bg-ocean-50 text-ocean-700 border-ocean-200'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'"
              :aria-pressed="showRoutes"
              @click="toggleRoutes"
            >
              <Route class="w-3.5 h-3.5" />
              <span>Routes</span>
            </button>
            <button
              type="button"
              class="inline-flex items-center gap-1 px-2 py-1 rounded-xl text-xs font-bold border transition-colors shrink-0 whitespace-nowrap"
              :class="showAirports
                ? 'bg-ocean-600 text-white border-ocean-600 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'"
              :aria-pressed="showAirports"
              @click="toggleAirports"
            >
              <Plane class="w-3.5 h-3.5" />
              <span>Airports</span>
              <span
                class="px-1.5 py-0.5 rounded-md text-[10px] tabular-nums"
                :class="showAirports ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'"
              >
                {{ mapAirports.length }}
              </span>
            </button>
            <button
              type="button"
              class="inline-flex items-center gap-1 px-2 py-1 rounded-xl text-xs font-bold border transition-colors shrink-0 whitespace-nowrap"
              :class="showPorts
                ? 'bg-indigo-700 text-white border-indigo-700 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'"
              :aria-pressed="showPorts"
              @click="togglePorts"
            >
              <Anchor class="w-3.5 h-3.5" />
              <span>Ports</span>
              <span
                class="px-1.5 py-0.5 rounded-md text-[10px] tabular-nums"
                :class="showPorts ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'"
              >
                {{ mapPorts.length }}
              </span>
            </button>
            <button
              type="button"
              class="inline-flex items-center gap-1 px-2 py-1 rounded-xl text-xs font-bold border transition-colors shrink-0 whitespace-nowrap"
              :class="showHotels
                ? 'bg-coral-500 text-white border-coral-500 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'"
              :aria-pressed="showHotels"
              @click="toggleHotels"
            >
              <BedDouble class="w-3.5 h-3.5" />
              <span>Hotels</span>
              <span
                class="px-1.5 py-0.5 rounded-md text-[10px] tabular-nums"
                :class="showHotels ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'"
              >
                {{ mapHotels.length }}
              </span>
            </button>
          </div>
        </div>

        <!-- Gene - Dec, 25, 2026: Row 3 Tour Route Mode selector to trace any active package on the map -->
        <div class="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div class="flex items-center gap-2 text-xs font-bold text-ocean-950">
            <Route class="w-4 h-4 text-coral-500 shrink-0" />
            <span>Trace a Tour Package Route:</span>
          </div>
          <div class="flex items-center gap-2 flex-1 sm:max-w-md">
            <label for="map-tour-route-select" class="sr-only">Trace a tour package route on the map</label>
            <select
              id="map-tour-route-select"
              :value="activeTourSlug || ''"
              class="flex-1 px-3 py-1.5 rounded-xl border border-sand-200 bg-sand-50 text-xs font-semibold text-ocean-950 focus:outline-none focus:ring-2 focus:ring-ocean-500"
              @change="selectTourRoute(($event.target as HTMLSelectElement).value || null)"
            >
              <option value="">All Pinned Spots (No Active Tour Route)</option>
              <option v-for="t in tourPackages" :key="t.slug" :value="t.slug">
                {{ t.code }} - {{ t.title }}
              </option>
            </select>
            <button
              v-if="activeTourSlug"
              type="button"
              class="px-2.5 py-1.5 rounded-xl bg-sand-100 hover:bg-sand-200 text-slate-700 text-xs font-bold shrink-0"
              @click="selectTourRoute(null)"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      <!-- Gene - Dec, 25, 2026: active tour route summary bar with ordered clickable stops -->
      <MapTourRouteBanner
        v-if="activeTourPackage && activeTourRouteSpec"
        :tour="activeTourPackage"
        :route-spec="activeTourRouteSpec"
        :stops="activeTourRouteStops"
        @book="(t) => openBookingModal(t)"
        @add-to-plan="(t) => addTourToPlan(t)"
        @focus-stop="(s) => focusSpot(s, true)"
        @clear="selectTourRoute(null)"
      />

      <!-- Split Map + Spot Sidebar -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <!-- Leaflet Map Stage (isolated stacking context so Leaflet stays under fixed Navbar & Modals) -->
        <div class="lg:col-span-8 xl:col-span-9 relative z-0 isolate rounded-3xl overflow-hidden border border-slate-200/90 shadow-xl bg-ocean-950 h-[500px] sm:h-[580px] lg:h-[680px]">
          <div ref="mapContainerRef" class="w-full h-full"></div>

          <!-- Loading Overlay -->
          <div
            v-if="isMapLoading"
            class="absolute inset-0 z-[450] bg-ocean-950/90 backdrop-blur-sm flex flex-col items-center justify-center gap-3 text-white"
          >
            <Compass class="w-9 h-9 text-ocean-300 animate-spin" />
            <p class="text-sm font-bold">Loading Visayas Island Map...</p>
          </div>

          <!-- Floating Basemap Switcher -->
          <!-- Gene - Dec, 25, 2026: fix invalid Tailwind bg-white/92 opacity class so map controls stay frosted -->
          <!--
          <div
            class="absolute top-3 right-3 z-[400] flex items-center gap-1 p-1 rounded-2xl bg-white/92 backdrop-blur-md border border-slate-200/80 shadow-lg"
            role="group"
            aria-label="Map style"
          >
          -->
          <div
            class="absolute top-3 right-3 z-[400] flex items-center gap-1 p-1 rounded-2xl bg-white/[0.92] backdrop-blur-md border border-slate-200/80 shadow-lg"
            role="group"
            aria-label="Map style"
          >
            <button
              v-for="style in mapStyles"
              :key="style.id"
              type="button"
              class="px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all"
              :class="activeStyle === style.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'"
              @click="switchBasemap(style.id)"
            >
              {{ style.label }}
            </button>
          </div>

          <!-- Floating Island Highlight Legend -->
          <!-- Gene - Dec, 25, 2026: fix invalid Tailwind bg-white/92 opacity class on map legend -->
          <!-- <div class="hidden sm:flex flex-wrap items-center gap-2 px-3 py-2 rounded-2xl bg-white/92 backdrop-blur-md border border-slate-200/80 shadow-lg absolute bottom-4 left-4 z-[400] max-w-[calc(100%-2rem)]"> -->
          <div class="hidden sm:flex flex-wrap items-center gap-2 px-3 py-2 rounded-2xl bg-white/[0.92] backdrop-blur-md border border-slate-200/80 shadow-lg absolute bottom-4 left-4 z-[400] max-w-[calc(100%-2rem)]">
            <button
              v-for="zone in islandZones"
              :key="'legend-' + zone.id"
              type="button"
              class="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-[11px] font-bold transition-colors hover:bg-slate-100"
              :class="activeIsland === zone.id ? 'bg-slate-100 text-slate-900' : 'text-slate-600'"
              @click="selectIsland(zone.id)"
            >
              <span class="w-2.5 h-2.5 rounded-full shrink-0" :style="{ backgroundColor: zone.color }"></span>
              <span>{{ zone.name }}</span>
            </button>
            <span class="h-4 w-px bg-slate-200 mx-0.5" aria-hidden="true"></span>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-[11px] font-bold transition-colors"
              :class="showAirports ? 'bg-ocean-50 text-ocean-800 hover:bg-ocean-100' : 'text-slate-500 hover:bg-slate-100'"
              :aria-pressed="showAirports"
              @click="toggleAirports"
            >
              <Plane class="w-3.5 h-3.5 text-ocean-600 shrink-0" />
              <span>Airports (CEB · TAG · DGT · BCD)</span>
            </button>
            <span class="h-4 w-px bg-slate-200 mx-0.5" aria-hidden="true"></span>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-[11px] font-bold transition-colors"
              :class="showPorts ? 'bg-indigo-50 text-indigo-800 hover:bg-indigo-100' : 'text-slate-500 hover:bg-slate-100'"
              :aria-pressed="showPorts"
              @click="togglePorts"
            >
              <Anchor class="w-3.5 h-3.5 text-indigo-700 shrink-0" />
              <span>Ports ({{ mapPorts.length }})</span>
            </button>
            <span class="h-4 w-px bg-slate-200 mx-0.5" aria-hidden="true"></span>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-[11px] font-bold transition-colors"
              :class="showHotels ? 'bg-coral-50 text-coral-700 hover:bg-coral-100' : 'text-slate-500 hover:bg-slate-100'"
              :aria-pressed="showHotels"
              @click="toggleHotels"
            >
              <BedDouble class="w-3.5 h-3.5 text-coral-500 shrink-0" />
              <span>Hotels ({{ mapHotels.length }})</span>
            </button>
          </div>
        </div>

        <!-- Scrollable Spot Explorer Sidebar -->
        <aside class="lg:col-span-4 xl:col-span-3 flex flex-col bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden max-h-[520px] lg:max-h-none lg:h-[680px]">
          <div class="p-4 border-b border-slate-100 space-y-3 shrink-0">
            <div class="flex items-center justify-between">
              <h2 class="text-sm font-black text-slate-900 flex items-center gap-2">
                <MapPin class="w-4 h-4 text-coral-500" />
                <span>Pinned Spots</span>
              </h2>
              <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-ocean-50 text-ocean-700 border border-ocean-100 tabular-nums">
                {{ filteredSpots.length }} shown
              </span>
            </div>

            <div class="relative">
              <Search class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search spots, falls, beaches..."
                aria-label="Search pinned spots"
                class="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-ocean-500 bg-slate-50 focus:bg-white transition-colors"
              />
              <button
                v-if="searchQuery"
                type="button"
                aria-label="Clear search"
                class="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                @click="searchQuery = ''"
              >
                <X class="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div v-if="filteredSpots.length > 0" class="flex-1 overflow-y-auto p-3 space-y-2">
            <div
              v-for="spot in filteredSpots"
              :key="spot.id"
              :data-spot-card="spot.id"
              class="group w-full text-left p-2.5 rounded-2xl border transition-all flex items-center gap-3 cursor-pointer"
              :class="selectedSpotId === spot.id
                ? 'bg-ocean-50/70 border-ocean-300 shadow-sm'
                : 'bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50'"
              role="button"
              tabindex="0"
              @click="focusSpot(spot, true)"
              @keydown.enter="focusSpot(spot, true)"
            >
              <div class="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                <img
                  :src="spot.image"
                  :alt="spot.name"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <span
                  class="w-2.5 h-2.5 rounded-full border-2 border-white absolute top-1 left-1 shadow"
                  :style="{ backgroundColor: getZoneColor(spot.island) }"
                ></span>
              </div>

              <div class="min-w-0 flex-1 space-y-1">
                <p class="text-xs font-extrabold text-slate-900 leading-snug line-clamp-1 group-hover:text-ocean-700 transition-colors">
                  {{ spot.name }}
                </p>
                <p class="text-[11px] text-slate-500 truncate">{{ spot.location }}</p>
                <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <span class="px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-semibold">
                    {{ spot.category }}
                  </span>
                  <span
                    v-if="spot.tourCode"
                    class="px-1.5 py-0.5 rounded-md bg-coral-500/10 text-coral-700 text-[10px] font-bold"
                  >
                    {{ spot.tourCode }}
                  </span>
                </div>
              </div>

              <div class="flex flex-col gap-1 shrink-0">
                <button
                  type="button"
                  class="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                  :class="isSpotInPlan(spot.id)
                    ? 'bg-jungle-600 text-white'
                    : 'bg-slate-100 hover:bg-jungle-600 text-slate-500 hover:text-white'"
                  :title="isSpotInPlan(spot.id) ? `${spot.name} is in Trip Studio` : `Add ${spot.name} to Trip Studio`"
                  :aria-label="isSpotInPlan(spot.id) ? `${spot.name} is in Trip Studio` : `Add ${spot.name} to Trip Studio`"
                  @click.stop="addSpotToPlan(spot)"
                >
                  <Check v-if="isSpotInPlan(spot.id)" class="w-3.5 h-3.5" />
                  <CalendarPlus v-else class="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  class="w-8 h-8 rounded-lg bg-slate-100 hover:bg-ocean-600 text-slate-500 hover:text-white flex items-center justify-center transition-colors"
                  :title="`View photos for ${spot.name}`"
                  :aria-label="`View photos for ${spot.name}`"
                  @click.stop="openGallery(spot)"
                >
                  <Images class="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div v-else class="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-2">
            <MapPin class="w-8 h-8 text-slate-300" />
            <p class="text-sm font-bold text-slate-800">No matching spots</p>
            <p class="text-xs text-slate-500">Try clearing the search or picking another island filter.</p>
            <button
              type="button"
              class="mt-1 px-3.5 py-1.5 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white text-xs font-bold"
              @click="resetView"
            >
              Reset Filters
            </button>
          </div>
        </aside>
      </div>

      <!-- Gene - Dec, 25, 2026: interactive Hub-to-Spot Distance & Transfer Estimator -->
      <MapTravelEstimator
        :active-spot-id="selectedSpotId"
        @focus-spot="(spot) => focusSpot(spot, true)"
      />
    </section>

    <!-- Gene - Dec, 24, 2026: quick-jump cards for the 4 Visayas arrival airports -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div class="text-center max-w-2xl mx-auto space-y-1.5">
        <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ocean-700 bg-ocean-50 px-3 py-1 rounded-full">
          <Plane class="w-3.5 h-3.5" />
          <span>Airport Gateways</span>
        </span>
        <h2 class="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Visayas Arrival Airports
        </h2>
        <p class="text-xs sm:text-sm text-slate-600">
          Landing in Cebu, Bohol, Dumaguete, or Bacolod? Jump straight to each terminal on the map or request a private pickup for your group.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="airport in mapAirports"
          :key="'airport-card-' + airport.id"
          class="bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-lg transition-all p-5 flex flex-col justify-between gap-4"
        >
          <div class="space-y-3">
            <div class="flex items-start justify-between gap-3">
              <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-ocean-700 to-jungle-700 text-white text-xs font-black tracking-wider shadow-sm">
                <Plane class="w-3.5 h-3.5 shrink-0" />
                <span>{{ airport.iata }}</span>
              </div>
              <span class="px-2 py-0.5 rounded-full bg-ocean-50 text-ocean-700 border border-ocean-100 text-[10px] font-bold">
                {{ airport.airportType }}
              </span>
            </div>

            <div class="space-y-1">
              <h3 class="text-sm font-black text-slate-900 leading-snug">
                {{ airport.name }}
              </h3>
              <p class="text-[11px] font-semibold text-ocean-600 flex items-center gap-1">
                <MapPin class="w-3 h-3 shrink-0" />
                <span>{{ airport.city }}</span>
              </p>
            </div>

            <p class="text-xs text-slate-600 leading-relaxed">
              {{ airport.pickupNote }}
            </p>
          </div>

          <div class="flex items-center gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              class="flex-1 px-3 py-2 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white text-xs font-bold transition-colors"
              @click="focusAirport(airport, true)"
            >
              Locate on Map
            </button>
            <button
              type="button"
              class="px-3 py-2 rounded-xl bg-coral-500 hover:bg-coral-600 text-white text-xs font-bold transition-colors shrink-0"
              @click="inquireAirport(airport)"
            >
              Book Pickup
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Gene - Dec, 24, 2026: quick-jump directory for 8 seaports and RoRo terminals -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="space-y-1.5 max-w-2xl">
          <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-800 bg-indigo-50 px-3 py-1 rounded-full">
            <Anchor class="w-3.5 h-3.5" />
            <span>Ferry &amp; RoRo Links</span>
          </span>
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Seaports &amp; RoRo Gateways
          </h2>
          <p class="text-xs sm:text-sm text-slate-600">
            Island-hopping by fast craft or vehicle RoRo between Cebu, Bohol, Negros (Dumaguete), and Siquijor? Check each connecting pier or book a port pickup.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter seaports by island">
          <button
            type="button"
            class="px-3 py-1.5 rounded-full text-xs font-bold border transition-colors"
            :class="portFilterIsland === 'all'
              ? 'bg-indigo-700 text-white border-indigo-700 shadow-sm'
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'"
            @click="portFilterIsland = 'all'"
          >
            All ({{ mapPorts.length }})
          </button>
          <button
            v-for="zone in islandZones"
            :key="'port-filter-' + zone.id"
            type="button"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors"
            :class="portFilterIsland === zone.id
              ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'"
            @click="portFilterIsland = zone.id"
          >
            <span class="w-2 h-2 rounded-full shrink-0" :style="{ backgroundColor: zone.color }"></span>
            <span>{{ zone.name }}</span>
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="port in filteredPortCards"
          :key="'port-card-' + port.id"
          class="bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-lg transition-all p-5 flex flex-col justify-between gap-4"
        >
          <div class="space-y-3">
            <div class="flex items-start justify-between gap-2">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-indigo-800 to-sky-700 text-white text-[11px] font-bold shadow-sm">
                <Anchor class="w-3 h-3 shrink-0" />
                <span>{{ getZoneName(port.island) }}</span>
              </span>
              <span class="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-100 text-[10px] font-bold text-right">
                {{ port.portType }}
              </span>
            </div>

            <div class="space-y-1">
              <h3 class="text-sm font-black text-slate-900 leading-snug">
                {{ port.name }}
              </h3>
              <p class="text-[11px] font-semibold text-ocean-600 flex items-center gap-1">
                <MapPin class="w-3 h-3 shrink-0" />
                <span>{{ port.municipality }}</span>
              </p>
            </div>

            <ul class="space-y-1 text-[11px] text-slate-600">
              <li v-for="conn in port.connections" :key="conn" class="flex items-start gap-1.5">
                <Route class="w-3 h-3 text-indigo-600 shrink-0 mt-0.5" />
                <span>{{ conn }}</span>
              </li>
            </ul>
          </div>

          <div class="flex items-center gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              class="flex-1 px-3 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold transition-colors"
              @click="focusPort(port, true)"
            >
              Locate on Map
            </button>
            <button
              type="button"
              class="px-3 py-2 rounded-xl bg-coral-500 hover:bg-coral-600 text-white text-xs font-bold transition-colors shrink-0"
              @click="inquirePort(port)"
            >
              Book Pickup
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Gene - Dec, 24, 2026: quick-jump directory for 12 well-known hotels and resorts -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="space-y-1.5 max-w-2xl">
          <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-coral-700 bg-coral-50 px-3 py-1 rounded-full">
            <BedDouble class="w-3.5 h-3.5" />
            <span>Stay &amp; Pickup Hubs</span>
          </span>
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Well-Known Hotels &amp; Resorts
          </h2>
          <p class="text-xs sm:text-sm text-slate-600">
            Staying at a popular resort or city hotel? Locate it on the map or request a private lobby pickup for tours across Cebu, Bohol, Dumaguete, Sipalay, and Siquijor.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter hotels by island">
          <button
            type="button"
            class="px-3 py-1.5 rounded-full text-xs font-bold border transition-colors"
            :class="hotelFilterIsland === 'all'
              ? 'bg-coral-500 text-white border-coral-500 shadow-sm'
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'"
            @click="hotelFilterIsland = 'all'"
          >
            All ({{ mapHotels.length }})
          </button>
          <button
            v-for="zone in islandZones"
            :key="'hotel-filter-' + zone.id"
            type="button"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors"
            :class="hotelFilterIsland === zone.id
              ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'"
            @click="hotelFilterIsland = zone.id"
          >
            <span class="w-2 h-2 rounded-full shrink-0" :style="{ backgroundColor: zone.color }"></span>
            <span>{{ zone.name }}</span>
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="hotel in filteredHotelCards"
          :key="'hotel-card-' + hotel.id"
          class="bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-lg transition-all p-5 flex flex-col justify-between gap-4"
        >
          <div class="space-y-3">
            <div class="flex items-start justify-between gap-2">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 text-[11px] font-bold">
                <span class="w-2 h-2 rounded-full shrink-0" :style="{ backgroundColor: getZoneColor(hotel.island) }"></span>
                <span>{{ getZoneName(hotel.island) }}</span>
              </span>
              <span class="px-2 py-0.5 rounded-full bg-coral-50 text-coral-700 border border-coral-100 text-[10px] font-bold text-right">
                {{ hotel.tier }}
              </span>
            </div>

            <div class="space-y-1">
              <h3 class="text-sm font-black text-slate-900 leading-snug">
                {{ hotel.name }}
              </h3>
              <p class="text-[11px] font-semibold text-ocean-600 flex items-center gap-1">
                <MapPin class="w-3 h-3 shrink-0" />
                <span>{{ hotel.area }}</span>
              </p>
            </div>

            <p class="text-xs text-slate-600 leading-relaxed">
              {{ hotel.pickupNote }}
            </p>
          </div>

          <div class="flex items-center gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              class="flex-1 px-3 py-2 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white text-xs font-bold transition-colors"
              @click="focusHotel(hotel, true)"
            >
              Locate on Map
            </button>
            <button
              type="button"
              class="px-3 py-2 rounded-xl bg-coral-500 hover:bg-coral-600 text-white text-xs font-bold transition-colors shrink-0"
              @click="inquireHotel(hotel)"
            >
              Book Pickup
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 4-Island Highlight Strip -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div class="text-center max-w-2xl mx-auto space-y-1.5">
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
          4 Highlighted Islands
        </span>
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900">
          Jump Straight to Any Island
        </h2>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="zone in islandZones"
          :key="'card-' + zone.id"
          class="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg transition-all flex flex-col"
        >
          <div class="relative aspect-[16/10] overflow-hidden bg-slate-900">
            <img
              :src="zone.heroImage"
              :alt="zone.name"
              class="w-full h-full object-cover"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
            <div class="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 text-slate-900 text-[11px] font-bold shadow">
              <span class="w-2 h-2 rounded-full" :style="{ backgroundColor: zone.color }"></span>
              <span>{{ islandSpotCounts[zone.id] }} Pinned Spots</span>
            </div>
            <div class="absolute bottom-3 left-4 right-4 text-white">
              <h3 class="text-xl font-black">{{ zone.name }}</h3>
              <p class="text-xs text-slate-200 line-clamp-1">{{ zone.subtitle }}</p>
            </div>
          </div>

          <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
            <p class="text-xs text-slate-600 leading-relaxed">{{ zone.description }}</p>
            <div class="flex items-center gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                class="flex-1 px-3 py-2 rounded-xl text-white text-xs font-bold transition-opacity hover:opacity-90"
                :style="{ backgroundColor: zone.color }"
                @click="focusIslandFromCard(zone.id)"
              >
                Focus on Map
              </button>
              <RouterLink
                :to="zone.tourLink"
                class="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors"
              >
                Tours
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Spotlight Photo Gallery Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="spotlightSpot"
          ref="spotlightModalRef"
          class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          :aria-label="spotlightSpot.name"
          @click.self="closeGallery"
        >
          <div class="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 my-auto max-h-[92vh] flex flex-col">
            <button
              type="button"
              class="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-slate-950/65 hover:bg-slate-950 text-white flex items-center justify-center transition-colors"
              aria-label="Close spotlight gallery"
              @click="closeGallery"
            >
              <X class="w-5 h-5" />
            </button>

            <!-- Photo Viewer -->
            <div class="relative aspect-[16/9] sm:aspect-[16/8] bg-slate-950 shrink-0 overflow-hidden">
              <img
                :src="spotlightSpot.gallery[activePhotoIndex]"
                :alt="`${spotlightSpot.name} photo ${activePhotoIndex + 1}`"
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/20 pointer-events-none"></div>

              <div class="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                <span
                  class="px-2.5 py-1 rounded-full text-white text-[11px] font-bold shadow"
                  :style="{ backgroundColor: getZoneColor(spotlightSpot.island) }"
                >
                  {{ getZoneName(spotlightSpot.island) }}
                </span>
                <span class="px-2.5 py-1 rounded-full bg-white/90 text-slate-900 text-[11px] font-bold shadow">
                  {{ spotlightSpot.category }}
                </span>
                <span
                  v-if="spotlightSpot.tourCode"
                  class="px-2.5 py-1 rounded-full bg-coral-500 text-white text-[11px] font-bold shadow"
                >
                  {{ spotlightSpot.tourCode }}
                </span>
              </div>

              <button
                v-if="spotlightSpot.gallery.length > 1"
                type="button"
                class="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/60 hover:bg-slate-950 text-white flex items-center justify-center transition-colors"
                aria-label="Previous photo"
                @click="stepPhoto(-1)"
              >
                <ChevronLeft class="w-5 h-5" />
              </button>
              <button
                v-if="spotlightSpot.gallery.length > 1"
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/60 hover:bg-slate-950 text-white flex items-center justify-center transition-colors"
                aria-label="Next photo"
                @click="stepPhoto(1)"
              >
                <ChevronRight class="w-5 h-5" />
              </button>

              <div class="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3 text-white">
                <div>
                  <h2 class="text-xl sm:text-2xl font-black leading-tight drop-shadow">{{ spotlightSpot.name }}</h2>
                  <p class="text-xs sm:text-sm text-ocean-100 flex items-center gap-1.5 mt-0.5">
                    <MapPin class="w-3.5 h-3.5 shrink-0" />
                    <span>{{ spotlightSpot.location }}</span>
                  </p>
                </div>
                <span class="px-2.5 py-1 rounded-full bg-slate-950/70 text-white text-[11px] font-bold shrink-0 tabular-nums">
                  {{ activePhotoIndex + 1 }} / {{ spotlightSpot.gallery.length }}
                </span>
              </div>
            </div>

            <!-- Thumbnails + Details -->
            <div class="overflow-y-auto p-5 sm:p-7 space-y-5">
              <div v-if="spotlightSpot.gallery.length > 1" class="flex items-center gap-2 overflow-x-auto pb-1">
                <button
                  v-for="(imgSrc, idx) in spotlightSpot.gallery"
                  :key="imgSrc + idx"
                  type="button"
                  class="relative w-20 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all"
                  :class="activePhotoIndex === idx ? 'border-ocean-600 scale-[1.03]' : 'border-transparent opacity-70 hover:opacity-100'"
                  @click="activePhotoIndex = idx"
                >
                  <img :src="imgSrc" :alt="`${spotlightSpot.name} thumbnail ${idx + 1}`" class="w-full h-full object-cover" />
                </button>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-12 gap-5">
                <div class="md:col-span-7 space-y-3">
                  <p class="text-sm text-slate-700 leading-relaxed">{{ spotlightSpot.description }}</p>
                  <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200/70 text-amber-900 text-xs font-semibold">
                    <Clock class="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>Best time to visit: {{ spotlightSpot.bestTime }}</span>
                  </div>
                </div>

                <div class="md:col-span-5 bg-slate-50 rounded-2xl p-4 border border-slate-200/80 space-y-2">
                  <p class="text-xs font-extrabold uppercase tracking-wider text-ocean-700">Spot Highlights</p>
                  <ul class="space-y-1.5 text-xs text-slate-700">
                    <li v-for="item in spotlightSpot.highlights" :key="item" class="flex items-start gap-2">
                      <CheckCircle2 class="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{{ item }}</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div class="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                <RouterLink
                  v-if="spotlightSpot.tourSlug"
                  :to="`/tours/${spotlightSpot.tourSlug}`"
                  class="px-5 py-3 rounded-xl bg-coral-500 hover:bg-coral-600 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-sm transition-colors"
                  @click="closeGallery"
                >
                  <span>View {{ spotlightSpot.tourCode || 'Tour' }} Package</span>
                  <ArrowRight class="w-4 h-4" />
                </RouterLink>

                <button
                  type="button"
                  class="px-5 py-3 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
                  @click="inquireSpot(spotlightSpot)"
                >
                  <Calendar class="w-4 h-4" />
                  <span>Inquire About This Spot</span>
                </button>

                <button
                  type="button"
                  class="px-4 py-3 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
                  :class="isSpotInPlan(spotlightSpot.id)
                    ? 'bg-jungle-600 text-white border-jungle-600'
                    : 'bg-jungle-50 hover:bg-jungle-100 text-jungle-900 border-jungle-200'"
                  @click="addSpotToPlan(spotlightSpot)"
                >
                  <Check v-if="isSpotInPlan(spotlightSpot.id)" class="w-4 h-4" />
                  <CalendarPlus v-else class="w-4 h-4" />
                  <span>{{ isSpotInPlan(spotlightSpot.id) ? 'Added to Trip Studio' : 'Add to Trip Studio' }}</span>
                </button>

                <RouterLink
                  to="/customize-itinerary"
                  class="px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold transition-colors"
                  @click="closeGallery"
                >
                  Open Trip Studio
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: interactive Leaflet map controller with photo pins, island polygons, routes, popups, and spotlight gallery
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRouter, useRoute } from 'vue-router'
import 'leaflet/dist/leaflet.css'
import {
  Compass,
  MapPin,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  Route,
  RotateCcw,
  Images,
  Clock,
  CheckCircle2,
  ArrowRight,
  Calendar,
  Plane,
  BedDouble,
  Anchor,
  CalendarPlus,
  Check
} from 'lucide-vue-next'
import MapTourRouteBanner from '../components/map/MapTourRouteBanner.vue'
import MapTravelEstimator from '../components/map/MapTravelEstimator.vue'
import { createTourRouteLayer, type TourRouteLayerHandle } from '../composables/useMapTourLayer'
import { getTourRoute, getTourRouteSpots } from '../data/tourRoutes'
import { useTripPlanner } from '../composables/useTripPlanner'
import { useFocusTrap } from '../composables/useFocusTrap'
import {
  islandZones,
  islandRoutes,
  mapSpots,
  mapAirports,
  mapHotels,
  mapPorts,
  spotCategories,
  type IslandKey,
  type SpotCategory,
  type MapSpot,
  type MapAirport,
  type MapHotel,
  type MapPort
} from '../data/mapSpots'
import { tourPackages } from '../data/tours'
import { useBookingModal } from '../composables/useBookingModal'
// Gene - Dec, 24, 2026: include TouristAttraction ItemList schema on /maps
// import { applySeo } from '../composables/useSeo'
import { applySeo, buildMapSpotsSchema } from '../composables/useSeo'

type BasemapId = 'coastal' | 'satellite' | 'night'

// Gene - Dec, 24, 2026: use free Esri basemaps without API key watermarks
/*
const mapStyles: { id: BasemapId; label: string; url: string; attribution: string }[] = [
  {
    id: 'coastal',
    label: 'Coastal',
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap &copy; CARTO'
  },
  {
    id: 'satellite',
    label: 'Satellite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri'
  },
  {
    id: 'night',
    label: 'Night',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap &copy; CARTO'
  }
]
*/
const mapStyles: {
  id: BasemapId
  label: string
  url: string
  overlayUrl?: string
  attribution: string
  maxZoom?: number
}[] = [
  {
    id: 'coastal',
    label: 'Coastal',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri'
  },
  {
    id: 'satellite',
    label: 'Satellite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    overlayUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri'
  },
  {
    id: 'night',
    label: 'Night',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    overlayUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    maxZoom: 16
  }
]

const router = useRouter()
const route = useRoute()
const { openBookingModal } = useBookingModal()
const { addTourToPlan, addSpotToPlan, isSpotInPlan } = useTripPlanner()

const mapExplorerRef = ref<HTMLElement | null>(null)
const mapContainerRef = ref<HTMLElement | null>(null)
const spotlightModalRef = ref<HTMLElement | null>(null)
const isMapLoading = ref(true)

const activeTourSlug = ref<string | null>(null)
const activeTourPackage = computed(() =>
  activeTourSlug.value ? tourPackages.find(t => t.slug === activeTourSlug.value) || null : null
)
const activeTourRouteSpec = computed(() =>
  activeTourSlug.value ? getTourRoute(activeTourSlug.value) : null
)
const activeTourRouteStops = computed(() =>
  activeTourSlug.value ? getTourRouteSpots(activeTourSlug.value) : []
)

const activeIsland = ref<'all' | IslandKey>('all')
const activeCategory = ref<'all' | SpotCategory>('all')
const searchQuery = ref('')
const activeStyle = ref<BasemapId>('coastal')
const showRoutes = ref(true)
// Gene - Dec, 24, 2026: toggle and selection state for arrival airport pins
const showAirports = ref(true)
// Gene - Dec, 24, 2026: toggle, selection, and card filter state for hotel pins
const showHotels = ref(true)
// Gene - Dec, 24, 2026: toggle, selection, and card filter state for seaport/RoRo pins
const showPorts = ref(true)
const selectedSpotId = ref<string | null>(null)
const selectedAirportId = ref<string | null>(null)
const selectedHotelId = ref<string | null>(null)
const selectedPortId = ref<string | null>(null)
const hotelFilterIsland = ref<'all' | IslandKey>('all')
const portFilterIsland = ref<'all' | IslandKey>('all')

const spotlightSpot = ref<MapSpot | null>(null)
const isSpotlightOpen = computed(() => Boolean(spotlightSpot.value))
useFocusTrap(spotlightModalRef, isSpotlightOpen)
const activePhotoIndex = ref(0)

// Leaflet runtime references populated client-side only
let L: typeof import('leaflet') | null = null
let mapInstance: import('leaflet').Map | null = null
let tileLayer: import('leaflet').TileLayer | null = null
// Gene - Dec, 24, 2026: optional reference label overlay for Satellite and Night basemaps
let overlayTileLayer: import('leaflet').TileLayer | null = null
let zoneLayerGroup: import('leaflet').LayerGroup | null = null
let routeLayerGroup: import('leaflet').LayerGroup | null = null
let markerLayerGroup: import('leaflet').LayerGroup | null = null
let airportLayerGroup: import('leaflet').LayerGroup | null = null
let hotelLayerGroup: import('leaflet').LayerGroup | null = null
let portLayerGroup: import('leaflet').LayerGroup | null = null
let tourRouteLayer: TourRouteLayerHandle | null = null
const markerById = new Map<string, import('leaflet').Marker>()
const airportMarkerById = new Map<string, import('leaflet').Marker>()
const hotelMarkerById = new Map<string, import('leaflet').Marker>()
const portMarkerById = new Map<string, import('leaflet').Marker>()
// Gene - Dec, 24, 2026: offset airport pills with dashed leaders below zoom 12 so photo pins stay clickable
let isAirportOverview = true
// Gene - Dec, 24, 2026: show compact hotel badges behind photo pins below zoom 11 and labels when zoomed in
let isHotelOverview = true
// Gene - Dec, 24, 2026: show compact anchor badges behind photo pins below zoom 11 and labels when zoomed in
let isPortOverview = true

const zoneById = new Map(islandZones.map(z => [z.id, z]))

const islandSpotCounts = computed<Record<IslandKey, number>>(() => {
  const counts: Record<IslandKey, number> = { cebu: 0, bohol: 0, negros: 0, siquijor: 0 }
  for (const s of mapSpots) {
    counts[s.island] += 1
  }
  return counts
})

const filteredSpots = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return mapSpots.filter((spot) => {
    const matchesIsland = activeIsland.value === 'all' || spot.island === activeIsland.value
    const matchesCat = activeCategory.value === 'all' || spot.category === activeCategory.value
    const matchesQuery =
      !q ||
      spot.name.toLowerCase().includes(q) ||
      spot.location.toLowerCase().includes(q) ||
      spot.tagline.toLowerCase().includes(q) ||
      (spot.tourCode?.toLowerCase().includes(q) ?? false)
    return matchesIsland && matchesCat && matchesQuery
  })
})

const filteredHotelCards = computed(() => {
  if (hotelFilterIsland.value === 'all') return mapHotels
  return mapHotels.filter(h => h.island === hotelFilterIsland.value)
})

const filteredPortCards = computed(() => {
  if (portFilterIsland.value === 'all') return mapPorts
  return mapPorts.filter(p => p.island === portFilterIsland.value)
})

function getZoneColor(island: IslandKey): string {
  return zoneById.get(island)?.color ?? '#0284c7'
}

function getZoneName(island: IslandKey): string {
  return zoneById.get(island)?.name ?? island
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function buildPinIcon(spot: MapSpot, isSelected: boolean) {
  if (!L) return undefined
  const color = getZoneColor(spot.island)
  const size = isSelected ? 52 : 44
  const pulse = isSelected
    ? `<span class="cba-pin-pulse" style="border-color:${color}; background:${color}22;"></span>`
    : ''
  const html = `
    <div class="cba-pin-wrapper ${isSelected ? 'is-selected' : ''}" style="--pin-color:${color}; width:${size}px; height:${size + 10}px;">
      ${pulse}
      <div class="cba-pin-circle" style="width:${size}px; height:${size}px; border-color:${isSelected ? color : '#ffffff'}; box-shadow:0 6px 18px rgba(15,23,42,0.35), 0 0 0 2px ${color};">
        <img src="${escapeHtml(spot.image)}" alt="${escapeHtml(spot.name)}" loading="lazy" />
      </div>
      <div class="cba-pin-pointer" style="border-top-color:${color};"></div>
    </div>
  `
  return L.divIcon({
    className: 'cba-pin-icon',
    html,
    iconSize: [size, size + 10],
    iconAnchor: [size / 2, size + 9],
    popupAnchor: [0, -(size + 4)]
  })
}

function buildPopupHtml(spot: MapSpot): string {
  const color = getZoneColor(spot.island)
  const islandName = getZoneName(spot.island)
  const tourLabel = spot.tourCode ? `View ${spot.tourCode} Tour` : 'Customize Trip'
  const tourBtnAttr = spot.tourSlug
    ? `data-tour-slug="${escapeHtml(spot.tourSlug)}"`
    : 'data-customize="true"'

  return `
    <div class="cba-popup-card">
      <div class="cba-popup-media">
        <img src="${escapeHtml(spot.image)}" alt="${escapeHtml(spot.name)}" />
        <div class="cba-popup-badges">
          <span class="cba-popup-badge" style="background:${color};">${escapeHtml(islandName)}</span>
          <span class="cba-popup-badge cba-popup-badge-dark">${escapeHtml(spot.category)}</span>
        </div>
        <span class="cba-popup-photos">${spot.gallery.length} photos</span>
      </div>
      <div class="cba-popup-body">
        <h3 class="cba-popup-title">${escapeHtml(spot.name)}</h3>
        <p class="cba-popup-location">${escapeHtml(spot.location)}</p>
        <p class="cba-popup-tagline">${escapeHtml(spot.tagline)}</p>
        <div class="cba-popup-actions">
          <button type="button" class="cba-popup-btn-primary" data-gallery-spot="${escapeHtml(spot.id)}">
            Photos &amp; Details
          </button>
          <button type="button" class="cba-popup-btn-secondary" ${tourBtnAttr}>
            ${escapeHtml(tourLabel)}
          </button>
        </div>
      </div>
    </div>
  `
}

function renderZones() {
  if (!L || !zoneLayerGroup) return
  zoneLayerGroup.clearLayers()
  const focused = activeIsland.value

  for (const zone of islandZones) {
    const isActive = focused === zone.id
    const fillOpacity = focused === 'all' ? 0.12 : isActive ? 0.22 : 0.03
    const strokeOpacity = focused === 'all' ? 0.55 : isActive ? 0.9 : 0.18
    const weight = isActive ? 3 : 1.75

    const poly = L.polygon(zone.polygon, {
      color: zone.color,
      weight,
      opacity: strokeOpacity,
      fillColor: zone.color,
      fillOpacity,
      dashArray: isActive ? undefined : '6 6'
    })
    // Gene - Dec, 24, 2026: omit sticky polygon tooltip so it never covers nearby pins on hover
    /*
    poly.bindTooltip(`${zone.name} - ${zone.subtitle}`, {
      sticky: true,
      direction: 'top',
      className: 'cba-spot-tooltip'
    })
    */
    poly.on('click', () => {
      selectIsland(zone.id)
    })
    poly.addTo(zoneLayerGroup)
  }
}

function renderRoutes() {
  if (!L || !routeLayerGroup) return
  routeLayerGroup.clearLayers()
  if (!showRoutes.value) return

  for (const route of islandRoutes) {
    const line = L.polyline(route.points, {
      color: route.color,
      weight: 2.8,
      opacity: activeStyle.value === 'night' ? 0.85 : 0.72,
      dashArray: '8 9',
      className: 'cba-route-line'
    })
    line.bindTooltip(`${route.label} (${route.mode}, ${route.duration})`, {
      sticky: true,
      direction: 'top',
      className: 'cba-spot-tooltip'
    })
    line.addTo(routeLayerGroup)
  }
}

function renderMarkers() {
  if (!L || !markerLayerGroup) return
  markerLayerGroup.clearLayers()
  markerById.clear()

  for (const spot of filteredSpots.value) {
    const isSelected = selectedSpotId.value === spot.id
    const marker = L.marker(spot.coords, {
      icon: buildPinIcon(spot, isSelected),
      zIndexOffset: isSelected ? 500 : 0,
      alt: spot.name,
      title: spot.name
    })
    marker.bindTooltip(spot.name, {
      direction: 'top',
      offset: [0, -48],
      className: 'cba-spot-tooltip'
    })
    marker.bindPopup(buildPopupHtml(spot), {
      maxWidth: 300,
      minWidth: 268,
      className: 'cba-map-popup',
      autoPanPadding: [24, 96]
    })
    marker.on('click', () => {
      selectMarker(spot.id)
    })
    marker.on('popupopen', (evt) => {
      const popupEl = evt.popup.getElement()
      if (!popupEl) return
      const galleryBtn = popupEl.querySelector<HTMLButtonElement>('[data-gallery-spot]')
      if (galleryBtn) {
        galleryBtn.onclick = () => openGallery(spot)
      }
      const tourBtn = popupEl.querySelector<HTMLButtonElement>('[data-tour-slug]')
      if (tourBtn) {
        const slug = tourBtn.getAttribute('data-tour-slug')
        tourBtn.onclick = () => {
          if (slug) router.push(`/tours/${slug}`)
        }
      }
      const customBtn = popupEl.querySelector<HTMLButtonElement>('[data-customize]')
      if (customBtn) {
        customBtn.onclick = () => router.push('/customize-itinerary')
      }
    })
    marker.addTo(markerLayerGroup)
    markerById.set(spot.id, marker)
  }
}

// Gene - Dec, 24, 2026: draw dashed callout leaders at overview zoom and snap onto the runway at zoom >= 12
function getAirportOffset(airport: MapAirport, overview: boolean): [number, number] {
  if (!overview || !airport.calloutOffset) return [0, 0]
  return airport.calloutOffset
}

function buildAirportIcon(airport: MapAirport, isSelected: boolean, overview: boolean) {
  if (!L) return undefined
  const [dx, dy] = getAirportOffset(airport, overview)
  const isOffset = dx !== 0 || dy !== 0
  const planeSvg = `
    <svg viewBox="0 0 24 24" class="cba-airport-svg" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
    </svg>
  `
  if (isOffset) {
    const minX = Math.min(0, dx) - 4
    const minY = Math.min(0, dy) - 4
    const w = Math.abs(dx) + 8
    const h = Math.abs(dy) + 8
    const pulse = isSelected ? '<span class="cba-airport-dot-pulse"></span>' : ''
    const html = `
      <div class="cba-airport-callout-root ${isSelected ? 'is-selected' : ''}">
        <svg class="cba-airport-leader" style="left:${minX}px; top:${minY}px; width:${w}px; height:${h}px;" viewBox="0 0 ${w} ${h}" aria-hidden="true">
          <line x1="${-minX}" y1="${-minY}" x2="${dx - minX}" y2="${dy - minY}" stroke="#0369a1" stroke-width="1.75" stroke-dasharray="3 3" stroke-linecap="round" />
        </svg>
        ${pulse}
        <span class="cba-airport-dot" aria-hidden="true"></span>
        <div class="cba-airport-pill is-callout ${isSelected ? 'is-selected' : ''}" data-airport-pin="${escapeHtml(airport.iata)}" style="left:${dx}px; top:${dy}px;">
          ${planeSvg}
          <span class="cba-airport-code">${escapeHtml(airport.iata)}</span>
        </div>
      </div>
    `
    return L.divIcon({
      className: 'cba-airport-icon',
      html,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
      popupAnchor: [dx, dy - 16]
    })
  }

  const pulse = isSelected ? '<span class="cba-airport-pulse"></span>' : ''
  const html = `
    <div class="cba-airport-snapped ${isSelected ? 'is-selected' : ''}" data-airport-pin="${escapeHtml(airport.iata)}">
      ${pulse}
      <div class="cba-airport-pill ${isSelected ? 'is-selected' : ''}">
        ${planeSvg}
        <span class="cba-airport-code">${escapeHtml(airport.iata)}</span>
      </div>
      <div class="cba-airport-pointer"></div>
    </div>
  `
  return L.divIcon({
    className: 'cba-airport-icon',
    html,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    popupAnchor: [0, -34]
  })
}

function getAirportTooltipOffset(airport: MapAirport, overview: boolean): [number, number] {
  const [dx, dy] = getAirportOffset(airport, overview)
  const isOffset = dx !== 0 || dy !== 0
  return [dx, isOffset ? dy - 16 : -34]
}

function buildAirportPopupHtml(airport: MapAirport): string {
  const color = getZoneColor(airport.island)
  const islandName = getZoneName(airport.island)
  return `
    <div class="cba-popup-card cba-airport-popup-card">
      <div class="cba-airport-popup-banner">
        <div class="cba-airport-popup-code">${escapeHtml(airport.iata)}</div>
        <div class="cba-airport-popup-tags">
          <span class="cba-popup-badge" style="background:${color};">${escapeHtml(islandName)}</span>
          <span class="cba-popup-badge cba-popup-badge-dark">${escapeHtml(airport.airportType)}</span>
        </div>
      </div>
      <div class="cba-popup-body">
        <h3 class="cba-popup-title">${escapeHtml(airport.name)}</h3>
        <p class="cba-popup-location">${escapeHtml(airport.city)}</p>
        <p class="cba-popup-tagline">${escapeHtml(airport.summary)}</p>
        <p class="cba-airport-popup-note"><strong>Pickup:</strong> ${escapeHtml(airport.pickupNote)}</p>
        <p class="cba-airport-popup-note"><strong>Flights:</strong> ${escapeHtml(airport.flightNotes)}</p>
        <div class="cba-popup-actions">
          <button type="button" class="cba-popup-btn-secondary" data-pickup-airport="${escapeHtml(airport.id)}">
            Request Airport Pickup
          </button>
          <button type="button" class="cba-popup-btn-primary" data-airport-tours="${escapeHtml(airport.tourLink)}">
            View ${escapeHtml(islandName)} Tours
          </button>
        </div>
      </div>
    </div>
  `
}

function renderAirports() {
  if (!L || !airportLayerGroup) return
  airportLayerGroup.clearLayers()
  airportMarkerById.clear()
  if (!showAirports.value) return

  const visibleAirports = mapAirports.filter(
    a => activeIsland.value === 'all' || a.island === activeIsland.value
  )

  for (const airport of visibleAirports) {
    const isSelected = selectedAirportId.value === airport.id
    const marker = L.marker(airport.coords, {
      icon: buildAirportIcon(airport, isSelected, isAirportOverview),
      zIndexOffset: isSelected ? 620 : 320,
      alt: `${airport.name} (${airport.iata})`,
      title: `${airport.name} (${airport.iata})`
    })
    marker.bindTooltip(`${airport.shortName} Airport (${airport.iata})`, {
      direction: 'top',
      offset: getAirportTooltipOffset(airport, isAirportOverview),
      className: 'cba-spot-tooltip'
    })
    marker.bindPopup(buildAirportPopupHtml(airport), {
      maxWidth: 310,
      minWidth: 274,
      className: 'cba-map-popup',
      autoPanPadding: [24, 96]
    })
    marker.on('click', () => {
      selectAirportMarker(airport.id)
    })
    marker.on('popupopen', (evt) => {
      const popupEl = evt.popup.getElement()
      if (!popupEl) return
      const pickupBtn = popupEl.querySelector<HTMLButtonElement>('[data-pickup-airport]')
      if (pickupBtn) {
        pickupBtn.onclick = () => inquireAirport(airport)
      }
      const toursBtn = popupEl.querySelector<HTMLButtonElement>('[data-airport-tours]')
      if (toursBtn) {
        const link = toursBtn.getAttribute('data-airport-tours')
        toursBtn.onclick = () => {
          if (link) router.push(link)
        }
      }
    })
    marker.addTo(airportLayerGroup)
    airportMarkerById.set(airport.id, marker)
  }
}

function selectAirportMarker(airportId: string | null) {
  if (airportId && selectedHotelId.value) {
    selectHotelMarker(null)
  }
  if (airportId && selectedPortId.value) {
    selectPortMarker(null)
  }
  const prevSpotId = selectedSpotId.value
  if (airportId && prevSpotId) {
    selectedSpotId.value = null
    const prevSpot = mapSpots.find(s => s.id === prevSpotId)
    const prevMarker = markerById.get(prevSpotId)
    const prevIcon = prevSpot ? buildPinIcon(prevSpot, false) : undefined
    if (prevMarker && prevIcon) {
      prevMarker.setIcon(prevIcon)
      prevMarker.setZIndexOffset(0)
    }
  }

  const previous = selectedAirportId.value
  selectedAirportId.value = airportId
  if (previous && previous !== airportId) {
    const prevAirport = mapAirports.find(a => a.id === previous)
    const prevMarker = airportMarkerById.get(previous)
    const prevIcon = prevAirport ? buildAirportIcon(prevAirport, false, isAirportOverview) : undefined
    if (prevMarker && prevIcon) {
      prevMarker.setIcon(prevIcon)
      prevMarker.setZIndexOffset(320)
    }
  }
  if (airportId) {
    const nextAirport = mapAirports.find(a => a.id === airportId)
    const nextMarker = airportMarkerById.get(airportId)
    const nextIcon = nextAirport ? buildAirportIcon(nextAirport, true, isAirportOverview) : undefined
    if (nextMarker && nextIcon) {
      nextMarker.setIcon(nextIcon)
      nextMarker.setZIndexOffset(620)
    }
  }
}

function updateAirportZoomLayout() {
  if (!mapInstance) return
  const nextOverview = mapInstance.getZoom() < 12
  if (nextOverview === isAirportOverview) return
  isAirportOverview = nextOverview
  for (const [id, marker] of airportMarkerById.entries()) {
    const airport = mapAirports.find(a => a.id === id)
    if (!airport) continue
    const nextIcon = buildAirportIcon(airport, selectedAirportId.value === id, isAirportOverview)
    if (nextIcon) marker.setIcon(nextIcon)
    const tooltip = marker.getTooltip()
    if (tooltip) {
      tooltip.options.offset = getAirportTooltipOffset(airport, isAirportOverview)
    }
  }
}

// Gene - Dec, 24, 2026: compact hotel dots behind photo pins at zoom < 11 and labeled pills at zoom >= 11
function buildHotelIcon(hotel: MapHotel, isSelected: boolean, overview: boolean) {
  if (!L) return undefined
  const bedSvg = `
    <svg viewBox="0 0 24 24" class="cba-hotel-svg" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 4v16" />
      <path d="M2 8h18a2 2 0 0 1 2 2v10" />
      <path d="M2 17h20" />
      <path d="M6 8v9" />
    </svg>
  `
  if (overview && !isSelected) {
    const html = `
      <div class="cba-hotel-badge" data-hotel-pin="${escapeHtml(hotel.id)}">
        ${bedSvg}
      </div>
    `
    return L.divIcon({
      className: 'cba-hotel-icon is-badge',
      html,
      iconSize: [26, 26],
      iconAnchor: [13, 13],
      popupAnchor: [0, -16]
    })
  }

  const pulse = isSelected ? '<span class="cba-hotel-pulse"></span>' : ''
  const html = `
    <div class="cba-hotel-pill-wrap ${isSelected ? 'is-selected' : ''}" data-hotel-pin="${escapeHtml(hotel.id)}">
      ${pulse}
      <div class="cba-hotel-pill ${isSelected ? 'is-selected' : ''}">
        ${bedSvg}
        <span class="cba-hotel-label">${escapeHtml(hotel.shortName)}</span>
      </div>
      <div class="cba-hotel-pointer"></div>
    </div>
  `
  return L.divIcon({
    className: 'cba-hotel-icon is-pill',
    html,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    popupAnchor: [0, -34]
  })
}

function getHotelTooltipOffset(isSelected: boolean, overview: boolean): [number, number] {
  return overview && !isSelected ? [0, -14] : [0, -34]
}

function buildHotelPopupHtml(hotel: MapHotel): string {
  const color = getZoneColor(hotel.island)
  const islandName = getZoneName(hotel.island)
  const nearText = hotel.nearbySpots.join(', ')
  const bedSvg = `
    <svg viewBox="0 0 24 24" style="width:20px;height:20px;flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 4v16" />
      <path d="M2 8h18a2 2 0 0 1 2 2v10" />
      <path d="M2 17h20" />
      <path d="M6 8v9" />
    </svg>
  `
  return `
    <div class="cba-popup-card cba-hotel-popup-card">
      <div class="cba-hotel-popup-banner">
        <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:800;letter-spacing:0.03em;">
          ${bedSvg}
          <span>HOTEL</span>
        </div>
        <div class="cba-airport-popup-tags">
          <span class="cba-popup-badge" style="background:${color};">${escapeHtml(islandName)}</span>
          <span class="cba-popup-badge cba-popup-badge-dark">${escapeHtml(hotel.tier)}</span>
        </div>
      </div>
      <div class="cba-popup-body">
        <h3 class="cba-popup-title">${escapeHtml(hotel.name)}</h3>
        <p class="cba-popup-location">${escapeHtml(hotel.area)}</p>
        <p class="cba-popup-tagline">${escapeHtml(hotel.summary)}</p>
        <p class="cba-hotel-popup-note"><strong>Pickup:</strong> ${escapeHtml(hotel.pickupNote)}</p>
        <p class="cba-hotel-popup-note cba-hotel-popup-near"><strong>Near:</strong> ${escapeHtml(nearText)}</p>
        <div class="cba-popup-actions">
          <button type="button" class="cba-popup-btn-secondary" data-pickup-hotel="${escapeHtml(hotel.id)}">
            Book Hotel Pickup
          </button>
          <button type="button" class="cba-popup-btn-primary" data-hotel-tours="${escapeHtml(hotel.tourLink)}">
            View ${escapeHtml(islandName)} Tours
          </button>
        </div>
      </div>
    </div>
  `
}

function renderHotels() {
  if (!L || !hotelLayerGroup) return
  hotelLayerGroup.clearLayers()
  hotelMarkerById.clear()
  if (!showHotels.value) return

  const visibleHotels = mapHotels.filter(
    h => activeIsland.value === 'all' || h.island === activeIsland.value
  )

  for (const hotel of visibleHotels) {
    const isSelected = selectedHotelId.value === hotel.id
    const zIndex = isSelected ? 640 : isHotelOverview ? -20 : 260
    const marker = L.marker(hotel.coords, {
      icon: buildHotelIcon(hotel, isSelected, isHotelOverview),
      zIndexOffset: zIndex,
      alt: `${hotel.name} (${hotel.tier})`,
      title: `${hotel.name} (${hotel.tier})`
    })
    marker.bindTooltip(`${hotel.name} · ${hotel.tier}`, {
      direction: 'top',
      offset: getHotelTooltipOffset(isSelected, isHotelOverview),
      className: 'cba-spot-tooltip'
    })
    marker.bindPopup(buildHotelPopupHtml(hotel), {
      maxWidth: 310,
      minWidth: 274,
      className: 'cba-map-popup',
      autoPanPadding: [24, 96]
    })
    marker.on('click', () => {
      selectHotelMarker(hotel.id)
    })
    marker.on('popupopen', (evt) => {
      const popupEl = evt.popup.getElement()
      if (!popupEl) return
      const pickupBtn = popupEl.querySelector<HTMLButtonElement>('[data-pickup-hotel]')
      if (pickupBtn) {
        pickupBtn.onclick = () => inquireHotel(hotel)
      }
      const toursBtn = popupEl.querySelector<HTMLButtonElement>('[data-hotel-tours]')
      if (toursBtn) {
        const link = toursBtn.getAttribute('data-hotel-tours')
        toursBtn.onclick = () => {
          if (link) router.push(link)
        }
      }
    })
    marker.addTo(hotelLayerGroup)
    hotelMarkerById.set(hotel.id, marker)
  }
}

function selectHotelMarker(hotelId: string | null) {
  if (hotelId && selectedPortId.value) {
    selectPortMarker(null)
  }
  if (hotelId && selectedSpotId.value) {
    const prevSpotId = selectedSpotId.value
    selectedSpotId.value = null
    const prevSpot = mapSpots.find(s => s.id === prevSpotId)
    const prevMarker = markerById.get(prevSpotId)
    const prevIcon = prevSpot ? buildPinIcon(prevSpot, false) : undefined
    if (prevMarker && prevIcon) {
      prevMarker.setIcon(prevIcon)
      prevMarker.setZIndexOffset(0)
    }
  }
  if (hotelId && selectedAirportId.value) {
    const prevAirportId = selectedAirportId.value
    selectedAirportId.value = null
    const prevAirport = mapAirports.find(a => a.id === prevAirportId)
    const prevMarker = airportMarkerById.get(prevAirportId)
    const prevIcon = prevAirport ? buildAirportIcon(prevAirport, false, isAirportOverview) : undefined
    if (prevMarker && prevIcon) {
      prevMarker.setIcon(prevIcon)
      prevMarker.setZIndexOffset(320)
    }
  }

  const previous = selectedHotelId.value
  selectedHotelId.value = hotelId
  if (previous && previous !== hotelId) {
    const prevHotel = mapHotels.find(h => h.id === previous)
    const prevMarker = hotelMarkerById.get(previous)
    const prevIcon = prevHotel ? buildHotelIcon(prevHotel, false, isHotelOverview) : undefined
    if (prevMarker && prevIcon) {
      prevMarker.setIcon(prevIcon)
      prevMarker.setZIndexOffset(isHotelOverview ? -20 : 260)
      const tip = prevMarker.getTooltip()
      if (tip) tip.options.offset = getHotelTooltipOffset(false, isHotelOverview)
    }
  }
  if (hotelId) {
    const nextHotel = mapHotels.find(h => h.id === hotelId)
    const nextMarker = hotelMarkerById.get(hotelId)
    const nextIcon = nextHotel ? buildHotelIcon(nextHotel, true, isHotelOverview) : undefined
    if (nextMarker && nextIcon) {
      nextMarker.setIcon(nextIcon)
      nextMarker.setZIndexOffset(640)
      const tip = nextMarker.getTooltip()
      if (tip) tip.options.offset = getHotelTooltipOffset(true, isHotelOverview)
    }
  }
}

function updateHotelZoomLayout() {
  if (!mapInstance) return
  const nextOverview = mapInstance.getZoom() < 11
  if (nextOverview === isHotelOverview) return
  isHotelOverview = nextOverview
  for (const [id, marker] of hotelMarkerById.entries()) {
    const hotel = mapHotels.find(h => h.id === id)
    if (!hotel) continue
    const isSelected = selectedHotelId.value === id
    const nextIcon = buildHotelIcon(hotel, isSelected, isHotelOverview)
    if (nextIcon) marker.setIcon(nextIcon)
    marker.setZIndexOffset(isSelected ? 640 : isHotelOverview ? -20 : 260)
    const tooltip = marker.getTooltip()
    if (tooltip) {
      tooltip.options.offset = getHotelTooltipOffset(isSelected, isHotelOverview)
    }
  }
}

// Gene - Dec, 24, 2026: compact anchor badges behind photo pins at zoom < 11 and labeled pills at zoom >= 11
function buildPortIcon(port: MapPort, isSelected: boolean, overview: boolean) {
  if (!L) return undefined
  const anchorSvg = `
    <svg viewBox="0 0 24 24" class="cba-port-svg" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="5" r="3" />
      <line x1="12" y1="22" x2="12" y2="8" />
      <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
    </svg>
  `
  if (overview && !isSelected) {
    const html = `
      <div class="cba-port-badge" data-port-pin="${escapeHtml(port.id)}">
        ${anchorSvg}
      </div>
    `
    return L.divIcon({
      className: 'cba-port-icon is-badge',
      html,
      iconSize: [26, 26],
      iconAnchor: [13, 13],
      popupAnchor: [0, -16]
    })
  }

  const pulse = isSelected ? '<span class="cba-port-pulse"></span>' : ''
  const html = `
    <div class="cba-port-pill-wrap ${isSelected ? 'is-selected' : ''}" data-port-pin="${escapeHtml(port.id)}">
      ${pulse}
      <div class="cba-port-pill ${isSelected ? 'is-selected' : ''}">
        ${anchorSvg}
        <span class="cba-port-label">${escapeHtml(port.shortName)}</span>
      </div>
      <div class="cba-port-pointer"></div>
    </div>
  `
  return L.divIcon({
    className: 'cba-port-icon is-pill',
    html,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    popupAnchor: [0, -34]
  })
}

function getPortTooltipOffset(isSelected: boolean, overview: boolean): [number, number] {
  return overview && !isSelected ? [0, -14] : [0, -34]
}

function buildPortPopupHtml(port: MapPort): string {
  const color = getZoneColor(port.island)
  const islandName = getZoneName(port.island)
  const linksText = port.connections.join(' | ')
  const anchorSvg = `
    <svg viewBox="0 0 24 24" style="width:19px;height:19px;flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="5" r="3" />
      <line x1="12" y1="22" x2="12" y2="8" />
      <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
    </svg>
  `
  return `
    <div class="cba-popup-card cba-port-popup-card">
      <div class="cba-port-popup-banner">
        <div style="display:flex;align-items:center;gap:6px;font-size:11px;font-weight:800;letter-spacing:0.04em;">
          ${anchorSvg}
          <span>SEAPORT / RORO</span>
        </div>
        <div class="cba-airport-popup-tags">
          <span class="cba-popup-badge" style="background:${color};">${escapeHtml(islandName)}</span>
          <span class="cba-popup-badge cba-popup-badge-dark">${escapeHtml(port.portType)}</span>
        </div>
      </div>
      <div class="cba-popup-body">
        <h3 class="cba-popup-title">${escapeHtml(port.name)}</h3>
        <p class="cba-popup-location">${escapeHtml(port.municipality)}</p>
        <p class="cba-popup-tagline">${escapeHtml(port.summary)}</p>
        <p class="cba-port-popup-note"><strong>Sea Links:</strong> ${escapeHtml(linksText)}</p>
        <p class="cba-port-popup-note cba-port-popup-pickup"><strong>Pickup:</strong> ${escapeHtml(port.pickupNote)}</p>
        <div class="cba-popup-actions">
          <button type="button" class="cba-popup-btn-secondary" data-pickup-port="${escapeHtml(port.id)}">
            Book Port Pickup
          </button>
          <button type="button" class="cba-popup-btn-primary" data-port-tours="${escapeHtml(port.tourLink)}">
            View ${escapeHtml(islandName)} Tours
          </button>
        </div>
      </div>
    </div>
  `
}

function renderPorts() {
  if (!L || !portLayerGroup) return
  portLayerGroup.clearLayers()
  portMarkerById.clear()
  if (!showPorts.value) return

  const visiblePorts = mapPorts.filter(
    p => activeIsland.value === 'all' || p.island === activeIsland.value
  )

  for (const port of visiblePorts) {
    const isSelected = selectedPortId.value === port.id
    const zIndex = isSelected ? 645 : isPortOverview ? -10 : 280
    const marker = L.marker(port.coords, {
      icon: buildPortIcon(port, isSelected, isPortOverview),
      zIndexOffset: zIndex,
      alt: `${port.name} (${port.portType})`,
      title: `${port.name} (${port.portType})`
    })
    marker.bindTooltip(`${port.name} · ${port.portType}`, {
      direction: 'top',
      offset: getPortTooltipOffset(isSelected, isPortOverview),
      className: 'cba-spot-tooltip'
    })
    marker.bindPopup(buildPortPopupHtml(port), {
      maxWidth: 315,
      minWidth: 278,
      className: 'cba-map-popup',
      autoPanPadding: [24, 96]
    })
    marker.on('click', () => {
      selectPortMarker(port.id)
    })
    marker.on('popupopen', (evt) => {
      const popupEl = evt.popup.getElement()
      if (!popupEl) return
      const pickupBtn = popupEl.querySelector<HTMLButtonElement>('[data-pickup-port]')
      if (pickupBtn) {
        pickupBtn.onclick = () => inquirePort(port)
      }
      const toursBtn = popupEl.querySelector<HTMLButtonElement>('[data-port-tours]')
      if (toursBtn) {
        const link = toursBtn.getAttribute('data-port-tours')
        toursBtn.onclick = () => {
          if (link) router.push(link)
        }
      }
    })
    marker.addTo(portLayerGroup)
    portMarkerById.set(port.id, marker)
  }
}

function selectPortMarker(portId: string | null) {
  if (portId && selectedSpotId.value) {
    const prevSpotId = selectedSpotId.value
    selectedSpotId.value = null
    const prevSpot = mapSpots.find(s => s.id === prevSpotId)
    const prevMarker = markerById.get(prevSpotId)
    const prevIcon = prevSpot ? buildPinIcon(prevSpot, false) : undefined
    if (prevMarker && prevIcon) {
      prevMarker.setIcon(prevIcon)
      prevMarker.setZIndexOffset(0)
    }
  }
  if (portId && selectedAirportId.value) {
    const prevAirportId = selectedAirportId.value
    selectedAirportId.value = null
    const prevAirport = mapAirports.find(a => a.id === prevAirportId)
    const prevMarker = airportMarkerById.get(prevAirportId)
    const prevIcon = prevAirport ? buildAirportIcon(prevAirport, false, isAirportOverview) : undefined
    if (prevMarker && prevIcon) {
      prevMarker.setIcon(prevIcon)
      prevMarker.setZIndexOffset(320)
    }
  }
  if (portId && selectedHotelId.value) {
    const prevHotelId = selectedHotelId.value
    selectedHotelId.value = null
    const prevHotel = mapHotels.find(h => h.id === prevHotelId)
    const prevMarker = hotelMarkerById.get(prevHotelId)
    const prevIcon = prevHotel ? buildHotelIcon(prevHotel, false, isHotelOverview) : undefined
    if (prevMarker && prevIcon) {
      prevMarker.setIcon(prevIcon)
      prevMarker.setZIndexOffset(isHotelOverview ? -20 : 260)
      const tip = prevMarker.getTooltip()
      if (tip) tip.options.offset = getHotelTooltipOffset(false, isHotelOverview)
    }
  }

  const previous = selectedPortId.value
  selectedPortId.value = portId
  if (previous && previous !== portId) {
    const prevPort = mapPorts.find(p => p.id === previous)
    const prevMarker = portMarkerById.get(previous)
    const prevIcon = prevPort ? buildPortIcon(prevPort, false, isPortOverview) : undefined
    if (prevMarker && prevIcon) {
      prevMarker.setIcon(prevIcon)
      prevMarker.setZIndexOffset(isPortOverview ? -10 : 280)
      const tip = prevMarker.getTooltip()
      if (tip) tip.options.offset = getPortTooltipOffset(false, isPortOverview)
    }
  }
  if (portId) {
    const nextPort = mapPorts.find(p => p.id === portId)
    const nextMarker = portMarkerById.get(portId)
    const nextIcon = nextPort ? buildPortIcon(nextPort, true, isPortOverview) : undefined
    if (nextMarker && nextIcon) {
      nextMarker.setIcon(nextIcon)
      nextMarker.setZIndexOffset(645)
      const tip = nextMarker.getTooltip()
      if (tip) tip.options.offset = getPortTooltipOffset(true, isPortOverview)
    }
  }
}

function updatePortZoomLayout() {
  if (!mapInstance) return
  const nextOverview = mapInstance.getZoom() < 11
  if (nextOverview === isPortOverview) return
  isPortOverview = nextOverview
  for (const [id, marker] of portMarkerById.entries()) {
    const port = mapPorts.find(p => p.id === id)
    if (!port) continue
    const isSelected = selectedPortId.value === id
    const nextIcon = buildPortIcon(port, isSelected, isPortOverview)
    if (nextIcon) marker.setIcon(nextIcon)
    marker.setZIndexOffset(isSelected ? 645 : isPortOverview ? -10 : 280)
    const tooltip = marker.getTooltip()
    if (tooltip) {
      tooltip.options.offset = getPortTooltipOffset(isSelected, isPortOverview)
    }
  }
}

function selectMarker(spotId: string) {
  if (selectedAirportId.value) {
    selectAirportMarker(null)
  }
  if (selectedHotelId.value) {
    selectHotelMarker(null)
  }
  if (selectedPortId.value) {
    selectPortMarker(null)
  }
  const previous = selectedSpotId.value
  selectedSpotId.value = spotId
  if (previous && previous !== spotId) {
    const prevSpot = mapSpots.find(s => s.id === previous)
    const prevMarker = markerById.get(previous)
    const prevIcon = prevSpot ? buildPinIcon(prevSpot, false) : undefined
    if (prevMarker && prevIcon) {
      prevMarker.setIcon(prevIcon)
      prevMarker.setZIndexOffset(0)
    }
  }
  const nextSpot = mapSpots.find(s => s.id === spotId)
  const nextMarker = markerById.get(spotId)
  const nextIcon = nextSpot ? buildPinIcon(nextSpot, true) : undefined
  if (nextMarker && nextIcon) {
    nextMarker.setIcon(nextIcon)
    nextMarker.setZIndexOffset(500)
  }
}

function fitToAllSpots() {
  if (!L || !mapInstance) return
  // Gene - Dec, 24, 2026: include airport coordinates so BCD fits cleanly in the default view
  // const bounds = L.latLngBounds(mapSpots.map(s => s.coords))
  const allCoords = [
    ...mapSpots.map(s => s.coords),
    ...mapAirports.map(a => a.coords)
  ]
  const bounds = L.latLngBounds(allCoords)
  mapInstance.fitBounds(bounds.pad(0.12), { animate: true, duration: 0.8 })
}

function selectIsland(island: 'all' | IslandKey) {
  activeIsland.value = island
  renderZones()
  renderMarkers()
  renderAirports()
  renderHotels()
  renderPorts()

  if (!mapInstance || !L) return
  if (island === 'all') {
    fitToAllSpots()
    return
  }
  const zone = zoneById.get(island)
  if (zone) {
    mapInstance.fitBounds(zone.bounds, { padding: [36, 36], animate: true, duration: 0.8 })
  }
}

function selectCategory(category: 'all' | SpotCategory) {
  activeCategory.value = category
  renderMarkers()
}

function focusSpot(spot: MapSpot, openPopup = true) {
  if (!markerById.has(spot.id)) {
    activeIsland.value = 'all'
    activeCategory.value = 'all'
    searchQuery.value = ''
    renderZones()
    renderMarkers()
  }
  selectMarker(spot.id)
  if (mapInstance) {
    const targetZoom = Math.max(mapInstance.getZoom(), 11)
    mapInstance.flyTo(spot.coords, targetZoom, { duration: 0.75 })
  }
  if (openPopup) {
    const marker = markerById.get(spot.id)
    if (marker) {
      setTimeout(() => {
        marker.openPopup()
      }, 280)
    }
  }
}

function focusIslandFromCard(island: IslandKey) {
  selectIsland(island)
  mapExplorerRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function stepSpot(delta: number) {
  const list = filteredSpots.value
  if (list.length === 0) return
  const idx = list.findIndex(s => s.id === selectedSpotId.value)
  const nextIdx = idx === -1 ? (delta > 0 ? 0 : list.length - 1) : (idx + delta + list.length) % list.length
  const nextSpot = list[nextIdx]
  focusSpot(nextSpot, true)
  const el = document.querySelector(`[data-spot-card="${nextSpot.id}"]`)
  el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
}

function toggleRoutes() {
  showRoutes.value = !showRoutes.value
  renderRoutes()
}

function toggleAirports() {
  showAirports.value = !showAirports.value
  if (!showAirports.value && selectedAirportId.value) {
    selectedAirportId.value = null
    mapInstance?.closePopup()
  }
  renderAirports()
}

function focusAirport(airport: MapAirport, scrollToMap = false) {
  if (!showAirports.value) {
    showAirports.value = true
  }
  if (activeIsland.value !== 'all' && activeIsland.value !== airport.island) {
    activeIsland.value = 'all'
    renderZones()
    renderMarkers()
  }
  renderAirports()
  selectAirportMarker(airport.id)
  if (scrollToMap) {
    mapExplorerRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  if (mapInstance) {
    // Gene - Dec, 24, 2026: zoom to 12 when focusing an airport so the pill snaps onto the terminal
    const targetZoom = Math.max(mapInstance.getZoom(), 12)
    let opened = false
    const openTargetPopup = () => {
      if (opened) return
      opened = true
      airportMarkerById.get(airport.id)?.openPopup()
    }
    mapInstance.once('moveend', openTargetPopup)
    mapInstance.flyTo(airport.coords, targetZoom, { duration: 0.75 })
    setTimeout(() => {
      if (!opened && !airportMarkerById.get(airport.id)?.isPopupOpen()) {
        openTargetPopup()
      }
    }, 900)
  } else {
    const marker = airportMarkerById.get(airport.id)
    if (marker) {
      setTimeout(() => {
        marker.openPopup()
      }, 280)
    }
  }
}

function inquireAirport(airport: MapAirport) {
  openBookingModal(
    undefined,
    2,
    `Airport Pickup & Tour Inquiry: ${airport.name} (${airport.iata})`
  )
}

function toggleHotels() {
  showHotels.value = !showHotels.value
  if (!showHotels.value && selectedHotelId.value) {
    selectedHotelId.value = null
    mapInstance?.closePopup()
  }
  renderHotels()
}

function focusHotel(hotel: MapHotel, scrollToMap = false) {
  if (!showHotels.value) {
    showHotels.value = true
  }
  if (activeIsland.value !== 'all' && activeIsland.value !== hotel.island) {
    activeIsland.value = 'all'
    renderZones()
    renderMarkers()
    renderAirports()
  }
  renderHotels()
  selectHotelMarker(hotel.id)
  if (scrollToMap) {
    mapExplorerRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  if (mapInstance) {
    // Gene - Dec, 24, 2026: zoom to 13 so the labeled hotel pill separates cleanly from nearby spots
    const targetZoom = Math.max(mapInstance.getZoom(), 13)
    let opened = false
    const openTargetPopup = () => {
      if (opened) return
      opened = true
      hotelMarkerById.get(hotel.id)?.openPopup()
    }
    mapInstance.once('moveend', openTargetPopup)
    mapInstance.flyTo(hotel.coords, targetZoom, { duration: 0.75 })
    setTimeout(() => {
      if (!opened && !hotelMarkerById.get(hotel.id)?.isPopupOpen()) {
        openTargetPopup()
      }
    }, 900)
  } else {
    const marker = hotelMarkerById.get(hotel.id)
    if (marker) {
      setTimeout(() => {
        marker.openPopup()
      }, 280)
    }
  }
}

function inquireHotel(hotel: MapHotel) {
  openBookingModal(
    undefined,
    2,
    `Hotel Pickup & Tour Inquiry: ${hotel.name}`
  )
}

function togglePorts() {
  showPorts.value = !showPorts.value
  if (!showPorts.value && selectedPortId.value) {
    selectedPortId.value = null
    mapInstance?.closePopup()
  }
  renderPorts()
}

function focusPort(port: MapPort, scrollToMap = false) {
  if (!showPorts.value) {
    showPorts.value = true
  }
  if (!showRoutes.value) {
    showRoutes.value = true
    renderRoutes()
  }
  if (activeIsland.value !== 'all' && activeIsland.value !== port.island) {
    activeIsland.value = 'all'
    renderZones()
    renderMarkers()
    renderAirports()
    renderHotels()
  }
  renderPorts()
  selectPortMarker(port.id)
  if (scrollToMap) {
    mapExplorerRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  if (mapInstance) {
    // Gene - Dec, 24, 2026: zoom to 12 so the labeled port pill separates clearly along the coastline
    const targetZoom = Math.max(mapInstance.getZoom(), 12)
    let opened = false
    const openTargetPopup = () => {
      if (opened) return
      opened = true
      portMarkerById.get(port.id)?.openPopup()
    }
    mapInstance.once('moveend', openTargetPopup)
    mapInstance.flyTo(port.coords, targetZoom, { duration: 0.75 })
    setTimeout(() => {
      if (!opened && !portMarkerById.get(port.id)?.isPopupOpen()) {
        openTargetPopup()
      }
    }, 900)
  } else {
    const marker = portMarkerById.get(port.id)
    if (marker) {
      setTimeout(() => {
        marker.openPopup()
      }, 280)
    }
  }
}

function inquirePort(port: MapPort) {
  openBookingModal(
    undefined,
    2,
    `Port Pickup & Ferry Transfer Inquiry: ${port.name}`
  )
}

function applyBasemap(styleId: BasemapId) {
  if (!L || !mapInstance) return
  const preset = mapStyles.find(s => s.id === styleId)
  if (!preset) return
  if (tileLayer) {
    mapInstance.removeLayer(tileLayer)
    tileLayer = null
  }
  if (overlayTileLayer) {
    mapInstance.removeLayer(overlayTileLayer)
    overlayTileLayer = null
  }
  tileLayer = L.tileLayer(preset.url, {
    attribution: preset.attribution,
    maxZoom: preset.maxZoom ?? 18
  }).addTo(mapInstance)
  if (preset.overlayUrl) {
    overlayTileLayer = L.tileLayer(preset.overlayUrl, {
      attribution: preset.attribution,
      maxZoom: preset.maxZoom ?? 18
    }).addTo(mapInstance)
  }
}

function switchBasemap(styleId: BasemapId) {
  activeStyle.value = styleId
  applyBasemap(styleId)
  renderRoutes()
}

function resetView() {
  activeIsland.value = 'all'
  activeCategory.value = 'all'
  searchQuery.value = ''
  activeTourSlug.value = null
  tourRouteLayer?.clear()
  selectedSpotId.value = null
  selectedAirportId.value = null
  selectedHotelId.value = null
  selectedPortId.value = null
  showAirports.value = true
  showHotels.value = true
  showPorts.value = true
  showRoutes.value = true
  mapInstance?.closePopup()
  renderZones()
  renderRoutes()
  renderMarkers()
  renderAirports()
  renderHotels()
  renderPorts()
  fitToAllSpots()
}

// Gene - Dec, 25, 2026: trace any active tour's ordered stops on the map and sync query params
function selectTourRoute(slug: string | null) {
  activeTourSlug.value = slug && getTourRoute(slug) ? slug : null
  if (!activeTourSlug.value) {
    tourRouteLayer?.clear()
    return
  }
  activeIsland.value = 'all'
  activeCategory.value = 'all'
  searchQuery.value = ''
  renderZones()
  renderMarkers()
  tourRouteLayer?.render(activeTourSlug.value, (stop) => {
    focusSpot(stop, true)
  })
}

function applyInitialQueryParams() {
  const tourParam = typeof route.query.tour === 'string' ? route.query.tour.trim() : ''
  if (tourParam && getTourRoute(tourParam)) {
    selectTourRoute(tourParam)
    return
  }
  const spotParam = typeof route.query.spot === 'string' ? route.query.spot.trim() : ''
  if (spotParam) {
    const spot = mapSpots.find(s => s.id === spotParam)
    if (spot) {
      focusSpot(spot, true)
      return
    }
  }
  const islandParam = typeof route.query.island === 'string' ? route.query.island.trim() : ''
  if (islandParam === 'cebu' || islandParam === 'bohol' || islandParam === 'negros' || islandParam === 'siquijor') {
    selectIsland(islandParam)
  }
}

function openGallery(spot: MapSpot) {
  spotlightSpot.value = spot
  activePhotoIndex.value = 0
}

function closeGallery() {
  spotlightSpot.value = null
}

function stepPhoto(delta: number) {
  if (!spotlightSpot.value) return
  const len = spotlightSpot.value.gallery.length
  activePhotoIndex.value = (activePhotoIndex.value + delta + len) % len
}

function inquireSpot(spot: MapSpot) {
  const matchedTour = spot.tourSlug
    ? tourPackages.find(t => t.slug === spot.tourSlug)
    : undefined
  closeGallery()
  openBookingModal(
    matchedTour,
    2,
    matchedTour ? undefined : `Custom Spot Inquiry: ${spot.name}`
  )
}

function onKeyDown(e: KeyboardEvent) {
  if (!spotlightSpot.value) return
  if (e.key === 'Escape') {
    closeGallery()
  } else if (e.key === 'ArrowRight') {
    stepPhoto(1)
  } else if (e.key === 'ArrowLeft') {
    stepPhoto(-1)
  }
}

watch(searchQuery, () => {
  renderMarkers()
})

onMounted(async () => {
  applySeo({
    // Gene - Dec, 24, 2026: rebrand /maps SEO title to Genexis Travel
    // title: 'Interactive Island Map | Cebu, Bohol, Negros & Siquijor',
    title: 'Interactive Island Map | Genexis Travel',
    // Gene - Dec, 24, 2026: mention arrival airports, seaports/RoRo, and hotels in /maps description
    description:
      'Explore 24 pinned spots, 4 arrival airports, 8 seaports and RoRo terminals, and 12 well-known hotels connecting Cebu, Bohol, Negros, and Siquijor.',
    canonicalPath: '/maps',
    schema: buildMapSpotsSchema(mapSpots)
  })

  if (typeof window === 'undefined' || !mapContainerRef.value) return
  window.addEventListener('keydown', onKeyDown)

  const leafletModule = await import('leaflet')
  L = leafletModule.default ?? leafletModule

  mapInstance = L.map(mapContainerRef.value, {
    center: [9.75, 123.58],
    zoom: 8,
    minZoom: 7,
    maxZoom: 17,
    zoomControl: true,
    scrollWheelZoom: true
  })

  applyBasemap(activeStyle.value)

  zoneLayerGroup = L.layerGroup().addTo(mapInstance)
  routeLayerGroup = L.layerGroup().addTo(mapInstance)
  markerLayerGroup = L.layerGroup().addTo(mapInstance)
  airportLayerGroup = L.layerGroup().addTo(mapInstance)
  hotelLayerGroup = L.layerGroup().addTo(mapInstance)
  portLayerGroup = L.layerGroup().addTo(mapInstance)
  tourRouteLayer = createTourRouteLayer(L, mapInstance)

  mapInstance.on('zoomend', () => {
    updateAirportZoomLayout()
    updateHotelZoomLayout()
    updatePortZoomLayout()
  })

  renderZones()
  renderRoutes()
  renderMarkers()
  fitToAllSpots()
  isAirportOverview = mapInstance.getZoom() < 12
  isHotelOverview = mapInstance.getZoom() < 11
  isPortOverview = mapInstance.getZoom() < 11
  renderAirports()
  renderHotels()
  renderPorts()
  applyInitialQueryParams()
  isMapLoading.value = false
})

watch(
  () => route.query,
  () => {
    if (!isMapLoading.value && mapInstance) {
      applyInitialQueryParams()
    }
  }
)

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onKeyDown)
  }
  tourRouteLayer?.clear()
  tourRouteLayer = null
  if (mapInstance) {
    mapInstance.remove()
    mapInstance = null
  }
  tileLayer = null
  overlayTileLayer = null
  zoneLayerGroup = null
  routeLayerGroup = null
  markerLayerGroup = null
  airportLayerGroup = null
  hotelLayerGroup = null
  portLayerGroup = null
  markerById.clear()
  airportMarkerById.clear()
  hotelMarkerById.clear()
  portMarkerById.clear()
})
</script>

<style scoped>
:deep(.cba-pin-icon) {
  background: transparent;
  border: none;
}

:deep(.cba-pin-wrapper) {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: transform 0.2s ease;
}

:deep(.cba-pin-wrapper:hover) {
  transform: translateY(-4px) scale(1.08);
  z-index: 650;
}

:deep(.cba-pin-wrapper.is-selected) {
  transform: translateY(-4px) scale(1.1);
}

:deep(.cba-pin-circle) {
  position: relative;
  z-index: 2;
  border-radius: 9999px;
  border: 3px solid #ffffff;
  overflow: hidden;
  background: #0f172a;
}

:deep(.cba-pin-circle img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

:deep(.cba-pin-pointer) {
  position: relative;
  z-index: 1;
  width: 0;
  height: 0;
  margin-top: -2px;
  border-left: 7px solid transparent;
  border-right: 7px solid transparent;
  border-top: 10px solid #0284c7;
}

:deep(.cba-pin-pulse) {
  position: absolute;
  top: -8px;
  left: 50%;
  width: 68px;
  height: 68px;
  margin-left: -34px;
  border-radius: 9999px;
  border: 2px solid #0284c7;
  animation: cbaPinPulse 1.8s ease-out infinite;
  pointer-events: none;
}

@keyframes cbaPinPulse {
  0% {
    transform: scale(0.75);
    opacity: 0.9;
  }
  100% {
    transform: scale(1.42);
    opacity: 0;
  }
}

:deep(.cba-route-line) {
  animation: cbaRouteDash 22s linear infinite;
}

@keyframes cbaRouteDash {
  to {
    stroke-dashoffset: -170;
  }
}

:deep(.cba-spot-tooltip) {
  background: rgba(15, 23, 42, 0.92);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 10px;
  font-size: 11px;
  font-weight: 700;
  padding: 5px 10px;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.25);
}

:deep(.cba-spot-tooltip::before) {
  border-top-color: rgba(15, 23, 42, 0.92);
}

:deep(.cba-map-popup .leaflet-popup-content-wrapper) {
  padding: 0;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 22px 48px rgba(15, 23, 42, 0.3);
}

:deep(.cba-map-popup .leaflet-popup-content) {
  margin: 0;
  width: 280px !important;
}

:deep(.cba-map-popup .leaflet-popup-tip) {
  background: #ffffff;
}

:deep(.cba-map-popup a.leaflet-popup-close-button) {
  top: 8px;
  right: 8px;
  width: 26px;
  height: 26px;
  line-height: 26px;
  border-radius: 9999px;
  background: rgba(15, 23, 42, 0.65);
  color: #ffffff;
  font-size: 17px;
  text-align: center;
  padding: 0;
}

:deep(.cba-map-popup a.leaflet-popup-close-button:hover) {
  background: rgba(15, 23, 42, 0.92);
  color: #ffffff;
}

:deep(.cba-popup-card) {
  /* Gene - Dec, 24, 2026: match Apple SF / Inter system UI font on map popups and pin labels */
  /* font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; */
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', system-ui, sans-serif;
}

:deep(.cba-popup-media) {
  position: relative;
  height: 156px;
  overflow: hidden;
  background: #0f172a;
}

:deep(.cba-popup-media img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

:deep(.cba-popup-badges) {
  position: absolute;
  top: 10px;
  left: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  max-width: 215px;
}

:deep(.cba-popup-badge) {
  padding: 2px 8px;
  border-radius: 9999px;
  font-size: 10px;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: 0.02em;
}

:deep(.cba-popup-badge-dark) {
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(4px);
}

:deep(.cba-popup-photos) {
  position: absolute;
  bottom: 8px;
  right: 8px;
  padding: 2px 8px;
  border-radius: 9999px;
  background: rgba(15, 23, 42, 0.76);
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
}

:deep(.cba-popup-body) {
  padding: 13px 14px 14px;
}

:deep(.cba-popup-title) {
  margin: 0;
  font-size: 15px;
  font-weight: 800;
  line-height: 1.25;
  color: #0f172a;
}

:deep(.cba-popup-location) {
  margin: 3px 0 0;
  font-size: 11px;
  font-weight: 600;
  color: #0284c7;
}

:deep(.cba-popup-tagline) {
  margin: 6px 0 11px;
  font-size: 12px;
  line-height: 1.45;
  color: #475569;
}

:deep(.cba-popup-actions) {
  display: flex;
  gap: 7px;
}

:deep(.cba-popup-btn-primary),
:deep(.cba-popup-btn-secondary) {
  flex: 1;
  border: none;
  border-radius: 10px;
  padding: 8px 9px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.15s ease, transform 0.15s ease;
}

:deep(.cba-popup-btn-primary) {
  background: #0284c7;
  color: #ffffff;
}

:deep(.cba-popup-btn-primary:hover) {
  background: #0369a1;
}

:deep(.cba-popup-btn-secondary) {
  background: #f97316;
  color: #ffffff;
}

:deep(.cba-popup-btn-secondary:hover) {
  background: #ea580c;
}

/* Gene - Dec, 24, 2026: zero-occlusion callout airport pins with dashed leader lines at overview zoom */
:deep(.cba-airport-icon) {
  background: transparent;
  border: none;
  overflow: visible !important;
  pointer-events: none !important;
}

:deep(.cba-airport-callout-root) {
  position: relative;
  width: 0;
  height: 0;
  pointer-events: none;
}

:deep(.cba-airport-leader) {
  position: absolute;
  overflow: visible;
  pointer-events: none;
  z-index: 1;
}

:deep(.cba-airport-dot) {
  position: absolute;
  left: 0;
  top: 0;
  width: 10px;
  height: 10px;
  transform: translate(-50%, -50%);
  border-radius: 9999px;
  background: #0d9488;
  border: 2px solid #ffffff;
  box-shadow: 0 2px 6px rgba(7, 89, 133, 0.48);
  pointer-events: none;
  z-index: 2;
}

:deep(.cba-airport-dot-pulse) {
  position: absolute;
  left: 0;
  top: 0;
  width: 24px;
  height: 24px;
  margin-left: -12px;
  margin-top: -12px;
  border-radius: 9999px;
  border: 2px solid #0ea5e9;
  background: rgba(14, 165, 233, 0.18);
  animation: cbaPinPulse 1.8s ease-out infinite;
  pointer-events: none;
  z-index: 1;
}

:deep(.cba-airport-snapped) {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: translate(-50%, -100%);
  width: max-content;
  pointer-events: auto;
  cursor: pointer;
  transition: transform 0.2s ease;
}

:deep(.cba-airport-snapped:hover) {
  transform: translate(-50%, calc(-100% - 3px)) scale(1.06);
  z-index: 660;
}

:deep(.cba-airport-snapped.is-selected) {
  transform: translate(-50%, calc(-100% - 3px)) scale(1.08);
}

:deep(.cba-airport-pill) {
  position: relative;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 9999px;
  background: linear-gradient(135deg, #075985 0%, #0d9488 100%);
  color: #ffffff;
  border: 2px solid #ffffff;
  box-shadow: 0 5px 15px rgba(7, 89, 133, 0.42), 0 0 0 1.5px rgba(14, 165, 233, 0.55);
  white-space: nowrap;
  pointer-events: auto;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

:deep(.cba-airport-pill.is-callout) {
  position: absolute;
  transform: translate(-50%, -50%);
}

:deep(.cba-airport-pill.is-callout:hover) {
  transform: translate(-50%, calc(-50% - 2px)) scale(1.07);
  z-index: 660;
}

:deep(.cba-airport-pill.is-callout.is-selected) {
  transform: translate(-50%, -50%) scale(1.08);
  box-shadow: 0 8px 20px rgba(7, 89, 133, 0.5), 0 0 0 2.5px #38bdf8;
}

:deep(.cba-airport-svg) {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
}

:deep(.cba-airport-code) {
  /* Gene - Dec, 24, 2026: match Apple SF / Inter system UI font on map popups and pin labels */
  /* font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; */
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', system-ui, sans-serif;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  line-height: 1;
}

:deep(.cba-airport-pointer) {
  position: relative;
  z-index: 2;
  width: 0;
  height: 0;
  margin-top: -1px;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 7px solid #0d9488;
}

:deep(.cba-airport-pulse) {
  position: absolute;
  top: -5px;
  left: 50%;
  width: 72px;
  height: 36px;
  margin-left: -36px;
  border-radius: 9999px;
  border: 2px solid #0ea5e9;
  background: rgba(14, 165, 233, 0.16);
  animation: cbaPinPulse 1.8s ease-out infinite;
  pointer-events: none;
}

:deep(.cba-airport-popup-banner) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 14px 44px 12px 14px;
  background: linear-gradient(135deg, #082f49 0%, #0369a1 60%, #059669 100%);
  color: #ffffff;
}

:deep(.cba-airport-popup-code) {
  font-size: 22px;
  font-weight: 900;
  letter-spacing: 0.08em;
  line-height: 1;
}

:deep(.cba-airport-popup-tags) {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  justify-content: flex-end;
}

:deep(.cba-airport-popup-note) {
  margin: 0 0 8px;
  font-size: 11px;
  line-height: 1.45;
  color: #334155;
  background: #f0f9ff;
  border: 1px solid #e0f2fe;
  border-radius: 9px;
  padding: 6px 9px;
}

:deep(.cba-airport-popup-note:last-of-type) {
  margin-bottom: 11px;
  background: #ecfdf5;
  border-color: #d1fae5;
}

/* Gene - Dec, 24, 2026: sunset coral-rose hotel badges (overview) and labeled pills (zoom >= 11) */
:deep(.cba-hotel-icon) {
  background: transparent;
  border: none;
  overflow: visible !important;
}

:deep(.cba-hotel-icon.is-pill) {
  pointer-events: none !important;
}

:deep(.cba-hotel-badge) {
  width: 26px;
  height: 26px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f43f5e 0%, #f97316 100%);
  color: #ffffff;
  border: 2px solid #ffffff;
  box-shadow: 0 4px 12px rgba(244, 63, 94, 0.38);
  cursor: pointer;
  pointer-events: auto;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

:deep(.cba-hotel-badge:hover) {
  transform: scale(1.16);
  box-shadow: 0 6px 16px rgba(244, 63, 94, 0.48);
}

:deep(.cba-hotel-pill-wrap) {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: translate(-50%, -100%);
  width: max-content;
  pointer-events: auto;
  cursor: pointer;
  transition: transform 0.2s ease;
}

:deep(.cba-hotel-pill-wrap:hover) {
  transform: translate(-50%, calc(-100% - 3px)) scale(1.06);
  z-index: 660;
}

:deep(.cba-hotel-pill-wrap.is-selected) {
  transform: translate(-50%, calc(-100% - 3px)) scale(1.08);
}

:deep(.cba-hotel-pill) {
  position: relative;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-radius: 9999px;
  background: linear-gradient(135deg, #e11d48 0%, #ea580c 100%);
  color: #ffffff;
  border: 2px solid #ffffff;
  box-shadow: 0 6px 16px rgba(225, 29, 72, 0.42), 0 0 0 1.5px rgba(251, 113, 133, 0.55);
  white-space: nowrap;
}

:deep(.cba-hotel-pill.is-selected) {
  box-shadow: 0 8px 20px rgba(225, 29, 72, 0.5), 0 0 0 2.5px #fda4af;
}

:deep(.cba-hotel-svg) {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
}

:deep(.cba-hotel-label) {
  /* Gene - Dec, 24, 2026: match Apple SF / Inter system UI font on map popups and pin labels */
  /* font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; */
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', system-ui, sans-serif;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.01em;
  line-height: 1;
}

:deep(.cba-hotel-pointer) {
  position: relative;
  z-index: 2;
  width: 0;
  height: 0;
  margin-top: -1px;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 7px solid #ea580c;
}

:deep(.cba-hotel-pulse) {
  position: absolute;
  top: -5px;
  left: 50%;
  width: 96px;
  height: 36px;
  margin-left: -48px;
  border-radius: 9999px;
  border: 2px solid #fb7185;
  background: rgba(244, 63, 94, 0.16);
  animation: cbaPinPulse 1.8s ease-out infinite;
  pointer-events: none;
}

:deep(.cba-hotel-popup-banner) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 13px 44px 11px 14px;
  background: linear-gradient(135deg, #9f1239 0%, #e11d48 55%, #f97316 100%);
  color: #ffffff;
}

:deep(.cba-hotel-popup-note) {
  margin: 0 0 8px;
  font-size: 11px;
  line-height: 1.45;
  color: #334155;
  background: #fff1f2;
  border: 1px solid #ffe4e6;
  border-radius: 9px;
  padding: 6px 9px;
}

:deep(.cba-hotel-popup-near) {
  margin-bottom: 11px;
  background: #fff7ed;
  border-color: #ffedd5;
}

/* Gene - Dec, 24, 2026: maritime navy seaport/RoRo badges (overview) and labeled pills (zoom >= 11) */
:deep(.cba-port-icon) {
  background: transparent;
  border: none;
  overflow: visible !important;
}

:deep(.cba-port-icon.is-pill) {
  pointer-events: none !important;
}

:deep(.cba-port-badge) {
  width: 26px;
  height: 26px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1e3a8a 0%, #0284c7 100%);
  color: #ffffff;
  border: 2px solid #ffffff;
  box-shadow: 0 4px 12px rgba(30, 58, 138, 0.42);
  cursor: pointer;
  pointer-events: auto;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

:deep(.cba-port-badge:hover) {
  transform: scale(1.16);
  box-shadow: 0 6px 16px rgba(30, 58, 138, 0.52);
}

:deep(.cba-port-pill-wrap) {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: translate(-50%, -100%);
  width: max-content;
  pointer-events: auto;
  cursor: pointer;
  transition: transform 0.2s ease;
}

:deep(.cba-port-pill-wrap:hover) {
  transform: translate(-50%, calc(-100% - 3px)) scale(1.06);
  z-index: 660;
}

:deep(.cba-port-pill-wrap.is-selected) {
  transform: translate(-50%, calc(-100% - 3px)) scale(1.08);
}

:deep(.cba-port-pill) {
  position: relative;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-radius: 9999px;
  background: linear-gradient(135deg, #1e3a8a 0%, #0369a1 100%);
  color: #ffffff;
  border: 2px solid #ffffff;
  box-shadow: 0 6px 16px rgba(30, 58, 138, 0.42), 0 0 0 1.5px rgba(99, 102, 241, 0.5);
  white-space: nowrap;
}

:deep(.cba-port-pill.is-selected) {
  box-shadow: 0 8px 20px rgba(30, 58, 138, 0.52), 0 0 0 2.5px #a5b4fc;
}

:deep(.cba-port-svg) {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
}

:deep(.cba-port-label) {
  /* Gene - Dec, 24, 2026: match Apple SF / Inter system UI font on map popups and pin labels */
  /* font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; */
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', system-ui, sans-serif;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.01em;
  line-height: 1;
}

:deep(.cba-port-pointer) {
  position: relative;
  z-index: 2;
  width: 0;
  height: 0;
  margin-top: -1px;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 7px solid #0369a1;
}

:deep(.cba-port-pulse) {
  position: absolute;
  top: -5px;
  left: 50%;
  width: 96px;
  height: 36px;
  margin-left: -48px;
  border-radius: 9999px;
  border: 2px solid #818cf8;
  background: rgba(99, 102, 241, 0.16);
  animation: cbaPinPulse 1.8s ease-out infinite;
  pointer-events: none;
}

:deep(.cba-port-popup-banner) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 13px 44px 11px 14px;
  background: linear-gradient(135deg, #172554 0%, #1e40af 55%, #0284c7 100%);
  color: #ffffff;
}

:deep(.cba-port-popup-note) {
  margin: 0 0 8px;
  font-size: 11px;
  line-height: 1.45;
  color: #334155;
  background: #eef2ff;
  border: 1px solid #e0e7ff;
  border-radius: 9px;
  padding: 6px 9px;
}

:deep(.cba-port-popup-pickup) {
  margin-bottom: 11px;
  background: #f0f9ff;
  border-color: #e0f2fe;
}

@media (prefers-reduced-motion: reduce) {
  :deep(.cba-pin-pulse),
  :deep(.cba-airport-pulse),
  :deep(.cba-airport-dot-pulse),
  :deep(.cba-hotel-pulse),
  :deep(.cba-port-pulse),
  :deep(.cba-route-line) {
    animation: none;
  }
}
</style>
