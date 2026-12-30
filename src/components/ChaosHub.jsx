import { useRef, useState } from 'react'
import kamyaPhoto from '../assets/kamya-cutout.webp'
import { CrownDoodle } from './Doodles'
import { playBonk, playParty, playPop } from '../utils/sounds'
import './ChaosHub.css'

const MYSTERY_CARDS = [
  {
    id: 'invite',
    emoji: '😈',
    front: 'Real Reason You’re Invited',
    backTitle: 'Classified Truth',
    backText:
      'To hype me up, eat cake, and pretend you didn’t see me steal the last brownie. 😌🍰',
  },
  {
    id: 'dress',
    emoji: '💅',
    front: 'Strict Dress Code',
    backTitle: 'Non-Negotiable',
    backText:
      'Look hot enough to start harmless drama. (Or show up in pajamas—I’ll still roast you.)',
  },
  {
    id: 'warning',
    emoji: '🔥',
    front: 'Naughty Warning',
    backTitle: 'Fine Print',
    backText:
      'Leave early and you legally owe me one dramatic apology video + midnight dessert. 👀',
  },
]

const VAULT_SLOTS = [
  {
    id: 'p1',
    type: 'photo',
    tilt: '-2.5deg',
    icon: '📸',
    badge: 'Photo Slot #1',
    caption: 'The “I’m totally innocent” look 😇',
  },
  {
    id: 'p2',
    type: 'photo',
    tilt: '2.2deg',
    icon: '📸',
    badge: 'Photo Slot #2',
    caption: 'Caught red-handed being dramatic 😏',
  },
  {
    id: 'p3',
    type: 'photo',
    tilt: '-1.8deg',
    icon: '📸',
    badge: 'Photo Slot #3',
    caption: 'Certified chaos queen energy 👑',
  },
  {
    id: 'v1',
    type: 'video',
    tilt: '2deg',
    icon: '🎬',
    badge: 'Video Slot #1',
    caption: 'Unhinged bloopers coming soon… 🔥',
  },
]

const WHEEL_SLICES = [
  {
    label: 'Secret Spill',
    color: '#ff4d9f',
    text: '#ffffff',
    dare: 'Confess one tiny secret you never told Kamya! 🤫',
  },
  {
    label: 'Roast Me',
    color: '#ffe0ee',
    text: '#6b0d34',
    dare: 'Drop your best friendly roast of Kamya right now. (Keep it spicy, not deadly. 😂)',
  },
  {
    label: '3× Hype',
    color: '#ff8bc0',
    text: '#530a24',
    dare: 'Give Kamya 3 wildly dramatic compliments like you’re on the red carpet! 💅',
  },
  {
    label: 'Truth Bomb',
    color: '#fff5c2',
    text: '#6b0d34',
    dare: 'Who in the group is the biggest troublemaker? Name & shame! 👀',
  },
  {
    label: 'Flirty Dare',
    color: '#ff2d8b',
    text: '#ffffff',
    dare: 'Send Kamya the cheekiest birthday text you can think of. No backing out! 😈',
  },
  {
    label: 'Cake Tax',
    color: '#ffd1e6',
    text: '#530a24',
    dare: 'You officially owe Kamya one extra slice of cake (or iced coffee). Pay up! ☕🍰',
  },
]

const QUIZ_QUESTIONS = [
  {
    q: 'What is Kamya’s real love language?',
    options: [
      { label: 'Late-night gossip & tea ☕', reply: '100% factual. The hotter the tea, the happier she is! 😏' },
      { label: 'Saying “I’m fine” (lies) 🙈', reply: 'If she says “I’m fine,” run—the chappal is already loading. 🩴' },
      { label: 'Stealing your fries 🍟', reply: 'She “didn’t want any” and yet your box is empty. Classic.' },
    ],
  },
  {
    q: 'How late will Kamya be to her own party?',
    options: [
      { label: 'On time? Haha cute. 😂', reply: 'Optimistic! We appreciate the delusion though. 💗' },
      { label: '45 mins + still doing liner 💄', reply: 'Eyeliner symmetry is a national emergency. Respect it!' },
      { label: 'Literally lives there & still late', reply: 'Winner!! Peak main-character timing. 👑' },
    ],
  },
  {
    q: 'Be honest… are you ready for the chaos?',
    options: [
      { label: 'Born ready, bring it! 🔥', reply: 'Ooh bold! Kamya officially approves. 😈' },
      { label: 'Lowkey scared of the chappal', reply: 'Smart survival instincts! Keep your distance. 👀' },
      { label: 'Only here for the cake 🍰', reply: 'Respect the honesty. Grab a plate before she eats it all!' },
    ],
  },
]

function makeWheelSlicePath(index, total, r = 110, cx = 120, cy = 120) {
  const startAngle = ((index * 360) / total - 90) * (Math.PI / 180)
  const endAngle = (((index + 1) * 360) / total - 90) * (Math.PI / 180)
  const x1 = cx + r * Math.cos(startAngle)
  const y1 = cy + r * Math.sin(startAngle)
  const x2 = cx + r * Math.cos(endAngle)
  const y2 = cy + r * Math.sin(endAngle)
  return `M${cx} ${cy} L${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`
}

export function ChaosHub({ active, muted, onCelebrate, onToast, onStartOver }) {
  const scrollRef = useRef(null)
  const secRefs = useRef({})

  // Mystery flip cards
  const [flipped, setFlipped] = useState({})

  // Drama wheel
  const [wheelRot, setWheelRot] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [wheelResult, setWheelResult] = useState(null)

  // Quiz
  const [quizIdx, setQuizIdx] = useState(0)
  const [pickedOpt, setPickedOpt] = useState(null)
  const [quizDone, setQuizDone] = useState(false)

  // Cake candles & secret envelope
  const [litCandles, setLitCandles] = useState([true, true, true])
  const [envelopeOpen, setEnvelopeOpen] = useState(false)

  const scrollToSection = (key) => {
    playPop(muted)
    const el = secRefs.current[key]
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const toggleCard = (id) => {
    setFlipped((prev) => {
      const next = !prev[id]
      if (next) {
        playParty(muted)
        onCelebrate?.()
      } else {
        playPop(muted)
      }
      return { ...prev, [id]: next }
    })
  }

  const handleVaultTap = (slot) => {
    playBonk(muted)
    onToast?.(
      slot.type === 'video'
        ? 'Drop your spicy video here later! 🎬'
        : 'Drop your favorite photo here later! 📸'
    )
  }

  const handleSpinWheel = () => {
    if (spinning) return
    playPop(muted)
    setSpinning(true)
    setWheelResult(null)
    const winIndex = Math.floor(Math.random() * WHEEL_SLICES.length)
    const sliceAngle = 360 / WHEEL_SLICES.length
    // Align center of winning slice right under the top pointer (0 deg)
    const targetMod = (360 - (winIndex * sliceAngle + sliceAngle / 2)) % 360
    const extraSpins = 360 * 5
    setWheelRot((prev) => {
      const currentMod = prev % 360
      const delta = (targetMod - currentMod + 360) % 360
      return prev + extraSpins + delta
    })

    window.setTimeout(() => {
      setSpinning(false)
      setWheelResult(WHEEL_SLICES[winIndex])
      playParty(muted)
      onCelebrate?.()
    }, 3250)
  }

  const handleQuizPick = (optIdx) => {
    if (pickedOpt !== null) return
    setPickedOpt(optIdx)
    playPop(muted)
  }

  const handleQuizNext = () => {
    playPop(muted)
    if (quizIdx + 1 >= QUIZ_QUESTIONS.length) {
      setQuizDone(true)
      playParty(muted)
      onCelebrate?.()
    } else {
      setQuizIdx((i) => i + 1)
      setPickedOpt(null)
    }
  }

  const handleQuizReset = () => {
    playPop(muted)
    setQuizIdx(0)
    setPickedOpt(null)
    setQuizDone(false)
  }

  const allBlownOut = litCandles.every((c) => !c)

  const blowCandle = (idx) => {
    if (!litCandles[idx]) return
    playPop(muted)
    setLitCandles((prev) => {
      const next = prev.map((val, i) => (i === idx ? false : val))
      if (next.every((v) => !v)) {
        playParty(muted)
        onCelebrate?.()
      }
      return next
    })
  }

  const blowAllCandles = () => {
    if (allBlownOut) return
    setLitCandles([false, false, false])
    playParty(muted)
    onCelebrate?.()
  }

  const relightCandles = () => {
    playPop(muted)
    setLitCandles([true, true, true])
    setEnvelopeOpen(false)
  }

  const handleOpenEnvelope = () => {
    playParty(muted)
    setEnvelopeOpen(true)
    onCelebrate?.()
  }

  const currentQ = QUIZ_QUESTIONS[quizIdx]

  return (
    <>
      <div className="chaos-hub" ref={scrollRef}>
        {/* 1. Welcome Hero */}
        <section
          className="hub-hero"
          ref={(el) => {
            secRefs.current.home = el
          }}
        >
          <span className="hub-hero-kicker">You&apos;re officially inside 🎉</span>
          <h1 className="hub-hero-title">
            Welcome to
            <br />
            My Birthday!
          </h1>
          <div className="hub-hero-card">
            <CrownDoodle className="hub-hero-crown" />
            <img
              src={kamyaPhoto}
              alt="Kamya smiling happily"
              className="hub-hero-photo"
              draggable={false}
            />
          </div>
          <div className="hub-vibe-strip">
            <span className="hub-vibe-pill">Chaos: 100%</span>
            <span className="hub-vibe-pill">Drama: Unlimited</span>
            <span className="hub-vibe-pill">Decency: Pending</span>
          </div>
          <p className="hub-scroll-cue">Scroll down for surprises &amp; games ↓</p>
        </section>

        {/* 2. Mystery Surprise Flip Cards */}
        <section
          className="hub-section"
          ref={(el) => {
            secRefs.current.secrets = el
          }}
        >
          <span className="hub-section-tag">Surprises 💌</span>
          <h2 className="hub-section-title">Pick Your Poison</h2>
          <p className="hub-section-sub">
            Tap each mystery card to reveal the slightly naughty fine print…
          </p>
          <div className="flip-grid">
            {MYSTERY_CARDS.map((card) => {
              const isFlipped = Boolean(flipped[card.id])
              return (
                <button
                  key={card.id}
                  type="button"
                  className={`flip-card${isFlipped ? ' is-flipped' : ''}`}
                  onClick={() => toggleCard(card.id)}
                >
                  <span className="flip-card-inner">
                    <span className="flip-face flip-front">
                      <span className="flip-front-emoji" aria-hidden="true">
                        {card.emoji}
                      </span>
                      <span className="flip-front-label">{card.front}</span>
                      <span className="flip-front-hint">Tap to unlock ✨</span>
                    </span>
                    <span className="flip-face flip-back">
                      <span className="flip-back-title">{card.backTitle}</span>
                      <p className="flip-back-text">{card.backText}</p>
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        {/* 3. Photo & Video Vault (Ready-to-Swap Placeholders) */}
        <section
          className="hub-section"
          ref={(el) => {
            secRefs.current.vault = el
          }}
        >
          <span className="hub-section-tag">Memory Vault 📸</span>
          <h2 className="hub-section-title">Unfiltered Evidence</h2>
          <p className="hub-section-sub">
            Swipe through — photo &amp; video slots are ready whenever you send them!
          </p>
          <div className="vault-scroll">
            {VAULT_SLOTS.map((slot) => (
              <div
                key={slot.id}
                role="button"
                tabIndex={0}
                className="polaroid-card"
                style={{ '--tilt': slot.tilt }}
                onClick={() => handleVaultTap(slot)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleVaultTap(slot)
                }}
              >
                <div className={`polaroid-slot${slot.type === 'video' ? ' is-video' : ''}`}>
                  <span className="polaroid-slot-icon" aria-hidden="true">
                    {slot.icon}
                  </span>
                  <span className="polaroid-slot-badge">{slot.badge}</span>
                </div>
                <p className="polaroid-caption">{slot.caption}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4A. Spin the Drama Wheel */}
        <section
          className="hub-section"
          ref={(el) => {
            secRefs.current.games = el
          }}
        >
          <span className="hub-section-tag">Naughty Game #1 🎡</span>
          <h2 className="hub-section-title">Spin the Drama Wheel</h2>
          <p className="hub-section-sub">
            Whatever it lands on, you legally have to do it. No chappal excuses!
          </p>

          <div className="wheel-wrap">
            <div className="wheel-pointer" aria-hidden="true" />
            <svg
              className="wheel-svg"
              viewBox="0 0 240 240"
              style={{ transform: `rotate(${wheelRot}deg)` }}
            >
              {WHEEL_SLICES.map((slice, i) => {
                const midAngle = (i * 360) / WHEEL_SLICES.length + 180 / WHEEL_SLICES.length - 90
                const rad = (midAngle * Math.PI) / 180
                const tx = 120 + 68 * Math.cos(rad)
                const ty = 120 + 68 * Math.sin(rad)
                return (
                  <g key={slice.label}>
                    <path
                      d={makeWheelSlicePath(i, WHEEL_SLICES.length)}
                      fill={slice.color}
                      stroke="#530a24"
                      strokeWidth="2.5"
                    />
                    <text
                      x={tx}
                      y={ty}
                      fill={slice.text}
                      fontSize="11"
                      fontWeight="800"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${midAngle + 90}, ${tx}, ${ty})`}
                    >
                      {slice.label}
                    </text>
                  </g>
                )
              })}
            </svg>
            <div className="wheel-hub-cap" aria-hidden="true">
              💗
            </div>
          </div>

          <button
            type="button"
            className="hub-primary-btn"
            disabled={spinning}
            onClick={handleSpinWheel}
          >
            {spinning ? 'Spinning… 👀' : wheelResult ? 'Spin Again! 🎡' : 'SPIN IT! 🔥'}
          </button>

          {wheelResult && (
            <div className="wheel-result" role="status" aria-live="polite">
              <p className="wheel-result-title">{wheelResult.label}</p>
              <p className="wheel-result-desc">{wheelResult.dare}</p>
            </div>
          )}
        </section>

        {/* 4B. Naughty or Nice Quiz */}
        <section className="hub-section">
          <span className="hub-section-tag">Naughty Game #2 😏</span>
          <h2 className="hub-section-title">Naughty or Nice?</h2>

          {!quizDone ? (
            <>
              <div className="quiz-progress">
                Question {quizIdx + 1} of {QUIZ_QUESTIONS.length}
              </div>
              <p className="quiz-question">{currentQ.q}</p>
              <div className="quiz-options">
                {currentQ.options.map((opt, idx) => (
                  <button
                    key={opt.label}
                    type="button"
                    className={`quiz-opt-btn${pickedOpt === idx ? ' is-picked' : ''}`}
                    onClick={() => handleQuizPick(idx)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {pickedOpt !== null && (
                <div className="quiz-feedback" role="status">
                  <div>{currentQ.options[pickedOpt].reply}</div>
                  <button
                    type="button"
                    className="quiz-next-btn"
                    onClick={handleQuizNext}
                  >
                    {quizIdx + 1 >= QUIZ_QUESTIONS.length ? 'See My Verdict 🏆' : 'Next Question →'}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="quiz-cert">
              <div className="quiz-cert-badge" aria-hidden="true">
                🏆
              </div>
              <h3 className="quiz-cert-title">Certified Partner in Crime</h3>
              <p className="quiz-cert-text">
                You survived Kamya’s quiz without getting bonked! Take a bow (and bring cake). 😈💗
              </p>
              <button
                type="button"
                className="quiz-next-btn"
                onClick={handleQuizReset}
              >
                Play Again
              </button>
            </div>
          )}
        </section>

        {/* 5. Blow Out Candles & Secret Envelope */}
        <section
          className="hub-section"
          ref={(el) => {
            secRefs.current.wish = el
          }}
        >
          <span className="hub-section-tag">Final Surprise 🎂</span>
          <h2 className="hub-section-title">Make a Wish!</h2>
          <p className="hub-section-sub">
            Tap all 3 flames to blow out the candles and unlock my secret note…
          </p>

          <div className="wish-cake-area">
            <svg className="wish-cake-svg" viewBox="0 0 220 190" fill="none">
              {/* Candles */}
              {[68, 110, 152].map((cx, i) => (
                <g key={cx} className="candle-hit" onClick={() => blowCandle(i)}>
                  <rect
                    x={cx - 8}
                    y="38"
                    width="16"
                    height="46"
                    rx="5"
                    fill="#fff5f8"
                    stroke="#6b1434"
                    strokeWidth="4"
                  />
                  <line
                    x1={cx - 7}
                    y1="52"
                    x2={cx + 7}
                    y2="58"
                    stroke="#ff6ead"
                    strokeWidth="4"
                  />
                  <line
                    x1={cx - 7}
                    y1="66"
                    x2={cx + 7}
                    y2="72"
                    stroke="#ff6ead"
                    strokeWidth="4"
                  />
                  {litCandles[i] ? (
                    <path
                      className="candle-flame"
                      d={`M${cx} 8 C${cx + 11} 22, ${cx + 9} 36, ${cx} 36 C${cx - 9} 36, ${cx - 11} 22, ${cx} 8 Z`}
                      fill="#ffe45e"
                      stroke="#e67e00"
                      strokeWidth="2.5"
                    />
                  ) : (
                    <circle
                      className="candle-smoke"
                      cx={cx}
                      cy="28"
                      r="7"
                      fill="#e8d5de"
                    />
                  )}
                </g>
              ))}
              {/* Top frosting tier */}
              <rect
                x="44"
                y="82"
                width="132"
                height="44"
                rx="14"
                fill="#ffd8e9"
                stroke="#6b1434"
                strokeWidth="4.5"
              />
              <path
                d="M46 98 C62 114, 78 90, 94 108 C110 122, 126 92, 142 108 C158 120, 168 102, 174 98"
                stroke="#fff7fa"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Bottom tier */}
              <rect
                x="24"
                y="120"
                width="172"
                height="56"
                rx="16"
                fill="#ff8ec0"
                stroke="#6b1434"
                strokeWidth="4.5"
              />
              <path
                d="M28 138 C50 156, 72 132, 94 148 C116 162, 138 134, 160 150 C176 160, 188 144, 192 140"
                stroke="#ffe6f1"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Plate */}
              <ellipse
                cx="110"
                cy="178"
                rx="98"
                ry="8"
                fill="#fff5f8"
                stroke="#6b1434"
                strokeWidth="4"
              />
            </svg>

            {!allBlownOut ? (
              <button
                type="button"
                className="hub-primary-btn"
                onClick={blowAllCandles}
              >
                Blow Candles! 💨
              </button>
            ) : (
              <button
                type="button"
                className="quiz-next-btn"
                onClick={relightCandles}
              >
                Relight Candles 🕯️
              </button>
            )}
          </div>

          {allBlownOut && (
            <div className="envelope-box">
              {!envelopeOpen ? (
                <button
                  type="button"
                  className="envelope-trigger"
                  onClick={handleOpenEnvelope}
                >
                  Open Secret Envelope 💌
                </button>
              ) : (
                <div className="secret-note-paper">
                  <h3 className="secret-note-title">Just between us…</h3>
                  <p className="secret-note-body">
                    Thanks for surviving the threats, the chappal, and the crying drama!
                    <br />
                    Now get ready to celebrate properly—extra laughter, zero boring energy, and cake is mandatory. 💗🎉
                  </p>
                </div>
              )}
            </div>
          )}
        </section>

        <div className="hub-footer-actions">
          <button
            type="button"
            className="hub-start-over-btn"
            onClick={onStartOver}
          >
            Start Over ↺
          </button>
        </div>
      </div>

      {/* Compact floating bottom pill navigation */}
      {active && (
        <nav className="hub-nav" aria-label="Birthday hub sections">
          <button type="button" className="hub-nav-btn" onClick={() => scrollToSection('home')}>
            Home
          </button>
          <button type="button" className="hub-nav-btn" onClick={() => scrollToSection('secrets')}>
            Secrets
          </button>
          <button type="button" className="hub-nav-btn" onClick={() => scrollToSection('vault')}>
            Vault
          </button>
          <button type="button" className="hub-nav-btn" onClick={() => scrollToSection('games')}>
            Games
          </button>
          <button type="button" className="hub-nav-btn" onClick={() => scrollToSection('wish')}>
            Wish
          </button>
        </nav>
      )}
    </>
  )
}
