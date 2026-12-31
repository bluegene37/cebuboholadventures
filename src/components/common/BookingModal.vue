<template>
  <!-- Gene - Oct 1, 2026: Accessible BookingModal component supporting WhatsApp instant link generation and direct email inquiry confirmation. -->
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
        v-if="isModalOpen"
        class="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        @click="handleBackdropClick"
      >
        <!-- Modal Card Container -->
        <div
          ref="modalCardRef"
          class="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden transform transition-all flex flex-col max-h-[92vh]"
          @click.stop
        >
          <!-- Top Header Strip -->
          <!-- Gene - Dec, 24, 2026: lagoon-to-emerald modal header and serif title -->
          <!-- <div class="bg-gradient-to-r from-ocean-700 via-ocean-600 to-slate-900 text-white p-5 sm:p-6 relative shrink-0"> -->
          <div class="bg-gradient-to-r from-ocean-800 via-ocean-700 to-jungle-800 text-white p-5 sm:p-6 relative shrink-0">
            <!-- Close Button -->
            <button
              type="button"
              class="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Close booking modal"
              @click="handleClose"
            >
              <X class="w-5 h-5" />
            </button>

            <!-- Modal Subheading -->
            <div class="flex items-center gap-2 text-xs font-semibold text-ocean-200 mb-1">
              <Sparkles class="w-4 h-4 text-amber-300" />
              <!-- Gene - Dec, 24, 2026: show custom subject label when opening for car/van rentals -->
              <span>{{ selectedTour ? 'Book Tour Package' : (customSubject ? 'Private Charter Inquiry' : 'Custom Itinerary Inquiry') }}</span>
            </div>

            <!-- Modal Title -->
            <!-- Gene - Dec, 24, 2026: include all 4 islands in default modal heading -->
            <!--
            <h2 id="booking-modal-title" class="font-display text-xl sm:text-2xl font-bold text-white tracking-tight pr-8">
              {{ selectedTour ? selectedTour.title : (customSubject || 'Design Your Cebu & Bohol Trip') }}
            </h2>
            -->
            <h2 id="booking-modal-title" class="font-display text-xl sm:text-2xl font-bold text-white tracking-tight pr-8">
              {{ selectedTour ? selectedTour.title : (customSubject || 'Design Your Cebu, Bohol, Negros & Siquijor Trip') }}
            </h2>

            <!-- Selected Tour Mini Card -->
            <div
              v-if="selectedTour"
              class="mt-3 pt-3 border-t border-white/15 flex items-center gap-3 text-xs text-white/90"
            >
              <img
                :src="selectedTour.images.hero"
                :alt="selectedTour.title"
                class="w-12 h-12 rounded-xl object-cover border border-white/20 shrink-0"
                @error="(e) => (e.target as HTMLImageElement).src = '/images/hero/cebu-hero.jpg'"
              />
              <div class="flex-1 min-w-0">
                <div class="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-[11px] text-ocean-200">
                  <span class="flex items-center gap-1">
                    <Clock class="w-3 h-3" />
                    {{ selectedTour.duration }}
                  </span>
                  <span>•</span>
                  <!-- Gene - Dec, 24, 2026: show Custom Quote for quote-only tours in booking modal -->
                  <!--
                  <span>From ₱{{ selectedTour.priceFrom.toLocaleString() }} / pax</span>
                  -->
                  <!-- Gene - Dec, 25, 2026: show live calculated rate for chosen option and guest count instead of generic starting price -->
                  <span v-if="livePricing.isQuoteOnly">Custom Private Quote</span>
                  <span v-else-if="livePricing.isAboveMaxTier">Custom Group Quote ({{ form.guests }} guests)</span>
                  <span v-else-if="livePricing.pricePerPax !== null && livePricing.estimatedTotal !== null" class="font-bold text-white tabular-nums">
                    ₱{{ livePricing.pricePerPax.toLocaleString() }}/pax · Est. ₱{{ livePricing.estimatedTotal.toLocaleString() }} ({{ form.guests }} {{ form.guests === 1 ? 'guest' : 'guests' }})
                  </span>
                </div>
                <p v-if="livePricing.activeVariant" class="truncate text-[11px] font-semibold text-amber-200 mt-0.5">
                  Option: {{ livePricing.activeVariant.label }}
                </p>
                <p class="truncate font-medium text-white/90 text-xs mt-0.5">
                  {{ selectedTour.pickupLocation }}
                </p>
              </div>
            </div>
            <p v-else class="text-xs text-white/80 mt-1">
              Let us know your travel dates, preferred destinations, and party size. We'll tailor a private itinerary just for you.
            </p>
          </div>

          <!-- Body Content Area (Form or Confirmation) -->
          <div class="p-5 sm:p-7 overflow-y-auto flex-1">
            <!-- Confirmation Screen (When Email Inquiry is submitted) -->
            <div v-if="isSubmitted" class="py-4 text-center space-y-5">
              <div class="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-inner">
                <CheckCircle2 class="w-10 h-10" />
              </div>

              <div>
                <span class="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                  Inquiry Received
                </span>
                <h3 class="text-2xl font-extrabold text-slate-900 mt-2">
                  Thank You, {{ form.name }}!
                </h3>
                <p class="text-sm text-slate-600 mt-1.5 max-w-md mx-auto">
                  Your inquiry has been submitted directly to our reservation team. We will review your dates and group requirements immediately.
                </p>
              </div>

              <!-- Reference Badge -->
              <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 max-w-sm mx-auto text-left space-y-2">
                <div class="flex items-center justify-between text-xs text-slate-500">
                  <span>Reference ID:</span>
                  <span class="font-mono font-bold text-slate-900">{{ inquiryRefNumber }}</span>
                </div>
                <div class="flex items-center justify-between text-xs text-slate-500">
                  <span>Tour:</span>
                  <span class="font-bold text-slate-800 truncate max-w-[200px]">{{ selectedTour ? selectedTour.title : (customSubject || 'Custom Package') }}</span>
                </div>
                <!-- Gene - Dec, 25, 2026: show chosen package option and reference estimate on confirmation screen -->
                <div v-if="livePricing.activeVariant" class="flex items-center justify-between text-xs text-slate-500 gap-2">
                  <span class="shrink-0">Option:</span>
                  <span class="font-bold text-ocean-800 truncate text-right">{{ livePricing.activeVariant.label }}</span>
                </div>
                <div v-if="selectedTour" class="flex items-center justify-between text-xs text-slate-500 gap-2">
                  <span class="shrink-0">Est. Rate:</span>
                  <span class="font-bold text-slate-900 text-right tabular-nums">{{ modalEstimateDisplay }}</span>
                </div>
                <div class="flex items-center justify-between text-xs text-slate-500">
                  <span>Travel Date:</span>
                  <span class="font-bold text-slate-800">{{ form.date }}</span>
                </div>
                <div class="flex items-center justify-between text-xs text-slate-500">
                  <span>Guests:</span>
                  <span class="font-bold text-slate-800">{{ form.guests }} {{ form.guests === 1 ? 'person' : 'persons' }}</span>
                </div>
                <div class="flex items-center justify-between text-xs text-slate-500">
                  <span>Email Confirmation:</span>
                  <span class="font-bold text-slate-800 truncate max-w-[180px]">{{ form.email }}</span>
                </div>
                <!-- Gene - Dec, 24, 2026: hide modifiable referral line; inquiries track via GENE-xxxxxx and GENE-TPxx -->
                <!--
                <div class="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-200/80">
                  <span>Referred By:</span>
                  <span class="font-bold text-ocean-700">{{ siteConfig.referralName }}</span>
                </div>
                -->
              </div>

              <!-- Gene - Dec, 24, 2026: confirm real background send and offer Gmail web / mailto fallbacks -->
              <!--
              <p class="text-xs text-slate-400">
                Your email app should open a pre-filled message to <strong>{{ siteConfig.inquiryEmailDisplay }}</strong>. Our office confirms availability and rates before any deposit.
              </p>
              -->
              <p class="text-xs text-slate-500">
                Your inquiry was sent directly to <strong>{{ siteConfig.inquiryEmailDisplay }}</strong>. Our office confirms availability and rates before any deposit.
              </p>

              <!-- Actions on Confirmation -->
              <div class="pt-3 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
                <!-- Gene - Dec, 30, 2026: restore env-driven WhatsApp follow-up button carrying GENE reference ID -->
                <button
                  v-if="siteConfig.whatsappNumber"
                  type="button"
                  class="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                  @click="handleWhatsAppInquiry"
                >
                  <MessageCircle class="w-4 h-4" />
                  <span>Follow Up on WhatsApp</span>
                </button>
                <a
                  v-if="siteConfig.primaryPhone"
                  :href="`tel:+${siteConfig.primaryDigits}`"
                  class="w-full sm:w-auto px-5 py-3 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone class="w-4 h-4" />
                  <span>Call Us</span>
                </a>
                <a
                  v-if="lastGmailUrl"
                  :href="lastGmailUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-full sm:w-auto px-5 py-3 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail class="w-4 h-4" />
                  <span>Open Gmail Web</span>
                </a>
                <a
                  v-if="lastMailtoUrl"
                  :href="lastMailtoUrl"
                  class="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail class="w-4 h-4" />
                  <span>Open Email App</span>
                </a>
                <button
                  type="button"
                  class="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors"
                  @click="handleClose"
                >
                  Done
                </button>
              </div>
            </div>

            <!-- Booking Form -->
            <form v-else class="space-y-4" @submit.prevent="handleEmailInquiry">
              <!-- Grid: Name & Email -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <!-- Full Name -->
                <div>
                  <label for="booking-name" class="block text-xs font-bold text-slate-700 mb-1">
                    Full Name <span class="text-rose-500">*</span>
                  </label>
                  <input
                    id="booking-name"
                    v-model="form.name"
                    type="text"
                    required
                    placeholder="e.g. Maria Santos"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all"
                    :class="{ 'border-rose-400 ring-1 ring-rose-400': errors.name }"
                  />
                  <p v-if="errors.name" class="text-[11px] text-rose-500 mt-1">{{ errors.name }}</p>
                </div>

                <!-- Email -->
                <div>
                  <label for="booking-email" class="block text-xs font-bold text-slate-700 mb-1">
                    Email Address <span class="text-rose-500">*</span>
                  </label>
                  <input
                    id="booking-email"
                    v-model="form.email"
                    type="email"
                    required
                    placeholder="e.g. maria@example.com"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all"
                    :class="{ 'border-rose-400 ring-1 ring-rose-400': errors.email }"
                  />
                  <p v-if="errors.email" class="text-[11px] text-rose-500 mt-1">{{ errors.email }}</p>
                </div>
              </div>

              <!-- Grid: Mobile/Phone & Travel Date -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <!-- Mobile / Phone Number -->
                <div>
                  <!-- Gene - Dec, 30, 2026: invite WhatsApp or mobile number for faster overseas replies -->
                  <!--
                  <label for="booking-phone" class="block text-xs font-bold text-slate-700 mb-1">
                    Mobile / Phone Number <span class="text-rose-500">*</span>
                  </label>
                  -->
                  <label for="booking-phone" class="block text-xs font-bold text-slate-700 mb-1">
                    WhatsApp / Mobile Number <span class="text-rose-500">*</span>
                  </label>
                  <div class="relative">
                    <input
                      id="booking-phone"
                      v-model="form.phone"
                      type="tel"
                      required
                      :placeholder="siteConfig.primaryPhone || '+63 9XX XXX XXXX'"
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all"
                      :class="{ 'border-rose-400 ring-1 ring-rose-400': errors.phone }"
                    />
                  </div>
                  <p v-if="errors.phone" class="text-[11px] text-rose-500 mt-1">{{ errors.phone }}</p>
                </div>

                <!-- Travel Date -->
                <div>
                  <label for="booking-date" class="block text-xs font-bold text-slate-700 mb-1">
                    Preferred Travel Date <span class="text-rose-500">*</span>
                  </label>
                  <input
                    id="booking-date"
                    v-model="form.date"
                    type="date"
                    :min="minDate"
                    required
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all"
                    :class="{ 'border-rose-400 ring-1 ring-rose-400': errors.date }"
                  />
                  <p v-if="errors.date" class="text-[11px] text-rose-500 mt-1">{{ errors.date }}</p>
                </div>
              </div>

              <!-- Guest Count Stepper -->
              <!-- Gene - Dec, 25, 2026: allow switching tour variants inside BookingModal and show live rate estimate -->
              <div v-if="selectedTour?.pricingVariants && selectedTour.pricingVariants.length > 1">
                <label for="booking-variant" class="block text-xs font-bold text-slate-700 mb-1">
                  Package Option
                </label>
                <select
                  id="booking-variant"
                  v-model="activeVariantId"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-sand-50/70 text-xs sm:text-sm font-semibold text-ocean-950 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all"
                >
                  <option
                    v-for="variant in selectedTour.pricingVariants"
                    :key="variant.id"
                    :value="variant.id"
                  >
                    {{ variant.label }}
                  </option>
                </select>
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">
                  Number of Guests <span class="text-rose-500">*</span>
                </label>
                <div class="flex flex-wrap items-center justify-between gap-3">
                  <div class="flex items-center gap-3">
                    <div class="flex items-center bg-slate-50 border border-slate-200 rounded-xl p-1">
                      <button
                        type="button"
                        class="w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        :disabled="form.guests <= 1"
                        @click="form.guests > 1 && form.guests--"
                      >
                        <Minus class="w-4 h-4" />
                      </button>
                      <span class="w-12 text-center text-sm font-extrabold text-slate-900 tabular-nums">
                        {{ form.guests }}
                      </span>
                      <button
                        type="button"
                        class="w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        :disabled="form.guests >= 50"
                        @click="form.guests < 50 && form.guests++"
                      >
                        <Plus class="w-4 h-4" />
                      </button>
                    </div>
                    <span class="text-xs text-slate-500">
                      {{ form.guests > 1 ? 'Private vehicle charter sized for your party' : 'Solo traveler rate applies' }}
                    </span>
                  </div>
                </div>

                <!-- Live Reference Estimate Banner inside Modal -->
                <div
                  v-if="selectedTour"
                  class="mt-3 rounded-2xl border px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                  :class="livePricing.isAboveMaxTier || livePricing.isQuoteOnly
                    ? 'bg-amber-50/70 border-amber-200/80 text-amber-950'
                    : 'bg-ocean-50/80 border-ocean-200/80 text-ocean-950'"
                >
                  <span class="font-semibold">
                    {{
                      livePricing.isQuoteOnly
                        ? 'Custom Private Quote'
                        : livePricing.isAboveMaxTier
                          ? `Custom Group Quote (${form.guests} guests)`
                          : `Reference Estimate (${form.guests} ${form.guests === 1 ? 'guest' : 'guests'})`
                    }}
                  </span>
                  <span class="font-extrabold tabular-nums">
                    {{ modalEstimateDisplay }}
                  </span>
                </div>
              </div>

              <!-- Notes / Pickup Location -->
              <div>
                <label for="booking-notes" class="block text-xs font-bold text-slate-700 mb-1">
                  Pickup Hotel or Special Notes <span class="text-slate-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  id="booking-notes"
                  v-model="form.notes"
                  rows="3"
                  placeholder="Hotel name & location for pickup, flight arrival details, dietary needs, or destinations you want to include..."
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all resize-none"
                ></textarea>
              </div>

              <!-- Trust Notice -->
              <!-- Gene - Dec, 25, 2026: match cancellation policy in Contact FAQ -->
              <div class="bg-amber-50/70 border border-amber-200/60 rounded-xl p-3 flex items-start gap-2.5 text-xs text-amber-900">
                <ShieldCheck class="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <!-- <strong>Zero-Risk Booking:</strong> No credit card or upfront deposit required for initial quotes. Free cancellation up to 48 hours before pickup. -->
                  <strong>No Upfront Payment:</strong> No credit card or deposit required for initial quotes. Our team confirms availability, current rates, and reschedule terms before you pay.
                </span>
              </div>

              <!-- Send Error / Activation Pending Fallback -->
              <div
                v-if="sendError"
                role="alert"
                class="bg-rose-50 border border-rose-200 rounded-xl p-3.5 space-y-2.5 text-xs text-rose-900"
              >
                <div class="flex items-start gap-2">
                  <AlertCircle class="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{{ sendError }}</span>
                </div>
                <div class="flex flex-wrap gap-2">
                  <a
                    v-if="lastGmailUrl"
                    :href="lastGmailUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="px-3 py-1.5 rounded-lg bg-ocean-600 hover:bg-ocean-700 text-white font-bold"
                  >
                    Open in Gmail Web
                  </a>
                  <a
                    v-if="lastMailtoUrl"
                    :href="lastMailtoUrl"
                    class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold"
                  >
                    Open Email App
                  </a>
                </div>
              </div>

              <!-- Actions -->
              <div class="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <!-- Gene - Dec, 30, 2026: restore env-driven WhatsApp inquiry button alongside Email -->
                <button
                  type="submit"
                  :disabled="isSending"
                  class="w-full sm:flex-1 py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 disabled:opacity-60 disabled:cursor-wait active:scale-95 shadow-md sunset-btn-glow transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400"
                >
                  <Loader2 v-if="isSending" class="w-4 h-4 text-white animate-spin" />
                  <Mail v-else class="w-4 h-4 text-white" />
                  <span>{{ isSending ? 'Sending...' : 'Send Email Inquiry' }}</span>
                </button>

                <button
                  v-if="siteConfig.whatsappNumber"
                  type="button"
                  class="w-full sm:flex-1 py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  @click="handleWhatsAppInquiry"
                >
                  <MessageCircle class="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </button>

                <a
                  v-else-if="siteConfig.primaryPhone"
                  :href="`tel:+${siteConfig.primaryDigits}`"
                  class="w-full sm:flex-1 py-3.5 px-4 rounded-xl font-bold text-sm text-slate-800 bg-slate-100 hover:bg-slate-200 active:scale-95 transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                >
                  <Phone class="w-4 h-4 text-ocean-600" />
                  <span>Call {{ siteConfig.primaryPhone }}</span>
                </a>
              </div>

              <!-- Gene - Dec, 24, 2026: keep deposit note only; drop modifiable referral line -->
              <!--
              <p class="text-[11px] text-slate-500 text-center pt-1">
                {{ siteConfig.referralLine }} · {{ siteConfig.depositNotice }}
              </p>
              -->
              <p class="text-[11px] text-slate-500 text-center pt-1">
                {{ siteConfig.depositNotice }}
              </p>
            </form>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
// Gene - Oct 1, 2026: BookingModal controller managing form state, ESC key capture, validation, and inquiry submissions.
/*
import { ref, reactive, computed, watch, onMounted, onUnmounted } from 'vue'
*/
// Gene - Oct 1, 2026: Added nextTick import for autofocus and focus trap management when modal opens.
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import {
  X,
  Clock,
  Sparkles,
  Minus,
  Plus,
  ShieldCheck,
  // Gene - Dec, 30, 2026: re-enable MessageCircle for WhatsApp actions
  MessageCircle,
  Phone,
  Mail,
  CheckCircle2,
  Loader2,
  AlertCircle
} from 'lucide-vue-next'
import { useBookingModal, resolveTourPricing, type BookingFormData } from '../../composables/useBookingModal'
// Gene - Dec, 24, 2026: send booking form emails directly through FormSubmit AJAX
import { sendInquiryEmail } from '../../composables/useInquiryEmail'
// Gene - Dec, 31, 2026: record form inquiries and WhatsApp clicks in Supabase lead ledger
import { captureLeadToApi, captureWhatsAppLead } from '../../composables/useLeadCapture'
// Gene - Dec, 30, 2026: track booking modal email and WhatsApp conversions
import { trackEvent } from '../../composables/useAnalytics'

// Gene - Dec, 24, 2026: pull customSubject and real phone placeholder from siteConfig
import { siteConfig } from '../../data/siteConfig'

// Gene - Dec, 24, 2026: keep WhatsApp hidden for now; use email and direct phone
// const { isModalOpen, selectedTour, prefilledGuests, customSubject, closeBookingModal, generateWhatsAppLink, generateMailtoLink } = useBookingModal()
// Gene - Dec, 25, 2026: read selectedVariantId and shared tour label / rate estimate formatters
const {
  isModalOpen,
  selectedTour,
  prefilledGuests,
  customSubject,
  selectedVariantId,
  closeBookingModal,
  formatTourLabel,
  formatEstimateSummary,
  generateWhatsAppLink,
  generateMailtoLink
} = useBookingModal()

const activeVariantId = ref('')

const modalCardRef = ref<HTMLElement | null>(null)
const isSubmitted = ref(false)
const isSending = ref(false)
const sendError = ref('')
const inquiryRefNumber = ref('')
const lastMailtoUrl = ref('')
const lastGmailUrl = ref('')

/*
const minDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().split('T')[0]
})
*/
// Gene - Oct 1, 2026: Fixed timezone bug in minDate calculation using local date formatting instead of UTC toISOString().
const minDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const y = tomorrow.getFullYear()
  const m = String(tomorrow.getMonth() + 1).padStart(2, '0')
  const d = String(tomorrow.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
})

const form = reactive<BookingFormData>({
  name: '',
  email: '',
  phone: '',
  date: '',
  guests: 2,
  notes: ''
})

const errors = reactive({
  name: '',
  email: '',
  phone: '',
  date: ''
})

// Gene - Dec, 25, 2026: compute live per-pax and total rate for the active tour, option, and guest count
const livePricing = computed(() =>
  resolveTourPricing(selectedTour.value, form.guests, activeVariantId.value || selectedVariantId.value)
)

const modalEstimateDisplay = computed(() => {
  if (!selectedTour.value) return ''
  if (livePricing.value.isQuoteOnly) return 'Rate sent after inquiry'
  if (livePricing.value.isAboveMaxTier) {
    return `Multi-van / coaster quote (above ${livePricing.value.maxTierPax} pax)`
  }
  if (livePricing.value.pricePerPax !== null && livePricing.value.estimatedTotal !== null) {
    return `₱${livePricing.value.pricePerPax.toLocaleString()}/pax · Est. ₱${livePricing.value.estimatedTotal.toLocaleString()}`
  }
  return ''
})

/*
// Initialize form and dates when modal opens
watch(isModalOpen, (isOpen) => {
  if (isOpen) {
    document.body.style.overflow = 'hidden'
    isSubmitted.value = false
    errors.name = ''
    errors.email = ''
    errors.phone = ''
    errors.date = ''

    if (prefilledGuests.value && prefilledGuests.value > 0) {
      form.guests = prefilledGuests.value
    } else {
      form.guests = 2
    }

    // Gene - Dec, 25, 2026: sync chosen package variant when opening modal
    activeVariantId.value =
      selectedVariantId.value || selectedTour.value?.pricingVariants?.[0]?.id || ''

    if (!form.date) {
      form.date = minDate.value
    }
  } else {
    document.body.style.overflow = ''
  }
})
*/
// Gene - Oct 1, 2026: Enhanced modal open watcher with previous active element tracking and autofocusing the first input on open.
let previousActiveElement: HTMLElement | null = null

/*
watch(isModalOpen, async (isOpen) => {
  ...
})
*/
// Gene - Dec, 25, 2026: run watcher immediately on lazy-mount so first open sets activeVariantId, prefilledGuests, and default date
watch(isModalOpen, async (isOpen) => {
  if (isOpen) {
    if (typeof document !== 'undefined') {
      previousActiveElement = document.activeElement as HTMLElement | null
      document.body.style.overflow = 'hidden'
    }
    isSubmitted.value = false
    isSending.value = false
    sendError.value = ''
    errors.name = ''
    errors.email = ''
    errors.phone = ''
    errors.date = ''

    if (prefilledGuests.value && prefilledGuests.value > 0) {
      form.guests = prefilledGuests.value
    } else {
      form.guests = 2
    }

    // Gene - Dec, 25, 2026: sync chosen package variant when opening modal
    activeVariantId.value =
      selectedVariantId.value || selectedTour.value?.pricingVariants?.[0]?.id || ''

    if (!form.date) {
      form.date = minDate.value
    }

    await nextTick()
    if (modalCardRef.value) {
      const firstInput = modalCardRef.value.querySelector<HTMLElement>('#booking-name')
        || modalCardRef.value.querySelector<HTMLElement>('input:not([disabled]), button:not([disabled]), textarea:not([disabled])')
      firstInput?.focus()
    }
  } else {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = ''
    }
    if (previousActiveElement && typeof previousActiveElement.focus === 'function') {
      previousActiveElement.focus()
      previousActiveElement = null
    }
  }
}, { immediate: true })

function handleBackdropClick(event: MouseEvent) {
  if (modalCardRef.value && !modalCardRef.value.contains(event.target as Node)) {
    handleClose()
  }
}

function handleClose() {
  closeBookingModal()
}

// Gene - Oct 1, 2026: Implemented focus trap to restrict Tab cycling strictly inside modal dialog boundaries.
function handleFocusTrap(e: KeyboardEvent) {
  if (!modalCardRef.value) return
  const focusable = modalCardRef.value.querySelectorAll<HTMLElement>(
    'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )
  if (!focusable.length) {
    e.preventDefault()
    return
  }

  const firstElement = focusable[0]
  const lastElement = focusable[focusable.length - 1]

  if (e.shiftKey) {
    if (document.activeElement === firstElement || !modalCardRef.value.contains(document.activeElement)) {
      e.preventDefault()
      lastElement.focus()
    }
  } else {
    if (document.activeElement === lastElement || !modalCardRef.value.contains(document.activeElement)) {
      e.preventDefault()
      firstElement.focus()
    }
  }
}

/*
function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isModalOpen.value) {
    handleClose()
  }
}
*/
// Gene - Oct 1, 2026: Enhanced onKeyDown to handle Escape for closing and Tab for focus trap.
function onKeyDown(e: KeyboardEvent) {
  if (!isModalOpen.value) return

  if (e.key === 'Escape') {
    handleClose()
  } else if (e.key === 'Tab') {
    handleFocusTrap(e)
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  document.body.style.overflow = ''
})

function validateForm(requireEmail = false): boolean {
  let valid = true
  errors.name = ''
  errors.email = ''
  errors.phone = ''
  errors.date = ''

  if (!form.name.trim()) {
    errors.name = 'Please provide your full name.'
    valid = false
  }

  if (requireEmail) {
    if (!form.email || !form.email.includes('@') || !form.email.includes('.')) {
      errors.email = 'Please provide a valid email address.'
      valid = false
    }
  }

  if (!form.phone.trim() || form.phone.trim().length < 7) {
    errors.phone = 'Please provide a valid contact phone number.'
    valid = false
  }

  if (!form.date) {
    errors.date = 'Please select a preferred travel date.'
    valid = false
  }

  return valid
}

// Gene - Dec, 30, 2026: restore WhatsApp inquiry button with chosen variant and GENE ref tracking
/*
function handleWhatsAppInquiry() {
  if (!validateForm(false)) {
    return
  }
  const link = generateWhatsAppLink(form)
  window.open(link, '_blank')
}
*/
function handleWhatsAppInquiry() {
  if (!siteConfig.whatsappNumber) return
  if (!isSubmitted.value && !validateForm(false)) {
    return
  }
  const chosenVariantId = activeVariantId.value || selectedVariantId.value
  const refCode = inquiryRefNumber.value || `GENE-${Math.floor(100000 + Math.random() * 900000)}`
  const link = generateWhatsAppLink(form, siteConfig.whatsappNumber, chosenVariantId, refCode)
  if (link && typeof window !== 'undefined') {
    // Gene - Dec, 31, 2026: log WhatsApp referral lead with GENE reference before opening wa.me
    void captureWhatsAppLead({
      referenceCode: refCode,
      tourCode: selectedTour.value?.code,
      tourSlug: selectedTour.value?.slug,
      tourTitle: formatTourLabel(chosenVariantId),
      variantLabel: livePricing.value.activeVariant?.label,
      islands: selectedTour.value ? [selectedTour.value.category] : [],
      customerName: form.name,
      customerEmail: form.email,
      customerPhone: form.phone,
      travelDate: form.date,
      guests: form.guests,
      pickupLocation: selectedTour.value?.pickupLocation,
      estimatedTotalPhp: livePricing.value.estimatedTotal,
      customerNotes: form.notes
    })
    trackEvent('whatsapp_click', {
      placement: isSubmitted.value ? 'booking_modal_followup' : 'booking_modal',
      tour_code: selectedTour.value?.code || 'custom',
      guests: form.guests
    })
    window.open(link, '_blank', 'noopener,noreferrer')
  }
}

/*
function handleEmailInquiry() {
  if (!validateForm(true)) {
    return
  }
  inquiryRefNumber.value = `CB-${Math.floor(100000 + Math.random() * 900000)}`
  isSubmitted.value = true
}
*/
/*
// Gene - Oct 1, 2026: Shifted focus to primary confirmation button when switching to confirmation screen.
function handleEmailInquiry() {
  if (!validateForm(true)) {
    return
  }
  inquiryRefNumber.value = `CB-${Math.floor(100000 + Math.random() * 900000)}`
  isSubmitted.value = true
  nextTick(() => {
    if (modalCardRef.value) {
      const firstButton = modalCardRef.value.querySelector<HTMLElement>('button')
      firstButton?.focus()
    }
  })
}
*/
// Gene - Dec, 24, 2026: send booking inquiry via FormSubmit AJAX and keep Gmail web/mailto fallbacks
/*
function handleEmailInquiry() {
  if (!validateForm(true)) {
    return
  }
  inquiryRefNumber.value = `CB-${Math.floor(100000 + Math.random() * 900000)}`
  lastMailtoUrl.value = generateMailtoLink(form, inquiryRefNumber.value)
  isSubmitted.value = true
  if (typeof window !== 'undefined') {
    window.location.href = lastMailtoUrl.value
  }
  nextTick(() => {
    if (modalCardRef.value) {
      const firstAction = modalCardRef.value.querySelector<HTMLElement>('a[href^="mailto:"], button')
      firstAction?.focus()
    }
  })
}
*/
async function handleEmailInquiry() {
  if (isSending.value || !validateForm(true)) {
    return
  }
  sendError.value = ''
  isSending.value = true
  // Gene - Dec, 24, 2026: use GENE-xxxxxx ref and GENE-TPxx code in subject and payload
  // Gene - Dec, 25, 2026: keep selected package variant and reference rate estimate in subject, email body, and FormSubmit payload
  const refCode = `GENE-${Math.floor(100000 + Math.random() * 900000)}`
  inquiryRefNumber.value = refCode
  /*
  const tourTitle = selectedTour.value
    ? (selectedTour.value.code ? `${selectedTour.value.code} - ${selectedTour.value.title}` : selectedTour.value.title)
    : (customSubject.value || 'General Inquiry')
  */
  const chosenVariantId = activeVariantId.value || selectedVariantId.value
  const tourTitle = formatTourLabel(chosenVariantId)
  const estimateSummary = formatEstimateSummary(form.guests, chosenVariantId)
  const subject = `Booking Inquiry: ${tourTitle} (${refCode})`
  const plainBody = [
    'Hello Genexis Travel!',
    `Reference ID: ${refCode}`,
    `Tour / Service: ${tourTitle}`,
    ...(estimateSummary ? [`Reference Estimate: ${estimateSummary}`] : []),
    `Name: ${form.name}`,
    `Email: ${form.email || 'Not provided'}`,
    `Guests: ${form.guests}`,
    `Date: ${form.date}`,
    `Phone: ${form.phone}`,
    ...(form.notes?.trim() ? [`Notes: ${form.notes.trim()}`] : [])
  ].join('\n')

  lastMailtoUrl.value = generateMailtoLink(form, refCode, chosenVariantId)
  lastGmailUrl.value = siteConfig.buildGmailComposeUrl(subject, plainBody)

  const extraFields: Record<string, string | number> = {}
  if (livePricing.value.activeVariant) {
    extraFields['Package Option'] = livePricing.value.activeVariant.label
  }
  if (estimateSummary) {
    extraFields['Reference Estimate'] = estimateSummary
  }

  // Gene - Dec, 31, 2026: capture lead into Supabase /api/leads alongside FormSubmit notification
  const [apiLead, result] = await Promise.all([
    captureLeadToApi({
      referenceCode: refCode,
      channel: 'email_form',
      tourCode: selectedTour.value?.code,
      tourSlug: selectedTour.value?.slug,
      tourTitle,
      variantLabel: livePricing.value.activeVariant?.label,
      islands: selectedTour.value ? [selectedTour.value.category] : [],
      customerName: form.name,
      customerEmail: form.email,
      customerPhone: form.phone,
      travelDate: form.date,
      guests: form.guests,
      pickupLocation: selectedTour.value?.pickupLocation,
      estimatedTotalPhp: livePricing.value.estimatedTotal,
      customerNotes: form.notes,
      extraFields
    }),
    sendInquiryEmail({
      formType: 'Booking Modal',
      referenceId: refCode,
      subject,
      customerName: form.name,
      customerEmail: form.email,
      customerPhone: form.phone,
      tourOrService: tourTitle,
      travelDate: form.date,
      guests: form.guests,
      notes: form.notes,
      ...(Object.keys(extraFields).length > 0 ? { extraFields } : {})
    })
  ])

  isSending.value = false
  // if (result.ok) {
  if (result.ok || apiLead.storedInSupabase) {
    trackEvent('inquiry_submitted', {
      form_type: 'booking_modal',
      tour_code: selectedTour.value?.code || 'custom',
      guests: form.guests
    })
    isSubmitted.value = true
    nextTick(() => {
      if (modalCardRef.value) {
        const firstAction = modalCardRef.value.querySelector<HTMLElement>('button, a[href]')
        firstAction?.focus()
      }
    })
  } else {
    sendError.value = result.message
  }
}
</script>
