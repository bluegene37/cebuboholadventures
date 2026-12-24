<template>
  <!-- Gene - Dec, 24, 2026: lightweight canvas particle overlay for the full-screen hero -->
  <canvas
    ref="canvasRef"
    class="absolute inset-0 w-full h-full pointer-events-none z-10"
    aria-hidden="true"
  ></canvas>
</template>

<script setup lang="ts">
// Gene - Dec, 24, 2026: animated floating particles with subtle constellation lines and reduced-motion support
import { ref, onMounted, onUnmounted } from 'vue'

interface Props {
  pointerX?: number | null
  pointerY?: number | null
}

const props = withDefaults(defineProps<Props>(), {
  pointerX: null,
  pointerY: null
})

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  baseAlpha: number
  phase: number
  twinkleSpeed: number
  tint: 'white' | 'sky'
}

const canvasRef = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null
let particles: Particle[] = []
let width = 0
let height = 0
let rafId: number | null = null
let resizeObserver: ResizeObserver | null = null
let mediaQuery: MediaQueryList | null = null
let prefersReducedMotion = false

const LINK_DISTANCE = 135
const POINTER_DISTANCE = 165

function targetCountForWidth(w: number): number {
  if (w < 640) return 38
  if (w < 1024) return 56
  if (w < 1600) return 72
  return 88
}

function createParticle(w: number, h: number): Particle {
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.38,
    vy: -(0.12 + Math.random() * 0.32),
    radius: 1.3 + Math.random() * 2.1,
    baseAlpha: 0.32 + Math.random() * 0.48,
    phase: Math.random() * Math.PI * 2,
    twinkleSpeed: 0.012 + Math.random() * 0.018,
    tint: Math.random() > 0.35 ? 'white' : 'sky'
  }
}

function initParticles() {
  const count = Math.min(90, targetCountForWidth(width))
  particles = Array.from({ length: count }, () => createParticle(width, height))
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
  initParticles()
  drawFrame(false)
}

function drawFrame(advance: boolean) {
  if (!ctx || width <= 0 || height <= 0) return
  ctx.clearRect(0, 0, width, height)

  const px = props.pointerX
  const py = props.pointerY
  const hasPointer = typeof px === 'number' && typeof py === 'number'

  // Update positions and draw faint links between nearby particles
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i]
    if (advance) {
      p.x += p.vx
      p.y += p.vy
      p.phase += p.twinkleSpeed

      if (p.x < -10) p.x = width + 10
      else if (p.x > width + 10) p.x = -10
      if (p.y < -10) p.y = height + 10
      else if (p.y > height + 10) p.y = -10
    }

    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j]
      const dx = p.x - q.x
      const dy = p.y - q.y
      const dist = Math.hypot(dx, dy)
      if (dist < LINK_DISTANCE) {
        const lineAlpha = (1 - dist / LINK_DISTANCE) * 0.22
        ctx.strokeStyle = `rgba(224, 242, 254, ${lineAlpha.toFixed(3)})`
        ctx.lineWidth = 0.85
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(q.x, q.y)
        ctx.stroke()
      }
    }

    if (hasPointer) {
      const pdx = p.x - px
      const pdy = p.y - py
      const pDist = Math.hypot(pdx, pdy)
      if (pDist < POINTER_DISTANCE) {
        const lineAlpha = (1 - pDist / POINTER_DISTANCE) * 0.36
        ctx.strokeStyle = `rgba(186, 230, 253, ${lineAlpha.toFixed(3)})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(px, py)
        ctx.stroke()
      }
    }
  }

  // Draw glowing dots on top of lines
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i]
    const alpha = Math.max(
      0.18,
      Math.min(0.95, p.baseAlpha + Math.sin(p.phase) * 0.2)
    )
    const rgb = p.tint === 'white' ? '255, 255, 255' : '186, 230, 253'

    ctx.beginPath()
    ctx.fillStyle = `rgba(${rgb}, ${(alpha * 0.22).toFixed(3)})`
    ctx.arc(p.x, p.y, p.radius * 2.3, 0, Math.PI * 2)
    ctx.fill()

    ctx.beginPath()
    ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
    ctx.fill()
  }
}

function tick() {
  if (prefersReducedMotion || document.hidden) {
    rafId = null
    return
  }
  drawFrame(true)
  rafId = window.requestAnimationFrame(tick)
}

function startLoop() {
  if (prefersReducedMotion || document.hidden || rafId !== null) return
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
  window.addEventListener('resize', resizeCanvas, { passive: true })
  document.addEventListener('visibilitychange', handleVisibilityChange)

  startLoop()
})

onUnmounted(() => {
  stopLoop()
  resizeObserver?.disconnect()
  resizeObserver = null
  window.removeEventListener('resize', resizeCanvas)
  document.removeEventListener('visibilitychange', handleVisibilityChange)
  if (mediaQuery && typeof mediaQuery.removeEventListener === 'function') {
    mediaQuery.removeEventListener('change', handleMotionChange)
  }
})
</script>
