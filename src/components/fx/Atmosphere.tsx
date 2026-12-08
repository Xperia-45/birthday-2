import { useEffect, useMemo, useRef, useState } from 'react'
import { createConfettiEngine, CONFETTI_EVENT, type ConfettiOptions } from '../../lib/confetti'

/* ------------------------------------------------------------------ *
 * ConfettiHost — one full-screen canvas powered by lib/confetti.ts
 * ------------------------------------------------------------------ */
export function ConfettiHost() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const engine = createConfettiEngine(ref.current)
    const onFire = (e: Event) => engine.launch((e as CustomEvent<ConfettiOptions>).detail ?? {})
    window.addEventListener(CONFETTI_EVENT, onFire)
    return () => {
      window.removeEventListener(CONFETTI_EVENT, onFire)
      engine.destroy()
    }
  }, [])

  return <canvas ref={ref} className="confetti-canvas" aria-hidden="true" />
}

/* ------------------------------------------------------------------ *
 * Petals — endlessly drifting petals + hearts behind the content
 * ------------------------------------------------------------------ */
type PetalsProps = {
  count?: number
  /** 'hearts' | 'petals' | 'mixed' */
  kind?: 'hearts' | 'petals' | 'mixed'
  /** 0–1, how busy the layer feels */
  density?: 'soft' | 'medium' | 'rich'
  className?: string
}

const PETAL_COLORS = ['#ffc4d4', '#f8a8bd', '#e6cdf5', '#ffd9bf', '#f6d7a3', '#ffdde6']
const HEART_COLORS = ['#f28ba3', '#e4708c', '#cbb9ea', '#f7b98d', '#d75a78']

function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

export function Petals({ count, kind = 'mixed', density = 'medium', className }: PetalsProps) {
  const total = count ?? (density === 'soft' ? 10 : density === 'rich' ? 26 : 17)
  const items = useMemo(() => {
    const r = rng(2012)
    return Array.from({ length: total }, (_, i) => {
      const shape =
        kind === 'hearts' ? 'heart' : kind === 'petals' ? 'petal' : r() > 0.45 ? 'petal' : 'heart'
      return {
        id: i,
        shape,
        left: r() * 100,
        size: 9 + r() * 16,
        delay: -r() * 32,
        duration: 20 + r() * 24,
        sway: 26 + r() * 70,
        spin: (r() > 0.5 ? 1 : -1) * (180 + r() * 540),
        color:
          shape === 'heart'
            ? HEART_COLORS[Math.floor(r() * HEART_COLORS.length)]
            : PETAL_COLORS[Math.floor(r() * PETAL_COLORS.length)],
        opacity: 0.32 + r() * 0.5,
        blur: r() > 0.78 ? 1.1 : 0,
      }
    })
  }, [total, kind])

  return (
    <div className={`petals ${className ?? ''}`} aria-hidden="true">
      {items.map((p) => (
        <span
          key={p.id}
          className={`petal petal--${p.shape}`}
          style={
            {
              left: `${p.left}%`,
              '--size': `${p.size}px`,
              '--delay': `${p.delay}s`,
              '--dur': `${p.duration}s`,
              '--sway': `${p.sway}px`,
              '--spin': `${p.spin}deg`,
              '--tint': p.color,
              '--alpha': p.opacity,
              filter: p.blur ? `blur(${p.blur}px)` : undefined,
            } as React.CSSProperties
          }
        >
          {p.shape === 'heart' ? (
            <svg viewBox="0 0 24 22" aria-hidden="true">
              <path
                d="M12 21S.8 14.4.8 7.6C.8 3.5 4 1 7 1c2.3 0 4 1.3 5 3.2C13 2.3 14.7 1 17 1c3 0 6.2 2.5 6.2 6.6C23.2 14.4 12 21 12 21Z"
                fill="currentColor"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 2c4 3.6 8 7 8 11a8 8 0 0 1-16 0C4 9 8 5.6 12 2Z"
                fill="currentColor"
                opacity="0.95"
              />
              <path d="M12 4.6c0 5-.6 9.6-2 14.4" stroke="#fff" strokeOpacity="0.45" strokeWidth="0.9" fill="none" />
            </svg>
          )}
        </span>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * TrailHearts — a soft sparkle trail that follows the pointer
 * ------------------------------------------------------------------ */
export function TrailHearts() {
  const [on, setOn] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || calm) return
    setOn(true)

    let last = 0
    const glyphs = ['♥', '✦', '✧', '❀', '♡']
    const colors = ['#e9788f', '#d3a45e', '#cbb9ea', '#f7a8bb']

    const onMove = (e: PointerEvent) => {
      const now = performance.now()
      if (now - last < 90) return
      last = now
      const el = document.createElement('span')
      el.className = 'trail-bit'
      el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)]
      el.style.left = `${e.clientX}px`
      el.style.top = `${e.clientY}px`
      el.style.color = colors[Math.floor(Math.random() * colors.length)]
      el.style.fontSize = `${10 + Math.random() * 10}px`
      document.body.appendChild(el)
      window.setTimeout(() => el.remove(), 1100)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.querySelectorAll('.trail-bit').forEach((n) => n.remove())
    }
  }, [])

  if (!on) return null
  return <span className="sr-only" aria-hidden="true" />
}

/* ------------------------------------------------------------------ *
 * FloatingBalloons — reusable balloon cluster
 * ------------------------------------------------------------------ */
export type BalloonSpec = {
  id: string
  hue: string
  hue2: string
  left: string
  delay: string
  duration: string
  scale: number
  drift: string
}

const BALLOON_SETS: BalloonSpec[][] = [
  [
    { id: 'a', hue: '#f58ba4', hue2: '#c94f70', left: '6%', delay: '0s', duration: '11s', scale: 1, drift: '22px' },
    { id: 'b', hue: '#f6d6a8', hue2: '#cf9c4d', left: '26%', delay: '-3.2s', duration: '13s', scale: 0.78, drift: '-18px' },
    { id: 'c', hue: '#d3c0f0', hue2: '#9c7fd0', left: '78%', delay: '-1.6s', duration: '12s', scale: 0.92, drift: '16px' },
    { id: 'd', hue: '#ffd0bb', hue2: '#e0916c', left: '92%', delay: '-6s', duration: '14s', scale: 0.7, drift: '-24px' },
  ],
]

export function FloatingBalloons({ set = 0, className }: { set?: number; className?: string }) {
  const balloons = BALLOON_SETS[set] ?? BALLOON_SETS[0]
  return (
    <div className={`balloon-drift ${className ?? ''}`} aria-hidden="true">
      {balloons.map((b) => (
        <div
          key={b.id}
          className="drift-balloon"
          style={
            {
              left: b.left,
              '--delay': b.delay,
              '--dur': b.duration,
              '--scale': b.scale,
              '--drift': b.drift,
              '--hue': b.hue,
              '--hue2': b.hue2,
            } as React.CSSProperties
          }
        >
          <BalloonGfx hue={b.hue} hue2={b.hue2} />
        </div>
      ))}
    </div>
  )
}

/* Draws one glossy balloon */
export function BalloonGfx({
  hue,
  hue2,
  width = 84,
  height = 108,
}: {
  hue: string
  hue2: string
  width?: number
  height?: number
}) {
  return (
    <svg viewBox="0 0 84 130" width={width} height={height} aria-hidden="true">
      <defs>
        <radialGradient id={`bg-${hue.replace('#', '')}`} cx="36%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="26%" stopColor={hue} />
          <stop offset="100%" stopColor={hue2} />
        </radialGradient>
        <linearGradient id={`sh-${hue.replace('#', '')}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M42 4c20 0 34 15 34 34 0 22-17 40-34 40S8 60 8 38C8 19 22 4 42 4Z"
        fill={`url(#bg-${hue.replace('#', '')})`}
      />
      <ellipse cx="30" cy="26" rx="10" ry="15" fill={`url(#sh-${hue.replace('#', '')})`} transform="rotate(-22 30 26)" />
      <path d="M42 78l-6 9h12l-6-9Z" fill={hue2} />
      <path
        d="M42 87c8 8-8 14 0 22s-8 12 0 20"
        stroke={hue2}
        strokeOpacity="0.55"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* ------------------------------------------------------------------ *
 * SparkleField — a handful of twinkling gold stars
 * ------------------------------------------------------------------ */
export function SparkleField({ count = 14, className }: { count?: number; className?: string }) {
  const bits = useMemo(() => {
    const r = rng(77)
    return Array.from({ length: count }, () => ({
      top: r() * 100,
      left: r() * 100,
      size: 6 + r() * 14,
      delay: r() * 6,
      dur: 2.6 + r() * 3.4,
      gold: r() > 0.4,
    }))
  }, [count])

  return (
    <div className={`sparkle-field ${className ?? ''}`} aria-hidden="true">
      {bits.map((s, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          style={
            {
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: s.size,
              height: s.size,
              '--delay': `${s.delay}s`,
              '--dur': `${s.dur}s`,
              color: s.gold ? '#d3a45e' : '#e4a3b6',
            } as React.CSSProperties
          }
        >
          <path
            d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12Z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  )
}
