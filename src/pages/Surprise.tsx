import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Bow, Divider, HeartShape, Peony, RoseBud, Sparkle, Sprig } from '../components/deco/Art'
import { Petals } from '../components/fx/Atmosphere'
import { fireConfetti } from '../lib/confetti'

const MESSAGE_1 =
  "Some people make ordinary days feel a little brighter just by being themselves. You're one of those people. I hope you never forget how appreciated you are. ♡"
const MESSAGE_2 = 'Keep smiling, keep shining, and keep being you. 🌷'

export default function Surprise() {
  const [open, setOpen] = useState(false)
  const [hasOpened, setHasOpened] = useState(false)


  const toggle = useCallback(() => {
    setOpen((v) => {
      const next = !v
      if (next) {
        setHasOpened(true)
        window.setTimeout(
          () =>
            fireConfetti({
              count: 60,
              power: 620,
              corners: false,
              origin: { x: 0.5, y: 0.42 },
              colors: ['#f7a8bb', '#d3a45e', '#cbb9ea', '#fff1e6', '#e9788f'],
            }),
          260,
        )
      }
      return next
    })
  }, [])

  // space / enter anywhere on the stage opens it, like a real envelope
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' && document.activeElement === document.body) {
        e.preventDefault()
        toggle()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggle])

  return (
    <div className="page surprise-page">
      <div className="surprise-page__bg" aria-hidden="true">
        <Petals density="soft" kind="mixed" count={12} />
      </div>

      <div className="shell">
        <header className="page-head center">
          <p className="kicker">Chapter three</p>
          <h1 className="display page-head__title">
            A little envelope <em>for you</em> 💌
          </h1>
          <Divider />
          <p className="lede page-head__sub">Tap the envelope to see what&rsquo;s inside.</p>
        </header>

        <div className="envelope-stage">
          <div className="envelope-stage__flowers" aria-hidden="true">
            <Peony className="envelope-stage__peony" />
            <Sprig className="envelope-stage__sprig" />
            <RoseBud className="envelope-stage__bud" />
          </div>

          <AnimatePresence>
            {hasOpened && (
              <motion.div
                className="envelope-sparks"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                aria-hidden="true"
              >
                {Array.from({ length: 14 }).map((_, i) => {
                  const angle = (i / 14) * Math.PI * 2
                  return (
                    <motion.span
                      key={i}
                      className="envelope-spark"
                      initial={{ x: 0, y: 0, scale: 0.3, opacity: 0 }}
                      animate={
                        open
                          ? {
                              x: Math.cos(angle) * (120 + (i % 3) * 42),
                              y: Math.sin(angle) * (90 + (i % 4) * 30) - 40,
                              scale: 1,
                              opacity: [0, 1, 0],
                            }
                          : { x: 0, y: 0, scale: 0.3, opacity: 0 }
                      }
                      transition={{ duration: 2.4, delay: open ? i * 0.05 : 0, ease: 'easeOut' }}
                    >
                      {i % 3 === 0 ? (
                        <HeartShape fill="#e9788f" />
                      ) : (
                        <Sparkle fill={i % 2 ? '#d3a45e' : '#e7a7c0'} />
                      )}
                    </motion.span>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>

          <div className={`envelope ${open ? 'is-open' : ''}`}>
            <button
              type="button"
              className="envelope__hit"
              onClick={toggle}
              aria-expanded={open}
              aria-label={open ? 'Close the envelope' : 'Open the envelope'}
            >
              <span className="envelope__body">
                <span className="envelope__lining" aria-hidden="true" />
                <span className="envelope__side envelope__side--left" aria-hidden="true" />
                <span className="envelope__side envelope__side--right" aria-hidden="true" />
                <span className="envelope__front" aria-hidden="true" />
                <span className="envelope__seal" aria-hidden="true">
                  <HeartShape fill="#fff6f8" />
                </span>
              </span>

              {/* the note that slides out */}
              <span className="envelope__note" aria-hidden={!open}>
                <span className="envelope__note-inner">
                  <span className="envelope__note-head">
                    just between us
                    <Sparkle style={{ width: 11, height: 11 }} fill="#c39a52" />
                  </span>
                  <span className="envelope__note-msg">{MESSAGE_1}</span>
                  <span className="envelope__note-msg envelope__note-msg--last">{MESSAGE_2}</span>
                  <span className="envelope__note-sign">— always, Subhadip</span>
                </span>
              </span>

              {/* the flap */}
              <span className="envelope__flap-wrap" aria-hidden="true">
                <span className="envelope__flap">
                  <span className="envelope__flap-inner" />
                  <span className="envelope__flap-bow">
                    <Bow />
                  </span>
                </span>
              </span>
            </button>
          </div>

          <div className="envelope-stage__hint">
            <motion.p
              className="envelope-hint"
              animate={{ y: open ? 0 : [0, -4, 0] }}
              transition={{ duration: 2.4, repeat: open ? 0 : Infinity, ease: 'easeInOut' }}
            >
              {open ? 'Tap again to tuck it back in' : 'Tap to open ♡'}
            </motion.p>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              className="envelope-readout panel"
              initial={{ opacity: 0, y: 22, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
              transition={{ duration: 0.55, delay: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <p className="envelope-readout__label">the note inside</p>
              <p className="envelope-readout__body">
                {MESSAGE_1}
                <br />
                <br />
                {MESSAGE_2}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="page-next">
          <Link to="/reasons" className="btn btn--ghost">
            Why you&rsquo;re special →
          </Link>
        </div>
      </div>
    </div>
  )
}
