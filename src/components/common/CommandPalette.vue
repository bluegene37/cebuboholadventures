<!-- Gene - Dec, 25, 2026: global Cmd+K / Ctrl+K command palette searching tours, spots, hubs, guides, and FAQs -->
<template>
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
        v-if="isSearchOpen"
        class="fixed inset-0 z-50 bg-ocean-950/60 backdrop-blur-sm flex items-start justify-center p-3 sm:p-6 pt-12 sm:pt-20"
        role="dialog"
        aria-modal="true"
        aria-label="Global site search"
        @click="closeSearch"
      >
        <div
          ref="paletteRef"
          class="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-ocean-100 overflow-hidden flex flex-col max-h-[80vh]"
          @click.stop
        >
          <!-- Search input bar -->
          <div class="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-sand-200 bg-sand-50/70">
            <Search class="w-5 h-5 text-ocean-600 shrink-0" />
            <input
              id="global-search-input"
              v-model="query"
              type="search"
              autocomplete="off"
              placeholder="Search tours, spots, ports, airports, hotels, guides, or FAQs..."
              class="flex-1 bg-transparent text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none"
              @keydown.down.prevent="moveSelection(1)"
              @keydown.up.prevent="moveSelection(-1)"
              @keydown.enter.prevent="selectHighlighted"
            />
            <button
              v-if="query"
              type="button"
              class="px-2 py-1 rounded-lg text-xs font-semibold text-slate-500 hover:bg-sand-200/70"
              @click="query = ''"
            >
              Clear
            </button>
            <button
              type="button"
              class="w-8 h-8 rounded-xl bg-white border border-sand-200 text-slate-500 hover:text-slate-900 flex items-center justify-center shrink-0"
              aria-label="Close search"
              @click="closeSearch"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <!-- Kind filter chips -->
          <div class="px-4 sm:px-5 py-2.5 border-b border-sand-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar bg-white">
            <button
              v-for="tab in filterTabs"
              :key="tab.id"
              type="button"
              class="px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-colors"
              :class="activeKind === tab.id
                ? 'bg-ocean-600 text-white'
                : 'bg-sand-100 text-slate-600 hover:bg-sand-200'"
              @click="activeKind = tab.id"
            >
              {{ tab.label }}
            </button>
          </div>

          <!-- Results list -->
          <div class="flex-1 overflow-y-auto p-3 space-y-1.5" role="listbox" aria-label="Search results">
            <p class="sr-only" aria-live="polite">
              {{ visibleResults.length }} matching {{ visibleResults.length === 1 ? 'result' : 'results' }}
            </p>

            <div v-if="visibleResults.length === 0" class="py-12 text-center space-y-2">
              <Compass class="w-10 h-10 text-ocean-300 mx-auto" />
              <p class="text-sm font-bold text-slate-800">No results for "{{ query }}"</p>
              <p class="text-xs text-slate-500">Try searching for Oslob, Bohol, Siquijor, Sipalay, Pier 1, CEB, or deposit.</p>
            </div>

            <button
              v-for="(item, idx) in visibleResults"
              :key="item.id"
              type="button"
              role="option"
              :aria-selected="highlightedIndex === idx"
              class="w-full text-left px-3.5 py-2.5 rounded-2xl flex items-center gap-3 transition-colors border"
              :class="highlightedIndex === idx
                ? 'bg-ocean-50 border-ocean-200 text-ocean-950'
                : 'bg-white border-transparent hover:bg-sand-50 text-slate-800'"
              @mouseenter="highlightedIndex = idx"
              @click="openResult(item)"
            >
              <div
                v-if="item.image"
                class="w-11 h-11 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-sand-200"
              >
                <img :src="item.image" :alt="item.title" loading="lazy" class="w-full h-full object-cover" />
              </div>
              <div
                v-else
                class="w-11 h-11 rounded-xl bg-ocean-50 text-ocean-700 flex items-center justify-center shrink-0 border border-ocean-100"
              >
                <component :is="iconForKind(item.kind)" class="w-5 h-5" />
              </div>

              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="px-1.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wide" :class="badgeClass(item.kind)">
                    {{ item.badge }}
                  </span>
                  <span class="text-sm font-bold truncate">{{ item.title }}</span>
                </div>
                <p class="text-xs text-slate-500 truncate mt-0.5">{{ item.subtitle }}</p>
              </div>

              <div class="shrink-0 text-right">
                <template v-if="item.kind === 'tour'">
                  <span v-if="item.quoteOnly" class="text-[11px] font-bold text-teal-700">Custom Quote</span>
                  <span v-else-if="item.pricePhp" class="text-xs font-extrabold text-ocean-900 tabular-nums">
                    From {{ formatMoney(item.pricePhp) }}
                  </span>
                </template>
                <ArrowRight v-else class="w-4 h-4 text-slate-400" />
              </div>
            </button>
          </div>

          <!-- Footer keyboard hints -->
          <div class="px-4 py-2.5 bg-sand-50 border-t border-sand-200 flex items-center justify-between text-[11px] text-slate-500">
            <div class="flex items-center gap-3">
              <span><kbd class="px-1.5 py-0.5 rounded bg-white border border-sand-200 font-mono text-[10px]">↑↓</kbd> Navigate</span>
              <span><kbd class="px-1.5 py-0.5 rounded bg-white border border-sand-200 font-mono text-[10px]">Enter</kbd> Open</span>
              <span><kbd class="px-1.5 py-0.5 rounded bg-white border border-sand-200 font-mono text-[10px]">Esc</kbd> Close</span>
            </div>
            <RouterLink
              to="/customize-itinerary"
              class="font-bold text-ocean-700 hover:underline"
              @click="closeSearch"
            >
              Open Trip Studio →
            </RouterLink>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import {
  Search,
  X,
  Compass,
  MapPin,
  Ship,
  BookOpen,
  HelpCircle,
  ArrowRight
} from 'lucide-vue-next'
import { useGlobalSearch } from '../../composables/useGlobalSearch'
import {
  searchGlobalCatalog,
  type GlobalSearchItem,
  type SearchResultKind
} from '../../composables/useGlobalSearchIndex'
import { useCurrency } from '../../composables/useCurrency'
import { useFocusTrap } from '../../composables/useFocusTrap'

const router = useRouter()
const { isSearchOpen, query, closeSearch } = useGlobalSearch()
const results = computed(() => searchGlobalCatalog(query.value))
const { formatMoney } = useCurrency()

const paletteRef = ref<HTMLElement | null>(null)
const activeKind = ref<'all' | SearchResultKind>('all')
const highlightedIndex = ref(0)

useFocusTrap(paletteRef, isSearchOpen, { initialFocusSelector: '#global-search-input' })

const filterTabs: { id: 'all' | SearchResultKind; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'tour', label: 'Tours' },
  { id: 'spot', label: 'Map Spots' },
  { id: 'hub', label: 'Ports, Airports & Hotels' },
  { id: 'guide', label: 'Travel Guides' },
  { id: 'faq', label: 'FAQs' }
]

const visibleResults = computed(() => {
  if (activeKind.value === 'all') return results.value
  return results.value.filter(item => item.kind === activeKind.value)
})

watch([visibleResults, isSearchOpen], () => {
  highlightedIndex.value = 0
})

watch(isSearchOpen, (open) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = open ? 'hidden' : ''
  if (!open) {
    activeKind.value = 'all'
  }
})

function moveSelection(delta: number) {
  const len = visibleResults.value.length
  if (len === 0) return
  highlightedIndex.value = (highlightedIndex.value + delta + len) % len
}

function openResult(item: GlobalSearchItem) {
  closeSearch()
  router.push(item.to)
}

function selectHighlighted() {
  const chosen = visibleResults.value[highlightedIndex.value]
  if (chosen) openResult(chosen)
}

function iconForKind(kind: SearchResultKind) {
  switch (kind) {
    case 'tour':
      return Compass
    case 'spot':
      return MapPin
    case 'hub':
      return Ship
    case 'guide':
      return BookOpen
    case 'faq':
      return HelpCircle
  }
}

function badgeClass(kind: SearchResultKind): string {
  switch (kind) {
    case 'tour':
      return 'bg-ocean-950 text-white'
    case 'spot':
      return 'bg-jungle-100 text-jungle-800'
    case 'hub':
      return 'bg-amber-100 text-amber-800'
    case 'guide':
      return 'bg-sky-100 text-sky-800'
    case 'faq':
      return 'bg-slate-200 text-slate-700'
  }
}

function onEscape(e: KeyboardEvent) {
  if (e.key === 'Escape' && isSearchOpen.value) {
    closeSearch()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onEscape)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onEscape)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>
