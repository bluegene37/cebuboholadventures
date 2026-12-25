// Gene - Dec, 25, 2026: side-by-side tour comparison state persisted in localStorage (up to 3 tours)
import { ref, computed } from 'vue'
import { tourPackages, type TourPackage } from '../data/tours'

export const MAX_COMPARE_TOURS = 3
const STORAGE_KEY = 'genexistravel_compare_v1'
const validTourIds = new Set(tourPackages.map(t => t.id))

function loadSavedCompareIds(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((id): id is string => typeof id === 'string' && validTourIds.has(id))
      .slice(0, MAX_COMPARE_TOURS)
  } catch {
    return []
  }
}

function saveCompareIds(ids: string[]) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

const compareIds = ref<string[]>(loadSavedCompareIds())
const isCompareModalOpen = ref(false)

const compareTours = computed<TourPackage[]>(() => {
  const map = new Map(tourPackages.map(t => [t.id, t]))
  return compareIds.value
    .map(id => map.get(id))
    .filter((t): t is TourPackage => Boolean(t))
})

const compareCount = computed(() => compareTours.value.length)
const canAddMore = computed(() => compareIds.value.length < MAX_COMPARE_TOURS)

export function useCompare() {
  function isComparing(tourId: string): boolean {
    return compareIds.value.includes(tourId)
  }

  function toggleCompare(tourId: string): boolean {
    if (!validTourIds.has(tourId)) return false
    if (compareIds.value.includes(tourId)) {
      compareIds.value = compareIds.value.filter(id => id !== tourId)
      saveCompareIds(compareIds.value)
      return false
    }
    if (compareIds.value.length >= MAX_COMPARE_TOURS) {
      return false
    }
    compareIds.value = [...compareIds.value, tourId]
    saveCompareIds(compareIds.value)
    return true
  }

  function setCompareIds(ids: string[]) {
    const unique: string[] = []
    for (const id of ids) {
      if (validTourIds.has(id) && !unique.includes(id)) {
        unique.push(id)
        if (unique.length >= MAX_COMPARE_TOURS) break
      }
    }
    compareIds.value = unique
    saveCompareIds(compareIds.value)
  }

  function removeCompare(tourId: string) {
    if (!compareIds.value.includes(tourId)) return
    compareIds.value = compareIds.value.filter(id => id !== tourId)
    saveCompareIds(compareIds.value)
    if (compareIds.value.length === 0) {
      isCompareModalOpen.value = false
    }
  }

  function clearCompare() {
    compareIds.value = []
    isCompareModalOpen.value = false
    saveCompareIds([])
  }

  function openCompareModal() {
    if (compareIds.value.length > 0) {
      isCompareModalOpen.value = true
    }
  }

  function closeCompareModal() {
    isCompareModalOpen.value = false
  }

  return {
    compareIds,
    compareTours,
    compareCount,
    canAddMore,
    isCompareModalOpen,
    maxCompareTours: MAX_COMPARE_TOURS,
    isComparing,
    toggleCompare,
    setCompareIds,
    removeCompare,
    clearCompare,
    openCompareModal,
    closeCompareModal
  }
}
