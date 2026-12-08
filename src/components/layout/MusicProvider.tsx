import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

type MusicState = {
  playing: boolean
  toggle: () => void
  play: () => void
  pause: () => void
  ready: boolean
  blocked: boolean
}

const MusicCtx = createContext<MusicState | null>(null)

/**
 * Music is **never** autoplayed: the <audio> starts with `preload="none"` and
 * nothing calls play() until she presses the button. Browsers also block
 * programmatic audio before a user gesture, so this is the only correct
 * behaviour anyway.
 */
export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)

  const play = useCallback(() => {
    const el = audioRef.current
    if (!el) return
    el.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false))
  }, [])

  const pause = useCallback(() => {
    audioRef.current?.pause()
    setPlaying(false)
  }, [])

  const toggle = useCallback(() => {
    if (playing) pause()
    else play()
  }, [playing, play, pause])

  const value = useMemo(
    () => ({ playing, toggle, play, pause, ready, blocked: false }),
    [playing, toggle, play, pause, ready],
  )

  return (
    <MusicCtx.Provider value={value}>
      {/* never autoplays: preload="none" and nothing calls play() on load */}
      <audio
        ref={audioRef}
        src="/audio/birthday-theme.mp3"
        loop
        preload="none"
        onCanPlay={() => setReady(true)}
        onLoadedData={() => setReady(true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-hidden="true"
        tabIndex={-1}
        className="site-audio"
      />
      {children}
    </MusicCtx.Provider>
  )
}

export function useMusic() {
  const ctx = useContext(MusicCtx)
  if (!ctx) throw new Error('useMusic must be used inside <MusicProvider>')
  return ctx
}

/* -------------------------------------------------------------- UI widget */
export function MusicPlayer() {
  const { playing, toggle, ready } = useMusic()

  return (
    <div className={`music-player ${playing ? 'is-playing' : ''}`}>
      <button
        type="button"
        className="music-player__btn"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? 'Pause birthday music' : 'Play birthday music'}
        title={playing ? 'Pause birthday music' : 'Play birthday music'}
      >
        <span className="music-disc" aria-hidden="true">
          <span className="music-disc__groove" />
          <span className="music-disc__centre" />
        </span>
        <span className="music-player__icon" aria-hidden="true">
          {playing ? (
            <svg viewBox="0 0 24 24" width="16" height="16">
              <rect x="6" y="4" width="4" height="16" rx="1.4" fill="currentColor" />
              <rect x="14" y="4" width="4" height="16" rx="1.4" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path d="M8 4.8v14.4a1 1 0 0 0 1.53.85l11-7.2a1 1 0 0 0 0-1.7l-11-7.2A1 1 0 0 0 8 4.8Z" fill="currentColor" />
            </svg>
          )}
        </span>
        <span className="music-player__label">
          {playing ? 'Pause music' : ready ? 'Play music' : 'Birthday music'}
        </span>
      </button>
    </div>
  )
}
