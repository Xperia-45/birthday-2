/**
 * A tiny, dependency-free confetti engine.
 * Draws on a single full-screen canvas that sits above the page but never
 * captures pointer events. Trigger it from anywhere with `fireConfetti()`.
 */

const EVENT = 'abantika:confetti'

export type ConfettiOptions = {
  /** how many pieces to launch (default 90) */
  count?: number
  /** origin in viewport fractions, default: a wide arc across the top */
  origin?: { x: number; y: number }
  /** spread of the initial velocity, in radians */
  spread?: number
  /** base launch speed in px/s */
  power?: number
  /** palette override */
  colors?: string[]
  /** also launch a second wave from the bottom corners */
  corners?: boolean
}

export function fireConfetti(options: ConfettiOptions = {}) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent<ConfettiOptions>(EVENT, { detail: options }))
}

export const CONFETTI_EVENT = EVENT

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  rot: number
  vr: number
  color: string
  shape: 'rect' | 'circle' | 'heart' | 'ribbon'
  life: number
  ttl: number
  wobble: number
  wobbleSpeed: number
}

const PALETTE = [
  '#e9788f',
  '#f7a8bb',
  '#ffd9bf',
  '#d3a45e',
  '#f0d9a8',
  '#cbb9ea',
  '#ffb3c6',
  '#a83a58',
  '#fff1e6',
]

const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function createConfettiEngine(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return { launch: () => {}, destroy: () => {} }

  let particles: Particle[] = []
  let raf = 0
  let dpr = 1
  let running = false

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.floor(window.innerWidth * dpr)
    canvas.height = Math.floor(window.innerHeight * dpr)
    canvas.style.width = `${window.innerWidth}px`
    canvas.style.height = `${window.innerHeight}px`
  }
  resize()
  window.addEventListener('resize', resize)

  const rand = (a: number, b: number) => a + Math.random() * (b - a)

  const push = (
    x: number,
    y: number,
    vx: number,
    vy: number,
    colors: string[],
  ) => {
    const shapes: Particle['shape'][] = ['rect', 'rect', 'circle', 'ribbon', 'heart']
    particles.push({
      x,
      y,
      vx,
      vy,
      size: rand(5, 11),
      rot: rand(0, Math.PI * 2),
      vr: rand(-9, 9),
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      life: 0,
      ttl: rand(2.6, 4.4),
      wobble: rand(0, Math.PI * 2),
      wobbleSpeed: rand(1.6, 4),
    })
  }

  const launch = (opts: ConfettiOptions = {}) => {
    if (reduced()) return
    const {
      count = 90,
      origin = { x: 0.5, y: 0.14 },
      spread = Math.PI * 0.62,
      power = 780,
      colors = PALETTE,
      corners = true,
    } = opts

    const ox = origin.x * window.innerWidth
    const oy = origin.y * window.innerHeight
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + rand(-spread / 2, spread / 2)
      const speed = power * rand(0.45, 1.15)
      push(ox, oy, Math.cos(angle) * speed, Math.sin(angle) * speed, colors)
    }
    if (corners) {
      const n = Math.round(count * 0.45)
      for (let i = 0; i < n; i++) {
        for (const side of [-1, 1]) {
          const angle = -Math.PI / 2 + side * rand(0.05, 0.5) + rand(-0.16, 0.16)
          const speed = power * rand(0.85, 1.5)
          push(
            side < 0 ? 0 : window.innerWidth,
            window.innerHeight * 0.98,
            Math.cos(angle) * speed,
            Math.sin(angle) * speed,
            colors,
          )
        }
      }
    }
    if (particles.length > 900) particles = particles.slice(-900)
    if (!running) {
      running = true
      last = performance.now()
      raf = requestAnimationFrame(tick)
    }
  }

  let last = performance.now()
  const heartPath = (s: number) => {
    ctx.beginPath()
    ctx.moveTo(0, s * 0.32)
    ctx.bezierCurveTo(-s, -s * 0.32, -s * 0.42, -s, 0, -s * 0.42)
    ctx.bezierCurveTo(s * 0.42, -s, s, -s * 0.32, 0, s * 0.32)
    ctx.closePath()
  }

  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr)

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]
      p.life += dt
      if (p.life > p.ttl) {
        particles.splice(i, 1)
        continue
      }
      p.vy += 720 * dt // gravity
      p.vx *= 0.992
      p.vy *= 0.995
      p.wobble += p.wobbleSpeed * dt
      p.x += (p.vx + Math.sin(p.wobble) * 42) * dt
      p.y += p.vy * dt
      p.rot += p.vr * dt

      const fade = Math.min(1, (p.ttl - p.life) / 0.7)
      ctx.save()
      ctx.globalAlpha = Math.max(0, fade)
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.fillStyle = p.color
      if (p.shape === 'circle') {
        ctx.beginPath()
        ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2)
        ctx.fill()
      } else if (p.shape === 'heart') {
        heartPath(p.size * 0.62)
        ctx.fill()
      } else if (p.shape === 'ribbon') {
        ctx.fillRect(-p.size * 0.18, -p.size * 0.9, p.size * 0.36, p.size * 1.8)
      } else {
        ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6)
      }
      ctx.restore()
    }

    if (particles.length === 0) {
      running = false
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      return
    }
    raf = requestAnimationFrame(tick)
  }

  const onEvent = (e: Event) => {
    launch((e as CustomEvent<ConfettiOptions>).detail ?? {})
  }
  window.addEventListener(EVENT, onEvent)

  return {
    launch,
    destroy: () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener(EVENT, onEvent)
      particles = []
    },
  }
}
