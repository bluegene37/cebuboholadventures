<template>
  <!-- Gene - Dec, 24, 2026: click-to-play video card for YouTube and Vimeo links so pages stay fast -->
  <div class="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col">
    <div class="relative aspect-video bg-slate-950 overflow-hidden">
      <iframe
        v-if="isPlaying && embedUrl"
        :src="embedUrl"
        :title="title"
        class="w-full h-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>

      <button
        v-else-if="embedUrl"
        type="button"
        class="relative w-full h-full block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-400"
        :aria-label="`Play video: ${title}`"
        @click="isPlaying = true"
      >
        <img
          v-if="thumbnailUrl && !thumbnailFailed"
          :src="thumbnailUrl"
          :alt="title"
          loading="lazy"
          decoding="async"
          class="w-full h-full object-cover opacity-85 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
          @error="thumbnailFailed = true"
        />
        <div
          v-else
          class="w-full h-full bg-gradient-to-br from-ocean-800 via-ocean-900 to-slate-950 flex items-center justify-center"
        >
          <Video class="w-12 h-12 text-ocean-300/60" />
        </div>

        <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-center justify-center">
          <span class="w-14 h-14 rounded-full bg-coral-500/95 group-hover:bg-coral-500 group-hover:scale-110 text-white flex items-center justify-center shadow-xl transition-all duration-200">
            <Play class="w-6 h-6 fill-white ml-0.5" />
          </span>
        </div>

        <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-white">
          {{ providerLabel }}
        </span>
      </button>

      <a
        v-else
        :href="url"
        target="_blank"
        rel="noopener noreferrer"
        class="w-full h-full flex flex-col items-center justify-center gap-2 text-white hover:bg-slate-800 transition-colors p-4 text-center"
      >
        <ExternalLink class="w-8 h-8 text-ocean-300" />
        <span class="text-xs font-semibold">Watch Video</span>
      </a>
    </div>

    <div class="p-4 bg-white flex items-center justify-between gap-3 flex-1">
      <div class="min-w-0">
        <h3 class="text-sm font-bold text-slate-900 truncate">{{ title }}</h3>
        <p v-if="subtitle" class="text-xs text-slate-500 truncate mt-0.5">{{ subtitle }}</p>
      </div>
      <a
        :href="url"
        target="_blank"
        rel="noopener noreferrer"
        class="shrink-0 p-1.5 rounded-lg text-slate-400 hover:text-ocean-600 hover:bg-ocean-50 transition-colors"
        :title="`Open ${title} on ${providerLabel}`"
      >
        <ExternalLink class="w-4 h-4" />
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: parse YouTube and Vimeo links for lightweight click-to-play embeds
import { ref, computed } from 'vue'
import { Play, Video, ExternalLink } from 'lucide-vue-next'

interface Props {
  title: string
  url: string
  subtitle?: string
  // Gene - Dec, 25, 2026: accept optional local poster photo so video cards never show black YouTube letterboxes
  poster?: string
}

const props = defineProps<Props>()
const isPlaying = ref(false)
// Gene - Dec, 24, 2026: fall back to a local photo or icon when a YouTube thumbnail 404s
const thumbnailFailed = ref(false)
// Gene - Dec, 25, 2026: map local high-res poster photos for known tour/blog videos so cards stay crisp without black boxes
/*
const FALLBACK_THUMBNAILS: Record<string, string> = {
  K2U0RdILSPw: '/images/tours/kawasan-falls.jpg',
  // Gene - Dec, 25, 2026: use local Pulangbato photo since YouTube thumbnail 404s
  '4A-dXsN2fcE': '/images/blog/valencia-pulang-bato.jpg'
}
*/
const FALLBACK_THUMBNAILS: Record<string, string> = {
  _nvUAhodqK8: '/images/tours/canyoneering-action.jpg',
  m3hzilWxDbA: '/images/tours/sumilon-sandbar.jpg',
  ZsFw2xf7vhI: '/images/tours/whale-shark.jpg',
  K2U0RdILSPw: '/images/tours/kawasan-lagoon-2026.jpg',
  'ScjZOQBpz-0': '/images/destinations/siquijor-paliton.jpg',
  '58JmxsXsYv4': '/images/tours/tumalog-falls.jpg',
  '4A-dXsN2fcE': '/images/blog/valencia-pulang-bato.jpg',
  t6JtkErvREg: '/images/tours/loboc-river.jpg',
  mM_aYhGllCY: '/images/tours/chocolate-hills.jpg',
  '183166769': '/images/tours/simala-shrine.jpg',
  '45Yiljq9x2M': '/images/blog/apo-island.jpg',
  IntLvpR8gow: '/images/blog/apo-island.jpg',
  NlhUJXAf5Gw: '/images/tours/sumilon-sandbar.jpg',
  Er8jkigZ_EY: '/images/tours/sumilon-resort.jpg',
  '7qBBRCUJC2A': '/images/tours/fort-san-pedro-2026.jpg',
  eIOHW1E4yQE: '/images/tours/cebu-sirao.webp',
  vwIIeiOhTJ0: '/images/tours/moalboal-snorkeling.jpg'
}

const youtubeId = computed(() => {
  const match = props.url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/)
  return match ? match[1] : null
})

const vimeoId = computed(() => {
  const match = props.url.match(/vimeo\.com\/(\d+)/)
  return match ? match[1] : null
})

const providerLabel = computed(() => {
  if (youtubeId.value) return 'YouTube'
  if (vimeoId.value) return 'Vimeo'
  return 'Video'
})

const thumbnailUrl = computed(() => {
  // Gene - Dec, 25, 2026: prefer explicit local poster or mapped high-res photo before external YouTube thumbnails
  if (props.poster) return props.poster
  if (youtubeId.value) {
    if (FALLBACK_THUMBNAILS[youtubeId.value]) {
      return FALLBACK_THUMBNAILS[youtubeId.value]
    }
    return `https://img.youtube.com/vi/${youtubeId.value}/hqdefault.jpg`
  }
  if (vimeoId.value && FALLBACK_THUMBNAILS[vimeoId.value]) {
    return FALLBACK_THUMBNAILS[vimeoId.value]
  }
  return ''
})

const embedUrl = computed(() => {
  if (youtubeId.value) {
    return `https://www.youtube.com/embed/${youtubeId.value}?autoplay=1&rel=0`
  }
  if (vimeoId.value) {
    return `https://player.vimeo.com/video/${vimeoId.value}?autoplay=1`
  }
  return ''
})
</script>
