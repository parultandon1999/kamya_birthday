import { useEffect, useRef, useState } from 'react'
import kamyaPhoto from './assets/kamya-cutout.webp'
import {
  ButtonRays,
  CakeDoodle,
  CrownDoodle,
  DoubleSparkleBottom,
  DoubleSparkleTop,
  GiftDoodle,
  HairBurstLines,
  HeroHeart,
  MiniHeart,
  PointerCursor,
  SoftClouds,
  SwashUnderline,
  YellowSparkle,
} from './components/Doodles'
import './App.css'

const BORING_REPLIES = [
  <>
    No, I&apos;d rather
    <br />
    be boring. <span aria-hidden="true">🙄</span>
  </>,
  <>
    Nice try!
    <br />
    Not allowed. <span aria-hidden="true">😏</span>
  </>,
  <>
    Nope! Press the
    <br />
    pink button! <span aria-hidden="true">🎂</span>
  </>,
  <>
    Kamya pls...
    <br />
    choose chaos. <span aria-hidden="true">💗</span>
  </>,
]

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

function App() {
  const [boringStep, setBoringStep] = useState(0)
  const [isWiggling, setIsWiggling] = useState(false)
  const [confetti, setConfetti] = useState([])
  const [showToast, setShowToast] = useState(false)
  const toastTimer = useRef(null)
  const wiggleTimer = useRef(null)

  useEffect(() => {
    return () => {
      clearTimeout(toastTimer.current)
      clearTimeout(wiggleTimer.current)
    }
  }, [])

  const handleEnterChaos = () => {
    setConfetti(makeConfettiBatch())
    setShowToast(true)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => {
      setShowToast(false)
    }, 2400)
  }

  const handleBoringClick = () => {
    setBoringStep((prev) => (prev + 1) % BORING_REPLIES.length)
    setIsWiggling(false)
    clearTimeout(wiggleTimer.current)
    requestAnimationFrame(() => {
      setIsWiggling(true)
      wiggleTimer.current = setTimeout(() => setIsWiggling(false), 480)
    })
  }

  return (
    <main className="page-shell">
      <div className="poster-stage">
        <SoftClouds className="clouds-bg" />

        {/* Top sparkles */}
        <DoubleSparkleTop className="sparkle-top" />

        {/* Headline */}
        <header className="hero-headline">
          <h1>Hey, Kamya!</h1>
        </header>
        <SwashUnderline className="hero-underline" variant="hero" />
        <HeroHeart className="hero-heart" />

        {/* Left cake & right heart */}
        <CakeDoodle className="cake-doodle" />
        <MiniHeart className="right-heart" />

        {/* Subtitle */}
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

        {/* Kamya portrait cutout (exact real photo) */}
        <div className="kamya-wrap">
          <img
            src={kamyaPhoto}
            alt="Kamya smiling and pointing down at the Enter the Chaos button"
            className="kamya-photo"
            draggable={false}
          />
        </div>

        {/* Hair doodles */}
        <CrownDoodle className="crown-doodle" />
        <HairBurstLines className="hair-burst" />

        {/* Primary button */}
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

        {/* Secondary button */}
        <div className="boring-zone">
          <button
            type="button"
            className={`boring-btn${isWiggling ? ' is-wiggling' : ''}`}
            onClick={handleBoringClick}
          >
            {BORING_REPLIES[boringStep]}
          </button>
        </div>

        {/* Lower doodles */}
        <YellowSparkle className="sparkle-lower-left" />
        <MiniHeart className="heart-lower-left" />
        <DoubleSparkleBottom className="sparkle-lower-right" />
        <GiftDoodle className="gift-doodle" />

        {/* Footer note */}
        <footer className="footer-note">
          <p>
            Psst... there&apos;s cake, cringe, and
            <br />
            a whole lot of you inside. <span aria-hidden="true">💗🎉</span>
          </p>
        </footer>
        <SwashUnderline className="footer-underline" variant="footer" />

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

      {showToast && (
        <div className="chaos-toast" role="status" aria-live="polite">
          Chaos unlocked! Page 2 coming soon 🎉
        </div>
      )}
    </main>
  )
}

export default App
