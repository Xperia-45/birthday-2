import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { BalloonGfx, Petals, SparkleField } from '../components/fx/Atmosphere'
import { Bunting, Butterfly, Divider, HeartShape, Peony, Sparkle } from '../components/deco/Art'
import { fireConfetti } from '../lib/confetti'

type Balloon = {
  id: number
  hue: string
  hue2: string
  x: number // % from left
  y: number // % from top
  size: number
  dur: number
  delay: number
  drift: number
}

const COLORS: [string, string][] = [
  ['#f58ba4', '#c94f70'],
  ['#f7d3a4', '#c8944a'],
  ['#d3c0f0', '#9a7ecf'],
  ['#ffd0bb', '#dd8f68'],
  ['#bac9ea', '#7c8fc4'],
  ['#f9b8cd', '#d4738f'],
  ['#fbe3d0', '#d5a06f'],
  ['#e8c3e8', '#b174b7'],
]

const NICE_LINES = [
  'eighteen looks good on you',
  'the whole world got a little brighter today',
  'you deserve every bit of this',
  'someone is very happy you exist',
  'this day is yours, entirely',
  'keep popping, keep smiling',
]

function makeBalloons(count: number): Balloon[] {
  return Array.from({ length: count }, (_, i) => {
    const [hue, hue2] = COLORS[i % COLORS.length]
    const col = i % 4
    const row = Math.floor(i / 4)
    return {
      id: i,
      hue,
      hue2,
      x: 6 + col * 29 + (row % 2 ? 5 : 0),
      y: 9 + row * 27 + (i % 3) * 3,
      size: 62 + ((i * 17) % 34),
      dur: 5.4 + ((i * 13) % 26) / 10,
      delay: ((i * 31) % 40) / 10,
      drift: ((i * 23) % 40) - 20,
    }
  })
}

export default function Celebration() {
  const balloons = useMemo(() => makeBalloons(12), [])
  const [popped, setPopped] = useState<Record<number, boolean>>({})
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number; key: number }[]>([])
  const [line, setLine] = useState<string | null>(null)
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number; hue: string }[]>([])
  const keyRef = useRef(0)
  const poppedCount = Object.keys(popped).filter((k) => popped[Number(k)]).length
  const allPopped = poppedCount === balloons.length

  const popBalloon = useCallback(
    (b: Balloon) => {
      if (popped[b.id]) return
      setPopped((p) => ({ ...p, [b.id]: true }))
      keyRef.current += 1
      const key = keyRef.current
      setBursts((prev) => [...prev, { id: b.id, x: b.x, y: b.y, key }])
      window.setTimeout(() => setBursts((prev) => prev.filter((x) => x.key !== key)), 900)

      setHearts((prev) => [
        ...prev,
        ...Array.from({ length: 6 }, (_, i) => ({
          id: key * 10 + i,
          x: b.x + (Math.random() * 16 - 8),
          y: b.y + (Math.random() * 10 - 5),
          hue: [b.hue, '#e9788f', '#d3a45e', '#cbb9ea'][i % 4],
        })),
      ])
      window.setTimeout(() => {
        setHearts((prev) => prev.slice(-24))
      }, 2400)

      fireConfetti({
        count: 26,
        power: 520,
        corners: false,
        origin: { x: b.x / 100, y: b.y / 100 },
        colors: [b.hue, b.hue2, '#f0d9a8', '#fff1e6'],
      })

      setLine(NICE_LINES[Math.floor(Math.random() * NICE_LINES.length)])
    },
    [popped],
  )

  // the big finish once every balloon is gone
  useEffect(() => {
    if (!allPopped) return
    fireConfetti({ count: 150, power: 980 })
    const t = window.setTimeout(() => fireConfetti({ count: 90, power: 760 }), 700)
    return () => window.clearTimeout(t)
  }, [allPopped])

  const reset = () => {
    setPopped({})
    setLine(null)
  }

  return (
    <div className="page celebration">
      <div className="celebration__sky" aria-hidden="true">
        <SparkleField count={20} />
        <Petals density="medium" kind="petals" />
      </div>

      <div className="shell">
        <header className="page-head center">
          <p className="kicker">Chapter one</p>
          <h1 className="display page-head__title">
            Let&rsquo;s make some <em>noise</em>
          </h1>
          <Divider />
          <p className="lede page-head__sub">
            There are twelve balloons floating around this page and every single one of them is
            stuffed with confetti. Pop them all — I dare you.
          </p>
        </header>

        <section className="celebration__stage" aria-label="Interactive balloon garden">
          <div className="celebration__counter">
            <div className="counter-pill">
              <span className="counter-pill__num">{poppedCount}</span>
              <span className="counter-pill__of">/ {balloons.length} popped</span>
            </div>
            <div className="counter-bar" aria-hidden="true">
              <span style={{ width: `${(poppedCount / balloons.length) * 100}%` }} />
            </div>
          </div>

          <Bunting className="celebration__bunting" />

          <div className="balloon-field">
            {balloons.map((b) => {
              const isPopped = !!popped[b.id]
              return (
                <button
                  key={b.id}
                  type="button"
                  className={`float-balloon ${isPopped ? 'is-popped' : ''}`}
                  style={
                    {
                      left: `${b.x}%`,
                      top: `${b.y}%`,
                      '--dur': `${b.dur}s`,
                      '--delay': `${b.delay}s`,
                      '--drift': `${b.drift}px`,
                    } as React.CSSProperties
                  }
                  onClick={() => popBalloon(b)}
                  disabled={isPopped}
                  aria-label={isPopped ? 'Popped balloon' : 'Pop this balloon'}
                  aria-pressed={isPopped}
                >
                  <span className="float-balloon__inner">
                    <BalloonGfx hue={b.hue} hue2={b.hue2} width={b.size} height={b.size * 1.55} />
                  </span>
                </button>
              )
            })}

            <AnimatePresence>
              {bursts.map((burst) => (
                <motion.span
                  key={burst.key}
                  className="burst"
                  style={{ left: `${burst.x}%`, top: `${burst.y}%` }}
                  initial={{ scale: 0.2, opacity: 0.95 }}
                  animate={{ scale: 2.2, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  aria-hidden="true"
                >
                  <span className="burst__ring" />
                  <span className="burst__ring burst__ring--2" />
                </motion.span>
              ))}
            </AnimatePresence>

            <AnimatePresence>
              {hearts.map((h) => (
                <motion.span
                  key={h.id}
                  className="pop-heart"
                  style={{ left: `${h.x}%`, top: `${h.y}%`, color: h.hue }}
                  initial={{ opacity: 0, scale: 0.4, y: 0 }}
                  animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1.1, 1, 0.9], y: -140 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2.2, ease: 'easeOut' }}
                  aria-hidden="true"
                >
                  <HeartShape fill="currentColor" />
                </motion.span>
              ))}
            </AnimatePresence>
          </div>

          <div className="celebration__actions">
            <AnimatePresence mode="wait">
              {line && (
                <motion.p
                  key={line + poppedCount}
                  className="celebration__line"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  {line}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="celebration__buttons">
              <button type="button" className="btn btn--gold" onClick={() => fireConfetti({ count: 120, power: 900 })}>
                More confetti
              </button>
              <button type="button" className="btn btn--ghost" onClick={reset} disabled={poppedCount === 0}>
                Blow them back up
              </button>
            </div>
          </div>

          <AnimatePresence>
            {allPopped && (
              <motion.div
                className="celebration__finale panel"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
              >
                <Peony className="celebration__finale-peony" />
                <Butterfly className="celebration__finale-butterfly" />
                <p className="kicker">All twelve, gone</p>
                <h2 className="display celebration__finale-title">
                  Happy Birthday, <em>Abantika</em>
                </h2>
                <p className="lede">
                  Eighteen years of you — and the world is still not done celebrating. Here&rsquo;s
                  to a year that feels like this page: bright, loud with joy and full of little
                  explosions of happiness.
                </p>
                <div className="celebration__finale-cta">
                  <Link to="/letter" className="btn">
                    There&rsquo;s a letter waiting
                  </Link>
                  <Link to="/make-a-wish" className="btn btn--ghost">
                    Or make a wish
                  </Link>
                </div>
                <Sparkle className="celebration__finale-spark" style={{ width: 20, height: 20 }} fill="#d3a45e" />
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  )
}
