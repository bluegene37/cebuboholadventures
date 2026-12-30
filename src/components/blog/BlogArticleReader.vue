<!-- Gene - Dec, 25, 2026: dedicated full-page editorial reader for /blog/:slug with progress bar, share/print, related tour card, and prev/next navigation -->
<template>
  <div class="relative">
    <!-- Sticky Top Reading Progress Bar -->
    <div class="no-print fixed top-0 left-0 right-0 z-50 h-1 bg-transparent pointer-events-none" aria-hidden="true">
      <div
        class="h-full bg-gradient-to-r from-ocean-500 via-jungle-500 to-coral-500 transition-[width] duration-75"
        :style="{ width: `${readProgress}%` }"
      ></div>
    </div>

    <article class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <!-- Top Breadcrumb & Action Bar -->
      <div class="flex flex-wrap items-center justify-between gap-3 no-print">
        <RouterLink
          to="/blog"
          class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-ocean-700 hover:text-ocean-900 hover:underline"
        >
          <ArrowLeft class="w-4 h-4" />
          <span>Back to All Articles</span>
        </RouterLink>

        <div class="flex items-center gap-2">
          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors"
            :class="copied
              ? 'bg-jungle-50 text-jungle-800 border-jungle-200'
              : 'bg-white text-ocean-900 border-sand-200 hover:border-ocean-300'"
            @click="shareArticle"
          >
            <Check v-if="copied" class="w-3.5 h-3.5 text-jungle-600" />
            <Share2 v-else class="w-3.5 h-3.5 text-ocean-600" />
            <span>{{ copied ? 'Link Copied!' : 'Share Guide' }}</span>
          </button>

          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border bg-white text-ocean-900 border-sand-200 hover:border-ocean-300 transition-colors"
            @click="printGuide"
          >
            <Printer class="w-3.5 h-3.5 text-ocean-600" />
            <span>Print</span>
          </button>
        </div>
      </div>

      <!-- Article Header -->
      <header class="space-y-4 max-w-3xl">
        <span class="inline-block px-3 py-1 rounded-full bg-ocean-50 border border-ocean-200/70 text-ocean-700 text-xs font-bold uppercase tracking-wider">
          {{ post.category }}
        </span>

        <h1 class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ocean-950 tracking-tight leading-tight">
          {{ post.title }}
        </h1>

        <p class="text-base sm:text-lg text-slate-600 leading-relaxed">
          {{ post.excerpt }}
        </p>

        <div class="flex flex-wrap items-center gap-4 text-xs text-slate-500 font-semibold pt-2 border-t border-sand-200">
          <span>By <strong class="text-slate-800">{{ post.author }}</strong></span>
          <span class="flex items-center gap-1.5">
            <Calendar class="w-3.5 h-3.5 text-ocean-600" />
            <span>{{ post.date }}</span>
          </span>
          <span class="flex items-center gap-1.5">
            <Clock class="w-3.5 h-3.5 text-ocean-600" />
            <span>{{ post.readTime }}</span>
          </span>
        </div>
      </header>

      <!-- Hero Photo -->
      <div class="rounded-3xl overflow-hidden bg-ocean-950 aspect-[16/9] max-h-[460px] shadow-md border border-sand-200">
        <img
          :src="post.image"
          :alt="post.title"
          class="w-full h-full object-cover"
          fetchpriority="high"
        />
      </div>

      <!-- Editorial Body + Sticky Sidebar -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <!-- Main Content -->
        <div class="lg:col-span-8 space-y-6">
          <div class="bg-white rounded-3xl border border-sand-200/90 shadow-sm p-6 sm:p-8 lg:p-10 space-y-5">
            <template v-for="(block, idx) in parsedBlocks" :key="idx">
              <h2
                v-if="block.type === 'heading'"
                :id="block.id"
                class="font-display text-xl sm:text-2xl font-bold text-ocean-950 pt-3 scroll-mt-28"
              >
                {{ block.text }}
              </h2>
              <p
                v-else
                class="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line"
              >
                {{ block.text }}
              </p>
            </template>
          </div>

          <!-- Embedded Videos -->
          <section v-if="post.videos?.length" class="space-y-4">
            <h2 class="font-display text-xl sm:text-2xl font-bold text-ocean-950">
              Videos Featured in This Guide
            </h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <VideoCard
                v-for="vid in post.videos"
                :key="vid.url"
                :title="vid.title"
                :url="vid.url"
              />
            </div>
          </section>

          <!-- Gene - Dec, 30, 2026: inline conversion box at the bottom of every SEO guide so readers can request a quote or chat directly -->
          <section class="no-print rounded-3xl bg-gradient-to-br from-ocean-950 via-ocean-900 to-jungle-900 text-white p-6 sm:p-8 shadow-md space-y-4">
            <div class="space-y-1.5">
              <span class="inline-block text-[10px] font-bold uppercase tracking-wider text-amber-200 bg-white/10 border border-white/20 px-2.5 py-1 rounded-full">
                Free Private Quote · Zero Card Required
              </span>
              <h2 class="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                Planning This Visayas Route?
              </h2>
              <p class="text-xs sm:text-sm text-ocean-100/90 leading-relaxed">
                Send your travel dates, pickup hotel or airport, and group size. We verify vehicle availability and ferry timing with our local ground partners before any deposit.
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                class="px-5 py-3 rounded-xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 text-white font-bold text-xs sm:text-sm shadow-sm inline-flex items-center gap-2 transition-all"
                @click="handleOpenGuideQuote"
              >
                <Calendar class="w-4 h-4" />
                <span>{{ relatedTour ? `Inquire About ${relatedTour.code}` : 'Request Free Quote' }}</span>
              </button>
              <a
                v-if="whatsappGuideUrl"
                :href="whatsappGuideUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm inline-flex items-center gap-2 transition-colors"
                @click="trackEvent('whatsapp_click', { placement: 'blog_guide_cta', tour_code: relatedTour?.code || 'guide' })"
              >
                <MessageSquare class="w-4 h-4" />
                <span>Ask on WhatsApp</span>
              </a>
              <RouterLink
                to="/customize-itinerary"
                class="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Open Trip Studio</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </RouterLink>
            </div>
          </section>

          <!-- Prev / Next Guide Navigation -->
          <nav
            v-if="prevPost || nextPost"
            aria-label="More travel guides"
            class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 no-print"
          >
            <RouterLink
              v-if="prevPost"
              :to="`/blog/${prevPost.slug}`"
              class="group bg-white rounded-2xl border border-sand-200 hover:border-ocean-300 p-4 shadow-sm transition-all flex flex-col justify-between gap-2"
            >
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 inline-flex items-center gap-1">
                <ArrowLeft class="w-3.5 h-3.5" />
                <span>Previous Guide</span>
              </span>
              <span class="text-sm font-bold text-ocean-950 group-hover:text-ocean-600 line-clamp-2">
                {{ prevPost.title }}
              </span>
            </RouterLink>
            <div v-else class="hidden sm:block"></div>

            <RouterLink
              v-if="nextPost"
              :to="`/blog/${nextPost.slug}`"
              class="group bg-white rounded-2xl border border-sand-200 hover:border-ocean-300 p-4 shadow-sm transition-all flex flex-col justify-between gap-2 text-right"
            >
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 inline-flex items-center justify-end gap-1">
                <span>Next Guide</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </span>
              <span class="text-sm font-bold text-ocean-950 group-hover:text-ocean-600 line-clamp-2">
                {{ nextPost.title }}
              </span>
            </RouterLink>
          </nav>
        </div>

        <!-- Sticky Reading Sidebar: TOC + Related Tour Card -->
        <aside class="lg:col-span-4 space-y-5 lg:sticky lg:top-24 no-print">
          <!-- Table of Contents (shown when headings detected) -->
          <div v-if="headings.length >= 2" class="bg-white rounded-3xl border border-sand-200 p-5 shadow-sm space-y-3">
            <h2 class="text-xs font-extrabold uppercase tracking-wider text-ocean-700">
              In This Guide
            </h2>
            <ul class="space-y-1.5">
              <li v-for="h in headings" :key="h.id">
                <a
                  :href="`#${h.id}`"
                  class="block text-xs font-semibold text-slate-600 hover:text-ocean-700 py-1 border-l-2 border-sand-200 hover:border-ocean-500 pl-3 transition-colors"
                >
                  {{ h.text }}
                </a>
              </li>
            </ul>
          </div>

          <!-- Matching Related Tour Package Card -->
          <div
            v-if="relatedTour"
            class="bg-white rounded-3xl border border-ocean-200/80 shadow-md overflow-hidden"
          >
            <div class="relative aspect-[16/10] bg-ocean-950">
              <img :src="relatedTour.images.hero" :alt="relatedTour.title" class="w-full h-full object-cover" />
              <div class="absolute inset-0 bg-gradient-to-t from-ocean-950/80 via-transparent to-transparent"></div>
              <div class="absolute bottom-3 left-3.5 right-3.5 text-white">
                <span class="px-2 py-0.5 rounded bg-coral-500 text-white text-[10px] font-black uppercase">
                  Matching Tour · {{ relatedTour.code }}
                </span>
                <h3 class="text-sm font-extrabold leading-snug mt-1">{{ relatedTour.title }}</h3>
              </div>
            </div>
            <div class="p-4 space-y-3">
              <div class="flex items-center justify-between text-xs">
                <span class="text-slate-500 font-semibold">{{ relatedTour.duration }}</span>
                <span class="font-black text-ocean-950 tabular-nums">
                  {{ relatedTour.quoteOnly || relatedTour.priceFrom <= 0 ? 'Custom Quote' : `From ${formatMoney(relatedTour.priceFrom)}/pax` }}
                </span>
              </div>
              <div class="flex flex-col gap-2">
                <RouterLink
                  :to="`/tours/${relatedTour.slug}`"
                  class="w-full py-2.5 px-4 rounded-xl bg-ocean-600 hover:bg-ocean-700 text-white text-xs font-bold text-center shadow-sm transition-colors"
                >
                  {{ post.relatedTourLabel || 'View Full Tour Package' }}
                </RouterLink>
                <div class="grid grid-cols-2 gap-2">
                  <RouterLink
                    :to="`/maps?tour=${relatedTour.slug}`"
                    class="py-2 px-3 rounded-xl bg-sand-100 hover:bg-sand-200 text-ocean-950 text-[11px] font-bold text-center transition-colors"
                  >
                    Map Route
                  </RouterLink>
                  <button
                    type="button"
                    class="py-2 px-3 rounded-xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 text-white text-[11px] font-bold transition-colors"
                    @click="openBookingModal(relatedTour)"
                  >
                    Book Now
                  </button>
                </div>
                <a
                  v-if="whatsappGuideUrl"
                  :href="whatsappGuideUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                  @click="trackEvent('whatsapp_click', { placement: 'blog_sidebar', tour_code: relatedTour.code || 'guide' })"
                >
                  <MessageSquare class="w-3.5 h-3.5" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <!-- Trip Studio Prompt Card -->
          <div class="bg-gradient-to-br from-ocean-950 via-ocean-900 to-jungle-900 text-white rounded-3xl p-5 shadow-md space-y-3">
            <h3 class="font-display text-lg font-bold text-white leading-snug">
              Build Your Own Visayas Route
            </h3>
            <p class="text-xs text-ocean-100/90 leading-relaxed">
              Combine spots from this guide with Cebu, Bohol, Negros, or Siquijor in our interactive Day-by-Day Trip Studio.
            </p>
            <RouterLink
              to="/customize-itinerary"
              class="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 text-xs font-bold transition-colors"
            >
              <span>Open Trip Studio</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </RouterLink>
          </div>
        </aside>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowLeft, ArrowRight, Calendar, Clock, Share2, Check, Printer, MessageSquare } from 'lucide-vue-next'
import VideoCard from '../common/VideoCard.vue'
import { blogPosts, type BlogPost } from '../../data/blog'
import { tourPackages } from '../../data/tours'
import { siteConfig } from '../../data/siteConfig'
import { useCurrency } from '../../composables/useCurrency'
import { useBookingModal } from '../../composables/useBookingModal'
import { trackEvent } from '../../composables/useAnalytics'

const props = defineProps<{
  post: BlogPost
  formattedContent: string
}>()

const { formatMoney } = useCurrency()
const { openBookingModal } = useBookingModal()

const readProgress = ref(0)
const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | null = null

interface ContentBlock {
  type: 'heading' | 'paragraph'
  id?: string
  text: string
}

const parsedBlocks = computed<ContentBlock[]>(() => {
  const chunks = props.formattedContent
    .split(/\n{2,}/)
    .map(c => c.trim())
    .filter(Boolean)

  return chunks.map((chunk, idx) => {
    const isShortHeading =
      !chunk.includes('\n') &&
      chunk.length <= 78 &&
      !/[.!?]$/.test(chunk) &&
      chunks.length >= 3 &&
      idx > 0
    if (isShortHeading) {
      return {
        type: 'heading',
        id: `guide-sec-${idx}`,
        text: chunk
      }
    }
    return {
      type: 'paragraph',
      text: chunk
    }
  })
})

const headings = computed(() =>
  parsedBlocks.value.filter((b): b is Required<ContentBlock> => b.type === 'heading' && Boolean(b.id))
)

const relatedTour = computed(() =>
  props.post.relatedTourSlug
    ? tourPackages.find(t => t.slug === props.post.relatedTourSlug) || null
    : null
)

// Gene - Dec, 30, 2026: build guide-contextual WhatsApp inquiry link and modal launcher
const whatsappGuideUrl = computed(() => {
  if (!siteConfig.whatsappNumber) return ''
  const target = relatedTour.value
    ? `${relatedTour.value.code ? `${relatedTour.value.code} - ` : ''}${relatedTour.value.title}`
    : props.post.title
  return siteConfig.buildWhatsAppUrl(
    `Hello Genexis Travel! I read your guide "${props.post.title}" and would like a private tour quote for ${target}.`
  )
})

function handleOpenGuideQuote() {
  if (relatedTour.value) {
    openBookingModal(relatedTour.value)
  } else {
    openBookingModal(undefined, 4, `Route Inquiry: ${props.post.title}`)
  }
}

const currentIndex = computed(() => blogPosts.findIndex(p => p.slug === props.post.slug))
const prevPost = computed(() => (currentIndex.value > 0 ? blogPosts[currentIndex.value - 1] : null))
const nextPost = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < blogPosts.length - 1
    ? blogPosts[currentIndex.value + 1]
    : null
)

function updateProgress() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  if (docHeight <= 0) {
    readProgress.value = 100
    return
  }
  readProgress.value = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)))
}

async function shareArticle() {
  if (typeof window === 'undefined') return
  const url = window.location.href
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      await navigator.share({ title: props.post.title, text: props.post.excerpt, url })
      return
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url)
    }
    copied.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
      copyTimer = null
    }, 2500)
  } catch {
    // Ignore cancelled share dialog
  }
}

function printGuide() {
  if (typeof window !== 'undefined' && typeof window.print === 'function') {
    window.print()
  }
}

onMounted(() => {
  updateProgress()
  window.addEventListener('scroll', updateProgress, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateProgress)
})
</script>
