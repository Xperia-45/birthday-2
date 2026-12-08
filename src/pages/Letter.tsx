import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Butterfly, Divider, Peony, RoseBud, Sparkle, Sprig } from '../components/deco/Art'
import { Petals } from '../components/fx/Atmosphere'

/* ------------------------------------------------------------------ *
 * The letter. Every word and emoji is reproduced exactly as written.
 * ------------------------------------------------------------------ */
const GREETING = 'Hey Abantika! 🌸'
const HEADLINE = 'HAPPY BIRTHDAY TO YOU! 🎂🎉'
const BODY: string[] = [
  "I just want to take a moment to thank you for always being there for me. You've always been one of the reasons behind my happiness, even through my bad times. I don't know if I express it enough, but your presence truly means a lot to me. ❤️",
  'I wish this year will be filled with laughter, beautiful memories and endless happiness. May you achieve everything your heart wishes for, and may life always give you countless reasons to smile. 😊',
  'Never stop being the wonderful person you are. You deserve all the happiness in the world.',
  'And lastly, enjoy your day to the fullest! 💐💐',
]
const SIGN_OFF = 'With love,'
const SIGN_NAME = 'The One Who Admires You 🌷'

/* Splits a string so emoji runs can be kept out of the silver text-clip,
   otherwise the gradient fill would swallow them. */
const EMOJI_SPLIT =
  /(\p{Extended_Pictographic}[\u{FE0F}\u{200D}\p{Extended_Pictographic}]*)/gu

function InkText({ children }: { children: string }) {
  const parts = children.split(EMOJI_SPLIT)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="ink-emoji">
            {part}
          </span>
        ) : (
          <span key={i} data-t={part}>
            {part}
          </span>
        ),
      )}
    </>
  )
}

export default function Letter() {
  return (
    <div className="page letter-page">
      <div className="letter-page__atmosphere" aria-hidden="true">
        <Petals density="soft" kind="petals" count={13} />
        <div className="letter-page__glow" />
      </div>

      <div className="shell">
        <header className="page-head center">
          <p className="kicker">Chapter two</p>
          <h1 className="display page-head__title">
            A letter, written in <em>silver ink</em>
          </h1>
          <Divider />
          <p className="lede page-head__sub">
            I couldn&rsquo;t fit all of this into a text message, so I wrote it properly instead.
            Take this one slowly.
          </p>
        </header>

        <div className="letter-stage">
          {/* washi tape holding the letter */}
          <span className="tape tape--left" aria-hidden="true" />
          <span className="tape tape--right" aria-hidden="true" />

          {/* a pressed-flower cluster spilling out of the page */}
          <div className="letter-stage__flowers" aria-hidden="true">
            <Peony className="letter-stage__peony" />
            <Sprig className="letter-stage__sprig" />
            <RoseBud className="letter-stage__bud" />
            <Butterfly className="letter-stage__butterfly" />
          </div>

          <motion.article
            className="letter-paper"
            aria-label="A personal letter for Abantika"
            initial={{ opacity: 0, y: 34, rotate: -1.4 }}
            animate={{ opacity: 1, y: 0, rotate: -0.35 }}
            transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <div className="letter-paper__texture" aria-hidden="true" />
            <div className="letter-paper__border" aria-hidden="true" />
            <div className="letter-paper__corner letter-paper__corner--tl" aria-hidden="true">
              <Sprig />
            </div>
            <div className="letter-paper__corner letter-paper__corner--br" aria-hidden="true">
              <Sprig />
            </div>

            <div className="letter-paper__letterhead" aria-hidden="true">
              <span>for abantika</span>
              <Sparkle style={{ width: 13, height: 13 }} fill="#b9a48c" />
              <span>21 &middot; xii</span>
            </div>

            <div className="letter-ink">
              <p className="letter-ink__greeting">
                <span className="ink-line">
                  <InkText>{GREETING}</InkText>
                </span>
              </p>

              <p className="letter-ink__headline">
                <span className="ink-line ink-line--tight">
                  <InkText>{HEADLINE}</InkText>
                </span>
              </p>

              {BODY.map((para, i) => (
                <p key={i} className="letter-ink__para">
                  <span className="ink-line">
                    <InkText>{para}</InkText>
                  </span>
                </p>
              ))}

              <div className="letter-ink__sign">
                <p className="letter-ink__signoff">
                  <span className="ink-line ink-line--tight">
                    <InkText>{SIGN_OFF}</InkText>
                  </span>
                </p>
                <p className="letter-ink__signature">
                  <span className="ink-line ink-line--tight">
                    <InkText>{SIGN_NAME}</InkText>
                  </span>
                </p>
              </div>
            </div>

            <p className="letter-paper__footnote">
              p.s. read it twice &mdash; I meant every word &#9825;
            </p>
          </motion.article>
        </div>

        <div className="letter-page__next">
          <p className="script letter-page__next-script">There&rsquo;s one more thing in my pocket&hellip;</p>
          <Link to="/surprise" className="btn">
            Open the secret envelope
          </Link>
        </div>
      </div>
    </div>
  )
}
