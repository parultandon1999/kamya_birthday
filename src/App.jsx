import { useCallback, useEffect, useRef, useState } from 'react'
import kamyaPhoto from './assets/kamya-cutout.webp'
import kamyaAngryPhoto from './assets/kamya-angry.webp'
import kamyaChappalPhoto from './assets/kamya-chappal.webp'
import kamyaCryingGif from './assets/Gemini_Generated_Gif_495e7b579788166a.gif'
import kamyaChaosVideo from './assets/gemini_generated_video_9719859d.mp4'
import { PixelDissolve } from './components/PixelDissolve'
import {
  FeminineSparkleBurst,
  HeartPortalCurtain,
  RosePetalShower,
} from './components/FemininePortalFX'
import { playBonk, playParty, playPop, playSadFade } from './utils/sounds'
import {
  AngerVein,
  AngryBurstRight,
  AngrySteamFace,
  ButtonRays,
  CakeDoodle,
  ChappalIcon,
  ChappalSwingLines,
  CrownDoodle,
  DoubleExclaim,
  DoublePinkLine,
  DoubleSparkleBottom,
  DoubleSparkleTop,
  GiftDoodle,
  HairBurstLines,
  HeroHeart,
  MiniHeart,
  PointerCursor,
  SoftClouds,
  StormScribble,
  SwashUnderline,
  YellowSparkle,
} from './components/Doodles'
import './App.css'

const CONFETTI_COLORS = ['#ff2d8b', '#ffe45e', '#ffffff', '#ff75b5', '#6b1434']

function makeConfettiBatch() {
  return Array.from({ length: 28 }, (_, idx) => {
    const angle = (Math.PI * 2 * idx) / 28 + (Math.random() - 0.5) * 0.25
    const dist = 28 + Math.random() * 30
    return {
      id: `${Date.now()}-${idx}`,
      color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
      dx: `${(Math.cos(angle) * dist).toFixed(1)}cqi`,
      dy: `${(Math.sin(angle) * dist - 16).toFixed(1)}cqi`,
      rot: `${Math.round((Math.random() - 0.5) * 440)}deg`,
      circle: idx % 3 === 0,
    }
  })
}

const CHAPPAL_TOASTS = [
  'खाओ चप्पल! 😤',
  'अरे मान जाओ यार! 🥺',
]

function SoundIcon({ muted }) {
  if (muted) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5L6 9H2v6h4l5 4V5z" />
        <line x1="22" y1="9" x2="16" y2="15" />
        <line x1="16" y1="9" x2="22" y2="15" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  )
}

function App() {
  const [screen, setScreen] = useState('intro')
  // finalePhase: 'none' | 'dissolve-out' | 'reveal-media' | 'playing' | 'dissolve-end' | 'ended'
  const [finalePhase, setFinalePhase] = useState('none')
  // welcomePhase: 'none' | 'opening' | 'playing' | 'closing'
  const [welcomePhase, setWelcomePhase] = useState('none')
  const [isWiggling, setIsWiggling] = useState(false)
  const [isBonking, setIsBonking] = useState(false)
  const [chappalBurstKey, setChappalBurstKey] = useState(0)
  const [gifRunKey, setGifRunKey] = useState(0)
  const [activeGifUrl, setActiveGifUrl] = useState('')
  const [confetti, setConfetti] = useState([])
  const [toastMsg, setToastMsg] = useState('')
  const [muted, setMuted] = useState(false)
  const noClickCount = useRef(0)
  const gifBlobRef = useRef(null)
  const objectUrlRef = useRef('')
  const videoRef = useRef(null)
  const welcomeClosingRef = useRef(false)
  const mutedRef = useRef(muted)
  const toastTimer = useRef(null)
  const wiggleTimer = useRef(null)
  const bonkTimer = useRef(null)
  const finaleTimer = useRef(null)
  const chaosTimer = useRef(null)
  const videoTimer = useRef(null)

  const revokeActiveGifUrl = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current)
      objectUrlRef.current = ''
    }
  }

  useEffect(() => {
    let active = true
    // Preload & decode static portraits so transitions have zero flash
    ;[kamyaAngryPhoto, kamyaChappalPhoto].forEach((src) => {
      const img = new Image()
      img.src = src
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {})
      }
    })
    // Fetch play-once GIF into a Blob so every replay creates a fresh blob: URL starting at frame 0
    fetch(kamyaCryingGif)
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (active && blob) {
          gifBlobRef.current = blob
        }
      })
      .catch(() => {})
    return () => {
      active = false
      clearTimeout(toastTimer.current)
      clearTimeout(wiggleTimer.current)
      clearTimeout(bonkTimer.current)
      clearTimeout(finaleTimer.current)
      clearTimeout(chaosTimer.current)
      clearTimeout(videoTimer.current)
      revokeActiveGifUrl()
    }
  }, [])

  // Best-effort navigation & accidental refresh guard
  useEffect(() => {
    const pushGuard = () => {
      try {
        window.history.pushState({ kamyaGuard: true }, '', window.location.href)
      } catch {
        // Ignore restricted history API errors
      }
    }

    if (!window.history.state?.kamyaGuard) {
      pushGuard()
    }

    const onPopState = () => {
      pushGuard()
    }

    const onKeyDown = (e) => {
      const key = e.key?.toLowerCase()
      const isRefreshKey =
        e.key === 'F5' || ((e.ctrlKey || e.metaKey) && key === 'r')
      const isHistoryKey =
        (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) ||
        ((e.ctrlKey || e.metaKey) && (e.key === '[' || e.key === ']'))
      if (isRefreshKey || isHistoryKey) {
        e.preventDefault()
        e.stopPropagation()
      }
    }

    const onBeforeUnload = (e) => {
      e.preventDefault()
      e.returnValue = ''
    }

    window.addEventListener('popstate', onPopState)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('beforeunload', onBeforeUnload)

    return () => {
      window.removeEventListener('popstate', onPopState)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('beforeunload', onBeforeUnload)
    }
  }, [])

  // Sync live mute toggle with welcome video audio & ref
  useEffect(() => {
    mutedRef.current = muted
    const vid = videoRef.current
    if (vid) {
      vid.muted = muted
    }
  }, [muted])

  const finishWelcomeVideo = useCallback(() => {
    if (welcomeClosingRef.current) return
    welcomeClosingRef.current = true
    clearTimeout(videoTimer.current)
    // Switch Page 2 underneath right as the silk veil brightens
    setWelcomePhase('closing')
    setScreen('chaos')
    setConfetti(makeConfettiBatch())
    playParty(mutedRef.current)
    clearTimeout(chaosTimer.current)
    chaosTimer.current = setTimeout(() => {
      welcomeClosingRef.current = false
      setWelcomePhase('none')
    }, 640)
  }, [])

  // Start welcome video at 1.25x speed with pitch preserved when overlay mounts
  useEffect(() => {
    if (welcomePhase !== 'opening') return undefined
    const vid = videoRef.current
    if (vid) {
      vid.currentTime = 0
      vid.playbackRate = 1.25
      if ('preservesPitch' in vid) {
        vid.preservesPitch = true
      }
      vid.muted = mutedRef.current
      vid.play().catch(() => {
        // Fallback to muted if browser restricts unmuted playback
        vid.muted = true
        vid.play().catch(() => {})
      })
    }
    const openDone = setTimeout(() => {
      setWelcomePhase((prev) => (prev === 'opening' ? 'playing' : prev))
    }, 1150)
    // Safety fallback if a mobile browser delays `ended`
    clearTimeout(videoTimer.current)
    videoTimer.current = setTimeout(() => {
      finishWelcomeVideo()
    }, 9500)
    return () => {
      clearTimeout(openDone)
    }
  }, [welcomePhase, finishWelcomeVideo])

  // Start pixel-by-pixel fade-out right as the 4200ms play-once GIF finishes on its final frame
  useEffect(() => {
    if (finalePhase === 'reveal-media') {
      clearTimeout(finaleTimer.current)
      finaleTimer.current = setTimeout(() => {
        setFinalePhase('dissolve-end')
      }, 4250)
    }
    return () => {
      if (finalePhase === 'none' || finalePhase === 'ended') {
        clearTimeout(finaleTimer.current)
      }
    }
  }, [finalePhase])

  const showToastMessage = (msg) => {
    setToastMsg(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => {
      setToastMsg('')
    }, 2400)
  }

  const prepareFreshGifUrl = () => {
    revokeActiveGifUrl()
    if (gifBlobRef.current) {
      const freshUrl = URL.createObjectURL(gifBlobRef.current)
      objectUrlRef.current = freshUrl
      setActiveGifUrl(freshUrl)
    } else {
      setActiveGifUrl(`${kamyaCryingGif}#run=${Date.now()}`)
    }
  }

  const handleEnterChaos = () => {
    playPop(muted)
    welcomeClosingRef.current = false
    setToastMsg('')
    setConfetti(makeConfettiBatch())
    setWelcomePhase('opening')
  }

  // No #1
  const handleNoClick = () => {
    playPop(muted)
    noClickCount.current = 1
    setToastMsg('')
    setScreen('angry')
  }

  // No #2
  const handleStillNoClick = () => {
    playPop(muted)
    noClickCount.current = 2
    setToastMsg('')
    setScreen('chappal')
  }

  // No #3, #4, #5
  const handleChappalNoClick = () => {
    noClickCount.current += 1
    const count = noClickCount.current

    if (count >= 5) {
      playSadFade(muted)
      setToastMsg('')
      clearTimeout(toastTimer.current)
      prepareFreshGifUrl()
      setGifRunKey((k) => k + 1)
      setFinalePhase('dissolve-out')
      return
    }

    playBonk(muted)
    const toastIdx = Math.min(count - 3, CHAPPAL_TOASTS.length - 1)
    showToastMessage(CHAPPAL_TOASTS[Math.max(0, toastIdx)])
    setChappalBurstKey((k) => k + 1)

    setIsWiggling(false)
    setIsBonking(false)
    clearTimeout(wiggleTimer.current)
    clearTimeout(bonkTimer.current)
    requestAnimationFrame(() => {
      setIsWiggling(true)
      setIsBonking(true)
      wiggleTimer.current = setTimeout(() => setIsWiggling(false), 480)
      bonkTimer.current = setTimeout(() => setIsBonking(false), 400)
    })
  }

  const handleTryAgain = () => {
    playPop(muted)
    welcomeClosingRef.current = false
    clearTimeout(toastTimer.current)
    clearTimeout(finaleTimer.current)
    clearTimeout(chaosTimer.current)
    clearTimeout(videoTimer.current)
    revokeActiveGifUrl()
    setActiveGifUrl('')
    noClickCount.current = 0
    setToastMsg('')
    setFinalePhase('none')
    setWelcomePhase('none')
    setScreen('intro')
  }

  const isIntro = screen === 'intro'
  const isAngry = screen === 'angry'
  const isChappal = screen === 'chappal'
  const isChaos = screen === 'chaos'
  const showCryingMedia =
    finalePhase === 'reveal-media' ||
    finalePhase === 'playing' ||
    finalePhase === 'dissolve-end'

  return (
    <main className="page-shell">
      <button
        type="button"
        className="sound-toggle"
        aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
        onClick={() => setMuted((m) => !m)}
      >
        <SoundIcon muted={muted} />
      </button>

      <div className={`poster-stage${isBonking ? ' is-bonking' : ''}`}>
        {/* Persistent exact background clouds (never re-mounts or flickers) */}
        <SoftClouds className="clouds-bg" />

        {/* ——— Screen 1: Intro ("Hey, Kamya!") ——— */}
        <section
          className={`scene-layer${isIntro ? ' is-active' : ' is-hidden-intro'}`}
          aria-hidden={!isIntro}
          inert={!isIntro}
        >
          <DoubleSparkleTop className="sparkle-top" />

          <header className="hero-headline">
            <h1>It&apos;s My Birthday!</h1>
          </header>
          <SwashUnderline className="hero-underline" variant="hero" />
          <HeroHeart className="hero-heart" />

          <CakeDoodle className="cake-doodle" />
          <MiniHeart className="right-heart" />

          <div className="hero-subtitle">
            <p>
              Ready for my
              <br />
              <span className="sub-line-2">
                birthday madness?{' '}
                <span className="sub-emoji" aria-hidden="true">
                  👀
                </span>
                <span aria-hidden="true">💗</span>
              </span>
            </p>
          </div>
          <SwashUnderline className="sub-underline" variant="sub" />

          <div className="kamya-wrap">
            <img
              src={kamyaPhoto}
              alt="Kamya smiling and pointing down at the Enter the Chaos button"
              className="kamya-photo"
              draggable={false}
            />
          </div>

          <CrownDoodle className="crown-doodle" />
          <HairBurstLines className="hair-burst" />

          <div className="chaos-zone">
            <ButtonRays className="btn-rays-left" side="left" />
            <button
              type="button"
              className="chaos-btn"
              onClick={handleEnterChaos}
            >
              <span>ENTER THE CHAOS</span>
              <YellowSparkle className="chaos-btn-sparkle" />
            </button>
            <ButtonRays className="btn-rays-right" side="right" />
            <PointerCursor className="pointer-cursor" />
          </div>

          <div className="boring-zone">
            <button
              type="button"
              className="boring-btn"
              onClick={handleNoClick}
            >
              No
            </button>
          </div>

          <YellowSparkle className="sparkle-lower-left" />
          <MiniHeart className="heart-lower-left" />
          <DoubleSparkleBottom className="sparkle-lower-right" />
          <GiftDoodle className="gift-doodle" />

          <footer className="footer-note">
            <p>
              Psst... there&apos;s cake, cringe, and
              <br />
              a whole lot of me inside. <span aria-hidden="true">💗🎉</span>
            </p>
          </footer>
          <SwashUnderline className="footer-underline" variant="footer" />
        </section>

        {/* ——— Screen 2: Angry Reaction ("EXCUSE ME????") ——— */}
        <section
          className={`scene-layer${isAngry ? ' is-active' : ' is-hidden-angry'}`}
          aria-hidden={!isAngry}
          inert={!isAngry}
        >
          <AngerVein className="angry-vein-top" />

          <header className="angry-headline">
            <h1>EXCUSE ME????</h1>
          </header>
          <DoublePinkLine className="angry-underline" />

          <AngrySteamFace className="angry-steam-face" />

          <div className="angry-subtitle">
            <p>
              You really said <span className="no-highlight">NO</span>
              <br />
              to my birthday?!
            </p>
          </div>
          <DoublePinkLine className="angry-sub-underline" />

          <CrownDoodle className="angry-crown" />
          <StormScribble className="angry-scribble" />
          <DoubleExclaim className="angry-exclaim" />
          <AngryBurstRight className="angry-burst-right" />

          <div className="kamya-angry-wrap">
            <img
              src={kamyaAngryPhoto}
              alt="Kamya with arms crossed looking hilariously grumpy"
              className="kamya-angry-photo"
              draggable={false}
            />
          </div>

          <div className="angry-primary-zone">
            <ButtonRays className="btn-rays-left angry-rays-left" side="left" />
            <button
              type="button"
              className="chaos-btn angry-join-btn"
              onClick={handleEnterChaos}
            >
              <span>Okayy I&apos;ll join...</span>
              <span className="emoji-plain" aria-hidden="true">🙄💗</span>
            </button>
            <ButtonRays className="btn-rays-right angry-rays-right" side="right" />
          </div>

          <div className="angry-secondary-zone">
            <button
              type="button"
              className="still-no-btn"
              onClick={handleStillNoClick}
            >
              No, I still won&apos;t.{' '}
              <span className="emoji-plain" aria-hidden="true">😤</span>
            </button>
          </div>

          <footer className="angry-footer">
            <p>
              <span className="angry-footer-wash">
                Try saying no again...
                <br />
                if you&apos;re ready for the consequences.{' '}
                <span className="emoji-plain" aria-hidden="true">😉</span>
              </span>
            </p>
          </footer>
          <DoublePinkLine className="angry-footer-line" />
        </section>

        {/* ——— Screen 3: Chappal Warning ("चप्पल खानी है क्या तुम्हें?") ——— */}
        <section
          className={`scene-layer${isChappal ? ' is-active' : ' is-hidden-chappal'}`}
          aria-hidden={!isChappal}
          inert={!isChappal}
        >
          <AngerVein className="angry-vein-top" />

          <header className="angry-headline">
            <h1>EXCUSE ME????</h1>
          </header>
          <DoublePinkLine className="angry-underline" />

          <AngrySteamFace className="angry-steam-face" />

          <div className="angry-subtitle chappal-sub">
            <p>
              You still said <span className="no-highlight">NO</span>
              <br />
              to my birthday?!?!
            </p>
          </div>
          <DoublePinkLine className="angry-sub-underline" />

          <CrownDoodle className="chappal-crown" />
          <StormScribble className="chappal-scribble" />
          <ChappalSwingLines className="chappal-swing-lines" />
          <AngryBurstRight className="chappal-burst-right" />
          <DoubleExclaim className="chappal-exclaim" />

          <div className="kamya-chappal-wrap">
            <img
              src={kamyaChappalPhoto}
              alt="Kamya raising a floral slipper menacingly and holding her hand out"
              className="kamya-chappal-photo"
              draggable={false}
            />
          </div>

          <div className="chappal-banner-zone">
            <ButtonRays
              className="btn-rays-left chappal-rays-left"
              side="left"
            />
            <div className="chappal-banner-pill">
              <p>
                चप्पल खानी है क्या तुम्हें?{' '}
                <span className="emoji-plain" aria-hidden="true">😠</span>
                <ChappalIcon className="banner-chappal-icon" />
              </p>
            </div>
            <ButtonRays
              className="btn-rays-right chappal-rays-right"
              side="right"
            />
          </div>

          <div className="chappal-primary-zone">
            <button
              type="button"
              className="chaos-btn chappal-join-btn"
              onClick={handleEnterChaos}
            >
              <span>ठीक है, ठीक है</span>
              <span className="emoji-plain" aria-hidden="true">🥺💗</span>
            </button>
          </div>

          <div className="chappal-secondary-zone">
            <button
              type="button"
              className={`still-no-btn chappal-still-no-btn${isWiggling ? ' is-wiggling' : ''}`}
              onClick={handleChappalNoClick}
            >
              नहीं, अभी भी नहीं!{' '}
              <span className="emoji-plain" aria-hidden="true">😤</span>
            </button>
          </div>

          <footer className="chappal-footer">
            <p>
              सोच लो...
              <br />
              अगली बार सीधे चप्पल पड़ेगी!{' '}
              <span className="emoji-plain" aria-hidden="true">😏</span>
            </p>
          </footer>
          <DoublePinkLine className="chappal-footer-line" />
        </section>

        {/* ——— Page 2: Welcome to the Chaos! ——— */}
        <section
          className={`scene-layer${isChaos ? ' is-active' : ' is-hidden-chaos'}`}
          aria-hidden={!isChaos}
          inert={!isChaos}
        >
          <DoubleSparkleTop className="chaos-page-sparkle-l" />
          <DoubleSparkleBottom className="chaos-page-sparkle-r" />
          <MiniHeart className="chaos-page-heart-l" />
          <GiftDoodle className="chaos-page-gift-r" />

          <div className="chaos-page-inner">
            <span className="chaos-page-kicker">
              You&apos;re officially invited 🎉
            </span>
            <h1 className="chaos-page-title">
              Welcome to
              <br />
              My Birthday!
            </h1>
            <div className="chaos-page-card">
              <CrownDoodle className="chaos-card-crown" />
              <img
                src={kamyaPhoto}
                alt="Kamya smiling happily"
                className="chaos-card-photo"
                draggable={false}
              />
            </div>
            <p className="chaos-page-msg">
              Glad you chose the pink button!{' '}
              <span className="emoji-plain" aria-hidden="true">💗</span>
              <br />
              Get ready to celebrate with me...
            </p>
            <CakeDoodle className="chaos-page-cake" />
            <button
              type="button"
              className="chaos-back-btn"
              onClick={handleTryAgain}
            >
              Start Over
            </button>
          </div>
        </section>

        {/* Flying chappal bonk animation */}
        {chappalBurstKey > 0 && (
          <ChappalIcon
            key={chappalBurstKey}
            className="flying-chappal"
          />
        )}

        {/* Interactive celebration burst */}
        {confetti.length > 0 && (
          <div className="confetti-layer" aria-hidden="true">
            {confetti.map((piece) => (
              <span
                key={piece.id}
                className={`confetti-piece${piece.circle ? ' is-circle' : ''}`}
                style={{
                  backgroundColor: piece.color,
                  '--dx': piece.dx,
                  '--dy': piece.dy,
                  '--rot': piece.rot,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Bigger feminine toast */}
      {toastMsg && (
        <div className="chaos-toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}

      {/* Full-screen welcome video with ultra-feminine blooming heart portal & rose petals */}
      {welcomePhase !== 'none' && (
        <>
          <div
            className={`welcome-video-overlay${
              welcomePhase === 'opening'
                ? ' is-opening'
                : welcomePhase === 'closing'
                  ? ' is-closing'
                  : ' is-playing'
            }`}
          >
            <video
              ref={videoRef}
              src={kamyaChaosVideo}
              className="welcome-video-el"
              playsInline
              preload="auto"
              onEnded={finishWelcomeVideo}
            />
            <div className="welcome-video-veil" aria-hidden="true" />
          </div>
          {welcomePhase === 'opening' && (
            <>
              <HeartPortalCurtain />
              <FeminineSparkleBurst />
            </>
          )}
          <RosePetalShower key={`petals-${welcomePhase === 'closing' ? 'close' : 'open'}`} />
        </>
      )}

      {/* True full-screen crying GIF (no black bars, no corner star, fresh blob: URL per replay) */}
      {showCryingMedia && activeGifUrl && (
        <div
          className="crying-fullscreen"
          aria-label="Kamya tearing up holding her slipper"
        >
          <img
            key={`fg-${gifRunKey}`}
            src={activeGifUrl}
            alt="Kamya tearing up holding a floral slipper"
            className="crying-gif-img"
            draggable={false}
          />
        </div>
      )}

      {/* Pixel-by-pixel dissolve transitions */}
      {finalePhase === 'dissolve-out' && (
        <PixelDissolve
          mode="fill"
          duration={950}
          onComplete={() => setFinalePhase('reveal-media')}
        />
      )}
      {finalePhase === 'reveal-media' && (
        <PixelDissolve
          mode="clear"
          duration={750}
          onComplete={() => setFinalePhase('playing')}
        />
      )}
      {finalePhase === 'dissolve-end' && (
        <PixelDissolve
          mode="fill"
          duration={900}
          onComplete={() => setFinalePhase('ended')}
        />
      )}

      {/* Blank ending screen — Try Again only */}
      {finalePhase === 'ended' && (
        <div className="ending-blank-screen" role="status" aria-live="polite">
          <button
            type="button"
            className="ending-retry-btn"
            onClick={handleTryAgain}
          >
            Try Again
          </button>
        </div>
      )}
    </main>
  )
}

export default App
