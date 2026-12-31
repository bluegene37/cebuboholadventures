<template>
  <!-- Gene - Dec, 31, 2026: private Partner Dispatch & Commission Ledger portal (/admin) -->
  <div class="min-h-screen bg-sand-50 py-8 sm:py-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <!-- Header Strip -->
      <div class="bg-gradient-to-r from-ocean-950 via-ocean-900 to-jungle-950 rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
        <div class="space-y-1">
          <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-white/15">
            <ShieldCheck class="w-3.5 h-3.5" />
            <span>{{ isSandboxMode ? 'Local Preview Sandbox' : 'Supabase Live Ledger' }}</span>
          </span>
          <h1 class="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
            Partner Dispatch &amp; Referral Commission Portal
          </h1>
          <p class="text-xs sm:text-sm text-ocean-100/85">
            Review incoming GENE-xxxxxx inquiries, send 1-click booking sheets to regional ground partners, and track referral payouts.
          </p>
        </div>

        <div class="flex items-center gap-2.5 shrink-0">
          <button
            v-if="isAuthenticated || isSandboxMode"
            type="button"
            class="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-colors inline-flex items-center gap-1.5"
            @click="refreshLedger"
          >
            <RefreshCw class="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>

          <button
            v-if="isAuthenticated"
            type="button"
            class="px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 border border-rose-300/30 text-xs font-bold text-rose-100 transition-colors inline-flex items-center gap-1.5"
            @click="handleSignOut"
          >
            <LogOut class="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <!-- Auth / Setup Gate -->
      <div
        v-if="!isAuthenticated && !isSandboxMode"
        class="max-w-xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6"
      >
        <template v-if="supabaseConfigured">
          <div class="space-y-1.5">
            <h2 class="font-display text-xl font-bold text-ocean-950">Admin Sign In</h2>
            <p class="text-xs sm:text-sm text-slate-600">
              Sign in with an allowlisted Genexis Travel admin email (`public.admin_users`).
            </p>
          </div>

          <form class="space-y-4" @submit.prevent="handlePasswordLogin">
            <div>
              <label for="admin-email" class="block text-xs font-bold text-slate-700 mb-1">Admin Email</label>
              <input
                id="admin-email"
                v-model="authEmail"
                type="email"
                required
                placeholder="admin@genexistravel.com"
                class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500"
              />
            </div>

            <div>
              <label for="admin-password" class="block text-xs font-bold text-slate-700 mb-1">
                Password (leave blank for Magic Link)
              </label>
              <input
                id="admin-password"
                v-model="authPassword"
                type="password"
                placeholder="••••••••"
                class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-500"
              />
            </div>

            <p v-if="authMessage" class="text-xs font-semibold" :class="authError ? 'text-rose-600' : 'text-emerald-700'">
              {{ authMessage }}
            </p>

            <div class="flex flex-col sm:flex-row gap-2.5">
              <button
                type="submit"
                :disabled="authLoading"
                class="flex-1 py-3 px-4 rounded-xl bg-ocean-600 hover:bg-ocean-700 disabled:opacity-50 text-white font-bold text-xs transition-colors"
              >
                {{ authPassword ? 'Sign In with Password' : 'Send Magic Sign-In Link' }}
              </button>
              <button
                type="button"
                class="py-3 px-4 rounded-xl bg-sand-100 hover:bg-sand-200 text-ocean-950 font-bold text-xs transition-colors"
                @click="enterSandboxMode"
              >
                Open Preview Sandbox
              </button>
            </div>
          </form>
        </template>

        <template v-else>
          <div class="space-y-2">
            <span class="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
              Supabase Env Not Linked Yet
            </span>
            <h2 class="font-display text-xl font-bold text-ocean-950 pt-1">
              Connect Supabase (`genexis.dev` · `ap-southeast-1`)
            </h2>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and server-only `SUPABASE_SERVICE_ROLE_KEY` in Vercel Environment Variables (and `.env.local` for local dev), then apply `supabase/migrations/0001_leads_and_partners.sql`.
            </p>
          </div>

          <button
            type="button"
            class="w-full py-3.5 px-5 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white font-bold text-sm transition-colors"
            @click="enterSandboxMode"
          >
            Open Local Preview Sandbox (Test Dispatch &amp; Commissions Now)
          </button>
        </template>
      </div>

      <!-- Main Ledger Workspace -->
      <template v-else>
        <!-- KPI Summary Row -->
        <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm">
            <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">New Leads</span>
            <p class="text-2xl font-extrabold text-ocean-950 mt-1 tabular-nums">{{ kpis.newCount }}</p>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm">
            <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Dispatched</span>
            <p class="text-2xl font-extrabold text-ocean-700 mt-1 tabular-nums">{{ kpis.dispatchedCount }}</p>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm">
            <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Confirmed / Done</span>
            <p class="text-2xl font-extrabold text-emerald-700 mt-1 tabular-nums">{{ kpis.confirmedCount }}</p>
          </div>
          <div class="bg-white rounded-2xl border border-amber-200/80 p-4 shadow-sm">
            <span class="text-[11px] font-bold uppercase tracking-wider text-amber-800">Pending Commission</span>
            <p class="text-2xl font-extrabold text-amber-700 mt-1 tabular-nums">
              ₱{{ kpis.pendingCommissionPhp.toLocaleString('en-US') }}
            </p>
          </div>
          <div class="bg-white rounded-2xl border border-emerald-200/80 p-4 shadow-sm col-span-2 lg:col-span-1">
            <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-800">Paid Commission</span>
            <p class="text-2xl font-extrabold text-emerald-700 mt-1 tabular-nums">
              ₱{{ kpis.paidCommissionPhp.toLocaleString('en-US') }}
            </p>
          </div>
        </div>

        <!-- Tabs -->
        <div class="flex items-center gap-2 border-b border-slate-200 pb-3">
          <button
            type="button"
            class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors"
            :class="activeTab === 'leads' ? 'bg-ocean-950 text-white' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'"
            @click="activeTab = 'leads'"
          >
            Lead Pipeline ({{ leads.length }})
          </button>
          <button
            type="button"
            class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors"
            :class="activeTab === 'partners' ? 'bg-ocean-950 text-white' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'"
            @click="activeTab = 'partners'"
          >
            Partners &amp; Commission Rules ({{ partners.length }})
          </button>
        </div>

        <!-- Tab 1: Leads & Partner Dispatch -->
        <div v-if="activeTab === 'leads'" class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- Left Table / List -->
          <div class="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div class="p-4 sm:p-5 border-b border-slate-100 flex flex-wrap items-center gap-3">
              <input
                v-model="searchTerm"
                type="search"
                placeholder="Search GENE-xxxxxx, guest, or tour..."
                class="flex-1 min-w-[180px] px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-ocean-500"
              />
              <select
                v-model="statusFilter"
                aria-label="Filter by lead status"
                class="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 bg-white"
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="dispatched">Dispatched</option>
                <option value="partner_confirmed">Partner Confirmed</option>
                <option value="completed">Completed</option>
                <option value="commission_paid">Commission Paid</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div class="divide-y divide-slate-100 max-h-[640px] overflow-y-auto">
              <button
                v-for="item in filteredLeads"
                :key="item.id"
                type="button"
                class="w-full text-left p-4 sm:p-5 hover:bg-ocean-50/50 transition-colors flex items-start justify-between gap-3"
                :class="selectedLead?.id === item.id ? 'bg-ocean-50/80' : ''"
                @click="selectLead(item)"
              >
                <div class="space-y-1 min-w-0">
                  <div class="flex items-center flex-wrap gap-2">
                    <span class="text-xs font-black text-ocean-900 bg-ocean-100 px-2 py-0.5 rounded">
                      {{ item.referenceCode }}
                    </span>
                    <span class="text-[11px] font-bold px-2 py-0.5 rounded-full" :class="statusBadgeClass(item.status)">
                      {{ formatStatusLabel(item.status) }}
                    </span>
                    <span class="text-[11px] text-slate-500 font-medium">
                      {{ item.channel.replace('_', ' ') }}
                    </span>
                  </div>
                  <p class="text-sm font-bold text-slate-900 truncate">
                    {{ item.tourCode ? `${item.tourCode} · ` : '' }}{{ item.tourTitle }}
                  </p>
                  <p class="text-xs text-slate-600">
                    {{ item.customerName }} · {{ item.guests }} pax · {{ item.travelDate || 'Flexible date' }}
                  </p>
                </div>

                <div class="text-right shrink-0 space-y-1">
                  <span class="block text-xs font-extrabold text-emerald-700 tabular-nums">
                    +₱{{ item.expectedCommissionPhp.toLocaleString('en-US') }}
                  </span>
                  <span class="block text-[11px] text-slate-500">
                    {{ partnerNameBySlug(item.assignedPartnerSlug) }}
                  </span>
                </div>
              </button>

              <div v-if="filteredLeads.length === 0" class="p-10 text-center text-xs text-slate-500">
                No leads match the current filter.
              </div>
            </div>
          </div>

          <!-- Right Dispatch & Commission Drawer -->
          <div class="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 shadow-sm p-5 sm:p-6 space-y-5">
            <template v-if="selectedLead">
              <div class="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span class="text-xs font-black text-ocean-700">{{ selectedLead.referenceCode }}</span>
                  <h2 class="text-lg font-bold text-slate-900 mt-0.5">{{ selectedLead.customerName }}</h2>
                  <p class="text-xs text-slate-600">
                    {{ selectedLead.customerPhone || 'No phone' }}
                    <template v-if="selectedLead.customerEmail"> · {{ selectedLead.customerEmail }}</template>
                  </p>
                </div>
                <select
                  v-model="selectedLead.status"
                  aria-label="Update lead status"
                  class="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold bg-sand-50 text-ocean-950"
                  @change="saveSelectedLead('status_updated')"
                >
                  <option value="new">New</option>
                  <option value="dispatched">Dispatched</option>
                  <option value="partner_confirmed">Partner Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="commission_paid">Commission Paid</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <!-- Partner Assignment & Commission Math -->
              <div class="space-y-3">
                <div>
                  <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Assigned Regional Partner
                  </label>
                  <select
                    v-model="selectedLead.assignedPartnerSlug"
                    class="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white"
                    @change="applyPartnerDefaultCommission"
                  >
                    <option v-for="p in partners" :key="p.slug" :value="p.slug">
                      {{ p.name }} ({{ p.contactPerson || p.slug }})
                    </option>
                  </select>
                </div>

                <div class="grid grid-cols-3 gap-2.5">
                  <div>
                    <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Guest Total (₱)</label>
                    <input
                      v-model.number="selectedLead.finalPartnerTotalPhp"
                      type="number"
                      min="0"
                      class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold tabular-nums"
                      @input="recomputeLeadCommission"
                    />
                  </div>
                  <div>
                    <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Rule</label>
                    <select
                      v-model="selectedLead.commissionType"
                      class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
                      @change="recomputeLeadCommission"
                    >
                      <option value="percent">% of Total</option>
                      <option value="per_pax_php">₱ / Guest</option>
                      <option value="flat_php">Flat ₱</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Rate</label>
                    <input
                      v-model.number="selectedLead.commissionValue"
                      type="number"
                      min="0"
                      class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold tabular-nums"
                      @input="recomputeLeadCommission"
                    />
                  </div>
                </div>

                <div class="rounded-2xl bg-emerald-50 border border-emerald-200/80 px-4 py-3 flex items-center justify-between">
                  <span class="text-xs font-bold text-emerald-900">Expected Referral Commission</span>
                  <span class="text-base font-black text-emerald-700 tabular-nums">
                    ₱{{ selectedLead.expectedCommissionPhp.toLocaleString('en-US') }}
                  </span>
                </div>

                <div>
                  <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    Internal Genexis Notes (Never sent to partner)
                  </label>
                  <textarea
                    v-model="selectedLead.internalNotes"
                    rows="2"
                    placeholder="Private commission or payout notes..."
                    class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  ></textarea>
                </div>

                <button
                  type="button"
                  class="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
                  @click="saveSelectedLead('lead_saved')"
                >
                  Save Lead &amp; Commission Terms
                </button>
              </div>

              <!-- 1-Click Partner Booking Sheet Preview & Actions -->
              <div class="space-y-2.5 pt-3 border-t border-slate-100">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-ocean-950">1-Click Partner Booking Sheet</span>
                  <span v-if="actionFeedback" class="text-[11px] font-bold text-emerald-700">{{ actionFeedback }}</span>
                </div>

                <pre class="text-[11px] leading-relaxed bg-sand-50 border border-sand-200 rounded-2xl p-3.5 whitespace-pre-wrap font-sans text-slate-700 max-h-48 overflow-y-auto">{{ activeBookingSheet }}</pre>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    class="py-2.5 px-3 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                    @click="copyPartnerSheet"
                  >
                    <Copy class="w-3.5 h-3.5" />
                    <span>Copy Sheet</span>
                  </button>

                  <button
                    type="button"
                    :disabled="!activePartnerWhatsAppUrl"
                    class="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                    @click="openPartnerWhatsApp"
                  >
                    <MessageSquare class="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    :disabled="!activePartnerMailUrl"
                    class="py-2.5 px-3 rounded-xl bg-sand-100 hover:bg-sand-200 disabled:opacity-40 text-ocean-950 text-xs font-bold inline-flex items-center justify-center gap-1.5"
                    @click="openPartnerEmail"
                  >
                    <Mail class="w-3.5 h-3.5" />
                    <span>Email</span>
                  </button>
                </div>
              </div>

              <!-- Post-Trip Google Review Invite -->
              <div class="space-y-2 pt-3 border-t border-slate-100">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-slate-800">Post-Trip Google Review Invite</span>
                  <button
                    type="button"
                    class="text-xs font-bold text-ocean-700 hover:underline inline-flex items-center gap-1"
                    @click="copyReviewInvite"
                  >
                    <Star class="w-3.5 h-3.5 text-amber-500" />
                    <span>Copy Review Message</span>
                  </button>
                </div>
              </div>
            </template>

            <div v-else class="py-16 text-center text-xs text-slate-500">
              Select a lead on the left to prepare a partner booking sheet or update commission status.
            </div>
          </div>
        </div>

        <!-- Tab 2: Partners & Commission Rules -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="partner in partners"
            :key="partner.slug"
            class="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 space-y-4"
          >
            <div class="flex items-start justify-between gap-2">
              <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-ocean-600">{{ partner.slug }}</span>
                <h3 class="text-lg font-bold text-slate-900">{{ partner.name }}</h3>
              </div>
              <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-ocean-50 text-ocean-800">
                {{ partner.islands.join(', ') }}
              </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Contact Person</label>
                <input
                  v-model="partner.contactPerson"
                  type="text"
                  class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Partner WhatsApp</label>
                <input
                  v-model="partner.whatsappNumber"
                  type="text"
                  placeholder="63917xxxxxxx"
                  class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">Partner Email</label>
                <input
                  v-model="partner.email"
                  type="email"
                  placeholder="partner@example.com"
                  class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div class="grid grid-cols-2 gap-2">
                <div>
                  <label class="block text-[11px] font-bold text-slate-600 mb-1">Default Rule</label>
                  <select
                    v-model="partner.commissionType"
                    class="w-full px-2 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                  >
                    <option value="percent">% Total</option>
                    <option value="per_pax_php">₱ / Pax</option>
                    <option value="flat_php">Flat ₱</option>
                  </select>
                </div>
                <div>
                  <label class="block text-[11px] font-bold text-slate-600 mb-1">Value</label>
                  <input
                    v-model.number="partner.commissionValue"
                    type="number"
                    min="0"
                    class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              class="px-4 py-2 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white text-xs font-bold transition-colors"
              @click="savePartnerConfig(partner)"
            >
              Save Partner Settings
            </button>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { ShieldCheck, RefreshCw, LogOut, Copy, MessageSquare, Mail, Star } from 'lucide-vue-next'
import { hasSupabaseBrowserConfig, getSupabaseBrowserClient } from '../services/supabaseClient'
import {
  DEFAULT_PARTNER_SEEDS,
  calculateExpectedCommission,
  formatPartnerBookingSheet,
  buildPartnerWhatsAppDispatchUrl,
  buildPartnerMailtoDispatchUrl,
  formatPostTripReviewInvite,
  type LeadRecord,
  type LeadStatus,
  type PartnerRecord
} from '../services/partnerDispatchFormatter'
import { LOCAL_LEADS_STORAGE_KEY } from '../composables/useLeadCapture'
import { siteConfig } from '../data/siteConfig'
import { applySeo } from '../composables/useSeo'

const supabaseConfigured = hasSupabaseBrowserConfig()
const isAuthenticated = ref(false)
const isSandboxMode = ref(false)

const authEmail = ref('')
const authPassword = ref('')
const authLoading = ref(false)
const authMessage = ref('')
const authError = ref(false)

const activeTab = ref<'leads' | 'partners'>('leads')
const searchTerm = ref('')
const statusFilter = ref<'all' | LeadStatus>('all')
const actionFeedback = ref('')

const partners = ref<PartnerRecord[]>(DEFAULT_PARTNER_SEEDS.map(p => ({ ...p })))
const leads = ref<LeadRecord[]>([])
const selectedLead = ref<LeadRecord | null>(null)

const SANDBOX_SAMPLE_LEADS: LeadRecord[] = [
  {
    id: 'sample-1',
    referenceCode: 'GENE-482910',
    channel: 'email_form',
    status: 'new',
    tourCode: 'GTP25',
    tourSlug: 'siquijor-island-highlights-day-tour',
    tourTitle: 'Siquijor Island Day Tour: Paliton Beach, Cambugahay Falls & Lazi Convent',
    islands: ['siquijor'],
    customerName: 'Sample Traveler (Siquijor)',
    customerEmail: 'guest@example.com',
    customerPhone: '+63 917 000 1122',
    travelDate: '2027-02-14',
    guests: 4,
    pickupLocation: 'San Juan Beach Resort, Siquijor',
    estimatedTotalPhp: 10352,
    finalPartnerTotalPhp: 10352,
    assignedPartnerSlug: 'siquijor-ground-partner',
    commissionType: 'percent',
    commissionValue: 10,
    expectedCommissionPhp: 1035,
    customerNotes: 'Arriving via morning fastcraft from Dumaguete.'
  },
  {
    id: 'sample-2',
    referenceCode: 'GENE-519204',
    channel: 'whatsapp_click',
    status: 'partner_confirmed',
    tourCode: 'GTP27',
    tourSlug: 'apo-island-turtle-snorkeling-day-tour',
    tourTitle: 'Apo Island Sea Turtle Snorkeling Day Tour from Dumaguete',
    islands: ['negros'],
    customerName: 'Sample Traveler (Dumaguete)',
    customerPhone: '+63 918 000 3344',
    travelDate: '2027-02-18',
    guests: 3,
    pickupLocation: 'Rizal Boulevard Hotel, Dumaguete',
    estimatedTotalPhp: 11964,
    finalPartnerTotalPhp: 11964,
    assignedPartnerSlug: 'dumaguete-ground-partner',
    commissionType: 'percent',
    commissionValue: 10,
    expectedCommissionPhp: 1196
  }
]

const filteredLeads = computed(() => {
  const q = searchTerm.value.trim().toLowerCase()
  return leads.value.filter(item => {
    if (statusFilter.value !== 'all' && item.status !== statusFilter.value) return false
    if (!q) return true
    return (
      item.referenceCode.toLowerCase().includes(q) ||
      item.customerName.toLowerCase().includes(q) ||
      item.tourTitle.toLowerCase().includes(q) ||
      (item.tourCode || '').toLowerCase().includes(q)
    )
  })
})

const kpis = computed(() => {
  let newCount = 0
  let dispatchedCount = 0
  let confirmedCount = 0
  let pendingCommissionPhp = 0
  let paidCommissionPhp = 0

  for (const item of leads.value) {
    if (item.status === 'new') newCount++
    if (item.status === 'dispatched') dispatchedCount++
    if (
      item.status === 'partner_confirmed' ||
      item.status === 'completed' ||
      item.status === 'commission_paid'
    ) {
      confirmedCount++
    }
    if (item.status === 'partner_confirmed' || item.status === 'completed') {
      pendingCommissionPhp += item.expectedCommissionPhp || 0
    }
    if (item.status === 'commission_paid') {
      paidCommissionPhp += item.expectedCommissionPhp || 0
    }
  }

  return { newCount, dispatchedCount, confirmedCount, pendingCommissionPhp, paidCommissionPhp }
})

const activePartner = computed(() =>
  partners.value.find(p => p.slug === selectedLead.value?.assignedPartnerSlug) || partners.value[0]
)

const activeBookingSheet = computed(() =>
  selectedLead.value ? formatPartnerBookingSheet(selectedLead.value, activePartner.value) : ''
)

const activePartnerWhatsAppUrl = computed(() =>
  selectedLead.value && activePartner.value
    ? buildPartnerWhatsAppDispatchUrl(selectedLead.value, activePartner.value)
    : ''
)

const activePartnerMailUrl = computed(() =>
  selectedLead.value && activePartner.value
    ? buildPartnerMailtoDispatchUrl(selectedLead.value, activePartner.value)
    : ''
)

function partnerNameBySlug(slug?: string | null): string {
  return partners.value.find(p => p.slug === slug)?.name || 'Unassigned'
}

function formatStatusLabel(status: LeadStatus): string {
  return status.replace(/_/g, ' ')
}

function statusBadgeClass(status: LeadStatus): string {
  const map: Record<LeadStatus, string> = {
    new: 'bg-amber-100 text-amber-800',
    dispatched: 'bg-sky-100 text-sky-800',
    partner_confirmed: 'bg-indigo-100 text-indigo-800',
    completed: 'bg-emerald-100 text-emerald-800',
    commission_paid: 'bg-jungle-100 text-jungle-800',
    cancelled: 'bg-slate-200 text-slate-600'
  }
  return map[status]
}

function flashFeedback(msg: string) {
  actionFeedback.value = msg
  if (typeof window !== 'undefined') {
    window.setTimeout(() => {
      if (actionFeedback.value === msg) actionFeedback.value = ''
    }, 2800)
  }
}

function selectLead(item: LeadRecord) {
  selectedLead.value = item
}

function recomputeLeadCommission() {
  if (!selectedLead.value) return
  selectedLead.value.expectedCommissionPhp = calculateExpectedCommission({
    commissionType: selectedLead.value.commissionType,
    commissionValue: selectedLead.value.commissionValue,
    bookingTotalPhp: selectedLead.value.finalPartnerTotalPhp ?? selectedLead.value.estimatedTotalPhp,
    guests: selectedLead.value.guests
  })
}

function applyPartnerDefaultCommission() {
  if (!selectedLead.value || !activePartner.value) return
  selectedLead.value.commissionType = activePartner.value.commissionType
  selectedLead.value.commissionValue = activePartner.value.commissionValue
  recomputeLeadCommission()
}

function loadSandboxData() {
  let localCaptured: LeadRecord[] = []
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(LOCAL_LEADS_STORAGE_KEY)
      if (raw) localCaptured = JSON.parse(raw)
    } catch {
      localCaptured = []
    }
  }
  const seen = new Set(localCaptured.map(l => l.referenceCode))
  leads.value = [...localCaptured, ...SANDBOX_SAMPLE_LEADS.filter(s => !seen.has(s.referenceCode))]
  selectedLead.value = leads.value[0] || null
}

function enterSandboxMode() {
  isSandboxMode.value = true
  loadSandboxData()
}

function mapDbLeadRow(row: Record<string, any>): LeadRecord {
  return {
    id: row.id,
    referenceCode: row.reference_code,
    channel: row.channel,
    status: row.status,
    tourCode: row.tour_code || undefined,
    tourSlug: row.tour_slug || undefined,
    tourTitle: row.tour_title,
    variantLabel: row.variant_label || undefined,
    islands: row.islands || [],
    customerName: row.customer_name,
    customerEmail: row.customer_email || undefined,
    customerPhone: row.customer_phone || '',
    travelDate: row.travel_date || undefined,
    guests: Number(row.guests) || 2,
    pickupLocation: row.pickup_location || undefined,
    estimatedTotalPhp: row.estimated_total_php !== null ? Number(row.estimated_total_php) : null,
    finalPartnerTotalPhp:
      row.final_partner_total_php !== null
        ? Number(row.final_partner_total_php)
        : row.estimated_total_php !== null
          ? Number(row.estimated_total_php)
          : null,
    assignedPartnerId: row.assigned_partner_id,
    assignedPartnerSlug: row.assigned_partner_slug,
    commissionType: row.commission_type || 'percent',
    commissionValue: Number(row.commission_value ?? 10),
    expectedCommissionPhp: Number(row.expected_commission_php ?? 0),
    dispatchedAt: row.dispatched_at,
    commissionPaidAt: row.commission_paid_at,
    reviewRequestedAt: row.review_requested_at,
    customerNotes: row.customer_notes || undefined,
    internalNotes: row.internal_notes || undefined,
    sourcePath: row.source_path || undefined,
    createdAt: row.created_at
  }
}

async function fetchSupabaseLedger() {
  const client = getSupabaseBrowserClient()
  if (!client) return
  const [partnersRes, leadsRes] = await Promise.all([
    client.from('partners').select('*').order('name'),
    client.from('leads').select('*').order('created_at', { ascending: false }).limit(200)
  ])
  if (partnersRes.data && partnersRes.data.length > 0) {
    partners.value = partnersRes.data.map((r: any) => ({
      id: r.id,
      slug: r.slug,
      name: r.name,
      contactPerson: r.contact_person || '',
      islands: r.islands || [],
      whatsappNumber: r.whatsapp_number || '',
      email: r.email || '',
      commissionType: r.commission_type || 'percent',
      commissionValue: Number(r.commission_value ?? 10),
      isActive: Boolean(r.is_active),
      notes: r.notes || ''
    }))
  }
  if (leadsRes.data) {
    leads.value = leadsRes.data.map(mapDbLeadRow)
    selectedLead.value = leads.value[0] || null
  }
}

async function refreshLedger() {
  if (isSandboxMode.value) {
    loadSandboxData()
    flashFeedback('Refreshed local sandbox')
    return
  }
  await fetchSupabaseLedger()
  flashFeedback('Synced with Supabase')
}

async function saveSelectedLead(eventType = 'updated') {
  if (!selectedLead.value) return
  recomputeLeadCommission()
  if (isSandboxMode.value) {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LOCAL_LEADS_STORAGE_KEY, JSON.stringify(leads.value))
    }
    flashFeedback('Saved in preview sandbox')
    return
  }

  const client = getSupabaseBrowserClient()
  if (!client) return
  const item = selectedLead.value
  await client
    .from('leads')
    .update({
      status: item.status,
      assigned_partner_slug: item.assignedPartnerSlug,
      final_partner_total_php: item.finalPartnerTotalPhp,
      commission_type: item.commissionType,
      commission_value: item.commissionValue,
      expected_commission_php: item.expectedCommissionPhp,
      internal_notes: item.internalNotes || null,
      dispatched_at: item.status === 'dispatched' ? item.dispatchedAt || new Date().toISOString() : item.dispatchedAt,
      commission_paid_at:
        item.status === 'commission_paid' ? item.commissionPaidAt || new Date().toISOString() : item.commissionPaidAt
    })
    .eq('id', item.id)

  await client.from('lead_events').insert({
    lead_id: item.id,
    event_type: eventType,
    payload: { status: item.status, partner: item.assignedPartnerSlug }
  })
  flashFeedback('Saved to Supabase')
}

async function markDispatched() {
  if (!selectedLead.value) return
  if (selectedLead.value.status === 'new') {
    selectedLead.value.status = 'dispatched'
  }
  selectedLead.value.dispatchedAt = new Date().toISOString()
  await saveSelectedLead('partner_dispatched')
}

async function copyPartnerSheet() {
  if (!activeBookingSheet.value) return
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(activeBookingSheet.value)
  }
  await markDispatched()
  flashFeedback('Booking sheet copied')
}

async function openPartnerWhatsApp() {
  if (!activePartnerWhatsAppUrl.value || typeof window === 'undefined') return
  await markDispatched()
  window.open(activePartnerWhatsAppUrl.value, '_blank', 'noopener,noreferrer')
}

async function openPartnerEmail() {
  if (!activePartnerMailUrl.value || typeof window === 'undefined') return
  await markDispatched()
  window.location.href = activePartnerMailUrl.value
}

async function copyReviewInvite() {
  if (!selectedLead.value) return
  const msg = formatPostTripReviewInvite(selectedLead.value, siteConfig.googleReviewsUrl)
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(msg)
  }
  flashFeedback('Google review invite copied')
}

async function savePartnerConfig(partner: PartnerRecord) {
  if (isSandboxMode.value) {
    flashFeedback(`Updated ${partner.name} in sandbox`)
    return
  }
  const client = getSupabaseBrowserClient()
  if (!client) return
  await client
    .from('partners')
    .update({
      contact_person: partner.contactPerson,
      whatsapp_number: partner.whatsappNumber,
      email: partner.email,
      commission_type: partner.commissionType,
      commission_value: partner.commissionValue
    })
    .eq('slug', partner.slug)
  flashFeedback(`Saved ${partner.name}`)
}

async function handlePasswordLogin() {
  const client = getSupabaseBrowserClient()
  if (!client || !authEmail.value.trim()) return
  authLoading.value = true
  authMessage.value = ''
  authError.value = false

  if (authPassword.value) {
    const { error } = await client.auth.signInWithPassword({
      email: authEmail.value.trim(),
      password: authPassword.value
    })
    authLoading.value = false
    if (error) {
      authError.value = true
      authMessage.value = error.message
      return
    }
    isAuthenticated.value = true
    await fetchSupabaseLedger()
  } else {
    const { error } = await client.auth.signInWithOtp({
      email: authEmail.value.trim(),
      options: {
        emailRedirectTo: typeof window !== 'undefined' ? `${window.location.origin}/admin` : undefined
      }
    })
    authLoading.value = false
    if (error) {
      authError.value = true
      authMessage.value = error.message
      return
    }
    authMessage.value = 'Check your inbox for your one-click admin sign-in link.'
  }
}

async function handleSignOut() {
  const client = getSupabaseBrowserClient()
  if (client) await client.auth.signOut()
  isAuthenticated.value = false
  isSandboxMode.value = false
}

onMounted(async () => {
  applySeo({
    title: 'Partner Dispatch & Commission Portal | Genexis Travel',
    description: 'Private partner referral and commission dashboard for Genexis Travel.',
    canonicalPath: '/admin',
    robots: 'noindex, nofollow'
  })

  const client = getSupabaseBrowserClient()
  if (client) {
    const { data } = await client.auth.getSession()
    if (data.session) {
      isAuthenticated.value = true
      await fetchSupabaseLedger()
    }
  }
})
</script>
