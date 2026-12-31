<template>
  <!-- Gene - Oct 1, 2026: ContactView component featuring contact info cards, responsive inquiry form with validation, and interactive FAQs accordion. -->
  <!-- Gene - Dec, 25, 2026: add tropical wash page header band and unify display headings -->
  <div>
  <section class="tropical-page-band border-b border-ocean-100/70">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 sm:pb-10">
      <div class="text-center max-w-3xl mx-auto space-y-3">
        <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ocean-700 bg-white/90 px-4 py-1.5 rounded-full border border-ocean-200/70 shadow-sm">
          Direct Local Assistance
        </span>
        <h1 class="font-display text-3xl sm:text-5xl font-bold text-ocean-950 tracking-tight">
          Contact &amp; Trip Planning
        </h1>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
          Have questions about tour routes, pickup logistics, or flight timing? Reach our Cebu, Bohol, Negros &amp; Siquijor trip planning team directly.
        </p>
      </div>
    </div>
  </section>

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16 sm:space-y-20">

    <!-- CONTACT CHANNELS & INQUIRY FORM GRID -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <!-- LEFT: Contact Cards & Office Details (Span 5) -->
      <div class="lg:col-span-5 space-y-6">
        <h2 class="font-display text-xl sm:text-2xl font-bold text-ocean-950">
          Get in Touch Directly
        </h2>
        <!-- Gene - Dec, 24, 2026: hide WhatsApp mention in contact intro -->
        <!--
        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
          For the fastest response, message us on WhatsApp or call our reservation hotline. We respond within minutes during operating hours.
        </p>
        -->
        <!-- Gene - Dec, 30, 2026: mention WhatsApp when configured in env alongside phone and email -->
        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {{ siteConfig.whatsappNumber ? 'For the fastest reply, message us on WhatsApp, call our mobile hotlines, or send an email inquiry below.' : 'For the fastest response, call our mobile hotlines or send us an email inquiry. We respond quickly during operating hours.' }}
        </p>

        <!-- Cards List -->
        <div class="space-y-4">
          <!-- Gene - Dec, 30, 2026: show env-driven Genexis Travel WhatsApp, Messenger, and Google Business cards -->
          <a
            v-if="generalWhatsAppUrl"
            :href="generalWhatsAppUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all flex items-start gap-4 group"
            @click="trackEvent('whatsapp_click', { placement: 'contact_card' })"
          >
            <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <MessageSquare class="w-6 h-6" />
            </div>
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-emerald-600">Fastest Reply</span>
              <h3 class="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                WhatsApp Chat
              </h3>
              <p class="text-xs text-slate-500 mt-0.5 tabular-nums font-semibold">{{ siteConfig.whatsappDisplay }}</p>
              <p class="text-[11px] text-slate-400 mt-1">Best for overseas travelers, route checks, and quick quotes</p>
            </div>
          </a>

          <a
            v-if="siteConfig.messengerUrl"
            :href="siteConfig.messengerUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex items-start gap-4 group"
            @click="trackEvent('messenger_click', { placement: 'contact_card' })"
          >
            <div class="w-12 h-12 rounded-2xl bg-blue-50 text-[#0084FF] flex items-center justify-center shrink-0 group-hover:bg-[#0084FF] group-hover:text-white transition-colors">
              <Send class="w-6 h-6" />
            </div>
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-[#0084FF]">Live Chat</span>
              <h3 class="text-base font-bold text-slate-900 group-hover:text-[#0084FF] transition-colors">
                Facebook Messenger
              </h3>
              <p class="text-xs text-slate-500 mt-0.5 font-semibold">Genexis Travel</p>
              <p class="text-[11px] text-slate-400 mt-1">Message us directly on Facebook Messenger</p>
            </div>
          </a>

          <!-- Phone Numbers Card -->
          <!--
          <a
            :href="`tel:+${siteConfig.whatsappNumber}`"
            class="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-ocean-300 transition-all flex items-start gap-4 group"
          >
            <div class="w-12 h-12 rounded-2xl bg-ocean-50 text-ocean-600 flex items-center justify-center shrink-0 group-hover:bg-ocean-600 group-hover:text-white transition-colors">
              <Phone class="w-6 h-6" />
            </div>
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-ocean-600">Call Us</span>
              <h3 class="text-base font-bold text-slate-900 group-hover:text-ocean-700 transition-colors">
                Mobile Hotlines
              </h3>
              <p class="text-xs text-slate-600 mt-0.5 tabular-nums font-semibold">
                {{ siteConfig.primaryPhone }}
              </p>
              <p class="text-xs text-slate-500 tabular-nums">
                {{ siteConfig.secondaryPhone }}
              </p>
            </div>
          </a>
          -->
          <!-- Gene - Dec, 24, 2026: guard Mobile Hotlines card when env phone vars are unset -->
          <div v-if="siteConfig.primaryPhone" class="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-ocean-300 transition-all flex items-start gap-4 group">
            <div class="w-12 h-12 rounded-2xl bg-ocean-50 text-ocean-600 flex items-center justify-center shrink-0">
              <Phone class="w-6 h-6" />
            </div>
            <div class="space-y-0.5">
              <span class="text-xs font-bold uppercase tracking-wider text-ocean-600">Call Us</span>
              <h3 class="text-base font-bold text-slate-900">
                Mobile Hotlines
              </h3>
              <a
                :href="`tel:+${siteConfig.primaryDigits}`"
                class="block text-xs text-slate-700 hover:text-ocean-700 hover:underline mt-0.5 tabular-nums font-semibold"
              >
                {{ siteConfig.primaryPhone }}
              </a>
              <a
                v-if="siteConfig.secondaryPhone"
                :href="`tel:+${siteConfig.secondaryDigits}`"
                class="block text-xs text-slate-600 hover:text-ocean-700 hover:underline tabular-nums font-semibold"
              >
                {{ siteConfig.secondaryPhone }}
              </a>
            </div>
          </div>

          <!-- Email Card -->
          <!-- Gene - Dec, 24, 2026: hide email card if env email is unset -->
          <a
            v-if="siteConfig.email"
            :href="siteConfig.buildMailtoUrl('Tour Inquiry from Genexis Travel Website')"
            class="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex items-start gap-4 group"
          >
            <div class="w-12 h-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <Mail class="w-6 h-6" />
            </div>
            <div class="min-w-0">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Formal Inquiries</span>
              <h3 class="text-base font-bold text-slate-900 group-hover:text-slate-700 transition-colors">
                Email Desk
              </h3>
              <!-- Gene - Dec, 24, 2026: show primary and CC inquiry emails from siteConfig -->
              <!--
              <p class="text-xs text-slate-600 mt-0.5 font-medium break-all">{{ siteConfig.email }}</p>
              -->
              <p class="text-xs text-slate-600 mt-0.5 font-medium break-all">{{ siteConfig.inquiryEmailTo }}</p>
              <p
                v-for="ccEmail in siteConfig.inquiryEmailCcList"
                :key="ccEmail"
                class="text-[11px] text-slate-500 break-all"
              >
                CC: {{ ccEmail }}
              </p>
              <!-- Gene - Dec, 25, 2026: keep response time consistent with form confirmation -->
              <!-- <p class="text-[11px] text-slate-400 mt-1">Most messages answered within 1 business day</p> -->
              <p class="text-[11px] text-slate-400 mt-1">Replies typically sent within a few hours during operating hours</p>
            </div>
          </a>

          <!-- Coverage & Partner Hubs Card -->
          <!-- Gene - Dec, 25, 2026: show service coverage and partner hubs instead of partner street address -->
          <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div class="flex items-center gap-2 text-xs font-bold text-slate-700">
              <MapPin class="w-4 h-4 text-coral-500" />
              <span>Coverage &amp; Partner Hubs</span>
            </div>
            <div class="space-y-1.5 text-xs text-slate-600">
              <p><strong>Pickup Areas:</strong> Cebu City, Mactan, Tagbilaran &amp; Panglao, Dumaguete &amp; Dauin, and Siquijor</p>
              <!-- Gene - Dec, 30, 2026: show exclusive Lapu-Lapu City partner hub while Travel Star Tours is hidden -->
              <!-- <p><strong>Partner Hubs:</strong> Lapu-Lapu City, Cebu &amp; Dumaguete City, Negros Oriental</p> -->
              <p><strong>Exclusive Partner Hub:</strong> Lapu-Lapu City, Cebu (Cebu Bohol Adventure &amp; E.S. Happy Tours)</p>
              <p><strong>Hours:</strong> {{ siteConfig.operatingHours }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT: Interactive Inquiry Form (Span 7) -->
      <div class="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm">
        <!-- Form Header -->
        <div class="pb-6 border-b border-slate-100 mb-6">
          <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ocean-600">
            <Sparkles class="w-4 h-4" />
            <span>Plan Your Journey</span>
          </div>
          <h2 class="font-display text-xl sm:text-2xl font-bold text-ocean-950 mt-1">
            Send Us an Inquiry
          </h2>
          <p class="text-xs sm:text-sm text-slate-500 mt-1">
            Fill in your preferred travel dates and group details. We'll reply with a personalized itinerary and rate quotation.
          </p>
        </div>

        <!-- Success Confirmation State -->
        <div v-if="isSubmitted" class="py-8 text-center space-y-5">
          <div class="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <CheckCircle2 class="w-10 h-10" />
          </div>
          <div>
            <h3 class="text-2xl font-extrabold text-slate-900">
              Inquiry Sent Successfully!
            </h3>
            <!-- Gene - Dec, 24, 2026: show confirmed recipient list and Gmail web / mailto fallbacks -->
            <!--
            <p class="text-sm text-slate-600 mt-1.5 max-w-md mx-auto">
              Thank you, <strong>{{ form.name }}</strong>. We have received your inquiry and will email you back within 1-2 hours.
            </p>
            -->
            <!-- Gene - Dec, 25, 2026: align reply estimate with Email Desk card -->
            <!--
            <p class="text-sm text-slate-600 mt-1.5 max-w-md mx-auto">
              Thank you, <strong>{{ form.name }}</strong>. Your inquiry was sent to <strong>{{ siteConfig.inquiryEmailDisplay }}</strong> and we will reply within 1-2 hours.
            </p>
            -->
            <p class="text-sm text-slate-600 mt-1.5 max-w-md mx-auto">
              Thank you, <strong>{{ form.name }}</strong>. Your inquiry was sent to <strong>{{ siteConfig.inquiryEmailDisplay }}</strong> and we usually reply within a few hours during operating hours.
            </p>
          </div>

          <div class="bg-slate-50 rounded-2xl p-4 max-w-sm mx-auto text-left text-xs space-y-1.5 border border-slate-200">
            <div class="flex justify-between text-slate-500">
              <span>Reference Number:</span>
              <span class="font-mono font-bold text-slate-900">{{ refId }}</span>
            </div>
            <div class="flex justify-between text-slate-500">
              <span>Tour:</span>
              <span class="font-bold text-slate-800 truncate max-w-[200px]">{{ form.tour || 'General Inquiry' }}</span>
            </div>
            <div class="flex justify-between text-slate-500">
              <span>Party Size:</span>
              <span class="font-bold text-slate-800">{{ form.guests }} Guests</span>
            </div>
            <div class="flex justify-between text-slate-500">
              <span>Travel Date:</span>
              <span class="font-bold text-slate-800">{{ form.date }}</span>
            </div>
            <!-- Gene - Dec, 24, 2026: drop modifiable referral line on confirmation card -->
            <!--
            <div class="flex justify-between text-slate-500 pt-1 border-t border-slate-200">
              <span>Referred By:</span>
              <span class="font-bold text-ocean-700">{{ siteConfig.referralName }}</span>
            </div>
            -->
          </div>

          <div class="pt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
            <!-- Gene - Dec, 30, 2026: restore env-driven WhatsApp follow-up on contact confirmation -->
            <a
              v-if="whatsappFollowupUrl"
              :href="whatsappFollowupUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2"
            >
              <MessageSquare class="w-4 h-4" />
              <span>Follow Up on WhatsApp</span>
            </a>
            <a
              v-if="siteConfig.primaryPhone"
              :href="`tel:+${siteConfig.primaryDigits}`"
              class="w-full sm:w-auto px-5 py-3 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center gap-2"
            >
              <Phone class="w-4 h-4" />
              <span>Call Us</span>
            </a>
            <a
              v-if="lastGmailUrl"
              :href="lastGmailUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full sm:w-auto px-5 py-3 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-xs flex items-center justify-center gap-2"
            >
              <Mail class="w-4 h-4" />
              <span>Open Gmail Web</span>
            </a>
            <a
              v-if="lastMailtoUrl"
              :href="lastMailtoUrl"
              class="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-2"
            >
              <Mail class="w-4 h-4" />
              <span>Open Email App</span>
            </a>
            <button
              type="button"
              class="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs"
              @click="resetForm"
            >
              Send Another Inquiry
            </button>
          </div>
        </div>

        <!-- The Inquiry Form -->
        <form v-else class="space-y-4" @submit.prevent="handleSubmit">
          <!-- Full Name & Email -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="contact-name" class="block text-xs font-bold text-slate-700 mb-1">
                Full Name <span class="text-rose-500">*</span>
              </label>
              <input
                id="contact-name"
                v-model="form.name"
                type="text"
                required
                placeholder="e.g. Maria Santos"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all"
                :class="{ 'border-rose-400 ring-1 ring-rose-400': errors.name }"
              />
              <p v-if="errors.name" class="text-[11px] text-rose-500 mt-1">{{ errors.name }}</p>
            </div>

            <div>
              <label for="contact-email" class="block text-xs font-bold text-slate-700 mb-1">
                Email Address <span class="text-rose-500">*</span>
              </label>
              <input
                id="contact-email"
                v-model="form.email"
                type="email"
                required
                placeholder="e.g. maria@example.com"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all"
                :class="{ 'border-rose-400 ring-1 ring-rose-400': errors.email }"
              />
              <p v-if="errors.email" class="text-[11px] text-rose-500 mt-1">{{ errors.email }}</p>
            </div>
          </div>

          <!-- Phone & Tour Selection -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <!-- Gene - Dec, 30, 2026: accept WhatsApp or phone number for overseas inquiries -->
              <!--
              <label for="contact-phone" class="block text-xs font-bold text-slate-700 mb-1">
                Phone / Mobile Number <span class="text-rose-500">*</span>
              </label>
              -->
              <label for="contact-phone" class="block text-xs font-bold text-slate-700 mb-1">
                WhatsApp / Phone Number <span class="text-rose-500">*</span>
              </label>
              <input
                id="contact-phone"
                v-model="form.phone"
                type="tel"
                required
                :placeholder="siteConfig.primaryPhone || '+63 9XX XXX XXXX'"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all"
                :class="{ 'border-rose-400 ring-1 ring-rose-400': errors.phone }"
              />
              <p v-if="errors.phone" class="text-[11px] text-rose-500 mt-1">{{ errors.phone }}</p>
            </div>

            <div>
              <label for="contact-tour" class="block text-xs font-bold text-slate-700 mb-1">
                Tour Package of Interest
              </label>
              <select
                id="contact-tour"
                v-model="form.tour"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all bg-white"
              >
                <option value="">Custom Multi-Day / General Inquiry</option>
                <!-- Gene - Dec, 24, 2026: include GENE-TP package codes in dropdown values and labels -->
                <!--
                <option v-for="t in tourPackages" :key="t.id" :value="t.title">
                  {{ t.title }}
                </option>
                -->
                <option
                  v-for="t in tourPackages"
                  :key="t.id"
                  :value="t.code ? `${t.code} - ${t.title}` : t.title"
                >
                  {{ t.code ? `${t.code} - ` : '' }}{{ t.title }}
                </option>
              </select>
            </div>
          </div>

          <!-- Travel Date & Party Size -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="contact-date" class="block text-xs font-bold text-slate-700 mb-1">
                Preferred Travel Date <span class="text-rose-500">*</span>
              </label>
              <input
                id="contact-date"
                v-model="form.date"
                type="date"
                :min="minDate"
                required
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all"
                :class="{ 'border-rose-400 ring-1 ring-rose-400': errors.date }"
              />
              <p v-if="errors.date" class="text-[11px] text-rose-500 mt-1">{{ errors.date }}</p>
            </div>

            <div>
              <label for="contact-guests" class="block text-xs font-bold text-slate-700 mb-1">
                Number of Guests
              </label>
              <div class="flex items-center gap-2">
                <input
                  id="contact-guests"
                  v-model.number="form.guests"
                  type="number"
                  min="1"
                  max="50"
                  class="w-24 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all font-bold"
                />
                <span class="text-xs text-slate-500">Dedicated private vehicle</span>
              </div>
            </div>
          </div>

          <!-- Notes / Custom Request -->
          <div>
            <label for="contact-notes" class="block text-xs font-bold text-slate-700 mb-1">
              Your Questions or Custom Itinerary Details
            </label>
            <textarea
              id="contact-notes"
              v-model="form.notes"
              rows="4"
              placeholder="Tell us about your flight arrival time, hotel pickup location, luggage count, or specific places you want to visit..."
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all resize-none"
            ></textarea>
          </div>

          <!-- No Upfront Payment Notice -->
          <!-- Gene - Dec, 25, 2026: align notice with cancellation FAQ policy -->
          <div class="p-3 bg-amber-50/70 border border-amber-200/60 rounded-xl flex items-start gap-2.5 text-xs text-amber-900">
            <ShieldCheck class="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <!-- <strong>Zero-Risk Guarantee:</strong> No credit card or upfront deposit required for initial quotes. Free cancellation up to 48 hours before pickup. -->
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

          <!-- Submit Buttons -->
          <div class="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <!--
            <button
              type="submit"
              class="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-coral-500 hover:bg-coral-600 active:scale-95 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Mail class="w-4 h-4" />
              <span>Submit Inquiry</span>
            </button>
            -->
            <button
              type="submit"
              :disabled="isSending"
              class="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-coral-500 hover:bg-coral-600 disabled:opacity-60 disabled:cursor-wait active:scale-95 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Loader2 v-if="isSending" class="w-4 h-4 animate-spin" />
              <Mail v-else class="w-4 h-4" />
              <span>{{ isSending ? 'Sending...' : 'Submit Inquiry' }}</span>
            </button>

            <!-- Gene - Dec, 30, 2026: restore env-driven WhatsApp send option next to Submit Inquiry -->
            <button
              v-if="siteConfig.whatsappNumber"
              type="button"
              class="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              @click="handleDirectWhatsApp"
            >
              <MessageSquare class="w-4 h-4" />
              <span>Send via WhatsApp</span>
            </button>
            <a
              v-else-if="siteConfig.primaryPhone"
              :href="`tel:+${siteConfig.primaryDigits}`"
              class="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Phone class="w-4 h-4" />
              <span>Call Hotline</span>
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

    <!-- Gene - Dec, 25, 2026: replace partner street map iframe with interactive 4-island coverage card -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <div class="lg:col-span-8 bg-gradient-to-br from-ocean-950 via-ocean-900 to-jungle-950 text-white rounded-3xl overflow-hidden shadow-sm p-6 sm:p-8 flex flex-col justify-between gap-6">
        <div class="space-y-3">
          <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ocean-200 bg-white/10 border border-white/15 px-3 py-1 rounded-full">
            <MapIcon class="w-3.5 h-3.5" />
            <span>4-Island Route Coverage</span>
          </span>
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-white">
            Interactive 4-Island Coverage Map
          </h2>
          <p class="text-sm text-ocean-100/90 max-w-xl leading-relaxed">
            Explore our pinned tourist spots, arrival airports, seaports, RoRo ferry routes, and well-known hotel pickup zones across Cebu, Bohol, Negros (Dumaguete &amp; Sipalay), and Siquijor.
          </p>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div class="rounded-2xl bg-white/10 border border-white/15 p-3">
            <p class="font-extrabold text-white">Cebu</p>
            <p class="text-ocean-200 text-[11px] mt-0.5">City, Oslob, Moalboal</p>
          </div>
          <div class="rounded-2xl bg-white/10 border border-white/15 p-3">
            <p class="font-extrabold text-white">Bohol</p>
            <p class="text-ocean-200 text-[11px] mt-0.5">Tagbilaran &amp; Panglao</p>
          </div>
          <div class="rounded-2xl bg-white/10 border border-white/15 p-3">
            <p class="font-extrabold text-white">Negros</p>
            <p class="text-ocean-200 text-[11px] mt-0.5">Dumaguete &amp; Sipalay</p>
          </div>
          <div class="rounded-2xl bg-white/10 border border-white/15 p-3">
            <p class="font-extrabold text-white">Siquijor</p>
            <p class="text-ocean-200 text-[11px] mt-0.5">San Juan, Lazi &amp; Falls</p>
          </div>
        </div>

        <div>
          <RouterLink
            to="/maps"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-coral-500 hover:bg-coral-600 text-white font-bold text-sm shadow transition-colors"
          >
            <MapIcon class="w-4 h-4" />
            <span>Open Interactive Map</span>
          </RouterLink>
        </div>
      </div>

      <div class="lg:col-span-4 flex flex-col gap-4">
        <div class="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex-1 space-y-2">
          <span class="text-xs font-bold uppercase tracking-wider text-ocean-600">Mission</span>
          <p class="text-sm text-slate-700 leading-relaxed">{{ siteConfig.mission }}</p>
        </div>
        <div class="bg-gradient-to-br from-ocean-950 via-ocean-900 to-jungle-900 text-white rounded-3xl p-6 shadow-sm flex-1 space-y-2">
          <span class="text-xs font-bold uppercase tracking-wider text-ocean-300">Vision</span>
          <p class="text-sm text-ocean-50 leading-relaxed">{{ siteConfig.vision }}</p>
        </div>
      </div>
    </section>

    <!-- FAQS ACCORDION SECTION -->
    <section class="max-w-4xl mx-auto space-y-8 pt-8">
      <div class="text-center space-y-2">
        <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3.5 py-1 rounded-full border border-ocean-100">
          Frequently Asked Questions
        </span>
        <h2 class="font-display text-2xl sm:text-4xl font-bold text-ocean-950">
          Everything You Need to Know
        </h2>
        <p class="text-xs sm:text-sm text-slate-600">
          Clear answers regarding payment options, cancellation, pickup points, and tour policies.
        </p>
      </div>

      <!-- Accordion Items -->
      <div class="space-y-3">
        <div
          v-for="(faq, idx) in faqs"
          :key="idx"
          class="bg-white rounded-2xl border overflow-hidden shadow-sm transition-all"
          :class="openFaqIndex === idx ? 'border-ocean-300 shadow-md shadow-ocean-950/5' : 'border-sand-200/90 hover:border-ocean-200'"
        >
          <button
            type="button"
            class="w-full p-5 text-left font-bold text-sm sm:text-base text-slate-900 flex items-center justify-between gap-4 hover:text-ocean-600 transition-colors focus:outline-none"
            :aria-expanded="openFaqIndex === idx"
            @click="toggleFaq(idx)"
          >
            <span>{{ faq.question }}</span>
            <ChevronDown
              class="w-5 h-5 text-slate-400 shrink-0 transform transition-transform duration-200"
              :class="{ 'rotate-180 text-ocean-600': openFaqIndex === idx }"
            />
          </button>

          <Transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-1"
          >
            <div
              v-if="openFaqIndex === idx"
              class="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3"
            >
              {{ faq.answer }}
            </div>
          </Transition>
        </div>
      </div>
    </section>
  </div>
  </div>
</template>

<script setup lang="ts">
// Gene - Oct 1, 2026: ContactView controller managing inquiry validation, submission feedback, and FAQ accordion toggles.
import { ref, reactive, computed, onMounted } from 'vue'
import {
  // MessageSquare,
  Phone,
  Mail,
  MapPin,
  Map as MapIcon,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  // Gene - Dec, 30, 2026: enable MessageSquare and Send icons for WhatsApp and Messenger cards
  MessageSquare,
  Send,
  Loader2,
  AlertCircle
} from 'lucide-vue-next'
// Gene - Dec, 24, 2026: support ?tour= preselection when arriving from tour or map links
// Gene - Dec, 25, 2026: import RouterLink for the interactive coverage map button
import { useRoute, RouterLink } from 'vue-router'
import { tourPackages } from '../data/tours'
// Gene - Dec, 24, 2026: wire ContactView WhatsApp, mailto referral, and FAQPage SEO schema
import { siteConfig } from '../data/siteConfig'
// Gene - Dec, 25, 2026: reuse shared contactFaqs so ContactView and global search stay in sync
import { contactFaqs } from '../data/faqs'
import { applySeo, buildFaqSchema } from '../composables/useSeo'
// Gene - Dec, 24, 2026: send contact form emails directly through FormSubmit AJAX
import { sendInquiryEmail } from '../composables/useInquiryEmail'
// Gene - Dec, 31, 2026: record contact inquiries and WhatsApp clicks in Supabase lead ledger
import { captureLeadToApi, captureWhatsAppLead } from '../composables/useLeadCapture'
// Gene - Dec, 30, 2026: track contact form submissions and chat clicks
import { trackEvent } from '../composables/useAnalytics'

// Gene - Dec, 30, 2026: build env-driven Genexis Travel WhatsApp link
// const generalWhatsAppUrl = siteConfig.buildWhatsAppUrl(
//   'Hello Cebu Bohol Adventure! I have an inquiry.'
// )
const generalWhatsAppUrl = siteConfig.buildWhatsAppUrl(
  'Hello Genexis Travel! I have a private tour inquiry.'
)

const route = useRoute()

// Gene - Dec, 24, 2026: use local calendar date instead of UTC to avoid off-by-one min dates
/*
const minDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().split('T')[0]
})
*/
const minDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const y = tomorrow.getFullYear()
  const m = String(tomorrow.getMonth() + 1).padStart(2, '0')
  const d = String(tomorrow.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
})

const form = reactive({
  name: '',
  email: '',
  phone: '',
  tour: '',
  date: minDate.value,
  guests: 2,
  notes: ''
})

const errors = reactive({
  name: '',
  email: '',
  phone: '',
  date: ''
})

const isSubmitted = ref(false)
const isSending = ref(false)
const sendError = ref('')
const refId = ref('')
const lastMailtoUrl = ref('')
const lastGmailUrl = ref('')

const openFaqIndex = ref<number | null>(0)

function toggleFaq(idx: number) {
  openFaqIndex.value = openFaqIndex.value === idx ? null : idx
}

// Gene - Dec, 25, 2026: pull FAQs from shared src/data/faqs.ts
/*
const faqs = [
  {
    question: 'How do booking confirmations and payments work?',
    answer: 'A booking request on this website does not charge a card. Once our office confirms your travel date and current rate, you can secure the booking with at least a 20% deposit through the payment options we send you.'
  },
  {
    question: 'What is your cancellation and weather refund policy?',
    answer: 'Changes and cancellations are handled directly with our office by phone or email so any refund is confirmed with your booking. Tours may be rescheduled due to weather or coast guard advisories for safety.'
  },
  {
    question: 'Where can our group be picked up and dropped off?',
    // Gene - Dec, 25, 2026: include Dumaguete/Dauin and Siquijor pickups
    answer: 'Pickup covers Lapu-Lapu / Mactan, Mandaue, Cebu City, and CEB Airport for Cebu tours; Panglao Island and Tagbilaran Seaport for Bohol tours; Dumaguete City, Sibulan Port, DGT Airport, and Dauin for Negros routes; and Siquijor Port, Larena Port, or San Juan resorts on Siquijor.'
  },
  {
    question: 'How do I verify your ground partners and permits?',
    // Gene - Dec, 25, 2026: describe regional partner setup instead of claiming raw hosted permit scans
    answer: 'Genexis Travel is run by Gene and Bry and coordinates directly with vetted regional partners: Cebu Bohol Adventure and DOT-accredited land transport operator E.S. Happy Tours and Transport Services handle Cebu, Bohol, and Siquijor, while Travel Star Tours covers Dumaguete, Apo Island, and Sipalay. Partner permit copies are available on request when confirming your booking.'
  },
  {
    question: 'Can we store our suitcases and luggage inside the van?',
    answer: 'Yes. Because tours run with a private air-conditioned vehicle, luggage stays safely inside the van watched by your driver during stops.'
  },
  {
    question: 'Who can join Kawasan Falls canyoneering?',
    // Gene - Dec, 25, 2026: remove reference to hidden South Cebu combo day
    answer: 'The Kawasan Falls canyoneering day tour is for guests 12 years old and above who can swim. If you prefer a relaxed visit without jumping or trekking, ask us for a falls-only option on your quote.'
  }
]
*/
const faqs = contactFaqs

onMounted(() => {
  const tourParam = route.query.tour
  if (typeof tourParam === 'string' && tourParam.trim()) {
    const q = tourParam.trim().toLowerCase()
    const match = tourPackages.find(
      t => t.slug.toLowerCase() === q || t.code?.toLowerCase() === q || t.title.toLowerCase() === q
    )
    if (match) {
      form.tour = match.code ? `${match.code} - ${match.title}` : match.title
    }
  }
  applySeo({
    // Gene - Dec, 24, 2026: rebrand /contact SEO title and description to Genexis Travel
    // Gene - Dec, 25, 2026: drop Lapu-Lapu City wording to match partner-based coverage in router and prerender-seo
    // title: 'Contact, Bookings & FAQ | Cebu Bohol Adventure',
    // description: 'Call or email Cebu Bohol Adventure in Lapu-Lapu City. Send your travel date, pickup point, and group size for a custom quote.',
    // description: 'Call or email Genexis Travel in Lapu-Lapu City. Send your travel date, pickup point, and group size for a custom quote.',
    title: 'Contact, Bookings & FAQ | Genexis Travel',
    description: 'Call or email Genexis Travel for private tours in Cebu, Bohol, Negros (Dumaguete & Sipalay), and Siquijor.',
    canonicalPath: '/contact',
    schema: buildFaqSchema(faqs)
  })
})

function validate(): boolean {
  let valid = true
  errors.name = ''
  errors.email = ''
  errors.phone = ''
  errors.date = ''

  if (!form.name.trim()) {
    errors.name = 'Please provide your full name.'
    valid = false
  }

  if (!form.email || !form.email.includes('@') || !form.email.includes('.')) {
    errors.email = 'Please provide a valid email address.'
    valid = false
  }

  if (!form.phone.trim() || form.phone.trim().length < 7) {
    // errors.phone = 'Please provide a valid phone or WhatsApp number.'
    errors.phone = 'Please provide a valid phone number.'
    valid = false
  }

  if (!form.date) {
    errors.date = 'Please select a preferred travel date.'
    valid = false
  }

  return valid
}

/*
function handleSubmit() {
  if (!validate()) return
  refId.value = `CB-${Math.floor(100000 + Math.random() * 900000)}`
  const body = [
    `Reference ID: ${refId.value}`,
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Phone / WhatsApp: ${form.phone}`,
    `Tour: ${form.tour || 'Custom Multi-Day / General Inquiry'}`,
    `Travel Date: ${form.date}`,
    `Guests: ${form.guests}`,
    ...(form.notes.trim() ? [`Notes: ${form.notes.trim()}`] : [])
  ].join('\n')
  lastMailtoUrl.value = siteConfig.buildMailtoUrl(
    `Tour Inquiry (${refId.value}) from ${form.name}`,
    body
  )
  isSubmitted.value = true
  if (typeof window !== 'undefined') {
    window.location.href = lastMailtoUrl.value
  }
}
*/
// Gene - Dec, 24, 2026: send contact form inquiry via FormSubmit AJAX with Gmail web/mailto fallbacks
async function handleSubmit() {
  if (isSending.value || !validate()) return
  sendError.value = ''
  isSending.value = true
  // Gene - Dec, 24, 2026: switch contact inquiry ref prefix to GENE-
  // const generatedRef = `CB-${Math.floor(100000 + Math.random() * 900000)}`
  const generatedRef = `GENE-${Math.floor(100000 + Math.random() * 900000)}`
  refId.value = generatedRef
  const tourTitle = form.tour || 'Custom Multi-Day / General Inquiry'
  const subject = `Tour Inquiry (${generatedRef}) from ${form.name}`
  const body = [
    `Reference ID: ${generatedRef}`,
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    // `Phone / WhatsApp: ${form.phone}`,
    `Phone: ${form.phone}`,
    `Tour: ${tourTitle}`,
    `Travel Date: ${form.date}`,
    `Guests: ${form.guests}`,
    ...(form.notes.trim() ? [`Notes: ${form.notes.trim()}`] : [])
  ].join('\n')

  lastMailtoUrl.value = siteConfig.buildMailtoUrl(subject, body)
  lastGmailUrl.value = siteConfig.buildGmailComposeUrl(subject, body)

  const [apiLead, result] = await Promise.all([
    captureLeadToApi({
      referenceCode: generatedRef,
      channel: 'contact_form',
      tourTitle,
      customerName: form.name,
      customerEmail: form.email,
      customerPhone: form.phone,
      travelDate: form.date,
      guests: form.guests,
      customerNotes: form.notes
    }),
    sendInquiryEmail({
      formType: 'Contact Form',
      referenceId: generatedRef,
      subject,
      customerName: form.name,
      customerEmail: form.email,
      customerPhone: form.phone,
      tourOrService: tourTitle,
      travelDate: form.date,
      guests: form.guests,
      notes: form.notes
    })
  ])

  isSending.value = false
  // if (result.ok) {
  if (result.ok || apiLead.storedInSupabase) {
    trackEvent('inquiry_submitted', {
      form_type: 'contact_form',
      tour_code: form.tour ? form.tour.split(' ')[0] : 'general',
      guests: form.guests
    })
    isSubmitted.value = true
  } else {
    sendError.value = result.message
  }
}

function resetForm() {
  form.name = ''
  form.email = ''
  form.phone = ''
  form.tour = ''
  form.date = minDate.value
  form.guests = 2
  form.notes = ''
  isSubmitted.value = false
  isSending.value = false
  sendError.value = ''
}

/*
const whatsappFollowupUrl = computed(() => {
  const msg = `Hello Cebu Bohol Adventures! I submitted inquiry ${refId.value} for ${form.name} on ${form.date}.`
  return `https://wa.me/639171234567?text=${encodeURIComponent(msg)}`
})

function handleDirectWhatsApp() {
  const msgLines = [
    'Hello Cebu Bohol Adventures!',
    `Name: ${form.name || 'Traveler'}`,
    `Tour: ${form.tour || 'Custom / General Inquiry'}`,
    `Guests: ${form.guests}`,
    `Date: ${form.date || 'TBD'}`
  ]
  if (form.phone) msgLines.push(`Phone: ${form.phone}`)
  if (form.notes) msgLines.push(`Notes: ${form.notes}`)

  const url = `https://wa.me/639171234567?text=${encodeURIComponent(msgLines.join('\n'))}`
  window.open(url, '_blank')
}
*/
// Gene - Dec, 30, 2026: restore WhatsApp helpers with Genexis Travel branding and GENE tracking ref
const whatsappFollowupUrl = computed(() => {
  if (!siteConfig.whatsappNumber) return ''
  const msg = `Hello Genexis Travel! I submitted inquiry ${refId.value} for ${form.name} on ${form.date}.`
  return siteConfig.buildWhatsAppUrl(msg)
})

function handleDirectWhatsApp() {
  if (!siteConfig.whatsappNumber) return
  const generatedRef = refId.value || `GENE-${Math.floor(100000 + Math.random() * 900000)}`
  refId.value = generatedRef
  const msgLines = [
    'Hello Genexis Travel!',
    `Reference ID: ${generatedRef}`,
    `Name: ${form.name || 'Traveler'}`,
    `Tour: ${form.tour || 'Custom / General Inquiry'}`,
    `Guests: ${form.guests}`,
    `Date: ${form.date || 'TBD'}`
  ]
  if (form.phone) msgLines.push(`Phone: ${form.phone}`)
  if (form.notes) msgLines.push(`Notes: ${form.notes}`)

  const url = siteConfig.buildWhatsAppUrl(msgLines.join('\n'))
  if (url && typeof window !== 'undefined') {
    void captureWhatsAppLead({
      referenceCode: generatedRef,
      tourTitle: form.tour || 'Custom / General Inquiry',
      customerName: form.name || 'WhatsApp Inquirer',
      customerEmail: form.email || undefined,
      customerPhone: form.phone,
      travelDate: form.date,
      guests: form.guests,
      customerNotes: form.notes
    })
    trackEvent('whatsapp_click', {
      placement: 'contact_form',
      tour_code: form.tour ? form.tour.split(' ')[0] : 'general',
      guests: form.guests
    })
    window.open(url, '_blank', 'noopener,noreferrer')
  }
}
</script>
