<!-- Gene - Dec, 24, 2026: restore all WP page 1333 spots (Cebu, Bohol, Negros, Siquijor) plus Ninja Form 16 fields and web submit confirmation -->
<!--
Previous CustomizeItineraryView.vue replaced to add full Negros/Siquijor/Bohol spot lists, foreign guest count, other contact info, and web confirmation state.
-->
<template>
  <!-- Gene - Dec, 25, 2026: add tropical wash header band matching other subpages -->
  <div>
  <section class="tropical-page-band border-b border-ocean-100/70">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 sm:pb-10 text-center">
      <div class="max-w-3xl mx-auto">
        <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ocean-700 bg-white/90 px-4 py-1.5 rounded-full border border-ocean-200/70 shadow-sm">
          Tailor-Made Island Adventures
        </span>
        <h1 class="font-display text-3xl sm:text-5xl font-bold text-ocean-950 mt-4 tracking-tight">
          Design Your Own Tour Itinerary
        </h1>
        <p class="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          List the places you want to visit, your budget, how many guests are joining, and any travel concerns. We'll build a private itinerary fit for your group.
        </p>
      </div>
    </div>
  </section>

  <div class="py-10 sm:py-14 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <!-- Main Form & Info Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <!-- Left: Interactive Form -->
      <div class="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-8">
        <!-- Submitted Confirmation View -->
        <div v-if="isSubmitted" class="py-10 text-center space-y-5">
          <div class="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <CheckCircle class="w-10 h-10" />
          </div>
          <div class="space-y-2">
            <!-- Gene - Dec, 24, 2026: confirm real FormSubmit delivery and keep fallback links -->
            <!--
            <h2 class="text-2xl font-black text-slate-900">Custom Request Ready!</h2>
            <p class="text-sm text-slate-600 max-w-md mx-auto">
              Reference <span class="font-mono font-bold text-slate-900">{{ refId }}</span> prepared for <strong>{{ leadName || 'your group' }}</strong> ({{ paxCount }} pax, {{ selectedSpots.length }} spots). {{ siteConfig.referralLine }}. Send it now via email, WhatsApp, or Messenger.
            </p>
            -->
            <h2 class="text-2xl font-black text-slate-900">Custom Request Sent!</h2>
            <!-- Gene - Dec, 24, 2026: drop modifiable referral line on confirmation card -->
            <!--
            <p class="text-sm text-slate-600 max-w-md mx-auto">
              Reference <span class="font-mono font-bold text-slate-900">{{ refId }}</span> was emailed to <strong>{{ siteConfig.inquiryEmailDisplay }}</strong> for <strong>{{ leadName || 'your group' }}</strong> ({{ paxCount }} pax, {{ selectedSpots.length }} spots). {{ siteConfig.referralLine }}.
            </p>
            -->
            <p class="text-sm text-slate-600 max-w-md mx-auto">
              Reference <span class="font-mono font-bold text-slate-900">{{ refId }}</span> was emailed to <strong>{{ siteConfig.inquiryEmailDisplay }}</strong> for <strong>{{ leadName || 'your group' }}</strong> ({{ paxCount }} pax, {{ selectedSpots.length }} spots).
            </p>
          </div>
          <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
            <!-- Gene - Dec, 30, 2026: restore env-driven WhatsApp follow-up and optional Messenger on confirmation -->
            <a
              v-if="whatsappCustomUrl"
              :href="whatsappCustomUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm inline-flex items-center gap-2"
            >
              <MessageCircle class="w-4 h-4" />
              <span>Follow Up on WhatsApp</span>
            </a>
            <a
              v-if="siteConfig.primaryPhone"
              :href="`tel:+${siteConfig.primaryDigits}`"
              class="px-5 py-3 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-sm inline-flex items-center gap-2"
            >
              <Phone class="w-4 h-4" />
              <span>Call Hotline</span>
            </a>
            <a
              :href="gmailCustomUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="px-5 py-3 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-sm inline-flex items-center gap-2"
            >
              <Mail class="w-4 h-4" />
              <span>Open Gmail Web</span>
            </a>
            <a
              :href="emailCustomUrl"
              class="px-5 py-3 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-sm inline-flex items-center gap-2"
            >
              <Mail class="w-4 h-4" />
              <span>Open Email App</span>
            </a>
            <a
              v-if="siteConfig.messengerUrl"
              :href="siteConfig.messengerUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="px-5 py-3 rounded-xl bg-[#0084FF] hover:bg-[#0073e6] text-white font-bold text-sm inline-flex items-center gap-2"
            >
              <Send class="w-4 h-4" />
              <span>FB Messenger</span>
            </a>
            <button
              type="button"
              class="px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-50"
              @click="isSubmitted = false"
            >
              Edit Request
            </button>
          </div>
        </div>

        <template v-else>
          <!-- Gene - Dec, 25, 2026: shared plan loaded banner + interactive Day-by-Day Trip Studio board -->
          <div
            v-if="loadedFromSharedLink"
            class="rounded-2xl bg-jungle-50 border border-jungle-200 px-4 py-3 text-xs text-jungle-900 flex items-center justify-between gap-2 no-print"
          >
            <span><strong>Shared trip plan loaded!</strong> Adjust days, spots, or guest count below and send for an official quote.</span>
            <button type="button" class="text-jungle-700 font-bold hover:underline shrink-0" @click="loadedFromSharedLink = false">
              Dismiss
            </button>
          </div>

          <DayPlanBoard />

          <!-- Step 1B: Quick-Pick Individual Spots -->
          <div class="pt-6 border-t border-slate-100 no-print">
            <h2 class="text-base font-bold text-slate-900 flex items-center gap-2 mb-1.5">
              <span>Quick-Pick Individual Spots (Adds to Day {{ activeSpotTargetDay + 1 }})</span>
            </h2>
            <p class="text-xs text-slate-500 mb-4">Tap any attraction across Cebu, Bohol, Negros, or Siquijor to add or remove it from your plan.</p>

            <div class="space-y-5">
              <div v-for="group in spotGroups" :key="group.label">
                <p class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">{{ group.label }}</p>
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="spot in group.spots"
                    :key="spot"
                    type="button"
                    class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-150 flex items-center gap-1.5"
                    :class="isSpotLabelSelected(spot)
                      ? 'bg-ocean-600 text-white border-ocean-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'"
                    @click="toggleSpot(spot, group.island)"
                  >
                    <Check v-if="isSpotLabelSelected(spot)" class="w-3.5 h-3.5 text-white" />
                    <Plus v-else class="w-3.5 h-3.5 text-slate-400" />
                    <span>{{ spot }}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Step 2: Dates, Duration, Group Size & Foreign Guests -->
          <div class="pt-6 border-t border-slate-100">
            <h2 class="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
              <span class="w-7 h-7 rounded-lg bg-ocean-500 text-white flex items-center justify-center text-xs font-black">2</span>
              Trip Duration &amp; Group Details
            </h2>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label for="travel-date" class="block text-xs font-bold text-slate-700 mb-1">Target Start Date</label>
                <input
                  id="travel-date"
                  v-model="travelDate"
                  type="date"
                  :min="minDate"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500 bg-white"
                />
              </div>

              <div>
                <label for="trip-duration" class="block text-xs font-bold text-slate-700 mb-1">No. of Days to Tour</label>
                <select
                  id="trip-duration"
                  v-model="durationDays"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500 bg-white"
                >
                  <option value="1">1 Day Day-Tour</option>
                  <option value="2">2 Days / 1 Night</option>
                  <option value="3">3 Days / 2 Nights</option>
                  <option value="4">4 Days / 3 Nights</option>
                  <option value="5">5+ Days Multi-Island</option>
                </select>
              </div>

              <div>
                <label for="pax-count" class="block text-xs font-bold text-slate-700 mb-1">No. of Persons (Pax)</label>
                <input
                  id="pax-count"
                  v-model.number="paxCount"
                  type="number"
                  min="1"
                  max="50"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500 bg-white"
                />
              </div>

              <div>
                <label for="foreign-guests" class="block text-xs font-bold text-slate-700 mb-1">Foreign Guests (if any)</label>
                <input
                  id="foreign-guests"
                  v-model.number="foreignGuests"
                  type="number"
                  min="0"
                  max="50"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500 bg-white"
                />
              </div>
            </div>
            <!-- Gene - Dec, 25, 2026: clarify local and foreign Oslob municipal fee accurately -->
            <p class="text-[11px] text-slate-500 mt-2">
              Letting us know foreign guest count helps compute municipal add-on fees accurately (such as Oslob whale shark fees: PHP 500 local / PHP 1,000 foreign guest).
            </p>
          </div>

          <!-- Step 3: Vehicle Preference -->
          <div class="pt-6 border-t border-slate-100">
            <div class="flex items-center justify-between gap-2 mb-3">
              <h2 class="text-lg font-bold text-slate-900 flex items-center gap-2">
                <span class="w-7 h-7 rounded-lg bg-ocean-500 text-white flex items-center justify-center text-xs font-black">3</span>
                Vehicle Preference
              </h2>
              <span class="text-[11px] font-bold text-jungle-800 bg-jungle-50 border border-jungle-200 px-2.5 py-1 rounded-full">
                Suggested: {{ recommendedVehicle.label }}
              </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <label
                v-for="v in vehicleOptions"
                :key="v.value"
                class="p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between"
                :class="vehicleType === v.value ? 'border-ocean-600 bg-ocean-50/50 ring-1 ring-ocean-600' : 'border-slate-200 bg-white hover:bg-slate-50'"
              >
                <div class="flex items-center justify-between mb-2">
                  <span class="text-xs font-bold text-slate-900">{{ v.label }}</span>
                  <input v-model="vehicleType" type="radio" :value="v.value" class="text-ocean-600 focus:ring-ocean-500" />
                </div>
                <p class="text-[11px] text-slate-500">{{ v.desc }}</p>
              </label>
            </div>
          </div>

          <!-- Step 4: Details & Other Contact Info -->
          <div class="pt-6 border-t border-slate-100">
            <h2 class="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
              <span class="w-7 h-7 rounded-lg bg-ocean-500 text-white flex items-center justify-center text-xs font-black">4</span>
              Special Concerns, Budget &amp; Contact Details
            </h2>

            <div class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="lead-name" class="block text-xs font-bold text-slate-700 mb-1">Lead Traveler Name *</label>
                  <input
                    id="lead-name"
                    v-model="leadName"
                    type="text"
                    placeholder="Juan Dela Cruz"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500"
                  />
                </div>
                <div>
                  <!-- Gene - Dec, 24, 2026: hide WhatsApp mention from phone field label -->
                  <!--
                  <label for="contact-phone" class="block text-xs font-bold text-slate-700 mb-1">WhatsApp / Phone Number *</label>
                  -->
                  <label for="contact-phone" class="block text-xs font-bold text-slate-700 mb-1">Phone / Mobile Number *</label>
                  <input
                    id="contact-phone"
                    v-model="contactPhone"
                    type="tel"
                    :placeholder="siteConfig.primaryPhone || '+63 9XX XXX XXXX'"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="contact-email" class="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    id="contact-email"
                    v-model="contactEmail"
                    type="email"
                    placeholder="name@example.com"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500"
                  />
                </div>
                <div>
                  <!-- Gene - Dec, 24, 2026: replace FB/Messenger/chat labels with neutral alternate contact label -->
                  <!--
                  <label for="other-contact" class="block text-xs font-bold text-slate-700 mb-1">
                    Other Contact (FB, WeChat, Viber, Skype, etc.)
                  </label>
                  <input
                    id="other-contact"
                    v-model="otherContact"
                    type="text"
                    placeholder="e.g. FB Messenger / WeChat ID"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500"
                  />
                  -->
                  <label for="other-contact" class="block text-xs font-bold text-slate-700 mb-1">
                    Secondary Phone or Alternate Contact (Optional)
                  </label>
                  <input
                    id="other-contact"
                    v-model="otherContact"
                    type="text"
                    placeholder="e.g. Second phone number or hotel contact"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500"
                  />
                </div>
              </div>

              <div>
                <label for="special-notes" class="block text-xs font-bold text-slate-700 mb-1">
                  Notes, Estimated Budget &amp; Travel Concerns
                </label>
                <textarea
                  id="special-notes"
                  v-model="specialNotes"
                  rows="3"
                  placeholder="Share pickup location, flight times, senior or kid pacing needs, or target budget per head..."
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500"
                ></textarea>
              </div>
            </div>
          </div>

          <!-- Validation / Email Send Error Alert -->
          <div
            v-if="validationError || sendError"
            role="alert"
            class="bg-rose-50 border border-rose-200 rounded-2xl p-4 space-y-2.5 text-xs text-rose-900"
          >
            <div class="flex items-start gap-2">
              <AlertCircle class="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{{ validationError || sendError }}</span>
            </div>
            <div v-if="sendError" class="flex flex-wrap gap-2">
              <a
                :href="gmailCustomUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="px-3 py-1.5 rounded-lg bg-ocean-600 hover:bg-ocean-700 text-white font-bold"
              >
                Open in Gmail Web
              </a>
              <a
                :href="emailCustomUrl"
                class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold"
              >
                Open Email App
              </a>
              <!-- Gene - Dec, 30, 2026: restore env-driven WhatsApp fallback in error alert -->
              <a
                v-if="whatsappCustomUrl"
                :href="whatsappCustomUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
              >
                Send via WhatsApp
              </a>
              <a
                v-else-if="siteConfig.primaryPhone"
                :href="`tel:+${siteConfig.primaryDigits}`"
                class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
              >
                Call Hotline
              </a>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="pt-6 border-t border-slate-100 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            <!-- Gene - Dec, 30, 2026: restore env-driven WhatsApp plan button next to Email Request -->
            <a
              v-if="whatsappCustomUrl"
              :href="whatsappCustomUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="flex-1 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white py-3.5 px-5 rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              @click="trackEvent('whatsapp_click', { placement: 'custom_itinerary', guests: paxCount })"
            >
              <MessageCircle class="w-5 h-5" />
              <span>Send via WhatsApp</span>
            </a>
            <a
              v-else-if="siteConfig.primaryPhone"
              :href="`tel:+${siteConfig.primaryDigits}`"
              class="flex-1 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white py-3.5 px-5 rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Phone class="w-5 h-5" />
              <span>Call Hotline</span>
            </a>

            <!-- Gene - Dec, 24, 2026: send custom itinerary directly via FormSubmit instead of mailto/stub buttons -->
            <!--
            <a
              :href="emailCustomUrl"
              class="flex-1 bg-ocean-600 hover:bg-ocean-700 active:scale-95 text-white py-3.5 px-5 rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Mail class="w-5 h-5" />
              <span>Email Custom Request</span>
            </a>

            <button
              type="button"
              class="flex-1 bg-slate-900 hover:bg-slate-800 active:scale-95 text-white py-3.5 px-5 rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              @click="handleWebSubmit"
            >
              <CheckCircle class="w-5 h-5" />
              <span>Prepare Web Request</span>
            </button>
            -->
            <button
              type="button"
              :disabled="isSending"
              class="flex-1 bg-ocean-600 hover:bg-ocean-700 disabled:opacity-60 disabled:cursor-wait active:scale-95 text-white py-3.5 px-5 rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              @click="handleEmailSubmit"
            >
              <Loader2 v-if="isSending" class="w-5 h-5 animate-spin" />
              <Mail v-else class="w-5 h-5" />
              <span>{{ isSending ? 'Sending...' : 'Send Email Request' }}</span>
            </button>

            <!-- Gene - Dec, 24, 2026: remove partner FB Messenger button from form bar -->
            <!--
            <a
              :href="siteConfig.social.messenger"
              target="_blank"
              rel="noopener noreferrer"
              class="px-5 py-3.5 rounded-2xl bg-[#0084FF] hover:bg-[#0073e6] text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
            >
              <Send class="w-4 h-4" />
              <span>Messenger</span>
            </a>
            -->

            <button
              type="button"
              class="px-5 py-3.5 rounded-2xl border border-slate-300 hover:bg-slate-50 font-bold text-sm text-slate-700 transition-colors"
              @click="resetForm"
            >
              Reset
            </button>
          </div>
          <!-- Gene - Dec, 24, 2026: keep deposit note only; drop modifiable referral line -->
          <!--
          <p class="text-xs text-slate-500 text-center">
            {{ siteConfig.referralLine }} · {{ siteConfig.depositNotice }}
          </p>
          -->
          <p class="text-xs text-slate-500 text-center">
            {{ siteConfig.depositNotice }}
          </p>
        </template>
      </div>

      <!-- Right: Live Trip Studio Summary & Budget Sidebar -->
      <div class="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
        <div class="bg-gradient-to-br from-ocean-950 via-ocean-900 to-jungle-900 text-white rounded-3xl p-6 shadow-lg border border-ocean-800/50 space-y-4">
          <div class="flex items-center gap-2 text-ocean-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles class="w-4 h-4 text-amber-400" />
            <span>Trip Studio Summary</span>
          </div>

          <h3 class="text-xl font-extrabold text-white">
            {{ paxCount }} Pax - {{ days.length }} {{ days.length === 1 ? 'Day' : 'Days' }} Private Trip
          </h3>

          <!-- Live Reference Budget Box -->
          <div class="rounded-2xl bg-white/10 border border-white/15 p-3.5 space-y-1.5">
            <span class="text-[10px] font-bold uppercase tracking-wider text-ocean-200 block">
              Reference Estimate ({{ activeCurrency }})
            </span>
            <template v-if="budgetSummary.pricedTourCount > 0">
              <div class="flex items-baseline justify-between gap-2">
                <span class="text-2xl font-black text-white tabular-nums">
                  {{ formatMoney(budgetSummary.knownPhpTotal + budgetSummary.estimatedForeignOslobSurcharge) }}
                </span>
                <span class="text-[11px] text-ocean-200 tabular-nums">
                  ~{{ formatMoney(Math.round((budgetSummary.knownPhpTotal + budgetSummary.estimatedForeignOslobSurcharge) / Math.max(1, paxCount))) }}/pax
                </span>
              </div>
              <p v-if="isForeignCurrency" class="text-[10px] text-amber-200 tabular-nums">
                PHP ref: {{ formatPhpOnly(budgetSummary.knownPhpTotal + budgetSummary.estimatedForeignOslobSurcharge) }} (confirmed in PHP)
              </p>
              <p v-if="budgetSummary.hasUnpricedItems" class="text-[11px] text-amber-200/95 leading-snug">
                + Custom quote needed for {{ budgetSummary.quoteOnlyCount + budgetSummary.aboveMaxTierCount + budgetSummary.spotOnlyCount }} unpriced stop(s) or oversized tiers.
              </p>
            </template>
            <template v-else>
              <p class="text-lg font-black text-white">Custom Private Quote</p>
              <p class="text-[11px] text-ocean-100/85 leading-snug">
                Add active tour packages above for instant reference pricing, or send your custom spots for a tailored quote.
              </p>
            </template>
            <p v-if="budgetSummary.estimatedForeignOslobSurcharge > 0" class="text-[11px] text-emerald-200 pt-1 border-t border-white/10">
              Includes est. +{{ formatMoney(budgetSummary.estimatedForeignOslobSurcharge) }} Oslob foreign guest fee differential ({{ foreignGuests }} foreign pax).
            </p>
          </div>

          <div class="text-xs text-slate-300 space-y-2 pt-2 border-t border-white/10">
            <div class="flex justify-between">
              <span class="text-slate-400">Preferred Vehicle:</span>
              <span class="font-bold text-white">{{ vehicleType }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-400">Foreign Guests:</span>
              <span class="font-bold text-white">{{ foreignGuests }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-400">Start Date:</span>
              <span class="font-bold text-white">{{ travelDate || 'Flexible' }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-400">Planned Items:</span>
              <span class="font-bold text-ocean-300">{{ totalPlannedItems }} across {{ days.length }}d</span>
            </div>
            <div v-if="detectedCrossings.length > 0" class="flex justify-between">
              <span class="text-slate-400">Sea Crossings:</span>
              <span class="font-bold text-amber-300">{{ detectedCrossings.length }} detected</span>
            </div>
          </div>

          <div v-if="selectedSpots.length > 0" class="pt-3 border-t border-white/10">
            <p class="text-[11px] font-bold text-slate-400 mb-1.5">Items in plan:</p>
            <div class="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto">
              <span
                v-for="spot in selectedSpots"
                :key="spot"
                class="px-2 py-0.5 rounded-md bg-white/10 text-slate-200 text-[11px]"
              >
                {{ spot }}
              </span>
            </div>
          </div>
        </div>

        <div class="bg-ocean-50 rounded-3xl p-6 border border-ocean-100 space-y-4">
          <h4 class="text-sm font-bold text-ocean-900 flex items-center gap-2">
            <ShieldCheck class="w-5 h-5 text-ocean-600" />
            <span>Need Help Deciding?</span>
          </h4>
          <p class="text-xs text-slate-600 leading-relaxed">
            Our tour specialist is ready to suggest a realistic schedule based on ferry times, driving distances, and your budget.
          </p>
          <div class="space-y-2 text-xs">
            <!-- Gene - Dec, 30, 2026: add WhatsApp link in Trip Studio sidebar when configured -->
            <a
              v-if="whatsappCustomUrl"
              :href="whatsappCustomUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-2 font-bold text-emerald-700 hover:text-emerald-900"
              @click="handleTripStudioWhatsAppClick"
            >
              <MessageCircle class="w-4 h-4" />
              <span>WhatsApp: {{ siteConfig.whatsappDisplay }}</span>
            </a>
            <!-- Gene - Dec, 24, 2026: make both sidebar phone numbers clickable and guard when env vars are unset -->
            <a v-if="siteConfig.primaryPhone" :href="`tel:+${siteConfig.primaryDigits}`" class="flex items-center gap-2 font-bold text-ocean-700 hover:text-ocean-900">
              <Phone class="w-4 h-4" />
              <span>{{ siteConfig.primaryPhone }}</span>
            </a>
            <a v-if="siteConfig.secondaryPhone" :href="`tel:+${siteConfig.secondaryDigits}`" class="block text-[11px] font-semibold text-ocean-700 hover:text-ocean-900 hover:underline pl-6">
              Also: {{ siteConfig.secondaryPhone }}
            </a>
            <!-- Gene - Dec, 24, 2026: hide sidebar email link if env email is unset -->
            <a v-if="siteConfig.email" :href="siteConfig.buildMailtoUrl('Custom Itinerary Inquiry')" class="block text-ocean-700 font-semibold hover:underline pl-6 break-all">
              {{ siteConfig.inquiryEmailTo }}
            </a>
            <p
              v-for="ccEmail in siteConfig.inquiryEmailCcList"
              :key="ccEmail"
              class="text-[11px] text-slate-500 pl-6 break-all"
            >
              CC: {{ ccEmail }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
  </div>
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: wire full WP spot catalog, foreign guest field, and siteConfig links
// Gene - Dec, 24, 2026: block past dates and allow ?spot= preselection from map/tour links
// Gene - Dec, 25, 2026: connect CustomizeItineraryView with unified useTripPlanner, DayPlanBoard, ?plan= sharing, and currency estimates
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  Check,
  Plus,
  // Gene - Dec, 30, 2026: restore MessageCircle and Send for env-driven WhatsApp and Messenger actions
  MessageCircle,
  Sparkles,
  ShieldCheck,
  CheckCircle,
  Phone,
  Mail,
  Send,
  Loader2,
  AlertCircle
} from 'lucide-vue-next'
import DayPlanBoard from '../components/planner/DayPlanBoard.vue'
import { siteConfig } from '../data/siteConfig'
import type { IslandKey } from '../data/mapSpots'
import { useTripPlanner } from '../composables/useTripPlanner'
import { useCurrency } from '../composables/useCurrency'
// Gene - Dec, 24, 2026: send custom itinerary requests through FormSubmit AJAX
import { sendInquiryEmail } from '../composables/useInquiryEmail'
// Gene - Dec, 30, 2026: track Trip Studio custom itinerary conversions
import { trackEvent } from '../composables/useAnalytics'
// Gene - Dec, 31, 2026: record Trip Studio custom itinerary requests and WhatsApp clicks in Supabase
import { captureLeadToApi, captureWhatsAppLead } from '../composables/useLeadCapture'

const spotGroups: { label: string; island: IslandKey; spots: string[] }[] = [
  {
    label: 'Cebu',
    island: 'cebu',
    spots: [
      'Oslob Whale Watching',
      'Kawasan Falls',
      'Tumalog Falls',
      'Sumilon Island',
      'Cebu City Tour',
      'Simala Church',
      'Moalboal Sardine Run & Pescador Island',
      'Mactan Island Hopping',
      'Sirao Flower Garden'
      // Gene - Dec, 25, 2026: hide Bantayan spot while no active Bantayan package is offered
      // 'Bantayan Island'
    ]
  },
  {
    label: 'Bohol',
    island: 'bohol',
    spots: [
      'Chocolate Hills',
      'Tarsier Sanctuary',
      'Bilar Man-made Forest',
      'Loboc River Cruise',
      'Blood Compact Shrine',
      'Baclayon Church',
      'The Butterfly Garden',
      'Hanging Bridge',
      'Panglao Island'
    ]
  },
  {
    label: 'Negros (Dumaguete & Sipalay)',
    island: 'negros',
    spots: [
      'Dumaguete City',
      'Silliman University',
      'Apo Island',
      'Pulang Bato Twin Falls',
      'Casaroro Falls',
      'Forest Camp',
      'Tierra Alta',
      'Twin Lake Balinsasayaw',
      'Sipalay Sugar Beach',
      'Sipalay Perth Paradise',
      'Tinagong Dagat (Sipalay)'
    ]
  },
  {
    label: 'Siquijor',
    island: 'siquijor',
    spots: [
      'Salagdoong Beach',
      'Cambugahay Falls',
      'Triad',
      'Century Old Balete Tree & Fish Doctor',
      'Lazi Convent',
      'St. Isidore De Labrador Church',
      'Capilay Spring Park'
    ]
  }
]

const vehicleOptions = [
  { value: 'Sedan', label: 'Sedan Car', desc: '1 - 3 pax (Vios / Accent)' },
  { value: 'SUV/AUV', label: 'SUV / AUV', desc: '4 - 6 pax (Innova / Fortuner)' },
  { value: 'Van', label: 'Toyota Hi-Ace', desc: '7 - 12 pax (Commuter / Grandia)' },
  { value: 'Coaster', label: 'Mini-Bus / Coaster', desc: '13 - 25 pax (large groups)' }
]

const route = useRoute()
const {
  days,
  guests: plannerGuests,
  foreignGuests: plannerForeignGuests,
  startDate: plannerStartDate,
  vehicleType: plannerVehicleType,
  allItems,
  totalPlannedItems,
  detectedCrossings,
  recommendedVehicle,
  budgetSummary,
  setDayCount,
  addCustomSpotToPlan,
  removeItemByTitle,
  setGuests,
  setForeignGuests,
  setStartDate,
  setVehicleType,
  resetPlan,
  hydratePlanFromQuery,
  buildDayByDayText,
  buildShareUrl
} = useTripPlanner()
const { activeCurrency, isForeignCurrency, formatMoney, formatPhpOnly } = useCurrency()

const loadedFromSharedLink = ref(false)
const activeSpotTargetDay = computed(() => Math.max(0, days.value.length - 1))
const selectedSpots = computed(() => allItems.value.map(i => i.title))

const allKnownSpots = spotGroups.flatMap(g => g.spots.map(s => ({ name: s, island: g.island })))
const minDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const y = tomorrow.getFullYear()
  const m = String(tomorrow.getMonth() + 1).padStart(2, '0')
  const d = String(tomorrow.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
})

const travelDate = computed({
  get: () => plannerStartDate.value,
  set: (v: string) => setStartDate(v)
})
const durationDays = computed({
  get: () => String(Math.min(5, days.value.length)),
  set: (v: string) => setDayCount(Number(v) || 1)
})
const paxCount = computed({
  get: () => plannerGuests.value,
  set: (v: number) => setGuests(v)
})
const foreignGuests = computed({
  get: () => plannerForeignGuests.value,
  set: (v: number) => setForeignGuests(v)
})
const vehicleType = computed({
  get: () => plannerVehicleType.value,
  set: (v: string) => setVehicleType(v)
})

watch(
  () => plannerGuests.value,
  () => {
    // Keep default vehicle synced unless the user explicitly changed it away from previous suggestion
  }
)

onMounted(() => {
  const planParam = route.query.plan
  if (typeof planParam === 'string' && planParam.trim()) {
    if (hydratePlanFromQuery(planParam.trim())) {
      loadedFromSharedLink.value = true
    }
  } else if (totalPlannedItems.value === 0) {
    // Seed a helpful starter sample when arriving fresh with an empty board
    addCustomSpotToPlan('Oslob Whale Watching', 'cebu', 0)
    addCustomSpotToPlan('Kawasan Falls', 'cebu', 0)
  }

  const spotParam = route.query.spot
  if (typeof spotParam === 'string' && spotParam.trim()) {
    const match = allKnownSpots.find(s => s.name.toLowerCase() === spotParam.trim().toLowerCase())
    if (match && !isSpotLabelSelected(match.name)) {
      addCustomSpotToPlan(match.name, match.island, activeSpotTargetDay.value)
    }
  }
})

const leadName = ref('')
const contactPhone = ref('')
const contactEmail = ref('')
const otherContact = ref('')
const specialNotes = ref('')
const isSubmitted = ref(false)
const refId = ref('')
const isSending = ref(false)
const sendError = ref('')
const validationError = ref('')

function isSpotLabelSelected(spot: string): boolean {
  const key = spot.toLowerCase()
  return allItems.value.some(i => i.title.toLowerCase() === key)
}

function toggleSpot(spot: string, island: IslandKey = 'cebu') {
  if (isSpotLabelSelected(spot)) {
    removeItemByTitle(spot)
  } else {
    addCustomSpotToPlan(spot, island, activeSpotTargetDay.value)
  }
}

function resetForm() {
  resetPlan()
  addCustomSpotToPlan('Oslob Whale Watching', 'cebu', 0)
  addCustomSpotToPlan('Kawasan Falls', 'cebu', 0)
  leadName.value = ''
  contactPhone.value = ''
  contactEmail.value = ''
  otherContact.value = ''
  specialNotes.value = ''
  isSubmitted.value = false
  isSending.value = false
  sendError.value = ''
  validationError.value = ''
}

/*
function handleWebSubmit() {
  refId.value = `CBA-${Math.floor(100000 + Math.random() * 900000)}`
  isSubmitted.value = true
}
*/
// Gene - Dec, 24, 2026: validate required fields and send custom itinerary email via FormSubmit
async function handleEmailSubmit() {
  if (isSending.value) return
  validationError.value = ''
  sendError.value = ''

  if (!leadName.value.trim()) {
    validationError.value = 'Please enter the lead traveler name before sending.'
    return
  }
  if (!contactPhone.value.trim() || contactPhone.value.trim().length < 7) {
    // validationError.value = 'Please enter a valid WhatsApp or phone number.'
    validationError.value = 'Please enter a valid phone number.'
    return
  }
  if (!contactEmail.value.trim() || !contactEmail.value.includes('@') || !contactEmail.value.includes('.')) {
    validationError.value = 'Please enter a valid email address so we can reply with your quote.'
    return
  }

  isSending.value = true
  // Gene - Dec, 24, 2026: switch custom itinerary ref prefix to GENE-
  // const generatedRef = `CBA-${Math.floor(100000 + Math.random() * 900000)}`
  const generatedRef = `GENE-${Math.floor(100000 + Math.random() * 900000)}`
  refId.value = generatedRef
  const spotsText = selectedSpots.value.length > 0 ? selectedSpots.value.join(', ') : 'Custom choices'

  const daySchedule = buildDayByDayText()
  const extraFields = {
    Duration: `${days.value.length} day(s)`,
    'Foreign Guests': foreignGuests.value,
    'Preferred Vehicle': vehicleType.value,
    'Day-by-Day Plan': daySchedule || spotsText,
    'Selected Spots': spotsText,
    'Shareable Plan Link': buildShareUrl(),
    'Other Contact': otherContact.value.trim() || 'None'
  }
  const [apiLead, result] = await Promise.all([
    captureLeadToApi({
      referenceCode: generatedRef,
      channel: 'trip_studio',
      tourTitle: 'Custom Multi-Spot Itinerary',
      islands: [...new Set(allItems.value.map(i => i.island))],
      customerName: leadName.value.trim(),
      customerEmail: contactEmail.value.trim(),
      customerPhone: contactPhone.value.trim(),
      travelDate: travelDate.value || 'Flexible',
      guests: paxCount.value,
      estimatedTotalPhp: budgetSummary.value.knownPhpTotal || null,
      customerNotes: specialNotes.value,
      extraFields
    }),
    sendInquiryEmail({
      formType: 'Custom Itinerary',
      referenceId: generatedRef,
      subject: `Custom Itinerary Request (${generatedRef}) from ${leadName.value.trim()}`,
      customerName: leadName.value.trim(),
      customerEmail: contactEmail.value.trim(),
      customerPhone: contactPhone.value.trim(),
      tourOrService: 'Custom Multi-Spot Itinerary',
      travelDate: travelDate.value || 'Flexible',
      guests: paxCount.value,
      notes: specialNotes.value,
      extraFields
    })
  ])

  isSending.value = false
  // if (result.ok) {
  if (result.ok || apiLead.storedInSupabase) {
    trackEvent('inquiry_submitted', {
      form_type: 'custom_itinerary',
      days: days.value.length,
      guests: paxCount.value
    })
    isSubmitted.value = true
  } else {
    sendError.value = result.message
  }
}

// Gene - Dec, 30, 2026: include shareable Trip Studio link and ref ID in customRequestText and enable WhatsApp URL
const customRequestText = computed(() => {
  const spotsText = selectedSpots.value.length > 0 ? selectedSpots.value.join(', ') : 'Custom choices'
  const daySchedule = buildDayByDayText()
  return `Hello Genexis Travel! I would like to request a Custom Itinerary quote:${refId.value ? `\n- Reference ID: ${refId.value}` : ''}
- Lead Guest: ${leadName.value || 'Inquirer'}
- Phone: ${contactPhone.value || 'N/A'}
- Email: ${contactEmail.value || 'N/A'}
- Other Contact: ${otherContact.value || 'N/A'}
- Dates: ${travelDate.value || 'Flexible'} (${days.value.length} day(s))
- Group Size: ${paxCount.value} Pax (Foreign guests: ${foreignGuests.value})
- Vehicle: ${vehicleType.value}
- Day-by-Day Plan:
${daySchedule || spotsText}
- Plan Link: ${buildShareUrl()}
- Notes/Budget: ${specialNotes.value || 'None'}`
})

const whatsappCustomUrl = computed(() => siteConfig.buildWhatsAppUrl(customRequestText.value))

// Gene - Dec, 31, 2026: log Trip Studio WhatsApp inquiry click to Supabase ledger
function handleTripStudioWhatsAppClick() {
  const generatedRef = refId.value || `GENE-${Math.floor(100000 + Math.random() * 900000)}`
  refId.value = generatedRef
  void captureWhatsAppLead({
    referenceCode: generatedRef,
    tourTitle: 'Custom Trip Studio Itinerary',
    islands: [...new Set(allItems.value.map(i => i.island))],
    customerName: leadName.value.trim() || 'Trip Studio Inquirer',
    customerEmail: contactEmail.value.trim() || undefined,
    customerPhone: contactPhone.value.trim(),
    travelDate: travelDate.value || 'Flexible',
    guests: paxCount.value,
    estimatedTotalPhp: budgetSummary.value.knownPhpTotal || null,
    customerNotes: specialNotes.value
  })
  trackEvent('whatsapp_click', {
    placement: 'trip_studio',
    days: days.value.length,
    guests: paxCount.value
  })
}

const emailCustomUrl = computed(() =>
  siteConfig.buildMailtoUrl(
    `Custom Itinerary Request${leadName.value ? ` from ${leadName.value}` : ''}`,
    customRequestText.value
  )
)

const gmailCustomUrl = computed(() =>
  siteConfig.buildGmailComposeUrl(
    `Custom Itinerary Request${leadName.value ? ` from ${leadName.value}` : ''}`,
    customRequestText.value
  )
)
</script>
