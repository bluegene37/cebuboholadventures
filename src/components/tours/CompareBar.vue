<!-- Gene - Dec, 25, 2026: compact floating compare tray for up to 3 shortlisted tours -->
<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0 translate-y-4"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-4"
  >
    <div
      v-if="compareCount > 0 && !isCompareModalOpen"
      class="no-print fixed bottom-20 md:bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-2xl"
      role="region"
      aria-label="Tour comparison tray"
    >
      <div class="bg-ocean-950/95 backdrop-blur-md text-white rounded-2xl shadow-2xl border border-white/15 px-3.5 py-2.5 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2 min-w-0 overflow-x-auto no-scrollbar">
          <div class="w-8 h-8 rounded-xl bg-ocean-600/30 border border-ocean-400/30 flex items-center justify-center shrink-0">
            <Scale class="w-4 h-4 text-ocean-200" />
          </div>

          <div
            v-for="tour in compareTours"
            :key="tour.id"
            class="flex items-center gap-1.5 bg-white/10 border border-white/15 rounded-xl pl-1.5 pr-2 py-1 shrink-0 max-w-[165px]"
          >
            <img :src="tour.images.hero" :alt="tour.title" class="w-6 h-6 rounded-md object-cover shrink-0" />
            <span class="text-[11px] font-bold truncate">{{ tour.code || tour.title }}</span>
            <button
              type="button"
              class="text-ocean-200 hover:text-white transition-colors"
              :aria-label="`Remove ${tour.title} from compare`"
              @click="removeCompare(tour.id)"
            >
              <X class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <button
            type="button"
            class="text-[11px] font-semibold text-ocean-200 hover:text-white px-2 py-1"
            @click="clearCompare"
          >
            Clear
          </button>
          <button
            type="button"
            class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-coral-500 to-rose-500 hover:from-coral-600 hover:to-rose-600 text-white text-xs font-extrabold shadow-sm whitespace-nowrap transition-all"
            @click="openCompareModal"
          >
            Compare ({{ compareCount }}/{{ maxCompareTours }})
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { Scale, X } from 'lucide-vue-next'
import { useCompare } from '../../composables/useCompare'

const {
  compareTours,
  compareCount,
  maxCompareTours,
  isCompareModalOpen,
  removeCompare,
  clearCompare,
  openCompareModal
} = useCompare()
</script>
