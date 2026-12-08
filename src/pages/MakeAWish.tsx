import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Divider, HeartShape } from '../components/deco/Art'
import { SparkleField } from '../components/fx/Atmosphere'
import { fireConfetti } from '../lib/confetti'

type Candle = { id: number; out: boolean }

const CANDLES: Candle[] = [
  { id: 0, out: false },
  { id: 1, out: false },
  { id: 2, out: false },
]

export default function MakeAWish() {
  const [candles, setCandles] = useState<Candle[]>(CANDLES)
  const [smoke, setSmoke] = useState<{ key: number; index: number }[]>([])
  const keyRef = useRef(0)
  const outCount = candles.filter((c) => c.out).length
  const allOut = outCount === candles.length
  const celebrated = useRef(false)

  const blow = useCallback(
    (index: number) => {
      setCandles((prev) => {
        if (prev[index].out) return prev
        const next = prev.map((c, i) => (i === index ? { ...c, out: true } : c))
        keyRef.current += 1
        const key = keyRef.current
        setSmoke((s) => [...s, { key, index }])
        window.setTimeout(() => setSmoke((s) => s.filter((x) => x.key !== key)), 2200)
        fireConfetti({
          count: 16,
          power: 420,
          corners: false,
          origin: { x: 0.5, y: 0.55 },
          colors: ['#f0d9a8', '#ffd9bf', '#f7a8bb'],
        })
        return next
      })
    },
    [],
  )

  // the moment the last flame goes out
  useEffect(() => {
    if (!allOut) {
      celebrated.current = false
      return
    }
    if (celebrated.current) return
    celebrated.current = true
    fireConfetti({ count: 140, power: 980 })
    const t1 = window.setTimeout(() => fireConfetti({ count: 90, power: 780 }), 650)
    const t2 = window.setTimeout(() => fireConfetti({ count: 70, power: 620 }), 1500)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [allOut])

  const relight = () => {
    setCandles(CANDLES.map((c) => ({ ...c, out: false })))
    setSmoke([])
    celebrated.current = false
  }

  // keyboard delight: "b" blows out the next lit candle
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'b') return
      const next = candles.find((c) => !c.out)
      if (next) blow(next.id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [candles, blow])

  const cakeSprinkles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        left: 4 + ((i * 37) % 92),
        top: 8 + ((i * 53) % 80),
        color: ['#f3a4b8', '#f6d6a8', '#cbb9ea', '#fff3e6', '#d75a78'][i % 5],
        rot: (i * 47) % 180,
        w: 2 + (i % 3),
        h: 4 + (i % 4),
      })),
    [],
  )

  return (
    <div className="page wish-page">
      <div className="wish-page__bg" aria-hidden="true">
        <SparkleField count={16} />
      </div>

      <div className="shell">
        <header className="page-head center">
          <p className="kicker">Chapter five</p>
          <h1 className="display page-head__title">
            Make a wish, <em>Abantika!</em> 🎂
          </h1>
          <Divider />
          <p className="lede page-head__sub">
            Tap each candle to blow it out, then make a wish.
          </p>
        </header>

        <div className="cake-stage">
          <div className="cake-counter" aria-live="polite">
            <span className={`cake-counter__dot ${outCount >= 1 ? 'is-out' : ''}`} />
            <span className={`cake-counter__dot ${outCount >= 2 ? 'is-out' : ''}`} />
            <span className={`cake-counter__dot ${outCount >= 3 ? 'is-out' : ''}`} />
            <span className="cake-counter__label">
              {outCount} of {candles.length} candles out
            </span>
          </div>

          <div className="cake-wrap">
            {/* ---------- candles ---------- */}
            <div className="candles" aria-label="Three birthday candles">
              {candles.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`candle ${c.out ? 'is-out' : ''}`}
                  onClick={() => blow(c.id)}
                  aria-label={c.out ? `Candle ${c.id + 1} is out` : `Blow out candle ${c.id + 1}`}
                  aria-pressed={c.out}
                  disabled={c.out}
                >
                  <span className="candle__flame-wrap" aria-hidden="true">
                    <span className="candle__flame">
                      <span className="candle__flame-core" />
                    </span>
                    <span className="candle__glow" />
                  </span>
                  <span className="candle__stick" aria-hidden="true">
                    <span className="candle__stripe candle__stripe--1" />
                    <span className="candle__stripe candle__stripe--2" />
                    <span className="candle__stripe candle__stripe--3" />
                  </span>
                  <span className="candle__wick" aria-hidden="true" />
                  <span className="candle__hint" aria-hidden="true">
                    {c.out ? 'out' : 'tap'}
                  </span>
                </button>
              ))}
            </div>

            {/* ---------- smoke puffs ---------- */}
            <div className="smoke-layer" aria-hidden="true">
              <AnimatePresence>
                {smoke.map((s) => (
                  <motion.span
                    key={s.key}
                    className="smoke"
                    style={{ left: `${50 + (s.index - 1) * 17}%` }}
                    initial={{ opacity: 0.75, y: 0, scale: 0.5 }}
                    animate={{ opacity: 0, y: -96, scale: 1.9 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2.1, ease: 'easeOut' }}
                  >
                    <span />
                    <span />
                    <span />
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>

            {/* ---------- the cake ---------- */}
            <div className="cake" role="img" aria-label="A three-tier pink birthday cake with frosting and sprinkles">
              <div className="cake__tier cake__tier--top">
                <div className="cake__frosting" />
                <div className="cake__drip" aria-hidden="true" />
                <div className="cake__cherries" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="cake__tier cake__tier--middle">
                <div className="cake__frosting" />
                {cakeSprinkles.slice(14).map((s, i) => (
                  <span
                    key={i}
                    className="cake__sprinkle"
                    style={{
                      left: `${s.left}%`,
                      top: `${s.top}%`,
                      background: s.color,
                      transform: `rotate(${s.rot}deg)`,
                      width: s.w,
                      height: s.h,
                    }}
                  />
                ))}
              </div>
              <div className="cake__tier cake__tier--bottom">
                <div className="cake__frosting" />
                {cakeSprinkles.slice(0, 14).map((s, i) => (
                  <span
                    key={i}
                    className="cake__sprinkle"
                    style={{
                      left: `${s.left}%`,
                      top: `${s.top}%`,
                      background: s.color,
                      transform: `rotate(${s.rot}deg)`,
                      width: s.w,
                      height: s.h,
                    }}
                  />
                ))}
              </div>
              <div className="cake__plate" aria-hidden="true" />
            </div>
          </div>

          <div className="wish-actions">
            <button type="button" className="btn btn--ghost" onClick={relight} disabled={outCount === 0}>
              Relight all candles
            </button>
            <button
              type="button"
              className="btn btn--gold"
              onClick={() => {
                candles.filter((c) => !c.out).forEach((c) => blow(c.id))
              }}
              disabled={allOut}
            >
              Blow them all out
            </button>
          </div>

          <AnimatePresence>
            {allOut && (
              <motion.div
                className="wish-reveal"
                initial={{ opacity: 0, scale: 0.9, y: 26 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 16 }}
                transition={{ duration: 0.65, ease: [0.22, 0.61, 0.36, 1] }}
                role="status"
              >
                <span className="wish-reveal__glow" aria-hidden="true" />
                <HeartShape className="wish-reveal__heart" fill="#e9788f" />
                <p className="wish-reveal__label">the candles are out, the room is quiet</p>
                <p className="wish-reveal__title">Your wish is waiting! ♡</p>
                <p className="wish-reveal__body">
                  Close your eyes for a second. Whatever it is you asked for — I hope it finds you
                  soon, and I hope it&rsquo;s even better than you pictured.
                </p>
                <div className="wish-reveal__cta">
                  <Link to="/wishes" className="btn">
                    See my ten wishes for you
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="wish-tip">psst — pressing <kbd>B</kbd> blows out the next candle</p>
        </div>
      </div>
    </div>
  )
}
