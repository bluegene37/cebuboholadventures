<template>
  <!-- Gene - Oct 1, 2026: TourDetailView component featuring breadcrumbs, image gallery, hour-by-hour itinerary timeline, inclusions/exclusions, what-to-bring tips, sticky pricing table, and related tours. -->
  <div v-if="tour" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-12">
    <!-- Breadcrumb Navigation -->
    <nav aria-label="Breadcrumbs" class="flex items-center gap-2 text-xs sm:text-sm text-slate-500 overflow-x-auto whitespace-nowrap pb-1">
      <RouterLink to="/" class="hover:text-ocean-600 transition-colors">Home</RouterLink>
      <ChevronRight class="w-3.5 h-3.5 text-slate-400 shrink-0" />
      <RouterLink to="/tours" class="hover:text-ocean-600 transition-colors">All Tours</RouterLink>
      <!-- Gene - Dec, 31, 2026: link every tour detail breadcrumb up to its primary island SEO hub -->
      <template v-if="primaryIslandHub">
        <ChevronRight class="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <RouterLink :to="`/${primaryIslandHub.slug}`" class="hover:text-ocean-600 transition-colors">
          {{ primaryIslandHub.shortName }}
        </RouterLink>
      </template>
      <ChevronRight class="w-3.5 h-3.5 text-slate-400 shrink-0" />
      <span class="text-slate-900 font-semibold truncate">{{ tour.title }}</span>
    </nav>

    <!-- Tour Header Section -->
    <div class="space-y-3 pb-6 border-b border-slate-200">
      <!-- Category & Highlight Badges -->
      <div class="flex items-center gap-2 flex-wrap">
        <!-- Gene - Dec, 24, 2026: show TP code pill and remove unverified DOT badge -->
        <span
          v-if="tour.code"
          class="px-3 py-1 text-xs font-black uppercase tracking-wider rounded-lg bg-slate-900 text-white"
        >
          {{ tour.code }}
        </span>
        <span class="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-lg" :class="categoryBadgeClasses">
          {{ formattedCategory }}
        </span>
        <span v-if="tour.badge" class="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-lg bg-coral-500 text-white shadow-sm">
          {{ tour.badge }}
        </span>
        <!--
        <span class="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/60 flex items-center gap-1.5">
          <ShieldCheck class="w-3.5 h-3.5" />
          <span>DOT Accredited</span>
        </span>
        -->
        <!-- Gene - Dec, 25, 2026: attribute operations to partners instead of claiming Genexis Travel holds DOT badge -->
        <!-- <span>DOT Accredited · Private Charter</span> -->
        <span class="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/60 flex items-center gap-1.5">
          <ShieldCheck class="w-3.5 h-3.5" />
          <span>Private Charter · Partner-Operated</span>
        </span>
      </div>

      <!-- Tour Title -->
      <h1 class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ocean-950 tracking-tight leading-tight">
        {{ tour.title }}
      </h1>

      <!-- Tagline -->
      <p class="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
        {{ tour.tagline }}
      </p>

      <!-- Gene - Dec, 24, 2026: Save Trip and Share/Copy Link actions for trip planners -->
      <!-- Gene - Dec, 25, 2026: add View Route on Map, Add to Trip Studio, Compare, and Print/PDF sheet buttons -->
      <div class="flex flex-wrap items-center gap-2.5 pt-1 no-print">
        <button
          type="button"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition-all"
          :class="isSaved
            ? 'bg-coral-50 text-coral-600 border-coral-200'
            : 'bg-white text-ocean-900 border-sand-200 hover:border-coral-300 hover:text-coral-600'"
          :aria-pressed="isSaved"
          @click="toggleFavorite(tour.id)"
        >
          <Heart class="w-4 h-4" :class="isSaved ? 'fill-coral-500 text-coral-500' : ''" />
          <span>{{ isSaved ? 'Saved in Wishlist' : 'Save Trip' }}</span>
        </button>

        <button
          type="button"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition-all"
          :class="isInTripPlan
            ? 'bg-jungle-50 text-jungle-800 border-jungle-200'
            : 'bg-white text-ocean-900 border-sand-200 hover:border-jungle-300 hover:text-jungle-700'"
          @click="addCurrentTourToPlanner"
        >
          <Check v-if="isInTripPlan" class="w-4 h-4 text-jungle-600" />
          <CalendarPlus v-else class="w-4 h-4" />
          <span>{{ isInTripPlan ? 'Added to Trip Studio' : 'Add to Trip Studio' }}</span>
        </button>

        <RouterLink
          v-if="hasMapRoute"
          :to="`/maps?tour=${tour.slug}`"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border bg-ocean-50 text-ocean-800 border-ocean-200 hover:bg-ocean-100 transition-all"
        >
          <MapIcon class="w-4 h-4 text-ocean-600" />
          <span>View Route on Map</span>
        </RouterLink>

        <button
          type="button"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition-all"
          :class="isComparingTour
            ? 'bg-ocean-600 text-white border-ocean-600'
            : 'bg-white text-ocean-900 border-sand-200 hover:border-ocean-300 hover:text-ocean-700'"
          @click="toggleCompare(tour.id)"
        >
          <Scale class="w-4 h-4" />
          <span>{{ isComparingTour ? 'Comparing' : 'Compare' }}</span>
        </button>

        <button
          type="button"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition-all"
          :class="shareCopied
            ? 'bg-jungle-50 text-jungle-700 border-jungle-200'
            : 'bg-white text-ocean-900 border-sand-200 hover:border-ocean-300 hover:text-ocean-700'"
          @click="shareTourLink"
        >
          <Check v-if="shareCopied" class="w-4 h-4" />
          <Share2 v-else class="w-4 h-4" />
          <span>{{ shareCopied ? 'Link Copied!' : 'Share Tour' }}</span>
        </button>

        <button
          type="button"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border bg-white text-ocean-900 border-sand-200 hover:border-ocean-300 hover:text-ocean-700 transition-all"
          @click="printItinerary"
        >
          <Printer class="w-4 h-4" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      <!-- Quick Metrics Bar -->
      <div class="pt-3 flex items-center flex-wrap gap-4 sm:gap-6 text-xs sm:text-sm font-semibold text-slate-700">
        <div class="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-xl">
          <Clock class="w-4 h-4 text-ocean-600" />
          <span>{{ tour.duration }}</span>
        </div>

        <div class="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-xl max-w-md truncate" :title="tour.pickupLocation">
          <MapPin class="w-4 h-4 text-coral-500 shrink-0" />
          <span class="truncate">Pickup: {{ tour.pickupLocation }}</span>
        </div>

        <div class="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-xl">
          <Car class="w-4 h-4 text-emerald-600" />
          <span>100% Private Charter</span>
        </div>
      </div>

      <!-- Gene - Dec, 24, 2026: quick mobile price and booking bar above the fold -->
      <!-- Gene - Dec, 25, 2026: show exact group-size caption on mobile starting rate bar -->
      <div class="lg:hidden mt-4 p-4 rounded-2xl bg-gradient-to-r from-ocean-950 via-ocean-900 to-jungle-900 text-white flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div>
          <span class="text-[11px] uppercase tracking-wider text-ocean-200 font-bold block">
            {{ isQuoteOnly ? 'Private Island Quote' : `Starting Rate (${startingRateInfo.paxLabel})` }}
          </span>
          <span class="text-lg font-black tabular-nums">
            {{ isQuoteOnly ? 'Custom Quote' : `From ${formatMoney(tour.priceFrom)} / pax` }}
          </span>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center border border-white/20 transition-colors"
            :aria-pressed="isSaved"
            :aria-label="isSaved ? 'Remove from saved trips' : 'Save trip to wishlist'"
            @click="toggleFavorite(tour.id)"
          >
            <Heart class="w-4 h-4" :class="isSaved ? 'fill-coral-400 text-coral-400' : ''" />
          </button>
          <a
            href="#tour-pricing"
            class="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold border border-white/20 transition-colors"
          >
            See Rates
          </a>
          <button
            type="button"
            class="px-4 py-2 rounded-xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 text-white text-xs font-bold shadow transition-colors"
            @click="openBookingModal(tour)"
          >
            {{ isQuoteOnly ? 'Get Quote' : 'Book Now' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Main Two-Column Layout -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      <!-- LEFT COLUMN: Gallery, Highlights, Itinerary, Inclusions/Exclusions, Tips (Span 7 or 8) -->
      <div class="lg:col-span-7 xl:col-span-8 space-y-10 sm:space-y-12">
        <!-- 1. Interactive Image Gallery -->
        <section aria-label="Tour Photo Gallery">
          <ImageGallery
            :hero-image="tour.images.hero"
            :gallery-images="tour.images.gallery"
            :title="tour.title"
          />
        </section>

        <!-- 2. Tour Highlights -->
        <section class="space-y-4">
          <div class="flex items-center gap-2">
            <Sparkles class="w-5 h-5 text-amber-500" />
            <h2 class="font-display text-xl sm:text-2xl font-bold text-ocean-950">
              Tour Highlights
            </h2>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div
              v-for="(highlight, idx) in tour.highlights"
              :key="idx"
              class="flex items-start gap-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm"
            >
              <CheckCircle2 class="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span class="text-xs sm:text-sm text-slate-800 leading-snug font-medium">
                {{ highlight }}
              </span>
            </div>
          </div>
        </section>

        <!-- 3. Hour-by-Hour Itinerary Timeline -->
        <section class="space-y-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <Clock class="w-5 h-5 text-ocean-600" />
              <h2 class="font-display text-xl sm:text-2xl font-bold text-ocean-950">
                Detailed Itinerary
              </h2>
            </div>
            <span class="text-xs text-slate-500 font-medium">
              Flexible private pace
            </span>
          </div>

          <div class="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-sm">
            <ol class="relative border-l-2 border-ocean-200 ml-3 sm:ml-4 space-y-6 sm:space-y-8 my-2">
              <li
                v-for="(item, idx) in tour.itinerary"
                :key="idx"
                class="ml-6 sm:ml-8 group"
              >
                <!-- Dot Marker -->
                <span class="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full border-2 border-white bg-ocean-600 shadow-sm ring-4 ring-ocean-100 group-hover:bg-coral-500 group-hover:ring-coral-100 transition-all"></span>

                <!-- Time Badge -->
                <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-ocean-50 text-ocean-700 text-xs font-bold mb-1">
                  <span>{{ item.time }}</span>
                </div>

                <!-- Activity Title -->
                <h3 class="text-sm sm:text-base font-bold text-slate-900 group-hover:text-ocean-600 transition-colors">
                  {{ item.activity }}
                </h3>

                <!-- Notes / Description -->
                <p v-if="item.notes" class="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {{ item.notes }}
                </p>
              </li>
            </ol>
            <p class="text-[11px] text-slate-400 mt-6 pt-4 border-t border-slate-100">
              * Note: Exact itinerary timing is estimated and may vary depending on local traffic, weather conditions, and whale shark queue times. Since this is a 100% private charter, our driver adapts to your preferred pace.
            </p>
          </div>
        </section>

        <!-- 4. Inclusions & Exclusions -->
        <section class="space-y-4">
          <h2 class="font-display text-xl sm:text-2xl font-bold text-ocean-950">
            Inclusions & Exclusions
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Inclusions Card -->
            <div class="bg-emerald-50/40 rounded-3xl border border-emerald-200/60 p-6 space-y-4 shadow-sm">
              <div class="flex items-center gap-2 text-emerald-800">
                <CheckCircle class="w-5 h-5 text-emerald-600" />
                <h3 class="text-base font-bold">What's Included</h3>
              </div>
              <ul class="space-y-2.5" role="list">
                <li
                  v-for="(inc, idx) in tour.inclusions"
                  :key="idx"
                  class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                >
                  <Check class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                  <span class="leading-relaxed">{{ inc }}</span>
                </li>
              </ul>
            </div>

            <!-- Exclusions Card -->
            <div class="bg-rose-50/40 rounded-3xl border border-rose-200/60 p-6 space-y-4 shadow-sm">
              <div class="flex items-center gap-2 text-rose-800">
                <XCircle class="w-5 h-5 text-rose-600" />
                <h3 class="text-base font-bold">What's Excluded</h3>
              </div>
              <ul class="space-y-2.5" role="list">
                <li
                  v-for="(exc, idx) in tour.exclusions"
                  :key="idx"
                  class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                >
                  <X class="w-4 h-4 text-rose-500 shrink-0 mt-0.5 stroke-[2.5]" />
                  <span class="leading-relaxed">{{ exc }}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Gene - Dec, 24, 2026: render authentic kids pricing, add-on fees, overtime note, checklist, and tour videos -->
        <section
          v-if="tour.kidsPricing?.length || tour.addOnFees?.length || tour.overtimeNote || tour.checklist?.length"
          class="space-y-4"
        >
          <h2 class="font-display text-xl sm:text-2xl font-bold text-ocean-950">
            Pricing Notes, Add-Ons &amp; Checklist
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              v-if="tour.kidsPricing?.length"
              class="bg-white rounded-3xl border border-slate-200/80 p-6 space-y-3 shadow-sm"
            >
              <h3 class="text-base font-bold text-slate-900">Children / Kids Pricing</h3>
              <ul class="space-y-2 text-xs sm:text-sm text-slate-700 list-disc list-inside">
                <li v-for="(item, idx) in tour.kidsPricing" :key="idx">{{ item }}</li>
              </ul>
            </div>

            <div
              v-if="tour.addOnFees?.length || tour.overtimeNote"
              class="bg-amber-50/60 rounded-3xl border border-amber-200/80 p-6 space-y-3 shadow-sm"
            >
              <h3 class="text-base font-bold text-amber-900">Add-On Fees &amp; Reminders</h3>
              <ul v-if="tour.addOnFees?.length" class="space-y-2 text-xs sm:text-sm text-amber-950/90 list-disc list-inside">
                <li v-for="(item, idx) in tour.addOnFees" :key="idx">{{ item }}</li>
              </ul>
              <p v-if="tour.overtimeNote" class="text-xs text-amber-900 pt-2 border-t border-amber-200/80 leading-relaxed">
                {{ tour.overtimeNote }}
              </p>
            </div>
          </div>

          <div
            v-if="tour.checklist?.length"
            class="bg-ocean-50/60 rounded-3xl border border-ocean-200/80 p-6 space-y-3 shadow-sm"
          >
            <h3 class="text-base font-bold text-ocean-900">Activity Checklist</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div
                v-for="(item, idx) in tour.checklist"
                :key="idx"
                class="flex items-start gap-2 text-xs sm:text-sm text-slate-800"
              >
                <CheckCircle2 class="w-4 h-4 text-ocean-600 shrink-0 mt-0.5" />
                <span>{{ item }}</span>
              </div>
            </div>
          </div>
        </section>

        <!-- Tour Video Previews -->
        <section v-if="tour.videos?.length" class="space-y-4">
          <h2 class="font-display text-xl sm:text-2xl font-bold text-ocean-950">
            Destination Video Previews
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <VideoCard
              v-for="vid in tour.videos"
              :key="vid.url"
              :title="vid.title"
              :url="vid.url"
            />
          </div>
        </section>

        <!-- 5. Interactive Offline Packing Checklist & Preparation Tips -->
        <!-- Gene - Dec, 25, 2026: make packing tips an interactive localStorage checklist travelers can tick off offline -->
        <section class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <Luggage class="w-5 h-5 text-ocean-600" />
              <h2 class="font-display text-xl sm:text-2xl font-bold text-ocean-950">
                What to Bring &amp; Packing Checklist
              </h2>
            </div>
            <div class="flex items-center gap-2.5 text-xs no-print">
              <span class="font-bold text-ocean-700 bg-ocean-50 border border-ocean-100 px-2.5 py-1 rounded-full tabular-nums">
                {{ packedCount }} / {{ packingTips.length }} packed
              </span>
              <button
                v-if="packedCount > 0"
                type="button"
                class="text-slate-500 hover:text-coral-600 font-semibold hover:underline"
                @click="clearPackedItems"
              >
                Reset
              </button>
            </div>
          </div>

          <div class="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-sm space-y-4">
            <div class="h-1.5 rounded-full bg-sand-100 overflow-hidden no-print">
              <div
                class="h-full bg-gradient-to-r from-ocean-500 to-jungle-500 transition-all duration-300"
                :style="{ width: `${Math.round((packedCount / packingTips.length) * 100)}%` }"
              ></div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              <button
                v-for="tip in packingTips"
                :key="tip.id"
                type="button"
                class="p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-500"
                :class="isPacked(tip.id)
                  ? 'bg-jungle-50/70 border-jungle-300'
                  : 'bg-slate-50 border-slate-100 hover:border-ocean-200'"
                :aria-pressed="isPacked(tip.id)"
                @click="togglePackedItem(tip.id)"
              >
                <div
                  class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors"
                  :class="isPacked(tip.id) ? 'bg-jungle-600 text-white' : tip.badgeClass"
                >
                  <Check v-if="isPacked(tip.id)" class="w-4 h-4" />
                  <component :is="tip.icon" v-else class="w-4 h-4" />
                </div>
                <div class="min-w-0">
                  <h3 class="text-xs font-bold" :class="isPacked(tip.id) ? 'text-jungle-900 line-through' : 'text-slate-900'">
                    {{ tip.title }}
                  </h3>
                  <p class="text-[11px] text-slate-500 mt-0.5">{{ tip.desc }}</p>
                </div>
              </button>
            </div>
          </div>
        </section>
      </div>

      <!-- RIGHT COLUMN: Sticky Pricing Table & Support Card (Span 5 or 4) -->
      <!-- Gene - Dec, 24, 2026: anchor target for mobile See Rates button -->
      <!-- <div class="lg:col-span-5 xl:col-span-4 space-y-6 lg:sticky lg:top-24"> -->
      <div id="tour-pricing" class="lg:col-span-5 xl:col-span-4 space-y-6 lg:sticky lg:top-24 scroll-mt-24">
        <!-- Interactive Pricing Table -->
        <!-- Gene - Dec, 24, 2026: pass quoteOnly flag to PricingTable -->
        <!--
        <PricingTable
          :tiers="tour.pricingTiers"
          :variants="tour.pricingVariants"
          :rate-note="tour.rateNote"
          :tour-title="tour.title"
          :tour="tour"
        />
        -->
        <PricingTable
          :tiers="tour.pricingTiers"
          :variants="tour.pricingVariants"
          :rate-note="tour.rateNote"
          :tour-title="tour.title"
          :tour="tour"
          :quote-only="tour.quoteOnly"
        />

        <!-- Quick Help Card (Phone & Email) -->
        <!-- Gene - Dec, 24, 2026: hide WhatsApp card button and use Email plus both phone hotlines -->
        <div class="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <div class="flex items-center gap-3">
            <!--
            <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <MessageSquare class="w-5 h-5" />
            </div>
            <div>
              <h3 class="text-sm font-bold text-slate-900">Have Questions About This Tour?</h3>
              <p class="text-xs text-slate-500">Fast answers directly on WhatsApp</p>
            </div>
            -->
            <div class="w-10 h-10 rounded-xl bg-ocean-50 text-ocean-600 flex items-center justify-center shrink-0">
              <MessageSquare v-if="whatsappInquiryUrl" class="w-5 h-5 text-emerald-600" />
              <Phone v-else class="w-5 h-5" />
            </div>
            <div>
              <h3 class="text-sm font-bold text-slate-900">Have Questions About This Tour?</h3>
              <p class="text-xs text-slate-500">{{ whatsappInquiryUrl ? 'Fast answers on WhatsApp, phone, or email' : 'Fast answers by phone or email' }}</p>
            </div>
          </div>

          <p class="text-xs text-slate-600 leading-relaxed">
            Need custom pickup timing, hotel luggage transfers, or extra stops? We reply daily from 6:00 AM to 10:00 PM PHT.
          </p>

          <!-- Gene - Dec, 30, 2026: restore env-driven WhatsApp chat button prefilled with GTP code and analytics -->
          <a
            v-if="whatsappInquiryUrl"
            :href="whatsappInquiryUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-sm flex items-center justify-center gap-2 transition-all"
            @click="trackEvent('whatsapp_click', { placement: 'tour_detail', tour_code: tour?.code || 'unknown' })"
          >
            <MessageSquare class="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>

          <!-- Gene - Dec, 24, 2026: hide email tour button if env email is unset -->
          <a
            v-if="emailInquiryUrl"
            :href="emailInquiryUrl"
            class="w-full py-3 px-4 rounded-xl bg-ocean-600 hover:bg-ocean-700 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-sm flex items-center justify-center gap-2 transition-all"
          >
            <Mail class="w-4 h-4" />
            <span>Email About This Tour</span>
          </a>

          <!--
          <a
            href="tel:+639171234567"
            class="w-full py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <Phone class="w-3.5 h-3.5 text-ocean-600" />
            <span>Call Hotline: +63 917 123 4567</span>
          </a>
          -->
          <!-- Gene - Dec, 24, 2026: guard hotline links when env phone vars are unset -->
          <a
            v-if="siteConfig.primaryPhone"
            :href="`tel:+${siteConfig.primaryDigits}`"
            class="w-full py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <Phone class="w-3.5 h-3.5 text-ocean-600" />
            <span>Call Hotline: {{ siteConfig.primaryPhone }}</span>
          </a>
          <a
            v-if="siteConfig.secondaryPhone"
            :href="`tel:+${siteConfig.secondaryDigits}`"
            class="w-full py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <Phone class="w-3.5 h-3.5 text-ocean-600" />
            <span>Call Hotline: {{ siteConfig.secondaryPhone }}</span>
          </a>
        </div>

        <!-- Trust Badges Summary -->
        <!-- Gene - Dec, 25, 2026: align booking and weather bullets with Contact FAQ policy -->
        <div class="bg-slate-50 rounded-2xl border border-slate-200 p-4 space-y-2.5 text-xs text-slate-600">
          <div class="flex items-center gap-2 font-bold text-slate-800">
            <ShieldCheck class="w-4 h-4 text-emerald-600" />
            <span>Booking &amp; Safety Notes</span>
          </div>
          <!--
          <ul class="space-y-1.5 text-[11px] text-slate-600 list-disc list-inside">
            <li>Zero payment required for initial inquiry</li>
            <li>Free cancellation up to 48 hours prior</li>
            <li>100% Weather guarantee for marine trips</li>
            <li>Exclusive private air-conditioned van</li>
          </ul>
          -->
          <ul class="space-y-1.5 text-[11px] text-slate-600 list-disc list-inside">
            <li>No payment or card required to inquire</li>
            <li>Dates and final rates confirmed before deposit</li>
            <li>Weather or coast guard advisories rescheduled for safety</li>
            <li>Exclusive private air-conditioned vehicle</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Gene - Dec, 30, 2026: internal SEO cross-links to matching 2026 planning guides for this tour -->
    <section v-if="matchingGuides.length > 0" class="pt-10 border-t border-slate-200 space-y-4 no-print">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
          Planning Guides
        </span>
        <h2 class="font-display text-xl sm:text-2xl font-bold text-ocean-950 mt-2">
          Helpful Guides Before You Book This Route
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <RouterLink
          v-for="guide in matchingGuides"
          :key="guide.slug"
          :to="`/blog/${guide.slug}`"
          class="group bg-white rounded-2xl border border-slate-200/80 hover:border-ocean-300 p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-4"
        >
          <div class="min-w-0 space-y-1">
            <span class="text-[11px] font-bold uppercase tracking-wider text-ocean-600">
              {{ guide.category }} · {{ guide.readTime }}
            </span>
            <p class="text-sm font-bold text-slate-900 group-hover:text-ocean-700 transition-colors leading-snug">
              {{ guide.title }}
            </p>
          </div>
          <ChevronRight class="w-4 h-4 text-ocean-600 shrink-0 group-hover:translate-x-0.5 transition-transform" />
        </RouterLink>
      </div>
    </section>

    <!-- Gene - Dec, 30, 2026: visible tour-specific FAQ matching FAQPage JSON-LD for Google rich results -->
    <section v-if="tourFaqs.length > 0" class="pt-10 border-t border-slate-200 space-y-5">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
          Quick Answers
        </span>
        <h2 class="font-display text-2xl sm:text-3xl font-bold text-ocean-950 mt-2">
          Common Questions About This Tour
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <details
          v-for="(faq, idx) in tourFaqs"
          :key="idx"
          :open="idx === 0"
          class="group bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm"
        >
          <summary class="font-bold text-sm text-slate-900 cursor-pointer list-none flex items-center justify-between gap-3">
            <span>{{ faq.question }}</span>
            <ChevronRight class="w-4 h-4 text-ocean-600 shrink-0 transition-transform group-open:rotate-90" />
          </summary>
          <p class="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            {{ faq.answer }}
          </p>
        </details>
      </div>
    </section>

    <!-- RELATED TOURS SECTION -->
    <section v-if="relatedTours.length > 0" class="pt-12 border-t border-slate-200">
      <div class="flex items-center justify-between mb-8">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3 py-1 rounded-full">
            Explore More
          </span>
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-ocean-950 mt-2">
            You Might Also Like
          </h2>
        </div>

        <RouterLink
          to="/tours"
          class="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-ocean-600 hover:underline"
        >
          <span>View All Tours</span>
          <ChevronRight class="w-4 h-4" />
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <TourCard
          v-for="related in relatedTours"
          :key="related.id"
          :tour="related"
        />
      </div>
    </section>
  </div>

  <!-- Fallback When Tour Not Found -->
  <div v-else class="max-w-2xl mx-auto px-4 py-20 text-center space-y-5">
    <div class="w-16 h-16 rounded-full bg-rose-50 text-rose-500 mx-auto flex items-center justify-center">
      <AlertTriangle class="w-8 h-8" />
    </div>

    <h2 class="text-2xl sm:text-3xl font-black text-slate-900">
      Tour Package Not Found
    </h2>
    <!-- Gene - Dec, 24, 2026: list all four islands in fallback copy -->
    <!--
    <p class="text-sm text-slate-600 max-w-md mx-auto">
      The tour package you requested may have been renamed or moved. Browse our complete catalog of Cebu and Bohol packages.
    </p>
    -->
    <p class="text-sm text-slate-600 max-w-md mx-auto">
      The tour package you requested may have been renamed or moved. Browse our complete catalog of Cebu, Bohol, Negros, and Siquijor packages.
    </p>

    <div class="pt-4 flex items-center justify-center gap-3">
      <RouterLink
        to="/tours"
        class="px-6 py-3 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-sm shadow transition-all"
      >
        Browse All Tours
      </RouterLink>

      <RouterLink
        to="/"
        class="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-all"
      >
        Go to Homepage
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
// Gene - Oct 1, 2026: TourDetailView controller dynamic slug resolution, breadcrumbs, and WhatsApp link generation.
import { computed, watch, ref } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import {
  ChevronRight,
  ShieldCheck,
  Clock,
  MapPin,
  Car,
  Sparkles,
  CheckCircle2,
  CheckCircle,
  XCircle,
  Check,
  X,
  Luggage,
  Sun,
  Footprints,
  Camera,
  ShieldAlert,
  Briefcase,
  Coins,
  // Gene - Dec, 30, 2026: re-enable MessageSquare icon for WhatsApp tour inquiry button
  MessageSquare,
  Mail,
  Phone,
  AlertTriangle,
  // Gene - Dec, 24, 2026: icons for Save Trip and Share Tour actions
  Heart,
  Share2,
  // Gene - Dec, 25, 2026: icons for Map Route, Trip Studio, Compare, and Print actions
  Map as MapIcon,
  CalendarPlus,
  Scale,
  Printer
} from 'lucide-vue-next'
import { useTours } from '../composables/useTours'
// Gene - Dec, 24, 2026: connect mobile quick-book strip to BookingModal and Save button to wishlist
import { useBookingModal, getStartingRateInfo } from '../composables/useBookingModal'
import { useFavorites } from '../composables/useFavorites'
import { useTripPlanner } from '../composables/useTripPlanner'
import { useCompare } from '../composables/useCompare'
import { useCurrency } from '../composables/useCurrency'
import { getTourRoute } from '../data/tourRoutes'
import ImageGallery from '../components/common/ImageGallery.vue'
import VideoCard from '../components/common/VideoCard.vue'
import PricingTable from '../components/tours/PricingTable.vue'
import TourCard from '../components/tours/TourCard.vue'
// Gene - Dec, 24, 2026: import siteConfig and SEO schema builder for tour detail pages
// Gene - Dec, 30, 2026: import buildTourFaqs, tourRelatedGuides, and conversion analytics helper
import { siteConfig } from '../data/siteConfig'
import { tourRelatedGuides } from '../data/blogPreviews'
import { applySeo, buildTourFaqs, buildTourSchema } from '../composables/useSeo'
import { trackEvent } from '../composables/useAnalytics'
// Gene - Dec, 31, 2026: resolve primary island SEO hub for tour detail breadcrumbs
import { getSeoHubBySlug } from '../data/seoHubs'

const route = useRoute()
const { getTourBySlug, getRelatedTours } = useTours()
const { openBookingModal } = useBookingModal()
const { isFavorite, toggleFavorite } = useFavorites()
const { addTourToPlan, isTourInPlan } = useTripPlanner()
const { isComparing, toggleCompare } = useCompare()
const { formatMoney } = useCurrency()

const PACKING_STORAGE_KEY = 'genexistravel_packing_v1'
const packingTips = [
  { id: 'swimwear', title: 'Swimwear & Rashguard', desc: 'Wear beneath your clothes before morning pickup.', icon: Sun, badgeClass: 'bg-ocean-100 text-ocean-700' },
  { id: 'aqua-shoes', title: 'Aqua Shoes / Booties', desc: 'Recommended for river trekking and pebbled beaches.', icon: Footprints, badgeClass: 'bg-emerald-100 text-emerald-700' },
  { id: 'camera', title: 'Action Camera / Waterproof Case', desc: 'Our guides are happy to take photos and videos for you!', icon: Camera, badgeClass: 'bg-purple-100 text-purple-700' },
  { id: 'sunscreen', title: 'Reef-Safe Sunscreen', desc: 'Strictly no chemical sunscreen before whale sharks.', icon: ShieldAlert, badgeClass: 'bg-amber-100 text-amber-700' },
  { id: 'dry-bag', title: 'Dry Bag & Towel', desc: 'Keeps clothes, wallets, and gadgets dry during boat rides.', icon: Briefcase, badgeClass: 'bg-sky-100 text-sky-700' },
  { id: 'cash', title: 'Pocket Cash (PHP)', desc: 'Small shops and coconut stalls in rural areas only take cash.', icon: Coins, badgeClass: 'bg-rose-100 text-rose-700' }
]

const packedByTour = ref<Record<string, string[]>>({})
if (typeof window !== 'undefined') {
  try {
    const raw = window.localStorage.getItem(PACKING_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object') packedByTour.value = parsed
    }
  } catch {
    // Ignore private mode storage errors
  }
}

function savePackingState() {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(PACKING_STORAGE_KEY, JSON.stringify(packedByTour.value))
  } catch {
    // Ignore storage quota errors
  }
}

const currentPackedIds = computed(() => (tour.value ? packedByTour.value[tour.value.id] || [] : []))
const packedCount = computed(() => currentPackedIds.value.length)

function isPacked(tipId: string): boolean {
  return currentPackedIds.value.includes(tipId)
}

function togglePackedItem(tipId: string) {
  if (!tour.value) return
  const list = currentPackedIds.value
  const next = list.includes(tipId) ? list.filter(i => i !== tipId) : [...list, tipId]
  packedByTour.value = { ...packedByTour.value, [tour.value.id]: next }
  savePackingState()
}

function clearPackedItems() {
  if (!tour.value) return
  packedByTour.value = { ...packedByTour.value, [tour.value.id]: [] }
  savePackingState()
}

const isInTripPlan = computed(() => (tour.value ? isTourInPlan(tour.value.id) : false))
const isComparingTour = computed(() => (tour.value ? isComparing(tour.value.id) : false))
const hasMapRoute = computed(() => Boolean(tour.value && getTourRoute(tour.value.slug)))
// Gene - Dec, 31, 2026: map tour category to its parent SEO pillar hub
const primaryIslandHub = computed(() => {
  if (!tour.value) return undefined
  const map: Record<string, string> = {
    cebu: 'cebu-tours',
    'island-hopping': 'cebu-tours',
    bohol: 'bohol-tours',
    siquijor: 'siquijor-tours',
    negros: 'dumaguete-tours',
    combo: 'cebu-tours'
  }
  return getSeoHubBySlug(map[tour.value.category] || 'cebu-tours')
})

function addCurrentTourToPlanner() {
  if (tour.value) addTourToPlan(tour.value)
}

function printItinerary() {
  if (typeof window !== 'undefined' && typeof window.print === 'function') {
    window.print()
  }
}

const shareCopied = ref(false)
let shareTimer: ReturnType<typeof setTimeout> | null = null

const slug = computed(() => {
  const param = route.params.slug
  return Array.isArray(param) ? param[0] : param || ''
})

const tour = computed(() => {
  return getTourBySlug(slug.value)
})

const isSaved = computed(() => (tour.value ? isFavorite(tour.value.id) : false))

async function shareTourLink() {
  if (!tour.value || typeof window === 'undefined') return
  const url = window.location.href
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      await navigator.share({ title: tour.value.title, text: tour.value.tagline, url })
      return
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url)
    }
    shareCopied.value = true
    if (shareTimer) clearTimeout(shareTimer)
    shareTimer = setTimeout(() => {
      shareCopied.value = false
      shareTimer = null
    }, 2500)
  } catch {
    // Ignore user-cancelled share dialog
  }
}

const isQuoteOnly = computed(() => Boolean(tour.value?.quoteOnly) || (tour.value?.priceFrom ?? 0) <= 0)
// Gene - Dec, 25, 2026: expose starting rate pax label for mobile top price bar
const startingRateInfo = computed(() =>
  tour.value
    ? getStartingRateInfo(tour.value)
    : { isQuoteOnly: true, priceFrom: 0, paxLabel: '', maxPax: 0, variantCount: 0 }
)

watch(
  tour,
  (activeTour) => {
    // Gene - Dec, 24, 2026: emit noindex for unknown tour slugs to avoid soft 404s
    if (!activeTour) {
      applySeo({
        // Gene - Dec, 24, 2026: rebrand missing tour title to Genexis Travel
        // title: 'Tour Package Not Found | Cebu Bohol Adventure',
        title: 'Tour Package Not Found | Genexis Travel',
        description:
          'The requested tour package could not be found. Browse our private tours in Cebu, Bohol, Negros, and Siquijor.',
        canonicalPath: route.path,
        robots: 'noindex, follow'
      })
      return
    }
    // Gene - Dec, 24, 2026: avoid printing PHP 0/pax in SEO description for quote-only tours
    const rateSummary =
      activeTour.quoteOnly || activeTour.priceFrom <= 0
        ? 'Custom private rate based on group size and pickup island.'
        : `Starting from PHP ${activeTour.priceFrom.toLocaleString()}/pax.`
    applySeo({
      title: `${activeTour.title} | ${siteConfig.brandName}`,
      description: `${activeTour.tagline} ${rateSummary}`,
      canonicalPath: `/tours/${activeTour.slug}`,
      image: activeTour.images.hero,
      imageAlt: activeTour.title,
      schema: buildTourSchema(activeTour)
    })
  },
  { immediate: true }
)

const relatedTours = computed(() => {
  if (!tour.value) return []
  return getRelatedTours(tour.value.category, tour.value.id, 3)
})

const tourFaqs = computed(() => (tour.value ? buildTourFaqs(tour.value) : []))
const matchingGuides = computed(() =>
  tour.value ? tourRelatedGuides.filter(g => g.relatedTourSlug === tour.value!.slug) : []
)

// Gene - Dec, 24, 2026: add negros, siquijor, and multi-day combo labels/badges
/*
const formattedCategory = computed(() => {
  if (!tour.value) return ''
  switch (tour.value.category) {
    case 'cebu':
      return 'Cebu Adventure'
    case 'bohol':
      return 'Bohol Adventure'
    case 'combo':
      return 'Cebu & Bohol Combo'
    case 'island-hopping':
      return 'Island Hopping'
    default:
      return tour.value.category
  }
})

const categoryBadgeClasses = computed(() => {
  if (!tour.value) return 'bg-slate-100 text-slate-800'
  switch (tour.value.category) {
    case 'cebu':
      return 'bg-ocean-100 text-ocean-800 border border-ocean-200'
    case 'bohol':
      return 'bg-emerald-100 text-emerald-800 border border-emerald-200'
    case 'combo':
      return 'bg-purple-100 text-purple-800 border border-purple-200'
    case 'island-hopping':
      return 'bg-cyan-100 text-cyan-800 border border-cyan-200'
    default:
      return 'bg-slate-100 text-slate-800'
  }
})
*/
const formattedCategory = computed(() => {
  if (!tour.value) return ''
  switch (tour.value.category) {
    case 'cebu':
      return 'Cebu Adventure'
    case 'bohol':
      return 'Bohol Adventure'
    case 'negros':
      return 'Negros Adventure'
    case 'siquijor':
      return 'Siquijor Adventure'
    case 'combo':
      return 'Multi-Day Combo'
    case 'island-hopping':
      return 'Island Hopping'
    default:
      return tour.value.category
  }
})

const categoryBadgeClasses = computed(() => {
  if (!tour.value) return 'bg-slate-100 text-slate-800'
  switch (tour.value.category) {
    case 'cebu':
      return 'bg-ocean-100 text-ocean-800 border border-ocean-200'
    case 'bohol':
      return 'bg-emerald-100 text-emerald-800 border border-emerald-200'
    case 'negros':
      return 'bg-amber-100 text-amber-800 border border-amber-200'
    case 'siquijor':
      return 'bg-teal-100 text-teal-800 border border-teal-200'
    case 'combo':
      return 'bg-purple-100 text-purple-800 border border-purple-200'
    case 'island-hopping':
      return 'bg-cyan-100 text-cyan-800 border border-cyan-200'
    default:
      return 'bg-slate-100 text-slate-800'
  }
})

/*
const whatsappInquiryUrl = computed(() => {
  const title = tour.value ? tour.value.title : 'Tour Package'
  const message = `Hello Cebu Bohol Adventures! I would like to inquire about the "${title}" package.`
  return `https://wa.me/639171234567?text=${encodeURIComponent(message)}`
})
*/
// Gene - Dec, 24, 2026: replace WhatsApp tour link with prefilled mailto inquiry link
/*
const whatsappInquiryUrl = computed(() => {
  const title = tour.value ? tour.value.title : 'Tour Package'
  const code = tour.value?.code ? `${tour.value.code} - ` : ''
  return siteConfig.buildWhatsAppUrl(
    `Hello Cebu Bohol Adventure! I would like to inquire about the "${code}${title}" package.`
  )
})
*/
// Gene - Dec, 30, 2026: restore env-driven WhatsApp tour inquiry link with Genexis Travel greeting and GTP code
const whatsappInquiryUrl = computed(() => {
  if (!siteConfig.whatsappNumber) return ''
  const title = tour.value ? tour.value.title : 'Tour Package'
  const code = tour.value?.code ? `${tour.value.code} - ` : ''
  return siteConfig.buildWhatsAppUrl(
    `Hello Genexis Travel! I would like to inquire about the "${code}${title}" package.`
  )
})

const emailInquiryUrl = computed(() => {
  const title = tour.value ? tour.value.title : 'Tour Package'
  const code = tour.value?.code ? `${tour.value.code} - ` : ''
  return siteConfig.buildMailtoUrl(
    `Tour Inquiry: ${code}${title}`,
    `Hello Genexis Travel! I would like to inquire about the "${code}${title}" package.`
  )
})
</script>
