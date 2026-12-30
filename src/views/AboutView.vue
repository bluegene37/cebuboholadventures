<!-- Gene - Dec, 24, 2026: replace placeholder About content with real story, Mission/Vision, team photos, 50-unit fleet, and social links -->
<!--
Previous AboutView.vue replaced to match authentic WordPress About page (post 1021) without fabricated DOT numbers.
-->
<template>
  <!-- Gene - Dec, 25, 2026: add tropical wash header band, fix stray space before period in H1, and balance team card heights -->
  <div>
  <section class="tropical-page-band border-b border-ocean-100/70">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10 sm:pt-16 sm:pb-12">
      <div class="text-center max-w-3xl mx-auto space-y-4">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 text-ocean-700 text-xs sm:text-sm font-bold border border-ocean-200/70 shadow-sm">
          <ShieldCheck class="w-4 h-4 text-emerald-600" />
          <span>Genexis Travel · Visayas Private Tour Coordinators</span>
        </div>
        <!--
        <h1 class="font-display text-3xl sm:text-5xl font-bold text-ocean-950 tracking-tight leading-tight">
          More Than Just Tours. We Are a <span class="text-ocean-600 italic">Family With a Purpose</span>.
        </h1>
        -->
        <h1 class="font-display text-3xl sm:text-5xl font-bold text-ocean-950 tracking-tight leading-tight">
          More Than Just Tours. We Are a <span class="text-ocean-600 italic">Family With a Purpose.</span>
        </h1>
        <p class="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
          Run independently by Gene and Bry, Genexis Travel plans private tours across Cebu, Bohol, Negros (Dumaguete &amp; Sipalay), and Siquijor with trusted local ground partners on each island.
        </p>
      </div>
    </div>
  </section>

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 sm:space-y-24">

    <!-- STATS BAR -->
    <!-- Gene - Dec, 25, 2026: replace unverified 15+ Yrs and 50-unit stats with live verifiable counts -->
    <div class="bg-gradient-to-r from-ocean-950 via-ocean-900 to-jungle-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
      <div class="space-y-1">
        <p class="text-3xl sm:text-4xl font-black text-ocean-300">4</p>
        <p class="text-xs sm:text-sm font-semibold text-slate-200">Visayas Islands</p>
        <p class="text-[11px] text-slate-400">Cebu, Bohol, Negros &amp; Siquijor</p>
      </div>

      <div class="space-y-1">
        <p class="text-3xl sm:text-4xl font-black text-amber-300">{{ siteConfig.partners.length }}</p>
        <p class="text-xs sm:text-sm font-semibold text-slate-200">Local Ground Partners</p>
        <p class="text-[11px] text-slate-400">Tours &amp; licensed transport</p>
      </div>

      <div class="space-y-1">
        <p class="text-3xl sm:text-4xl font-black text-emerald-300">{{ tourPackages.length }}</p>
        <p class="text-xs sm:text-sm font-semibold text-slate-200">Active Tour Packages</p>
        <p class="text-[11px] text-slate-400">Day trips &amp; multi-day combos</p>
      </div>

      <div class="space-y-1">
        <p class="text-3xl sm:text-4xl font-black text-sky-300">100%</p>
        <p class="text-xs sm:text-sm font-semibold text-slate-200">Private Charters</p>
        <p class="text-[11px] text-slate-400">Dedicated vehicle per group</p>
      </div>
    </div>

    <!-- STORY & MISSION / VISION -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div class="lg:col-span-7 space-y-5">
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
          Our Story
        </span>
        <h2 class="font-display text-2xl sm:text-4xl font-bold text-ocean-950 leading-tight">
          Built as a Bridge Between Travelers &amp; Local Families
        </h2>
        <!-- Gene - Dec, 25, 2026: separate Genexis Travel from partner Cebu Bohol Adventure and E.S. Happy Tours -->
        <!--
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          Genexis Travel began in {{ siteConfig.foundedYear }} (formerly Cebu Bohol Adventure, operated with {{ siteConfig.legalOperator }}) ...
        </p>
        -->
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          Genexis Travel is run independently by Gene and Bry, building on Gene's travel website work in the Visayas since {{ siteConfig.foundedYear }}. We help travelers plan clear, private itineraries across Cebu, Bohol, Negros (Dumaguete &amp; Sipalay), and Siquijor without confusing routes or upfront card charges.
        </p>
        <!--
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          On the ground, we partner with trusted local operators rather than claiming their businesses as ours: Cebu Bohol Adventure (led by Ely and Rose) and E.S. Happy Tours and Transport Services handle Cebu, Bohol, and Siquijor, while Travel Star Tours covers Dumaguete, Apo Island, and Sipalay. Every booking supports honest local drivers, guides, and boatmen.
        </p>
        -->
        <!-- Gene - Dec, 30, 2026: focus exclusively on Cebu Bohol Adventure and E.S. Happy Tours while Travel Star Tours is hidden -->
        <!--
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          On the ground, we partner with trusted local operators rather than claiming their businesses as ours: Cebu Bohol Adventure (led by Ely and Rose) and E.S. Happy Tours and Transport Services (founded by Ely) handle Cebu, Bohol, and Siquijor, while Travel Star Tours (led by Ramon) covers Dumaguete, Apo Island, and Sipalay. Every booking supports honest local drivers, guides, and boatmen.
        </p>
        -->
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          On the ground, we work exclusively with our long-standing Cebu and Visayas partners rather than claiming their businesses as ours: Cebu Bohol Adventure (led by Ely and Rose) handles private tours and island logistics, backed by DOT-accredited land transport operator E.S. Happy Tours and Transport Services (founded by Ely). Every booking supports honest local drivers, guides, and boatmen.
        </p>

        <div class="pt-2 flex flex-wrap items-center gap-3">
          <RouterLink
            to="/tours"
            class="px-6 py-3.5 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-sm shadow transition-all inline-flex items-center gap-2"
          >
            <span>Check Our Tour Packages</span>
            <ArrowRight class="w-4 h-4" />
          </RouterLink>
          <!-- Gene - Dec, 25, 2026: hide link to archived 2018 CBA history blog post -->
          <!--
          <RouterLink
            :to="`/blog/cebu-bohol-adventure-know-your-agency-know-their-history`"
            class="px-5 py-3.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm transition-colors"
          >
            Read Full History Story
          </RouterLink>
          -->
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

    <!-- Gene - Dec, 25, 2026: highlight official regional partners for Cebu/Bohol/Siquijor and Negros routes -->
    <section id="partners" class="space-y-8 scroll-mt-24">
      <div class="text-center max-w-3xl mx-auto space-y-2">
        <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ocean-700 bg-ocean-50 px-3 py-1 rounded-full border border-ocean-200/70">
          <Handshake class="w-3.5 h-3.5 text-ocean-600" />
          <span>Exclusive Ground Partners</span>
        </span>
        <h2 class="font-display text-2xl sm:text-4xl font-bold text-ocean-950">
          Our Exclusive Cebu &amp; Visayas Tour Partners
        </h2>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          Genexis Travel coordinates every trip exclusively with Cebu Bohol Adventure and E.S. Happy Tours and Transport Services so your vans, boats, and pickups run smoothly.
        </p>
      </div>

      <!-- Gene - Dec, 30, 2026: center 2-column grid for exclusive partners Cebu Bohol Adventure and E.S. Happy Tours -->
      <!-- <div class="grid grid-cols-1 lg:grid-cols-3 gap-6"> -->
      <div class="grid grid-cols-1 lg:grid-cols-2 max-w-4xl mx-auto gap-6">
        <article
          v-for="partner in siteConfig.partners"
          :key="partner.id"
          class="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col"
        >
          <div
            class="h-1.5 bg-gradient-to-r"
            :class="partner.id === 'cebu-bohol-adventure'
              ? 'from-ocean-500 to-teal-500'
              : partner.id === 'es-happy-tours'
                ? 'from-amber-500 to-coral-500'
                : 'from-jungle-500 to-emerald-500'"
          ></div>

          <div class="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
            <div class="space-y-4">
              <div class="space-y-2">
                <span
                  class="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border"
                  :class="partner.id === 'cebu-bohol-adventure'
                    ? 'bg-ocean-50 text-ocean-700 border-ocean-200/70'
                    : partner.id === 'es-happy-tours'
                      ? 'bg-amber-50 text-amber-800 border-amber-200/80'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200/70'"
                >
                  {{ partner.regionLabel }}
                </span>
                <p class="flex items-start gap-1.5 text-xs text-slate-500 font-medium">
                  <MapPin class="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  <span>{{ partner.baseHub }}</span>
                </p>
              </div>

              <div class="space-y-2">
                <h3 class="text-lg sm:text-xl font-black text-slate-900 leading-snug">{{ partner.name }}</h3>
                <p class="text-sm text-slate-600 leading-relaxed">{{ partner.summary }}</p>
              </div>

              <div
                v-if="partner.credential"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200/70 text-xs font-bold"
              >
                <ShieldCheck class="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{{ partner.credential }}</span>
              </div>

              <div
                v-if="partnerTeamFor(partner.id).length > 0"
                class="pt-3 border-t border-slate-100 space-y-2.5"
              >
                <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Partner Operations</p>
                <div class="space-y-2">
                  <div
                    v-for="leader in partnerTeamFor(partner.id)"
                    :key="leader.id"
                    class="flex items-center gap-2.5"
                  >
                    <!--
                    <img
                      :src="leader.image"
                      :alt="leader.name"
                      width="36"
                      height="36"
                      loading="lazy"
                      decoding="async"
                      class="w-9 h-9 rounded-full object-cover object-top border border-slate-200 shrink-0"
                    />
                    -->
                    <!-- Gene - Dec, 25, 2026: show an initial badge when a partner lead does not have a photo yet -->
                    <img
                      v-if="leader.image"
                      :src="leader.image"
                      :alt="leader.name"
                      width="36"
                      height="36"
                      loading="lazy"
                      decoding="async"
                      class="w-9 h-9 rounded-full object-cover object-top border border-slate-200 shrink-0"
                    />
                    <div
                      v-else
                      aria-hidden="true"
                      class="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center justify-center text-xs font-extrabold shrink-0"
                    >
                      {{ leader.name.charAt(0) }}
                    </div>
                    <div class="min-w-0">
                      <p class="text-xs font-bold text-slate-900 leading-tight">{{ leader.name }}</p>
                      <p class="text-[11px] text-slate-500 leading-tight">{{ leader.role }}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="flex flex-wrap gap-1.5 pt-1">
                <span
                  v-for="island in partner.islands"
                  :key="island"
                  class="px-2.5 py-1 rounded-full text-[11px] font-semibold border"
                  :class="partner.id === 'cebu-bohol-adventure'
                    ? 'bg-ocean-50/70 text-ocean-800 border-ocean-100'
                    : partner.id === 'es-happy-tours'
                      ? 'bg-amber-50/70 text-amber-900 border-amber-100'
                      : 'bg-emerald-50/70 text-emerald-800 border-emerald-100'"
                >
                  {{ island }}
                </span>
              </div>
            </div>

            <!-- Gene - Dec, 30, 2026: keep inquiries on Genexis Travel instead of linking out to partner domains -->
            <div class="pt-4 border-t border-slate-100 space-y-2.5">
              <!--
              <a
                v-if="partner.url"
                :href="partner.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-ocean-700 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <Globe class="w-4 h-4 shrink-0" />
                <span>Visit {{ partner.displayDomain }}</span>
                <ExternalLink class="w-3.5 h-3.5 shrink-0" />
              </a>
              <p v-else class="text-xs text-slate-500 leading-relaxed">
                Partner permit copies available on request when confirming your booking.
              </p>
              -->
              <button
                type="button"
                class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-ocean-700 text-white text-xs sm:text-sm font-bold transition-colors"
                @click="openBookingModal(undefined, 4, `${partner.regionLabel} Private Tour Inquiry`)"
              >
                <span>Inquire for {{ partner.islands.join(' / ') }}</span>
                <ArrowRight class="w-3.5 h-3.5 shrink-0" />
              </button>
              <p class="text-[11px] text-slate-500 leading-relaxed">
                Coordinated directly through Genexis Travel. Partner permit copies available on request when confirming your booking.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- MEET OUR TEAM -->
    <section class="space-y-8">
      <div class="text-center max-w-2xl mx-auto space-y-2">
        <!-- Gene - Dec, 25, 2026: center Genexis Travel team (Gene & Bry) separately from partners -->
        <!--
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
          Genexis Travel Team
        </span>
        <h2 class="text-2xl sm:text-4xl font-black text-slate-900">
          Who Runs Genexis Travel
        </h2>
        <p class="text-sm sm:text-base text-slate-600">
          Gene and Bry manage the website, inquiries, and trip coordination with our local ground partners above.
        </p>
        -->
        <!-- Gene - Dec, 25, 2026: restore 4-card team layout with Ely, Rose, Gene, and Bry -->
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
          Meet Our Team
        </span>
        <h2 class="font-display text-2xl sm:text-4xl font-bold text-ocean-950">
          The People Behind Your Trip
        </h2>
        <p class="text-sm sm:text-base text-slate-600">
          Ely and Rose handle Cebu and Bohol ground operations, while Gene and Bry run Genexis Travel online and coordinate with our regional partners above.
        </p>
      </div>

      <!-- <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"> -->
      <!-- <div class="grid grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto gap-6"> -->
      <!-- Gene - Dec, 25, 2026: restore 4-card team layout with Ely, Rose, Gene, and Bry -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="member in teamMembers"
          :key="member.id"
          class="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col"
        >
          <div class="aspect-[4/3] bg-slate-100 overflow-hidden">
            <img
              v-if="member.image"
              :src="member.image"
              :alt="member.name"
              class="w-full h-full object-cover object-top"
              loading="lazy"
              decoding="async"
            />
            <div
              v-else
              class="w-full h-full bg-gradient-to-br from-ocean-600 via-ocean-700 to-slate-900 flex flex-col items-center justify-center text-white p-6 gap-2"
            >
              <div class="w-16 h-16 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-2xl font-black">
                {{ member.name.charAt(0) }}
              </div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-ocean-100 bg-white/10 px-2.5 py-0.5 rounded-full">
                {{ member.role }}
              </span>
            </div>
          </div>
          <div class="p-6 flex-1 flex flex-col justify-between space-y-3">
            <div class="space-y-1.5">
              <h3 class="text-xl font-black text-slate-900">{{ member.name }}</h3>
              <!-- Gene - Dec, 24, 2026: show full name and specialty tags when provided -->
              <p v-if="member.fullName" class="text-xs font-semibold text-slate-500">{{ member.fullName }}</p>
              <p class="text-xs font-bold uppercase tracking-wider text-ocean-600">{{ member.role }}</p>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">{{ member.bio }}</p>
              <div v-if="member.highlights?.length" class="flex flex-wrap gap-1.5 pt-2">
                <span
                  v-for="tag in member.highlights"
                  :key="tag"
                  class="px-2 py-0.5 rounded-full bg-ocean-50 text-ocean-700 border border-ocean-100 text-[11px] font-semibold"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
            <!-- Gene - Dec, 24, 2026: show Globe icon and label for website links while keeping Facebook links -->
            <!--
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
            -->
            <a
              v-if="member.link"
              :href="member.link"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-xs font-bold text-ocean-600 hover:underline pt-3 border-t border-sand-200/80"
            >
              <Globe class="w-3.5 h-3.5" />
              <span>{{ member.linkLabel || 'Visit Website' }}</span>
            </a>
            <!-- Gene - Dec, 25, 2026: keep balanced footer strip on partner-operator cards so all 4 cards align evenly -->
            <span
              v-else
              class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 pt-3 border-t border-sand-200/80"
            >
              <MapPin class="w-3.5 h-3.5 text-ocean-500" />
              <span>Cebu &amp; Bohol Operations</span>
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- OUR FLEET -->
    <section class="space-y-8">
      <div class="text-center max-w-3xl mx-auto space-y-2">
        <!-- Gene - Dec, 25, 2026: drop unverified 50-unit count and attribute vehicles to transport partners -->
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
          Partner Vehicle Lineup
        </span>
        <h2 class="font-display text-2xl sm:text-4xl font-bold text-ocean-950">
          Private Air-Conditioned Vehicles
        </h2>
        <p class="text-sm sm:text-base text-slate-600">
          Private sedans, SUVs, Hi-Ace vans, and mini-buses are supplied through our regional transport partners across Cebu, Bohol, Negros, and Siquijor.
        </p>
      </div>

      <!-- Fleet Categories -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          v-for="cat in fleetCategories"
          :key="cat.label"
          class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-1.5"
        >
          <div class="flex items-center justify-between">
            <Car class="w-5 h-5 text-ocean-600" />
            <span class="text-xs font-bold text-slate-500">{{ cat.capacity }}</span>
          </div>
          <!-- <p class="text-3xl font-black text-slate-900 pt-2">{{ cat.units }} units</p> -->
          <p class="text-lg font-black text-ocean-800 pt-2">{{ cat.label }}</p>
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
            <!-- Gene - Dec, 25, 2026: add intrinsic dimensions matching the 960x600 fleet photos -->
            <!--
            <img
              :src="vehicle.image"
              :alt="vehicle.name"
              class="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
            -->
            <img
              :src="vehicle.image"
              :alt="vehicle.name"
              width="960"
              height="600"
              class="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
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

      <!-- Gene - Dec, 25, 2026: replace stale full-day rental footnote and hide partner's unwatermarked permits -->
      <p class="text-xs text-slate-500 text-center">
        Vehicle types shown are arranged through our regional transport partners. Actual quotes depend on route, hours, and travel dates.
      </p>
    </section>

    <!-- Gene - Dec, 25, 2026: hide raw unwatermarked permit scans belonging to partner E.S. Happy Tours; keep available on request -->
    <!--
    <section id="legitimacy" class="space-y-8 scroll-mt-24">
      ... partner permit scans hidden ...
    </section>
    -->

    <!-- Gene - Dec, 24, 2026: remove partner social links section -->
    <!--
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
    -->

    <!-- BOTTOM CTA BANNER -->
    <section class="bg-gradient-to-br from-ocean-950 via-ocean-900 to-jungle-900 text-white rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-5 shadow-xl">
      <!-- Gene - Dec, 24, 2026: include all 4 islands in bottom CTA -->
      <!--
      <h2 class="text-2xl sm:text-4xl font-black tracking-tight">
        Ready to Plan Your Cebu or Bohol Trip?
      </h2>
      -->
      <h2 class="text-2xl sm:text-4xl font-black tracking-tight">
        Ready to Plan Your Cebu, Bohol, Negros or Siquijor Trip?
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
  </div>
</template>

<script setup lang="ts">
// Gene - Dec, 25, 2026: drop unused permit modal code and load partnerTeam + tourPackages
import { RouterLink } from 'vue-router'
// Gene - Dec, 30, 2026: drop unused ExternalLink after switching partner cards to on-site quote buttons
import {
  ShieldCheck,
  ArrowRight,
  Car,
  Globe,
  Handshake,
  MapPin
  // ExternalLink
} from 'lucide-vue-next'
import { siteConfig } from '../data/siteConfig'
import { teamMembers, partnerTeam, fleetCategories, fleetVehicles } from '../data/fleet'
import { tourPackages } from '../data/tours'
import { useBookingModal } from '../composables/useBookingModal'

const { openBookingModal } = useBookingModal()

function partnerTeamFor(partnerId: string) {
  return partnerTeam.filter(member => member.partnerId === partnerId)
}
</script>
