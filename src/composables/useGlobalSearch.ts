// Gene - Dec, 25, 2026: lightweight reactive modal state for global Cmd+K search (heavy data index lives in useGlobalSearchIndex)
import { ref } from 'vue'

const isSearchOpen = ref(false)
const query = ref('')

export function useGlobalSearch() {
  function openSearch(initialQuery?: string) {
    if (typeof initialQuery === 'string') {
      query.value = initialQuery
    }
    isSearchOpen.value = true
  }

  function closeSearch() {
    isSearchOpen.value = false
  }

  function toggleSearch() {
    isSearchOpen.value = !isSearchOpen.value
  }

  return {
    isSearchOpen,
    query,
    openSearch,
    closeSearch,
    toggleSearch
  }
}
