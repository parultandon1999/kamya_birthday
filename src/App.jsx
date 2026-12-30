import { useEffect, useRef, useState } from 'react'
import kamyaPhoto from './assets/kamya-cutout.webp'
import kamyaAngryPhoto from './assets/kamya-angry.webp'
import kamyaChappalPhoto from './assets/kamya-chappal.webp'
import kamyaCryingGif from './assets/Gemini_Generated_Gif_495e7b579788166a.gif'
import { PixelDissolve } from './components/PixelDissolve'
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
  return Array.from({ length: 24 }, (_, idx) => {
    const angle = (Math.PI * 2 * idx) / 24 + (Math.random() - 0.5) * 0.25
    const dist = 26 + Math.random() * 28
    return {
      id: `${Date.now()}-${idx}`,
      color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
      dx: `${(Math.cos(angle) * dist).toFixed(1)}cqi`,
      dy: `${(Math.sin(angle) * dist - 14).toFixed(1)}cqi`,
      rot: `${Math.round((Math.random() - 0.5) * 420)}deg`,
      circle: idx % 3 === 0,
    }
  })
}

const CHAPPAL_TOASTS = [
  'खाओ चप्पल! 😤',
  'अरे मान जाओ यार! 🥺',
]

function App() {
  const [screen, setScreen] = useState('intro')
  // finalePhase: 'none' | 'dissolve-out' | 'reveal-media' | 'playing' | 'dissolve-end' | 'ended'
  const [finalePhase, setFinalePhase] = useState('none')
  const [isWiggling, setIsWiggling] = useState(false)
  const [isBonking, setIsBonking] = useState(false)
  const [chappalBurstKey, setChappalBurstKey] = useState(0)
  const [gifRunKey, setGifRunKey] = useState(0)
  const [confetti, setConfetti] = useState([])
  const [toastMsg, setToastMsg] = useState('')
  const noClickCount = useRef(0)
  const toastTimer = useRef(null)
  const wiggleTimer = useRef(null)
  const bonkTimer = useRef(null)
  const finaleTimer = useRef(null)

  useEffect(() => {
    // Preload & decode all media so transitions have zero flash
    ;[kamyaAngryPhoto, kamyaChappalPhoto, kamyaCryingGif].forEach((src) => {
      const img = new Image()
      img.src = src
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {})
      }
    })
    return () => {
      clearTimeout(toastTimer.current)
      clearTimeout(wiggleTimer.current)
      clearTimeout(bonkTimer.current)
      clearTimeout(finaleTimer.current)
    }
  }, [])

  // Advance after the real GIF plays its full 3.0s (30 frames @ 100ms) loop
  useEffect(() => {
    if (finalePhase === 'playing') {
      clearTimeout(finaleTimer.current)
      finaleTimer.current = setTimeout(() => {
        setFinalePhase('dissolve-end')
      }, 3100)
    }
    return () => clearTimeout(finaleTimer.current)
  }, [finalePhase])

  const showToastMessage = (msg) => {
    setToastMsg(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => {
      setToastMsg('')
    }, 2400)
  }

  const handleEnterChaos = () => {
    setConfetti(makeConfettiBatch())
    showToastMessage('Chaos unlocked! Page 2 coming soon 🎉')
  }

  // No #1
  const handleNoClick = () => {
    noClickCount.current = 1
    setToastMsg('')
    setScreen('angry')
  }

  // No #2
  const handleStillNoClick = () => {
    noClickCount.current = 2
    setToastMsg('')
    setScreen('chappal')
  }

  // No #3, #4, #5
  const handleChappalNoClick = () => {
    noClickCount.current += 1
    const count = noClickCount.current

    if (count >= 5) {
      setToastMsg('')
      clearTimeout(toastTimer.current)
      setGifRunKey((k) => k + 1)
      setFinalePhase('dissolve-out')
      return
    }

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
    clearTimeout(toastTimer.current)
    clearTimeout(finaleTimer.current)
    noClickCount.current = 0
    setToastMsg('')
    setFinalePhase('none')
    setScreen('intro')
  }

  const isIntro = screen === 'intro'
  const isAngry = screen === 'angry'
  const isChappal = screen === 'chappal'
  const showCryingMedia =
    finalePhase === 'reveal-media' ||
    finalePhase === 'playing' ||
    finalePhase === 'dissolve-end'

  return (
    <main className="page-shell">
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
            <h1>Hey, Kamya!</h1>
          </header>
          <SwashUnderline className="hero-underline" variant="hero" />
          <HeroHeart className="hero-heart" />

          <CakeDoodle className="cake-doodle" />
          <MiniHeart className="right-heart" />

          <div className="hero-subtitle">
            <p>
              Ready for your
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
              a whole lot of you inside. <span aria-hidden="true">💗🎉</span>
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

      {/* Full-screen crying GIF revealed pixel by pixel (cropped cleanly: no black bars, no corner star) */}
      {showCryingMedia && (
        <div
          className="crying-fullscreen"
          aria-label="Kamya tearing up holding her slipper"
        >
          <div className="crying-gif-crop">
            <img
              key={`fg-${gifRunKey}`}
              src={kamyaCryingGif}
              alt="Kamya tearing up holding a floral slipper"
              className="crying-gif-img"
              draggable={false}
            />
          </div>
        </div>
      )}

      {/* Pixel-by-pixel dissolve transitions */}
      {finalePhase === 'dissolve-out' && (
        <PixelDissolve
          mode="fill"
          duration={1000}
          onComplete={() => setFinalePhase('reveal-media')}
        />
      )}
      {finalePhase === 'reveal-media' && (
        <PixelDissolve
          mode="clear"
          duration={1050}
          onComplete={() => setFinalePhase('playing')}
        />
      )}
      {finalePhase === 'dissolve-end' && (
        <PixelDissolve
          mode="fill"
          duration={950}
          onComplete={() => setFinalePhase('ended')}
        />
      )}

      {/* Blank feminine ending screen */}
      {finalePhase === 'ended' && (
        <div className="ending-blank-screen" role="status" aria-live="polite">
          <h1 className="ending-script">
            Rula diya na usko...
          </h1>
          <span className="ending-flourish" aria-hidden="true">
            🥺💗
          </span>
          <button
            type="button"
            className="ending-retry-btn"
            onClick={handleTryAgain}
          >
            Try again 💗
          </button>
        </div>
      )}
    </main>
  )
}

export default App
