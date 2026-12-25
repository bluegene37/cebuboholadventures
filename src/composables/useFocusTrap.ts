// Gene - Dec, 25, 2026: accessible keyboard focus trap and focus restoration for modals and drawers
import { watch, nextTick, onUnmounted, type Ref } from 'vue'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])'
].join(', ')

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(el => {
    if (el.hasAttribute('disabled') || el.getAttribute('aria-hidden') === 'true') return false
    return el.offsetParent !== null || el === document.activeElement
  })
}

export function useFocusTrap(
  containerRef: Ref<HTMLElement | null>,
  isActive: Ref<boolean>,
  options?: { initialFocusSelector?: string }
) {
  let previouslyFocused: HTMLElement | null = null

  function handleKeyDown(e: KeyboardEvent) {
    if (e.key !== 'Tab' || !isActive.value || !containerRef.value) return
    const focusables = getFocusableElements(containerRef.value)
    if (focusables.length === 0) {
      e.preventDefault()
      return
    }
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    const active = document.activeElement as HTMLElement | null

    if (e.shiftKey) {
      if (!active || active === first || !containerRef.value.contains(active)) {
        e.preventDefault()
        last.focus()
      }
    } else if (!active || active === last || !containerRef.value.contains(active)) {
      e.preventDefault()
      first.focus()
    }
  }

  function activate() {
    if (typeof document === 'undefined') return
    previouslyFocused = document.activeElement as HTMLElement | null
    window.addEventListener('keydown', handleKeyDown)
    nextTick(() => {
      const container = containerRef.value
      if (!container) return
      if (options?.initialFocusSelector) {
        const preferred = container.querySelector<HTMLElement>(options.initialFocusSelector)
        if (preferred) {
          preferred.focus()
          return
        }
      }
      const focusables = getFocusableElements(container)
      if (focusables.length > 0) {
        focusables[0].focus()
      } else {
        container.setAttribute('tabindex', '-1')
        container.focus()
      }
    })
  }

  function deactivate() {
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', handleKeyDown)
    }
    if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
      previouslyFocused.focus()
    }
    previouslyFocused = null
  }

  watch(
    isActive,
    (open) => {
      if (open) activate()
      else deactivate()
    },
    { immediate: true }
  )

  onUnmounted(() => {
    deactivate()
  })
}
