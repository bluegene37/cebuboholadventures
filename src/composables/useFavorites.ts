// Gene - Dec, 24, 2026: wishlist state persisted in localStorage for saving favorite tour packages
import { ref, computed } from 'vue'
import { tourPackages, type TourPackage } from '../data/tours'

// Gene - Dec, 24, 2026: migrate saved tours to genexistravel key with fallback read from old cba key
// const STORAGE_KEY = 'cba_saved_tours_v1'
const STORAGE_KEY = 'genexistravel_saved_tours_v1'
const LEGACY_STORAGE_KEY = 'cba_saved_tours_v1'

function loadSavedIds(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((id): id is string => typeof id === 'string')
  } catch {
    return []
  }
}

function saveIds(ids: string[]) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

const favoriteIds = ref<string[]>(loadSavedIds())
const isFavoritesOpen = ref(false)

const favoriteCount = computed(() => favoriteIds.value.length)

const favoriteTours = computed<TourPackage[]>(() => {
  const map = new Map(tourPackages.map(t => [t.id, t]))
  return favoriteIds.value
    .map(id => map.get(id))
    .filter((t): t is TourPackage => Boolean(t))
})

export function useFavorites() {
  function isFavorite(tourId: string): boolean {
    return favoriteIds.value.includes(tourId)
  }

  function toggleFavorite(tourId: string) {
    const idx = favoriteIds.value.indexOf(tourId)
    if (idx === -1) {
      favoriteIds.value = [...favoriteIds.value, tourId]
    } else {
      favoriteIds.value = favoriteIds.value.filter(id => id !== tourId)
    }
    saveIds(favoriteIds.value)
  }

  function removeFavorite(tourId: string) {
    if (!favoriteIds.value.includes(tourId)) return
    favoriteIds.value = favoriteIds.value.filter(id => id !== tourId)
    saveIds(favoriteIds.value)
  }

  function clearFavorites() {
    favoriteIds.value = []
    saveIds([])
  }

  function openFavoritesDrawer() {
    isFavoritesOpen.value = true
  }

  function closeFavoritesDrawer() {
    isFavoritesOpen.value = false
  }

  return {
    favoriteIds,
    isFavoritesOpen,
    favoriteCount,
    favoriteTours,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    clearFavorites,
    openFavoritesDrawer,
    closeFavoritesDrawer
  }
}
