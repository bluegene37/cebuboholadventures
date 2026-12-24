<!-- Gene - Dec, 24, 2026: replace placeholder About content with real story, Mission/Vision, team photos, 50-unit fleet, and social links -->
<!--
Previous AboutView.vue replaced to match authentic WordPress About page (post 1021) without fabricated DOT numbers.
-->
<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 sm:space-y-24">
    <!-- HERO HEADER -->
    <div class="text-center max-w-3xl mx-auto space-y-4">
      <!-- Gene - Dec, 24, 2026: sync About hero badge and story with live about.html -->
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ocean-50 text-ocean-700 text-xs sm:text-sm font-bold border border-ocean-200/60">
        <ShieldCheck class="w-4 h-4 text-emerald-600" />
        <span>DOT-Accredited · Est. {{ siteConfig.foundedYear }} · {{ siteConfig.legalOperator }}</span>
      </div>
      <h1 class="font-display text-3xl sm:text-5xl font-bold text-ocean-950 tracking-tight leading-tight">
        More Than Just Tours. We Are a <span class="text-ocean-600 italic">Family With a Purpose</span>.
      </h1>
      <!-- Gene - Dec, 24, 2026: drop Pastor title from hero intro -->
      <!--
      <p class="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
        Started in {{ siteConfig.foundedYear }} by Ely, Rose, and Pastor Gene to offer safe, hassle-free private tours across Cebu, Bohol, Negros, and Siquijor while giving honest local drivers, guides, and boatmen steady work.
      </p>
      -->
      <p class="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
        Started in {{ siteConfig.foundedYear }} by Ely, Rose, and Gene to offer safe, hassle-free private tours across Cebu, Bohol, Negros, and Siquijor while giving honest local drivers, guides, and boatmen steady work.
      </p>
    </div>

    <!-- STATS BAR -->
    <div class="bg-gradient-to-r from-ocean-950 via-ocean-900 to-jungle-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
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
          Built as a Bridge Between Travelers &amp; Local Families
        </h2>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          <!-- Gene - Dec, 24, 2026: rebrand About story to Genexis Travel partnered with E.S. Happy Tours -->
          <!-- Cebu Bohol Adventure began in {{ siteConfig.foundedYear }} ... -->
          Genexis Travel began in {{ siteConfig.foundedYear }} (formerly Cebu Bohol Adventure, operated with {{ siteConfig.legalOperator }}) from a simple conversation between Ely, a tour operator and car rental owner who knew every road and waterfall in Cebu and Bohol, and Rose, a tourist police officer whose heart was to protect and guide every visitor. They wanted to bridge two needs: helping travelers avoid scams and confusing routes, and giving honest local drivers, guides, and boatmen steady work.
        </p>
        <!-- Gene - Dec, 24, 2026: include Negros in local family impact line -->
        <!--
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          That bridge became complete when they met Pastor Gene, a computer programmer who offered his service for free to build Cebu Bohol Adventure online. Every tour you book directly supports our local drivers, guides, boatmen, and their families in Cebu, Bohol, and Siquijor.
        </p>
        -->
        <!-- Gene - Dec, 24, 2026: drop Pastor title from story paragraph -->
        <!--
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          That bridge became complete when they met Pastor Gene, a computer programmer who offered his service for free to build Cebu Bohol Adventure online. Every tour you book directly supports our local drivers, guides, boatmen, and their families in Cebu, Bohol, Negros, and Siquijor.
        </p>
        -->
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          That bridge became complete when they met Gene, a computer programmer who offered his service to build Genexis Travel online. Every tour you book directly supports our local drivers, guides, boatmen, and their families in Cebu, Bohol, Negros, and Siquijor.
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

    <!-- Gene - Dec, 25, 2026: highlight official regional partners for Cebu/Bohol/Siquijor and Negros routes -->
    <section id="partners" class="space-y-8 scroll-mt-24">
      <div class="text-center max-w-3xl mx-auto space-y-2">
        <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ocean-700 bg-ocean-50 px-3 py-1 rounded-full border border-ocean-200/70">
          <Handshake class="w-3.5 h-3.5 text-ocean-600" />
          <span>Official Regional Partners</span>
        </span>
        <h2 class="font-display text-2xl sm:text-4xl font-bold text-ocean-950">
          Our Local Tour Partners Across the Visayas
        </h2>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          Genexis Travel coordinates every trip directly with vetted ground tour operators in each region so your vans, boats, and island pickups run smoothly.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        <article
          v-for="partner in siteConfig.partners"
          :key="partner.id"
          class="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col"
        >
          <div
            class="h-1.5 bg-gradient-to-r"
            :class="partner.id === 'cebu-bohol-adventure' ? 'from-ocean-500 to-teal-500' : 'from-jungle-500 to-emerald-500'"
          ></div>

          <div class="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
            <div class="space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span
                  class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border"
                  :class="partner.id === 'cebu-bohol-adventure'
                    ? 'bg-ocean-50 text-ocean-700 border-ocean-200/70'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200/70'"
                >
                  {{ partner.regionLabel }}
                </span>
                <span class="inline-flex items-center gap-1 text-xs text-slate-500 font-medium">
                  <MapPin class="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{{ partner.baseHub }}</span>
                </span>
              </div>

              <div class="space-y-2">
                <h3 class="text-xl sm:text-2xl font-black text-slate-900">{{ partner.name }}</h3>
                <p class="text-sm text-slate-600 leading-relaxed">{{ partner.summary }}</p>
              </div>

              <div class="flex flex-wrap gap-2 pt-1">
                <span
                  v-for="island in partner.islands"
                  :key="island"
                  class="px-3 py-1 rounded-full text-xs font-semibold border"
                  :class="partner.id === 'cebu-bohol-adventure'
                    ? 'bg-ocean-50/70 text-ocean-800 border-ocean-100'
                    : 'bg-emerald-50/70 text-emerald-800 border-emerald-100'"
                >
                  {{ island }}
                </span>
              </div>
            </div>

            <div class="pt-4 border-t border-slate-100">
              <a
                :href="partner.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-ocean-700 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <Globe class="w-4 h-4 shrink-0" />
                <span>Visit {{ partner.displayDomain }}</span>
                <ExternalLink class="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </article>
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

      <!-- Gene - Dec, 24, 2026: switch to 4-column desktop grid and avatar fallback for Bry -->
      <!--
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
      -->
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
              class="inline-flex items-center gap-1.5 text-xs font-bold text-ocean-600 hover:underline pt-2 border-t border-slate-100"
            >
              <Globe class="w-3.5 h-3.5" />
              <span>{{ member.linkLabel || 'Visit Website' }}</span>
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
        <!-- Gene - Dec, 24, 2026: list Cebu, Bohol, Negros, and Siquijor for fleet coverage -->
        <!--
        <p class="text-sm sm:text-base text-slate-600">
          We run private sedans, SUVs, Hi-Ace vans, and mini-buses across Cebu, Bohol, Negros Oriental, and Negros Occidental.
        </p>
        -->
        <p class="text-sm sm:text-base text-slate-600">
          We run private sedans, SUVs, Hi-Ace vans, and mini-buses across Cebu, Bohol, Negros, and Siquijor.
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

      <p class="text-xs text-slate-500 text-center">
        * Reference full-day rental rate shown from our standard Cebu lineup. Actual quotes depend on route, hours, and current fuel prices.
      </p>
    </section>

    <!-- Gene - Dec, 24, 2026: Legitimacy Corner with all 7 official watermarked permits and lightbox preview -->
    <section id="legitimacy" class="space-y-8 scroll-mt-24">
      <div class="text-center max-w-3xl mx-auto space-y-2">
        <span class="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/70">
          Legitimacy Corner
        </span>
        <h2 class="text-2xl sm:text-4xl font-black text-slate-900">
          Permits &amp; Registrations
        </h2>
        <p class="text-sm sm:text-base text-slate-600">
          <!-- Gene - Dec, 24, 2026: omit call phrase if env phone is unset -->
          Posted for {{ siteConfig.legalOperator }}. Click any document to inspect the full watermarked copy{{ siteConfig.primaryPhone ? `, or call ${siteConfig.primaryPhone} with questions` : '' }}.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <button
          v-for="permit in siteConfig.permits"
          :key="permit.title"
          type="button"
          class="group text-left bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-ocean-300 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-500"
          @click="openPermit(permit)"
        >
          <div class="aspect-[3/4] bg-slate-100 overflow-hidden">
            <img
              :src="permit.image"
              :alt="`${permit.title} - ${siteConfig.legalOperator}`"
              class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="p-4 space-y-0.5">
            <h3 class="text-sm font-extrabold text-slate-900 group-hover:text-ocean-600 transition-colors">
              {{ permit.title }}
            </h3>
            <p class="text-xs text-slate-500">{{ permit.subtitle }}</p>
          </div>
        </button>
      </div>

      <!-- Permit Lightbox Modal -->
      <Teleport to="body">
        <div
          v-if="selectedPermit"
          class="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          :aria-label="selectedPermit.title"
          @click="closePermit"
        >
          <div
            class="relative max-w-4xl w-full max-h-[92vh] bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            @click.stop
          >
            <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3">
              <div>
                <h3 class="text-base font-extrabold text-slate-900">{{ selectedPermit.title }}</h3>
                <p class="text-xs text-slate-500">{{ selectedPermit.subtitle }} - {{ siteConfig.legalOperator }}</p>
              </div>
              <button
                type="button"
                class="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center transition-colors"
                aria-label="Close permit preview"
                @click="closePermit"
              >
                <X class="w-5 h-5" />
              </button>
            </div>
            <div class="p-4 bg-slate-900 overflow-auto flex-1 flex items-center justify-center">
              <img
                :src="selectedPermit.image"
                :alt="selectedPermit.title"
                class="max-h-[75vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      </Teleport>
    </section>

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
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: wire AboutView to teamMembers, fleet data, siteConfig permits modal, and booking modal
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
// Gene - Dec, 25, 2026: add icons for the regional partners section
/*
import {
  ShieldCheck,
  ArrowRight,
  Car,
  X,
  Globe
  // Gene - Dec, 24, 2026: unused after removing partner social links
  // Facebook,
  // Instagram,
  // Twitter,
  // Youtube
} from 'lucide-vue-next'
*/
import {
  ShieldCheck,
  ArrowRight,
  Car,
  X,
  Globe,
  Handshake,
  MapPin,
  ExternalLink
} from 'lucide-vue-next'
import { siteConfig, type PermitDocument } from '../data/siteConfig'
import { teamMembers, fleetCategories, fleetVehicles, totalFleetUnits } from '../data/fleet'
import { useBookingModal } from '../composables/useBookingModal'

const { openBookingModal } = useBookingModal()

const selectedPermit = ref<PermitDocument | null>(null)

function openPermit(permit: PermitDocument) {
  selectedPermit.value = permit
}

function closePermit() {
  selectedPermit.value = null
}

function onPermitKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && selectedPermit.value) {
    closePermit()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onPermitKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onPermitKeyDown)
})
</script>
