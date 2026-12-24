<template>
  <!-- Gene - Dec, 24, 2026: slide-aware travel particle overlay (ocean bubbles + sunset bokeh/fireflies) -->
  <canvas
    ref="canvasRef"
    class="absolute inset-0 w-full h-full pointer-events-none z-10"
    aria-hidden="true"
  ></canvas>
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: replaced tech constellation lines with rising sea bubbles, water shimmer, golden bokeh, and fireflies
import { ref, onMounted, onUnmounted, watch } from 'vue'

interface Props {
  pointerX?: number | null
  pointerY?: number | null
  theme?: 'ocean' | 'sunset'
}

const props = withDefaults(defineProps<Props>(), {
  pointerX: null,
  pointerY: null,
  theme: 'ocean'
})

interface OceanBubble {
  x: number
  y: number
  vy: number
  radius: number
  alpha: number
  swayPhase: number
  swaySpeed: number
  swayAmp: number
}

interface WaterShimmer {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  phase: number
  speed: number
}

interface SunsetBokeh {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
  phase: number
  speed: number
  rgb: string
}

interface Firefly {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
  phase: number
  speed: number
  rgb: string
}

const canvasRef = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null
let bubbles: OceanBubble[] = []
let shimmers: WaterShimmer[] = []
let bokehOrbs: SunsetBokeh[] = []
let fireflies: Firefly[] = []
let width = 0
let height = 0
let rafId: number | null = null
let resizeObserver: ResizeObserver | null = null
// Gene - Dec, 24, 2026: pause canvas animation when scrolled past the hero
let intersectionObserver: IntersectionObserver | null = null
let isInViewport = true
let mediaQuery: MediaQueryList | null = null
let prefersReducedMotion = false
let sunsetBlend = props.theme === 'sunset' ? 1 : 0

const POINTER_RADIUS = 140
const BOKEH_COLORS = ['253, 224, 71', '251, 191, 36', '254, 215, 170', '255, 251, 235']
const FIREFLY_COLORS = ['253, 230, 138', '251, 191, 36', '255, 247, 205']

function countScale(w: number): { bubbles: number; shimmers: number; bokeh: number; fireflies: number } {
  if (w < 640) return { bubbles: 22, shimmers: 16, bokeh: 14, fireflies: 16 }
  if (w < 1024) return { bubbles: 30, shimmers: 22, bokeh: 18, fireflies: 22 }
  if (w < 1600) return { bubbles: 38, shimmers: 26, bokeh: 22, fireflies: 26 }
  return { bubbles: 44, shimmers: 30, bokeh: 26, fireflies: 30 }
}

function initPools() {
  const counts = countScale(width)

  bubbles = Array.from({ length: counts.bubbles }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vy: 0.22 + Math.random() * 0.5,
    radius: 2.5 + Math.random() * 8.5,
    alpha: 0.2 + Math.random() * 0.34,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.012 + Math.random() * 0.018,
    swayAmp: 0.18 + Math.random() * 0.32
  }))

  shimmers = Array.from({ length: counts.shimmers }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.16,
    vy: -(0.06 + Math.random() * 0.14),
    size: 1.4 + Math.random() * 2,
    alpha: 0.32 + Math.random() * 0.45,
    phase: Math.random() * Math.PI * 2,
    speed: 0.02 + Math.random() * 0.028
  }))

  bokehOrbs = Array.from({ length: counts.bokeh }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.22,
    vy: -(0.08 + Math.random() * 0.22),
    radius: 10 + Math.random() * 20,
    alpha: 0.07 + Math.random() * 0.13,
    phase: Math.random() * Math.PI * 2,
    speed: 0.008 + Math.random() * 0.014,
    rgb: BOKEH_COLORS[Math.floor(Math.random() * BOKEH_COLORS.length)]
  }))

  fireflies = Array.from({ length: counts.fireflies }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.36,
    vy: -(0.05 + Math.random() * 0.22),
    radius: 1.5 + Math.random() * 1.5,
    alpha: 0.36 + Math.random() * 0.52,
    phase: Math.random() * Math.PI * 2,
    speed: 0.018 + Math.random() * 0.028,
    rgb: FIREFLY_COLORS[Math.floor(Math.random() * FIREFLY_COLORS.length)]
  }))
}

function applyPointerBreeze(item: { x: number; y: number }, strength: number) {
  const px = props.pointerX
  const py = props.pointerY
  if (typeof px !== 'number' || typeof py !== 'number') return
  const dx = item.x - px
  const dy = item.y - py
  const dist = Math.hypot(dx, dy)
  if (dist > 1 && dist < POINTER_RADIUS) {
    const push = (1 - dist / POINTER_RADIUS) * strength
    item.x += (dx / dist) * push
    item.y += (dy / dist) * push
  }
}

function wrap(item: { x: number; y: number }, pad: number) {
  if (item.x < -pad) item.x = width + pad
  else if (item.x > width + pad) item.x = -pad
  if (item.y < -pad) item.y = height + pad
  else if (item.y > height + pad) item.y = -pad
}

function drawOceanLayer(fade: number, advance: boolean) {
  if (!ctx || fade <= 0.01) return

  // Translucent rising bubbles with delicate rim stroke and tiny top-left shine
  for (let i = 0; i < bubbles.length; i++) {
    const b = bubbles[i]
    if (advance) {
      b.swayPhase += b.swaySpeed
      b.y -= b.vy
      b.x += Math.sin(b.swayPhase) * b.swayAmp
      applyPointerBreeze(b, 0.9)
      if (b.y < -b.radius - 12) {
        b.y = height + b.radius + 8
        b.x = Math.random() * width
      }
      if (b.x < -b.radius - 12) b.x = width + b.radius + 8
      else if (b.x > width + b.radius + 12) b.x = -b.radius - 8
    }

    const a = b.alpha * fade
    ctx.beginPath()
    ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(186, 230, 253, ${(a * 0.2).toFixed(3)})`
    ctx.fill()
    ctx.lineWidth = b.radius > 6 ? 1 : 0.75
    ctx.strokeStyle = `rgba(240, 249, 255, ${(a * 0.72).toFixed(3)})`
    ctx.stroke()

    // Specular shine highlight inside the bubble rim
    ctx.beginPath()
    ctx.arc(
      b.x - b.radius * 0.34,
      b.y - b.radius * 0.34,
      Math.max(0.7, b.radius * 0.2),
      0,
      Math.PI * 2
    )
    ctx.fillStyle = `rgba(255, 255, 255, ${(a * 0.92).toFixed(3)})`
    ctx.fill()
  }

  // Sunlit water shimmer glints (tiny diamond stars)
  for (let i = 0; i < shimmers.length; i++) {
    const s = shimmers[i]
    if (advance) {
      s.phase += s.speed
      s.x += s.vx
      s.y += s.vy
      applyPointerBreeze(s, 0.45)
      wrap(s, 10)
    }

    const pulse = 0.35 + (Math.sin(s.phase) * 0.5 + 0.5) * 0.65
    const a = s.alpha * pulse * fade
    const arm = s.size * (0.9 + pulse * 0.7)

    ctx.save()
    ctx.translate(s.x, s.y)
    ctx.fillStyle = `rgba(240, 253, 255, ${a.toFixed(3)})`
    ctx.beginPath()
    ctx.moveTo(0, -arm)
    ctx.quadraticCurveTo(0, 0, arm, 0)
    ctx.quadraticCurveTo(0, 0, 0, arm)
    ctx.quadraticCurveTo(0, 0, -arm, 0)
    ctx.quadraticCurveTo(0, 0, 0, -arm)
    ctx.fill()
    ctx.restore()
  }
}

function drawSunsetLayer(fade: number, advance: boolean) {
  if (!ctx || fade <= 0.01) return

  // Soft-focus golden sunlight bokeh orbs
  for (let i = 0; i < bokehOrbs.length; i++) {
    const o = bokehOrbs[i]
    if (advance) {
      o.phase += o.speed
      o.x += o.vx + Math.sin(o.phase) * 0.1
      o.y += o.vy
      applyPointerBreeze(o, 0.35)
      wrap(o, o.radius + 16)
    }

    const pulse = 0.7 + (Math.sin(o.phase) * 0.5 + 0.5) * 0.3
    const a = o.alpha * pulse * fade
    const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.radius)
    grad.addColorStop(0, `rgba(${o.rgb}, ${(a * 1.15).toFixed(3)})`)
    grad.addColorStop(0.55, `rgba(${o.rgb}, ${(a * 0.55).toFixed(3)})`)
    grad.addColorStop(1, `rgba(${o.rgb}, 0)`)

    ctx.beginPath()
    ctx.fillStyle = grad
    ctx.arc(o.x, o.y, o.radius, 0, Math.PI * 2)
    ctx.fill()
  }

  // Warm drifting fireflies with soft halos
  for (let i = 0; i < fireflies.length; i++) {
    const f = fireflies[i]
    if (advance) {
      f.phase += f.speed
      f.x += f.vx + Math.cos(f.phase * 0.7) * 0.14
      f.y += f.vy + Math.sin(f.phase * 0.5) * 0.1
      applyPointerBreeze(f, 0.8)
      wrap(f, 14)
    }

    const pulse = 0.25 + (Math.sin(f.phase) * 0.5 + 0.5) * 0.75
    const a = f.alpha * pulse * fade
    const haloRadius = f.radius * 4

    const halo = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, haloRadius)
    halo.addColorStop(0, `rgba(${f.rgb}, ${(a * 0.6).toFixed(3)})`)
    halo.addColorStop(1, `rgba(${f.rgb}, 0)`)
    ctx.beginPath()
    ctx.fillStyle = halo
    ctx.arc(f.x, f.y, haloRadius, 0, Math.PI * 2)
    ctx.fill()

    ctx.beginPath()
    ctx.fillStyle = `rgba(255, 251, 235, ${Math.min(1, a * 1.15).toFixed(3)})`
    ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2)
    ctx.fill()
  }
}

function resizeCanvas() {
  const canvas = canvasRef.value
  if (!canvas) return
  const rect = canvas.getBoundingClientRect()
  width = Math.max(1, Math.round(rect.width))
  height = Math.max(1, Math.round(rect.height))
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  initPools()
  drawFrame(false)
}

function drawFrame(advance: boolean) {
  if (!ctx || width <= 0 || height <= 0) return
  const target = props.theme === 'sunset' ? 1 : 0
  if (advance && !prefersReducedMotion) {
    sunsetBlend += (target - sunsetBlend) * 0.055
    if (Math.abs(target - sunsetBlend) < 0.004) sunsetBlend = target
  } else {
    sunsetBlend = target
  }

  ctx.clearRect(0, 0, width, height)
  drawOceanLayer(1 - sunsetBlend, advance)
  drawSunsetLayer(sunsetBlend, advance)
}

function tick() {
  if (prefersReducedMotion || document.hidden || !isInViewport) {
    rafId = null
    return
  }
  drawFrame(true)
  rafId = window.requestAnimationFrame(tick)
}

function startLoop() {
  if (prefersReducedMotion || document.hidden || !isInViewport || rafId !== null) return
  rafId = window.requestAnimationFrame(tick)
}

function stopLoop() {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
}

function handleVisibilityChange() {
  if (document.hidden) {
    stopLoop()
  } else {
    drawFrame(false)
    startLoop()
  }
}

function handleMotionChange(event: MediaQueryListEvent) {
  prefersReducedMotion = event.matches
  if (prefersReducedMotion) {
    stopLoop()
    drawFrame(false)
  } else {
    startLoop()
  }
}

watch(
  () => props.theme,
  () => {
    if (prefersReducedMotion) {
      sunsetBlend = props.theme === 'sunset' ? 1 : 0
      drawFrame(false)
    }
  }
)

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas || typeof window === 'undefined') return

  if (typeof window.matchMedia === 'function') {
    mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReducedMotion = mediaQuery.matches
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleMotionChange)
    }
  }

  resizeCanvas()
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => resizeCanvas())
    resizeObserver.observe(canvas)
  }
  if (typeof IntersectionObserver !== 'undefined') {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        isInViewport = entry.isIntersecting
        if (isInViewport) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.01 }
    )
    intersectionObserver.observe(canvas)
  }
  window.addEventListener('resize', resizeCanvas, { passive: true })
  document.addEventListener('visibilitychange', handleVisibilityChange)

  startLoop()
})

onUnmounted(() => {
  stopLoop()
  resizeObserver?.disconnect()
  resizeObserver = null
  intersectionObserver?.disconnect()
  intersectionObserver = null
  window.removeEventListener('resize', resizeCanvas)
  document.removeEventListener('visibilitychange', handleVisibilityChange)
  if (mediaQuery && typeof mediaQuery.removeEventListener === 'function') {
    mediaQuery.removeEventListener('change', handleMotionChange)
  }
})
</script>
