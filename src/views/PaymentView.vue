<!-- Gene - Dec, 24, 2026: restore Xoom and Palawan Express card, replace alert() with copied badge, remove fake DOT claim -->
<!--
Previous PaymentView.vue replaced to bring back Xoom/Palawan remittance option from WP page 1801.
-->
<template>
  <div class="py-12 sm:py-16 space-y-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
    <!-- Header -->
    <div class="text-center max-w-3xl mx-auto">
      <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3.5 py-1.5 rounded-full">
        Payment Options
      </span>
      <h1 class="text-3xl sm:text-5xl font-black text-slate-900 mt-4 tracking-tight">
        Pay Here &amp; Deposit
      </h1>
      <p class="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
        Reserve your tour date with at least a 20% deposit using any option below. Remaining balances can be settled in cash on tour day.
      </p>
    </div>

    <!-- Gene - Dec, 24, 2026: replace partner bank/GCash/PayPal details with contact-first instructions -->
    <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 text-emerald-900 text-xs sm:text-sm">
      <ShieldCheck class="w-6 h-6 text-emerald-600 shrink-0" />
      <div>
        <span class="font-bold">Confirm First Before Paying:</span>
        <!-- Gene - Dec, 24, 2026: remove WhatsApp mention from payment instructions -->
        <!--
        <span class="text-emerald-800 ml-1">We do not collect direct payments on this website. Message or call our team via WhatsApp, phone, or email to confirm your date and rate, then we will send official 20% deposit instructions.</span>
        -->
        <span class="text-emerald-800 ml-1">We do not collect direct payments on this website. Call our phone hotlines or email our team to confirm your date and rate, then we will send official 20% deposit instructions.</span>
      </div>
    </div>

    <!-- Accepted Payment Methods Overview (No Direct Account Numbers Exposed) -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div class="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-ocean-600 text-white font-black text-xs flex items-center justify-center shadow-sm">
              PH
            </div>
            <div>
              <h2 class="text-lg font-extrabold text-slate-900">Bank Transfer</h2>
              <p class="text-xs text-slate-500">Local Philippine bank deposit or online transfer</p>
            </div>
          </div>
          <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 shrink-0">
            0% Fee
          </span>
        </div>
        <p class="text-xs text-slate-600 leading-relaxed pt-1">
          Account details are sent directly by our team once your travel date and package rate are confirmed.
        </p>
      </div>

      <div class="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-blue-600 text-white font-black text-sm flex items-center justify-center shadow-sm">
              G
            </div>
            <div>
              <h2 class="text-lg font-extrabold text-slate-900">GCash / Maya</h2>
              <p class="text-xs text-slate-500">Mobile wallet transfer</p>
            </div>
          </div>
          <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 shrink-0">
            Fast Transfer
          </span>
        </div>
        <p class="text-xs text-slate-600 leading-relaxed pt-1">
          Ask us for our active mobile wallet number and reference instructions after confirming your booking slot.
        </p>
      </div>

      <div class="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-2.5">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
            <Banknote class="w-5 h-5" />
          </div>
          <div>
            <h2 class="text-lg font-extrabold text-slate-900">Money Remittance</h2>
            <p class="text-xs text-slate-500">Xoom, Palawan Express, or local remittance centers</p>
          </div>
        </div>
        <p class="text-xs text-slate-600 leading-relaxed pt-1">
          Ideal for overseas or cash-based guests. We provide the exact receiver details upon booking confirmation.
        </p>
      </div>

      <div class="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-sky-700 text-white flex items-center justify-center shadow-sm">
              <CreditCard class="w-5 h-5" />
            </div>
            <div>
              <h2 class="text-lg font-extrabold text-slate-900">Card / Online Payment</h2>
              <p class="text-xs text-slate-500">Visa, Mastercard &amp; online wallets</p>
            </div>
          </div>
          <span class="text-[10px] font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200 shrink-0">
            5% Fee
          </span>
        </div>
        <!--
        <p class="text-xs text-slate-600 leading-relaxed pt-1">
          Request an official online payment link from our team via email or WhatsApp once your itinerary is finalized.
        </p>
        -->
        <p class="text-xs text-slate-600 leading-relaxed pt-1">
          Request an official online payment link from our team by email or phone once your itinerary is finalized.
        </p>
      </div>
    </div>

    <!-- Step-by-Step Instructions -->
    <div class="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6">
      <h3 class="text-xl font-extrabold text-white flex items-center gap-2">
        <CheckCircle class="w-6 h-6 text-emerald-400" />
        Reservation &amp; Confirmation Steps
      </h3>

      <div class="grid grid-cols-1 sm:grid-cols-4 gap-6 text-xs sm:text-sm">
        <div class="space-y-2">
          <div class="w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center font-bold">1</div>
          <h4 class="font-bold text-white">Confirm Tour Dates</h4>
          <!-- Gene - Dec, 24, 2026: use GTPxx package code prefix -->
          <!-- <p class="text-slate-300 text-xs">Finalize your package code (GENE-TPxx), date, pickup hotel, and headcount with us.</p> -->
          <p class="text-slate-300 text-xs">Finalize your package code (GTPxx), date, pickup hotel, and headcount with us.</p>
        </div>
        <div class="space-y-2">
          <div class="w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center font-bold">2</div>
          <h4 class="font-bold text-white">Get Payment Details</h4>
          <!-- <p class="text-slate-300 text-xs">We send official 20% deposit instructions straight to your email or WhatsApp.</p> -->
          <p class="text-slate-300 text-xs">We send official 20% deposit instructions straight to your email or by phone.</p>
        </div>
        <div class="space-y-2">
          <div class="w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center font-bold">3</div>
          <h4 class="font-bold text-white">Share Receipt</h4>
          <!-- <p class="text-slate-300 text-xs">Send a photo or screenshot of the slip/reference via WhatsApp or email.</p> -->
          <p class="text-slate-300 text-xs">Send a photo or screenshot of the slip/reference by email or confirm by phone.</p>
        </div>
        <div class="space-y-2">
          <div class="w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center font-bold">4</div>
          <h4 class="font-bold text-white">Get Pickup Details</h4>
          <p class="text-slate-300 text-xs">Receive your confirmed booking reference along with driver and pickup details.</p>
        </div>
      </div>

      <div class="pt-6 border-t border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="text-xs text-slate-400">
          Ready to confirm or request payment details? Reach us at
          <a
            :href="`tel:+${siteConfig.primaryDigits}`"
            class="font-bold text-slate-200 hover:text-ocean-300 underline"
          >
            {{ siteConfig.primaryPhone }}
          </a>
          /
          <a
            :href="`tel:+${siteConfig.secondaryDigits}`"
            class="font-bold text-slate-200 hover:text-ocean-300 underline"
          >
            {{ siteConfig.secondaryPhone }}
          </a>
          or
          <a
            :href="siteConfig.buildMailtoUrl('Payment Instructions Request')"
            class="font-bold text-slate-200 hover:text-ocean-300 underline break-all"
          >
            {{ siteConfig.inquiryEmailDisplay }}
          </a>
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <!-- Gene - Dec, 24, 2026: hide WhatsApp button on payment page -->
          <!--
          <a
            :href="proofWhatsAppUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2.5 rounded-xl font-bold text-xs transition-colors"
          >
            <MessageCircle class="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
          -->
          <a
            :href="`tel:+${siteConfig.primaryDigits}`"
            class="inline-flex items-center gap-2 bg-ocean-600 hover:bg-ocean-500 text-white px-4 py-2.5 rounded-xl font-bold text-xs transition-colors"
          >
            <Phone class="w-4 h-4" />
            <span>Call Hotline</span>
          </a>
          <a
            :href="siteConfig.buildMailtoUrl('Payment Instructions Request')"
            class="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-4 py-2.5 rounded-xl font-bold text-xs transition-colors"
          >
            <Mail class="w-4 h-4" />
            <span>Email Us</span>
          </a>
          <button
            type="button"
            class="inline-flex items-center gap-2 bg-coral-500 hover:bg-coral-600 text-white px-4 py-2.5 rounded-xl font-bold text-xs transition-colors"
            @click="openBookingModal(undefined, 2, 'Payment Instructions Request')"
          >
            <Calendar class="w-4 h-4" />
            <span>Booking Form</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: contact-first payment page without exposing partner bank/GCash/PayPal accounts
import {
  ShieldCheck,
  CreditCard,
  CheckCircle,
  // MessageCircle,
  Banknote,
  Phone,
  Mail,
  Calendar
} from 'lucide-vue-next'
import { siteConfig } from '../data/siteConfig'
import { useBookingModal } from '../composables/useBookingModal'

const { openBookingModal } = useBookingModal()

// Gene - Dec, 24, 2026: hide WhatsApp payment link for now
// const proofWhatsAppUrl = siteConfig.buildWhatsAppUrl(
//   'Hello Cebu Bohol Adventure! I would like to confirm my tour booking and request official payment instructions.'
// )

/*
Previous PaymentView.vue kept before switching to contact-first deposit flow:
<!-- Gene - Dec, 24, 2026: restore Xoom and Palawan Express card, replace alert() with copied badge, remove fake DOT claim -->
<!--
Previous PaymentView.vue replaced to bring back Xoom/Palawan remittance option from WP page 1801.
-->
<template>
  <div class="py-12 sm:py-16 space-y-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
    <!-- Header -->
    <div class="text-center max-w-3xl mx-auto">
      <span class="text-xs font-bold uppercase tracking-wider text-ocean-600 bg-ocean-50 px-3.5 py-1.5 rounded-full">
        Payment Options
      </span>
      <h1 class="text-3xl sm:text-5xl font-black text-slate-900 mt-4 tracking-tight">
        Pay Here &amp; Deposit
      </h1>
      <p class="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
        Reserve your tour date with at least a 20% deposit using any option below. Remaining balances can be settled in cash on tour day.
      </p>
    </div>

    <!-- Confirmation Assurance Banner -->
    <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 text-emerald-900 text-xs sm:text-sm">
      <ShieldCheck class="w-6 h-6 text-emerald-600 shrink-0" />
      <div>
        <span class="font-bold">Official Booking Confirmation:</span>
        <span class="text-emerald-800 ml-1">Send a photo or screenshot of your transfer receipt to our team via WhatsApp, Messenger, or email so we can lock in your driver and pickup schedule.</span>
      </div>
    </div>

    <!-- Payment Methods Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      <!-- Method 1: BPI Bank Transfer -->
      <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6 relative overflow-hidden">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-red-600 text-white font-black text-sm flex items-center justify-center shadow-sm">
              BPI
            </div>
            <div>
              <h2 class="text-lg font-extrabold text-slate-900">Deposit or Bank Transfer</h2>
              <p class="text-xs text-slate-500">{{ siteConfig.payment.bpi.bankName }}</p>
            </div>
          </div>
          <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            0% Fee
          </span>
        </div>

        <div class="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/80 space-y-3 font-mono text-xs sm:text-sm">
          <div>
            <span class="text-slate-500 block text-[11px] font-sans">Account Name:</span>
            <span class="font-bold text-slate-900 select-all">{{ siteConfig.payment.bpi.accountName }}</span>
          </div>

          <div class="pt-2 border-t border-slate-200">
            <span class="text-slate-500 block text-[11px] font-sans">Account No.:</span>
            <div class="flex items-center justify-between gap-2">
              <span class="font-black text-base sm:text-lg text-slate-900 select-all tracking-wider">
                {{ siteConfig.payment.bpi.accountNumber }}
              </span>
              <button
                type="button"
                class="px-3 py-1 rounded-lg text-xs font-sans font-bold border transition-colors"
                :class="copiedKey === 'bpi' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'"
                @click="copyValue('bpi', siteConfig.payment.bpi.accountNumberRaw)"
              >
                {{ copiedKey === 'bpi' ? 'Copied!' : 'Copy' }}
              </button>
            </div>
          </div>

          <div class="pt-2 border-t border-slate-200">
            <span class="text-slate-500 block text-[11px] font-sans">Account Type:</span>
            <span class="font-semibold text-slate-800">{{ siteConfig.payment.bpi.accountType }}</span>
          </div>
        </div>
      </div>

      <!-- Method 2: GCash / Maya -->
      <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-blue-600 text-white font-black text-sm flex items-center justify-center shadow-sm">
              G
            </div>
            <div>
              <h2 class="text-lg font-extrabold text-slate-900">GCash / Maya</h2>
              <p class="text-xs text-slate-500">Mobile Wallet Transfer</p>
            </div>
          </div>
          <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            Fast Transfer
          </span>
        </div>

        <div class="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/80 space-y-3 font-mono text-xs sm:text-sm">
          <div>
            <span class="text-slate-500 block text-[11px] font-sans">Registered Name:</span>
            <span class="font-bold text-slate-900 select-all">{{ siteConfig.payment.gcash.accountName }}</span>
          </div>

          <div class="pt-2 border-t border-slate-200">
            <span class="text-slate-500 block text-[11px] font-sans">Mobile Number:</span>
            <div class="flex items-center justify-between gap-2">
              <span class="font-black text-base sm:text-lg text-slate-900 select-all tracking-wider">
                {{ siteConfig.payment.gcash.mobileDisplay }}
              </span>
              <button
                type="button"
                class="px-3 py-1 rounded-lg text-xs font-sans font-bold border transition-colors"
                :class="copiedKey === 'gcash' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'"
                @click="copyValue('gcash', siteConfig.payment.gcash.mobileRaw)"
              >
                {{ copiedKey === 'gcash' ? 'Copied!' : 'Copy' }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Method 3: Xoom or Palawan Express Pera Padala (restored from WP page 1801) -->
      <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5 md:col-span-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
              <Banknote class="w-5 h-5" />
            </div>
            <div>
              <h2 class="text-lg font-extrabold text-slate-900">Send Money through Xoom or Palawan Express</h2>
              <p class="text-xs text-slate-500">Money remittance options for local and overseas guests</p>
            </div>
          </div>
        </div>

        <div class="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-1 text-xs sm:text-sm">
            <p class="text-slate-500 text-xs">Receiver's Name:</p>
            <p class="font-extrabold text-slate-900 text-base select-all">{{ siteConfig.payment.remittance.receiverName }}</p>
            <p class="text-xs text-slate-500">Send the control / transaction code to our team after sending.</p>
          </div>
          <div class="flex flex-wrap items-center gap-3 shrink-0">
            <a
              :href="siteConfig.payment.remittance.xoomUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Xoom Info</span>
              <ExternalLink class="w-3.5 h-3.5" />
            </a>
            <a
              :href="siteConfig.payment.remittance.palawanUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Palawan Express Info</span>
              <ExternalLink class="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <!-- Method 4: PayPal & Major Credit Cards -->
      <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6 md:col-span-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-sky-700 text-white font-black text-sm flex items-center justify-center shadow-sm">
              PP
            </div>
            <div>
              <h2 class="text-lg font-extrabold text-slate-900">PayPal &amp; Major Credit / Debit Cards</h2>
              <p class="text-xs text-slate-500">Visa, Mastercard, American Express, Discover</p>
            </div>
          </div>
          <span class="text-xs text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 w-fit">
            * {{ siteConfig.payment.paypal.feeNote }}
          </span>
        </div>

        <div class="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div class="text-xs text-slate-600 max-w-xl">
            <p class="font-semibold text-slate-800 mb-1">Online Payment Note:</p>
            <p>Payments made via PayPal, credit, or debit card carry a 5% service fee. A PayPal account is not required to check out.</p>
          </div>

          <form action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_blank" class="shrink-0">
            <input type="hidden" name="cmd" value="_s-xclick" />
            <input type="hidden" name="hosted_button_id" :value="siteConfig.payment.paypal.hostedButtonId" />
            <button
              type="submit"
              class="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-500 active:scale-95 text-slate-900 font-extrabold text-sm shadow-sm transition-all flex items-center gap-2"
            >
              <CreditCard class="w-4 h-4 text-slate-900" />
              <span>Pay with PayPal / Card</span>
            </button>
          </form>
        </div>
      </div>
    </div>

    <!-- Step-by-Step Instructions -->
    <div class="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6">
      <h3 class="text-xl font-extrabold text-white flex items-center gap-2">
        <CheckCircle class="w-6 h-6 text-emerald-400" />
        Reservation &amp; Confirmation Steps
      </h3>

      <div class="grid grid-cols-1 sm:grid-cols-4 gap-6 text-xs sm:text-sm">
        <div class="space-y-2">
          <div class="w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center font-bold">1</div>
          <h4 class="font-bold text-white">Confirm Tour Dates</h4>
          <p class="text-slate-300 text-xs">Finalize your package, date, pickup hotel, and headcount with our team.</p>
        </div>
        <div class="space-y-2">
          <div class="w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center font-bold">2</div>
          <h4 class="font-bold text-white">Send 20% Deposit</h4>
          <p class="text-slate-300 text-xs">Deposit at least 20% through BPI, GCash, Xoom, Palawan, or PayPal.</p>
        </div>
        <div class="space-y-2">
          <div class="w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center font-bold">3</div>
          <h4 class="font-bold text-white">Share Receipt</h4>
          <p class="text-slate-300 text-xs">Send a photo or screenshot of the slip/reference via WhatsApp, Messenger, or email.</p>
        </div>
        <div class="space-y-2">
          <div class="w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center font-bold">4</div>
          <h4 class="font-bold text-white">Get Pickup Details</h4>
          <p class="text-slate-300 text-xs">Receive confirmation along with your driver and pickup schedule.</p>
        </div>
      </div>

      <div class="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <!-- Gene - Dec, 24, 2026: link payment proof email directly through buildMailtoUrl with configured To/CC -->
        <div class="text-xs text-slate-400">
          Questions or already sent your deposit? Reach us at <strong class="text-slate-200">{{ siteConfig.primaryPhone }}</strong> or
          <a
            :href="siteConfig.buildMailtoUrl('Payment Deposit Proof')"
            class="font-bold text-slate-200 hover:text-ocean-300 underline break-all"
          >
            {{ siteConfig.inquiryEmailDisplay }}
          </a>
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <a
            :href="proofWhatsAppUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold text-xs transition-colors"
          >
            <MessageCircle class="w-4 h-4" />
            <span>Send Proof on WhatsApp</span>
          </a>
          <a
            :href="siteConfig.social.messenger"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 bg-[#0084FF] hover:bg-[#0073e6] text-white px-5 py-2.5 rounded-xl font-bold text-xs transition-colors"
          >
            <Send class="w-4 h-4" />
            <span>FB Messenger</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

< script setup lang="ts">
// Gene - Dec, 24, 2026: inline copied feedback and real payment details from siteConfig
import { ref } from 'vue'
import {
  ShieldCheck,
  CreditCard,
  CheckCircle,
  MessageCircle,
  Banknote,
  ExternalLink,
  Send
} from 'lucide-vue-next'
import { siteConfig } from '../data/siteConfig'

const copiedKey = ref<string | null>(null)

const proofWhatsAppUrl = siteConfig.buildWhatsAppUrl(
  // 'Hello Cebu Bohol Adventure! I have sent my deposit payment. Here is my proof of payment:'
  'Hello Genexis Travel! I have sent my deposit payment. Here is my proof of payment:'
)

function copyValue(key: string, text: string) {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(text)
    copiedKey.value = key
    window.setTimeout(() => {
      if (copiedKey.value === key) copiedKey.value = null
    }, 2000)
  }
}
< /script>

*/
</script>
