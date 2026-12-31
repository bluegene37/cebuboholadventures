<!-- Gene - Dec, 25, 2026: subtle offline status bar shown when traveling on ferries or weak island signal -->
<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0 -translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 -translate-y-2"
  >
    <div
      v-if="isOffline"
      role="status"
      aria-live="polite"
      class="no-print bg-amber-950 text-amber-100 border-b border-amber-800 px-4 py-2 text-xs font-semibold text-center flex items-center justify-center gap-2"
    >
      <WifiOff class="w-3.5 h-3.5 text-amber-300 shrink-0" />
      <span>You are offline. Saved trips, packing checklists, and cached itineraries remain available.</span>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { WifiOff } from 'lucide-vue-next'

// const isOffline = ref(typeof navigator !== 'undefined' ? !navigator.onLine : false)
// Gene - Dec, 31, 2026: check window and explicit navigator.onLine === false so Node 22+ SSR does not bake the offline bar into static HTML
const isOffline = ref(
  typeof window !== 'undefined' && typeof navigator !== 'undefined' && navigator.onLine === false
)

function syncOnlineState() {
  // isOffline.value = typeof navigator !== 'undefined' ? !navigator.onLine : false
  isOffline.value =
    typeof window !== 'undefined' && typeof navigator !== 'undefined' && navigator.onLine === false
}

onMounted(() => {
  syncOnlineState()
  window.addEventListener('online', syncOnlineState)
  window.addEventListener('offline', syncOnlineState)
})

onUnmounted(() => {
  window.removeEventListener('online', syncOnlineState)
  window.removeEventListener('offline', syncOnlineState)
})
</script>
