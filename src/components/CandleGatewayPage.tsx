'use client'
import { useRef, useEffect, useState, useMemo } from 'react'
import gsap from 'gsap'

interface GatewayProps {
  onUnlock: () => void
  playMusic: () => void
}

const MESSAGES = [
  "Wait for the clock to strike midnight...",
  "Tanisha, a magical birthday journey is waiting for you...",
  "Every layer holds a memory, every gift has a story...",
  "Or do you know the secret phrase to unlock early?"
]

export default function CandleGatewayPage({ onUnlock, playMusic }: GatewayProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, total: 999999 })
  const [msgIndex, setMsgIndex] = useState(0)
  const [clickCount, setClickCount] = useState(0)
  const [showPasswordBox, setShowPasswordBox] = useState(false)
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [isBlownOut, setIsBlownOut] = useState(false)
  const [isFading, setIsFading] = useState(false)
  const [fallingEmojis, setFallingEmojis] = useState<any[]>([])
  const [isTenSecLeft, setIsTenSecLeft] = useState(false)
  const [isFinished, setIsFinished] = useState(false)
  const heartbeatAudioRef = useRef<HTMLAudioElement | null>(null)
  const [qrUrl, setQrUrl] = useState('')
  const [showQrModal, setShowQrModal] = useState(false)
  const [qrStep, setQrStep] = useState(1)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setQrUrl(window.location.href)
    }
  }, [])

  const textRef = useRef<HTMLParagraphElement>(null)
  const pageRef = useRef<HTMLDivElement>(null)

  // Target date: June 2, 2026 00:00:00
  const TARGET_DATE = useMemo(() => new Date(2026, 5, 2, 0, 0, 0), [])

  // Generate falling emojis on mount
  useEffect(() => {
    const emojisList = ['🥳', '🎉', '✨', '🎈', '🎂', '🎁', '💖', '🧸', '🍭', '🎀', '🪄', '🕯️']
    const generated = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      char: emojisList[i % emojisList.length],
      left: Math.random() * 100,
      fontSize: 16 + Math.random() * 22,
      duration: 6 + Math.random() * 9,
      delay: Math.random() * -15, // Spread them out immediately
      opacity: 0.15 + Math.random() * 0.45
    }))
    setFallingEmojis(generated)
  }, [])

  useEffect(() => {
    const updateCountdown = () => {
      const diff = TARGET_DATE.getTime() - Date.now()
      
      // Heartbeat sound & wave activation when <= 10 seconds left
      if (diff <= 10000 && diff > 0) {
        setIsTenSecLeft(true)
        if (!heartbeatAudioRef.current) {
          heartbeatAudioRef.current = new Audio('https://api.memes.co.in/media/memesvideo/sound/Heartbeat_VVd6YKS.mp3')
          heartbeatAudioRef.current.loop = true
          heartbeatAudioRef.current.volume = 0.8
          heartbeatAudioRef.current.play().catch(e => console.log("Heartbeat play failed:", e))
        }
      } else {
        setIsTenSecLeft(false)
        if (heartbeatAudioRef.current && diff > 10000) {
          heartbeatAudioRef.current.pause()
          heartbeatAudioRef.current = null
        }
      }

      if (diff <= 0) {
        // Stop heartbeat when it reaches 0
        if (heartbeatAudioRef.current) {
          heartbeatAudioRef.current.pause()
          heartbeatAudioRef.current = null
        }
        setIsTenSecLeft(false)
        setIsFinished(true)
        setIsBlownOut(true)
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 })
        return
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
      const minutes = Math.floor((diff / (1000 * 60)) % 60)
      const seconds = Math.floor((diff / 1000) % 60)

      setTimeLeft({ days, hours, minutes, seconds, total: diff })
    }

    updateCountdown()
    const timer = setInterval(updateCountdown, 1000)
    return () => {
      clearInterval(timer)
      if (heartbeatAudioRef.current) {
        heartbeatAudioRef.current.pause()
        heartbeatAudioRef.current = null
      }
    }
  }, [TARGET_DATE])

  // Remove automatic transition so the user can click the button to enter and play music
  /*
  useEffect(() => {
    if (isFinished) {
      const timer = setTimeout(() => {
        setIsFading(true)
        setTimeout(onUnlock, 1200)
      }, 3500)
      return () => clearTimeout(timer)
    }
  }, [isFinished, onUnlock])
  */


  // Message rotation
  useEffect(() => {
    const rotationTimer = setInterval(() => {
      if (!textRef.current) return
      gsap.to(textRef.current, {
        opacity: 0,
        y: -10,
        duration: 0.6,
        onComplete: () => {
          setMsgIndex((prev) => (prev + 1) % MESSAGES.length)
          gsap.fromTo(textRef.current,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.6 }
          )
        }
      })
    }, 4500)
    return () => clearInterval(rotationTimer)
  }, [])

  const handleLockClick = () => {
    const nextCount = clickCount + 1
    setClickCount(nextCount)
    if (nextCount >= 5) {
      setShowPasswordBox(true)
      setClickCount(0)
    }
  }

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password.trim().toLowerCase() === 'my friend') {
      setIsBlownOut(true)
      setShowPasswordBox(false)
      setErrorMsg('')
      
      if (heartbeatAudioRef.current) {
        heartbeatAudioRef.current.pause()
        heartbeatAudioRef.current = null
      }
      
      // Play background music immediately on user gesture to bypass autoplay blocker
      playMusic()
      
      // Transition out
      setTimeout(() => {
        setIsFading(true)
        setTimeout(onUnlock, 1200)
      }, 1200)
    } else {
      setErrorMsg("Incorrect secret passphrase. Try again!")
      setPassword('')
      setTimeout(() => setErrorMsg(''), 3000)
    }
  }

  return (
    <div 
      ref={pageRef}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'radial-gradient(ellipse at 50% 35%, #1f0b30 0%, #0e0520 45%, #060110 100%)',
        zIndex: 999999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: 70,
        color: '#fff',
        transition: 'opacity 1.2s ease-in-out',
        opacity: isFading ? 0 : 1,
        pointerEvents: isFading ? 'none' : 'auto',
        fontFamily: 'Nunito, sans-serif'
      }}
    >
      {/* Countdown UI */}
      {!isFinished && (
        <div style={{ textAlign: 'center', marginTop: 0, padding: '0 20px', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* Cute Flickering Birthday Candle at the top */}
          <div style={{
            position: 'relative',
            width: 180,
            height: 240,
            margin: '0 auto 20px auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-end',
            zIndex: 15
          }}>
            {/* Circular ripple waves when <= 10 sec left */}
            {isTenSecLeft && (
              <div style={{
                position: 'absolute',
                top: 15,
                width: 160,
                height: 160,
                borderRadius: '50%',
                pointerEvents: 'none',
                zIndex: -1
              }}>
                <div className="ripple ripple-1"></div>
                <div className="ripple ripple-2"></div>
                <div className="ripple ripple-3"></div>
              </div>
            )}

            {/* Candle Flame */}
            {!isBlownOut && (
              <div 
                className="candle-flame"
                style={{
                  width: 36,
                  height: 56,
                  borderRadius: '50% 50% 20% 20%',
                  background: 'linear-gradient(to top, #ff3c00 0%, #ffbb00 60%, #ffffff 100%)',
                  position: 'absolute',
                  top: 15,
                  transformOrigin: 'bottom center',
                  animation: 'flicker 0.15s ease-in-out infinite alternate',
                  boxShadow: '0 0 25px #ff7b00, 0 0 50px #ff3c00, 0 0 75px rgba(255,187,0,0.5)'
                }}
              />
            )}

            {/* Candle Wick */}
            <div style={{
              width: 4,
              height: 20,
              background: '#444',
              borderRadius: 2,
              position: 'absolute',
              top: 66
            }} />

            {/* Candle Body */}
            <div style={{
              width: 72,
              height: 140,
              background: 'linear-gradient(135deg, #ff7b99 0%, #ff5577 100%)',
              border: '3px solid rgba(255,255,255,0.25)',
              borderRadius: '16px 16px 8px 8px',
              position: 'relative',
              boxShadow: '0 10px 20px rgba(0,0,0,0.4), inset 3px 3px 7px rgba(255,255,255,0.4)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              {/* Cute smiling face */}
              <div style={{
                display: 'flex',
                gap: 12,
                marginBottom: 6
              }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#222' }}></div>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#222' }}></div>
              </div>
              <div style={{
                width: 16,
                height: 8,
                borderBottom: '3.5px solid #222',
                borderRadius: '0 0 8px 8px'
              }}></div>
              
              {/* Decorative Stripes */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'repeating-linear-gradient(45deg, transparent, transparent 12px, rgba(255,255,255,0.2) 12px, rgba(255,255,255,0.2) 18px)',
                pointerEvents: 'none'
              }}></div>
            </div>
            
            {/* Candle Stand */}
            <div style={{
              width: 110,
              height: 14,
              background: 'linear-gradient(to right, #ffd700, #b8860b, #ffd700)',
              borderRadius: '8px 8px 4px 4px',
              boxShadow: '0 5px 12px rgba(0,0,0,0.4)'
            }} />
          </div>

          {/* Title - below candle */}
          <h2 style={{
            fontFamily: 'Caveat, cursive',
            fontSize: 34,
            background: 'linear-gradient(135deg, #fcd34d, #f97316, #fcd34d)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: '0 0 14px 0',
            letterSpacing: '0.02em',
            textShadow: 'none',
            filter: 'drop-shadow(0 0 12px rgba(253,211,77,0.4))'
          }}>
            ✨ Countdown to the Magic ✨
          </h2>

          {/* Counter cards - below title */}
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginBottom: 20 }}>
            {[
              { label: 'Days', val: timeLeft.days },
              { label: 'Hours', val: timeLeft.hours },
              { label: 'Mins', val: timeLeft.minutes },
              { label: 'Secs', val: timeLeft.seconds }
            ].map((item, i) => (
              <div 
                key={i} 
                style={{
                  background: 'linear-gradient(145deg, rgba(255,140,0,0.12), rgba(255,60,0,0.06))',
                  border: '1.5px solid rgba(253, 211, 77, 0.35)',
                  borderRadius: 16,
                  padding: '14px 18px',
                  minWidth: 78,
                  boxShadow: '0 4px 24px rgba(255,120,0,0.15), inset 0 1px 0 rgba(255,255,255,0.06)',
                  textAlign: 'center',
                  backdropFilter: 'blur(8px)'
                }}
              >
                <div style={{ fontSize: 30, fontWeight: 900, color: '#fcd34d', letterSpacing: '-0.02em', lineHeight: 1 }}>
                  {String(item.val).padStart(2, '0')}
                </div>
                <div style={{ fontSize: 10, color: 'rgba(253,211,77,0.55)', textTransform: 'uppercase', letterSpacing: '0.12em', marginTop: 4, fontWeight: 700 }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {/* Rotating message - below counter cards */}
          <p 
            ref={textRef} 
            style={{
              fontStyle: 'italic',
              fontSize: 16,
              color: 'rgba(255, 255, 255, 0.75)',
              minHeight: 24,
              lineHeight: 1.5,
              margin: '0 auto 24px auto',
              maxWidth: 400
            }}
          >
            {MESSAGES[msgIndex]}
          </p>

          {/* Locked Access & QR Code trigger - below rotating message */}
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center' }}>
            <button 
              onClick={handleLockClick}
              title="Secret Early Access"
              style={{
                background: 'rgba(253, 211, 77, 0.1)',
                border: '1.5px solid rgba(253, 211, 77, 0.4)',
                width: 52,
                height: 52,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: 22,
                color: '#fcd34d',
                transition: 'transform 0.2s, box-shadow 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.1)'
                e.currentTarget.style.boxShadow = '0 0 15px rgba(253, 211, 77, 0.3)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              🔒
            </button>

            {qrUrl && (
              <button 
                onClick={() => { setQrStep(1); setShowQrModal(true); }}
                title="Scan QR Code to open on mobile"
                style={{
                  background: 'rgba(253, 211, 77, 0.1)',
                  border: '1.5px solid rgba(253, 211, 77, 0.4)',
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontSize: 22,
                  color: '#fcd34d',
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.1)'
                  e.currentTarget.style.boxShadow = '0 0 15px rgba(253, 211, 77, 0.3)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                📱
              </button>
            )}
          </div>
        </div>
      )}

      {/* Wait is over container */}
      {isFinished && (
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 24px',
          zIndex: 200,
          textAlign: 'center'
        }}>
          <h1 
            style={{
              fontFamily: 'Caveat, cursive',
              fontSize: '48px',
              fontWeight: 'bold',
              fontStyle: 'italic',
              background: 'linear-gradient(135deg, #fcd34d, #f59e0b, #ec4899, #fcd34d)',
              backgroundSize: '300% 300%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              margin: 0,
              padding: '10px 0',
              animation: 'textGradientShift 3s ease infinite, popZoom 1s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
              textShadow: '0 0 30px rgba(253, 211, 77, 0.5)',
              letterSpacing: '0.02em',
              lineHeight: 1.3
            }}
          >
            wait is over bud.. less gooo!
          </h1>
          <p style={{
            fontSize: '18px',
            color: 'rgba(255, 255, 255, 0.8)',
            marginTop: '16px',
            fontStyle: 'italic',
            animation: 'fadeInText 1.5s ease forwards'
          }}>
            Entering the magical birthday portal... 🪄✨
          </p>
          <button
            onClick={() => {
              playMusic()
              setIsFading(true)
              setTimeout(onUnlock, 1200)
            }}
            style={{
              marginTop: '28px',
              padding: '14px 40px',
              fontSize: '20px',
              fontWeight: 800,
              borderRadius: '50px',
              border: 'none',
              background: 'linear-gradient(135deg, #ec4899, #f59e0b)',
              color: '#fff',
              cursor: 'pointer',
              boxShadow: '0 0 25px rgba(236, 72, 153, 0.6), 0 0 50px rgba(245, 158, 11, 0.4)',
              transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              zIndex: 210,
              fontFamily: 'Caveat, cursive',
              letterSpacing: '0.05em',
              animation: 'pulseGlow 1.5s infinite alternate'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1) translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 0 35px rgba(236, 72, 153, 0.9), 0 0 70px rgba(245, 158, 11, 0.6)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1) translateY(0)'
              e.currentTarget.style.boxShadow = '0 0 25px rgba(236, 72, 153, 0.6), 0 0 50px rgba(245, 158, 11, 0.4)'
            }}
          >
            Enter the Portal 🪄✨
          </button>
        </div>
      )}

      {/* Secret Password Popup Modal */}
      {showPasswordBox && (
        <div 
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(10, 5, 22, 0.85)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100
          }}
        >
          <div 
            style={{
              background: 'linear-gradient(135deg, #1f132e 0%, #11091b 100%)',
              border: '1px solid rgba(253, 211, 77, 0.3)',
              borderRadius: 24,
              padding: '40px 32px',
              width: '90vw',
              maxWidth: 380,
              textAlign: 'center',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)'
            }}
          >
            <div style={{ fontSize: 44, marginBottom: 12 }}>🕯️🗝️</div>
            <h3 style={{ fontFamily: 'Caveat, cursive', fontSize: 32, color: '#fcd34d', margin: '0 0 12px 0' }}>
              Secret Early Access
            </h3>
            <p style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.5, margin: '0 0 24px 0' }}>
              Enter the secret word to blow out the candle and begin the birthday journey:
            </p>

            <form onSubmit={handlePasswordSubmit}>
              <input 
                type="text" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Who is this website for?..."
                autoFocus
                style={{
                  width: '100%',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1.5px solid rgba(253, 211, 77, 0.2)',
                  borderRadius: 12,
                  padding: '12px 16px',
                  color: '#fff',
                  fontSize: 16,
                  textAlign: 'center',
                  outline: 'none',
                  marginBottom: 16,
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#fcd34d'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(253, 211, 77, 0.2)'}
              />

              {errorMsg && (
                <div style={{ fontSize: 13, color: '#f87171', marginBottom: 16, fontWeight: 600 }}>
                  {errorMsg}
                </div>
              )}

              <div style={{ display: 'flex', gap: 12 }}>
                <button 
                  type="button"
                  onClick={() => { setShowPasswordBox(false); setErrorMsg('') }}
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: '1.5px solid rgba(255,255,255,0.15)',
                    color: 'rgba(255,255,255,0.7)',
                    borderRadius: 12,
                    padding: '12px 0',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  style={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #fcd34d, #d97706)',
                    border: 'none',
                    color: '#11091b',
                    borderRadius: 12,
                    padding: '12px 0',
                    fontWeight: 800,
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(253, 211, 77, 0.3)'
                  }}
                >
                  Unlock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* QR Code Popover Modal */}
      {showQrModal && (
        <div 
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(10, 5, 22, 0.85)',
            backdropFilter: 'blur(12px)'
          }}
          onClick={() => setShowQrModal(false)}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              background: 'linear-gradient(135deg, #1f132e 0%, #11091b 100%)',
              border: '1px solid rgba(253, 211, 77, 0.3)',
              borderRadius: 24,
              padding: '40px 32px',
              width: '90vw',
              maxWidth: 380,
              textAlign: 'center',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)'
            }}
          >
            {qrStep === 1 && (
              <div>
                <div style={{ fontSize: 44, marginBottom: 12 }}>📱✨</div>
                <h3 style={{ fontFamily: 'Caveat, cursive', fontSize: 32, color: '#fcd34d', margin: '0 0 12px 0' }}>
                  Mobile Access
                </h3>
                <p style={{ fontSize: 16, color: '#e8ddd0', lineHeight: 1.6, margin: '0 0 28px 0', fontWeight: 600 }}>
                  get access in ur phone directly.. scan kro qr ko..
                </p>
                <button 
                  onClick={() => setQrStep(2)}
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #fcd34d, #d97706)',
                    border: 'none',
                    color: '#11091b',
                    borderRadius: 12,
                    padding: '12px 0',
                    fontWeight: 800,
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(253, 211, 77, 0.3)'
                  }}
                >
                  Scan QR Code 📸
                </button>
              </div>
            )}

            {qrStep === 2 && (
              <div>
                <div style={{ fontSize: 44, marginBottom: 12 }}>🙄🤦‍♀️</div>
                <h3 style={{ fontFamily: 'Caveat, cursive', fontSize: 34, color: '#ff7b9a', margin: '0 0 16px 0', fontWeight: 700 }}>
                  Arey Yaar!
                </h3>
                <p style={{ 
                  fontFamily: 'Nunito, sans-serif', 
                  fontSize: 18, 
                  color: '#fff', 
                  lineHeight: 1.6, 
                  margin: '0 0 28px 0', 
                  fontWeight: 700,
                  textShadow: '0 2px 10px rgba(255,123,154,0.3)' 
                }}>
                  SABR naam ki cheez hi nhi.. kese kese loog hai 🙄
                </p>
                <button 
                  onClick={() => setQrStep(3)}
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #ff7b9a, #d04060)',
                    border: 'none',
                    color: '#fff',
                    borderRadius: 12,
                    padding: '12px 0',
                    fontWeight: 800,
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(255, 123, 154, 0.4)'
                  }}
                >
                  Aree sorry, QR dikhao! 📱
                </button>
              </div>
            )}

            {qrStep === 3 && (
              <div>
                <div style={{ fontSize: 44, marginBottom: 12 }}>🎉📱</div>
                <h3 style={{ fontFamily: 'Caveat, cursive', fontSize: 32, color: '#fcd34d', margin: '0 0 12px 0' }}>
                  Scan to Open
                </h3>
                <p style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.5, margin: '0 0 24px 0' }}>
                  Acha thik hai, scan here:
                </p>

                <div style={{
                  background: '#1f0b30',
                  padding: 16,
                  borderRadius: 16,
                  display: 'inline-block',
                  border: '1.5px solid rgba(253, 211, 77, 0.2)',
                  marginBottom: 24
                }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(qrUrl)}&format=svg&qzone=1&color=fcd34d&bgcolor=1f0b30`} 
                    alt="QR Code to website URL"
                    style={{ width: 180, height: 180, display: 'block' }}
                  />
                </div>

                <div>
                  <button 
                    onClick={() => setShowQrModal(false)}
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, #fcd34d, #d97706)',
                      border: 'none',
                      color: '#11091b',
                      borderRadius: 12,
                      padding: '12px 0',
                      fontWeight: 800,
                      cursor: 'pointer',
                      boxShadow: '0 4px 15px rgba(253, 211, 77, 0.3)'
                    }}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Falling Emojis Background */}
      {fallingEmojis.map((e) => (
        <div 
          key={e.id}
          style={{
            position: 'absolute',
            left: `${e.left}%`,
            fontSize: `${e.fontSize}px`,
            opacity: e.opacity,
            animation: `fall ${e.duration}s linear infinite ${e.delay}s, sway ${4 + Math.random() * 4}s ease-in-out infinite alternate ${e.delay}s`,
            pointerEvents: 'none',
            zIndex: 1,
            top: -50
          }}
        >
          {e.char}
        </div>
      ))}

      <style>{`
        @keyframes fall {
          0% { top: -60px; }
          100% { top: 105vh; }
        }
        @keyframes sway {
          0% { transform: translateX(-20px) rotate(0deg); }
          100% { transform: translateX(20px) rotate(360deg); }
        }
        @keyframes flicker {
          0% { transform: scale(1) rotate(-1deg); }
          100% { transform: scale(1.05) rotate(1.5deg); }
        }
        @keyframes ripple {
          0% { transform: scale(0.6); opacity: 0.9; border: 2px solid rgba(255, 60, 0, 0.8); }
          50% { border: 2.5px solid rgba(253, 211, 77, 0.6); }
          100% { transform: scale(3); opacity: 0; border: 1px solid rgba(255, 0, 0, 0); }
        }
        .ripple {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          animation: ripple 2s cubic-bezier(0.1, 0.8, 0.3, 1) infinite;
          transform-origin: center center;
        }
        .ripple-1 { animation-delay: 0s; }
        .ripple-2 { animation-delay: 0.6s; }
        .ripple-3 { animation-delay: 1.2s; }
        @keyframes textGradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes popZoom {
          0% { transform: scale(0.6); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeInText {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseGlow {
          0% { transform: scale(1); filter: brightness(1); }
          100% { transform: scale(1.05); filter: brightness(1.2); }
        }
      `}</style>
    </div>
  )
}
