'use client'

import { useState, useEffect } from 'react'
import Cake3D from './Cake3D'
import gsap from 'gsap'

interface Props { onNext: () => void }

export default function LandingPage({ onNext }: Props) {
  const [lightsOn, setLightsOn] = useState(false)
  const [isHoveringLights, setIsHoveringLights] = useState(false)
  const [showTurnOnMessage, setShowTurnOnMessage] = useState(false)
  const [showBillMessage, setShowBillMessage] = useState(false)
  const [bubble, setBubble] = useState<{ text: string; x: number; y: number } | null>(null)
  const [mounted, setMounted] = useState(false)
  const [isStarting, setIsStarting] = useState(false)
  const [celebrationConfetti, setCelebrationConfetti] = useState<{ id: number; left: string; delay: string; duration: string; size: number; color: string; rotation: string }[]>([])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  const [particles] = useState(() => Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animation: `floatParticle ${5 + Math.random() * 5}s ease-in-out infinite alternate`,
    animationDelay: `${Math.random() * 5}s`,
    opacity: 0.4 + Math.random() * 0.4,
    scale: 0.5 + Math.random(),
    icon: i % 2 === 0 ? '✨' : '💖'
  })))

  const triggerBubble = (text: string, e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).closest('.card')?.getBoundingClientRect()
    const x = e.clientX - (rect?.left ?? 0)
    const y = e.clientY - (rect?.top ?? 0)
    setBubble({ text, x, y })

    // Bouncy pop animation on click
    gsap.fromTo(e.currentTarget,
      { scale: 0.95 },
      { scale: 1.2, duration: 0.15, yoyo: true, repeat: 1, ease: 'back.out(2)' }
    )
  }

  useEffect(() => {
    if (bubble) {
      const t = setTimeout(() => setBubble(null), 4000)
      return () => clearTimeout(t)
    }
  }, [bubble])

  useEffect(() => {
    let timer1: NodeJS.Timeout;
    let timer2: NodeJS.Timeout;

    if (isHoveringLights) {
      setTimeout(() => {
        setShowBillMessage(false)
        setShowTurnOnMessage(false)
      }, 0)
    } else {
      if (!lightsOn && !showBillMessage) {
        timer1 = setTimeout(() => {
          setShowTurnOnMessage(true)
        }, 3000)
      }
      
      if (lightsOn) {
        timer2 = setTimeout(() => {
          setShowBillMessage(true)
          setLightsOn(false)
        }, 10000)
      }
    }

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [lightsOn, isHoveringLights, showBillMessage])

  useEffect(() => {
    if (lightsOn) {
      const colors = ['#ffd1dc', '#ff99c8', '#fcf6ba', '#d6e2e9', '#c8aee8', '#a2d2ff', '#ffafcc']
      const newConfetti = Array.from({ length: 45 }).map((_, i) => ({
        id: Date.now() + i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 2.5}s`,
        duration: `${4 + Math.random() * 4}s`,
        size: 8 + Math.random() * 16,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: `${Math.random() * 360}deg`
      }))
      setCelebrationConfetti(newConfetti)
    } else {
      setCelebrationConfetti([])
    }
  }, [lightsOn])

  useEffect(() => {
    // GSAP Magic Floating Animations
    const items = gsap.utils.toArray('.floating-item')
    items.forEach((item: unknown) => {
      gsap.to(item as HTMLElement, {
        y: 'random(-20, 20)',
        x: 'random(-15, 15)',
        rotation: 'random(-6, 6)',
        duration: 'random(3, 5)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    })
  }, [])

  return (
    <div className="card" style={{ background: '#faf0e4' }}>
      {/* Wall */}
      <div style={{
        position: 'absolute', bottom: '36%', top: 0, left: 0, right: 0,
        background: 'linear-gradient(180deg,#faf0e4 0%,#f7ead8 100%)',
      }} />

      {/* Animated Background Particles */}
      {mounted && (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          {particles.map((p) => (
            <div key={p.id} style={{
              position: 'absolute',
              left: p.left,
              top: p.top,
              animation: p.animation,
              animationDelay: p.animationDelay,
              opacity: p.opacity,
              filter: 'blur(1px)',
              transform: `scale(${p.scale})`
            }}>
              {p.icon}
            </div>
          ))}
        </div>
      )}

      {/* Celebration Confetti */}
      {mounted && lightsOn && (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 18 }}>
          {celebrationConfetti.map((c) => (
            <div
              key={c.id}
              style={{
                position: 'absolute',
                top: -30,
                left: c.left,
                width: c.size,
                height: c.size,
                background: c.color,
                borderRadius: c.id % 3 === 0 ? '50%' : c.id % 3 === 1 ? '4px' : '0 100% 100% 100%',
                opacity: 0.75,
                transform: `rotate(${c.rotation})`,
                animation: `fallAndSpin ${c.duration} linear infinite`,
                animationDelay: c.delay,
              }}
            />
          ))}
        </div>
      )}

      <style>{`
        @keyframes floatParticle {
          0% { transform: translateY(0) rotate(0deg) scale(1); }
          100% { transform: translateY(-40px) rotate(20deg) scale(1.1); }
        }
        @keyframes fallAndSpin {
          0% {
            transform: translateY(-20px) rotate(0deg) translateX(0px);
            opacity: 1;
          }
          50% {
            transform: translateY(50vh) rotate(360deg) translateX(25px);
            opacity: 0.9;
          }
          100% {
            transform: translateY(105vh) rotate(720deg) translateX(-25px);
            opacity: 0;
          }
        @keyframes glow {
          0%, 100% { filter: drop-shadow(0 0 5px rgba(253, 224, 71, 0.45)) brightness(1); }
          50% { filter: drop-shadow(0 0 14px rgba(253, 224, 71, 0.95)) brightness(1.3); }
        }
      `}</style>

      {/* String Lights — full width SVG */}
      <svg
        onMouseEnter={() => { setLightsOn(true); setIsHoveringLights(true); }}
        onMouseLeave={() => setIsHoveringLights(false)}
        onClick={() => { setLightsOn(true); setIsHoveringLights(true); }}
        onTouchStart={() => { setLightsOn(true); setIsHoveringLights(true); }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: 120, pointerEvents: 'auto', cursor: 'pointer', zIndex: 30 }}
        viewBox="0 0 1920 120" preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="metalGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#bf953f" />
            <stop offset="25%" stopColor="#fcf6ba" />
            <stop offset="50%" stopColor="#b38728" />
            <stop offset="75%" stopColor="#fbf5b7" />
            <stop offset="100%" stopColor="#aa771c" />
          </linearGradient>
          <radialGradient id="bulbGlowRadial" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(254, 240, 138, 1)" />
            <stop offset="40%" stopColor="rgba(245, 158, 11, 0.55)" />
            <stop offset="100%" stopColor="rgba(245, 158, 11, 0)" />
          </radialGradient>
        </defs>
        <path d="M-10,10 Q200,70 480,20 Q760,70 960,12 Q1160,70 1440,18 Q1700,70 1930,10"
          fill="none" stroke="#8a6a3a" strokeWidth="2.5" />
        <g style={{ animation: lightsOn ? 'glow 3s ease-in-out infinite' : 'none' }}>
          {[
            { x: 160, drop: 46 }, { x: 420, drop: 30 }, { x: 680, drop: 52 },
            { x: 960, drop: 18 }, { x: 1240, drop: 46 }, { x: 1500, drop: 28 }, { x: 1760, drop: 44 }
          ].map((b, i) => (
            <g key={i}>
              {/* Cord drop wire */}
              <line x1={b.x} y1={b.drop} x2={b.x} y2={b.drop + 12} stroke="#8a6a3a" strokeWidth="2.5" />
              
              {/* Brass screw thread holder */}
              <rect x={b.x - 6} y={b.drop + 12} width="12" height="8" rx="1" fill="url(#metalGrad)" stroke="#5c4314" strokeWidth="0.5" />
              <line x1={b.x - 6} y1={b.drop + 15} x2={b.x + 6} y2={b.drop + 15} stroke="#5c4314" strokeWidth="0.8" />
              <line x1={b.x - 6} y1={b.drop + 18} x2={b.x + 6} y2={b.drop + 18} stroke="#5c4314" strokeWidth="0.8" />
              
              {/* Bulb Glass Shadow / Glow Backdrop */}
              {lightsOn && (
                <circle cx={b.x} cy={b.drop + 36} r="32" fill="url(#bulbGlowRadial)" opacity="0.8" />
              )}

              {/* Glass bulb shape */}
              <path
                d={`M ${b.x - 6} ${b.drop + 20} C ${b.x - 6} ${b.drop + 25}, ${b.x - 14} ${b.drop + 28}, ${b.x - 14} ${b.drop + 37} C ${b.x - 14} ${b.drop + 46}, ${b.x - 7} ${b.drop + 52}, ${b.x} ${b.drop + 52} C ${b.x + 7} ${b.drop + 52}, ${b.x + 14} ${b.drop + 46}, ${b.x + 14} ${b.drop + 37} C ${b.x + 14} ${b.drop + 28}, ${b.x + 6} ${b.drop + 25}, ${b.x + 6} ${b.drop + 20} Z`}
                fill={lightsOn ? "rgba(253, 224, 71, 0.75)" : "rgba(220, 215, 200, 0.4)"}
                stroke={lightsOn ? "#f59e0b" : "#9ca3af"}
                strokeWidth="1.5"
              />

              {/* Glowing Filament */}
              <path
                d={`M ${b.x - 4} ${b.drop + 40} L ${b.x - 2} ${b.drop + 30} L ${b.x + 2} ${b.drop + 30} L ${b.x + 4} ${b.drop + 40}`}
                fill="none"
                stroke={lightsOn ? "#ef4444" : "#4b5563"}
                strokeWidth="1.2"
                opacity={lightsOn ? 1 : 0.7}
              />
              <circle cx={b.x} cy={b.drop + 30} r="1.2" fill={lightsOn ? "#fff" : "#4b5563"} />

              {/* Glass reflection highlight */}
              <path
                d={`M ${b.x - 9} ${b.drop + 30} A 10 10 0 0 1 ${b.x - 3} ${b.drop + 23}`}
                fill="none"
                stroke="rgba(255,255,255,0.7)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      </svg>

      {/* Doodle — pink star top-left */}
      <svg style={{ position: 'absolute', top: '20%', left: '6%', pointerEvents: 'none', zIndex: 15 }} width="56" height="56" viewBox="0 0 44 44">
        <path d="M22 4 C22 4 20 14 14 18 C8 22 4 22 4 22 C4 22 14 24 18 30 C22 36 22 40 22 40 C22 40 24 30 30 26 C36 22 40 22 40 22 C40 22 30 20 26 14 C22 8 22 4 22 4Z" fill="#f4a0c0" opacity=".9" />
      </svg>

      {/* Doodle — paper plane + swirl top-right */}
      <svg style={{ position: 'absolute', top: '12%', right: '8%', pointerEvents: 'none', zIndex: 15 }} width="140" height="110" viewBox="0 0 110 90">
        <path d="M20,70 Q30,20 60,30 Q80,36 70,55 Q62,68 50,60" fill="none" stroke="#8090c0" strokeWidth="2" strokeLinecap="round" opacity=".7" />
        <g transform="translate(52,8) rotate(-20)">
          <polygon points="0,0 36,14 0,22" fill="none" stroke="#7080b8" strokeWidth="2" strokeLinejoin="round" />
          <line x1="0" y1="16" x2="28" y2="14" stroke="#7080b8" strokeWidth="1.5" opacity=".6" />
        </g>
      </svg>

      {/* Doodle — blue plus left-center */}
      <svg style={{ position: 'absolute', top: '46%', left: '9%', pointerEvents: 'none', zIndex: 15 }} width="22" height="22" viewBox="0 0 18 18">
        <line x1="9" y1="2" x2="9" y2="16" stroke="#80a8d0" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="2" y1="9" x2="16" y2="9" stroke="#80a8d0" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      {/* Doodle — pink plus right */}
      <svg style={{ position: 'absolute', top: '52%', right: '26%', pointerEvents: 'none', zIndex: 15 }} width="18" height="18" viewBox="0 0 14 14">
        <line x1="7" y1="1" x2="7" y2="13" stroke="#f4a0c0" strokeWidth="2" strokeLinecap="round" />
        <line x1="1" y1="7" x2="13" y2="7" stroke="#f4a0c0" strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* Sticky note — right side */}
      <div className="sticky-note-item">
        <div style={{
          position: 'absolute', top: -8, left: '50%', transform: 'translateX(-50%)',
          width: 44, height: 14, background: 'rgba(200,174,232,.6)', borderRadius: 2,
        }} />
        <p className="sticky-note-text">
          you matter<br />more than you<br />know :)
        </p>
        <span style={{ display: 'block', textAlign: 'right', fontSize: 20, marginTop: 6, color: '#a060d0', fontFamily: 'Caveat, cursive' }}>♡</span>
      </div>

      <style>{`
        @keyframes cakeSpin {
          0%   { transform: rotateY(0deg); }
          100% { transform: rotateY(360deg); }
        }
        @keyframes cakeFloat {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-14px); }
        }
        @keyframes cakeShadowPulse {
          0%, 100% { transform: translateX(-50%) scaleX(1);   opacity: 0.22; }
          50%       { transform: translateX(-50%) scaleX(0.7); opacity: 0.10; }
        }
        @keyframes flameFlicker {
          0%,100% { transform: scaleX(1) scaleY(1) translateY(0); }
          25%      { transform: scaleX(1.15) scaleY(0.9) translateY(1px); }
          75%      { transform: scaleX(0.85) scaleY(1.1) translateY(-1px); }
        }
        @keyframes steam {
          0% { transform: translateY(0) scaleX(1); opacity: 0.2; }
          50% { transform: translateY(-8px) scaleX(1.3) translateX(-2px); opacity: 0.8; }
          100% { transform: translateY(-18px) scaleX(0.7) translateX(2px); opacity: 0; }
        }

        /* Desk Objects Styling */
        .camera-item {
          position: absolute;
          top: 22%;
          left: 8%;
          width: clamp(95px, 10vw, 140px);
          z-index: 20;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .camera-item:hover {
          transform: scale(1.1) translateY(-10px);
          filter: drop-shadow(0 20px 20px rgba(0,0,0,0.2));
        }

        .flowers-pot-item {
          position: absolute;
          bottom: 25%;
          left: 16%;
          width: clamp(75px, 8vw, 110px);
          z-index: 20;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .flowers-pot-item:hover {
          transform: scale(1.1) translateY(-10px);
          filter: drop-shadow(0 20px 20px rgba(0,0,0,0.2));
        }

        .polaroid-item {
          position: absolute;
          top: 70%;
          left: 5%;
          width: clamp(100px, 12vw, 160px);
          z-index: 19;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .polaroid-item:hover {
          transform: scale(1.1) rotate(-5deg) translateY(-10px);
          filter: drop-shadow(0 20px 20px rgba(0,0,0,0.2));
        }

        .mug-item {
          position: absolute;
          bottom: 20%;
          right: 12%;
          width: clamp(70px, 8vw, 100px);
          z-index: 20;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .mug-item:hover {
          transform: scale(1.1) rotate(5deg) translateY(-10px);
          filter: drop-shadow(0 20px 20px rgba(0,0,0,0.2));
        }

        .balloon-item {
          position: absolute;
          top: 15%;
          right: 28%;
          width: clamp(60px, 7vw, 90px);
          z-index: 21;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .balloon-item:hover {
          transform: scale(1.1) translateY(-10px);
          filter: drop-shadow(0 20px 20px rgba(0,0,0,0.2));
        }

        .party-hat-item {
          position: absolute;
          bottom: 45%;
          left: 25%;
          width: clamp(70px, 8vw, 100px);
          z-index: 21;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .party-hat-item:hover {
          transform: scale(1.1) translateY(-10px) rotate(-10deg);
          filter: drop-shadow(0 20px 20px rgba(0,0,0,0.2));
        }

        .sticky-note-item {
          position: absolute;
          right: 5%;
          top: 38%;
          width: 170px;
          background: #c8aee8;
          border-radius: 2px;
          padding: 18px 16px 20px;
          transform: rotate(1deg);
          z-index: 20;
          box-shadow: 2px 3px 16px rgba(0,0,0,.1);
          transition: all 0.3s ease;
        }
        .sticky-note-text {
          font-family: 'Caveat', cursive;
          font-size: 22px;
          font-weight: 600;
          color: #3a2060;
          line-height: 1.35;
          margin: 0;
        }

        /* Responsive Speech Bubble */
        .custom-speech-bubble-container {
          position: absolute;
          left: var(--bubble-x);
          top: calc(var(--bubble-y) - 80px);
          transform: translateX(-50%);
          z-index: 1000;
          cursor: pointer;
        }
        .custom-speech-bubble-overlay {
          display: none;
        }
        .custom-speech-bubble {
          position: relative;
          background: #fff;
          border: 3px solid #1e1610;
          border-radius: 16px;
          padding: 12px 18px;
          width: 260px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.18);
          font-family: 'Caveat', cursive;
          font-size: 20px;
          font-weight: bold;
          color: #1e1610;
          animation: pop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        .custom-speech-bubble-tail-outer {
          position: absolute;
          bottom: -13px;
          left: 50%;
          transform: translateX(-50%);
          width: 0; height: 0;
          border-left: 11px solid transparent;
          border-right: 11px solid transparent;
          border-top: 13px solid #1e1610;
        }
        .custom-speech-bubble-tail-inner {
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 0; height: 0;
          border-left: 8px solid transparent;
          border-right: 8px solid transparent;
          border-top: 10px solid #fff;
        }

        /* Mobile specific positioning to prevent overlapping the cake */
        @media (max-width: 768px) {
          .camera-item {
            top: 18%;
            left: 4%;
            width: 75px;
          }
          .camera-item:hover {
            transform: scale(1.05) translateY(-5px);
          }

          .flowers-pot-item {
            bottom: 24%;
            left: 4%;
            width: 65px;
          }
          .flowers-pot-item:hover {
            transform: scale(1.05) translateY(-5px);
          }

          .polaroid-item {
            top: 78%;
            left: 3%;
            width: 85px;
          }
          .polaroid-item:hover {
            transform: scale(1.05) rotate(-3deg) translateY(-5px);
          }

          .mug-item {
            bottom: 22%;
            right: 4%;
            width: 60px;
          }
          .mug-item:hover {
            transform: scale(1.05) rotate(3deg) translateY(-5px);
          }

          .balloon-item {
            top: 14%;
            right: 4%;
            width: 55px;
          }
          .balloon-item:hover {
            transform: scale(1.05) translateY(-5px);
          }

          .party-hat-item {
            bottom: 50%;
            left: 4%;
            width: 60px;
          }
          .party-hat-item:hover {
            transform: scale(1.05) translateY(-5px) rotate(-5deg);
          }

          .sticky-note-item {
            right: 4%;
            top: 34%;
            width: 120px;
            padding: 12px 10px 14px;
          }
          .sticky-note-text {
            font-size: 16px;
            line-height: 1.25;
          }
        }

        /* Narrow viewports: prevent collisions between floating items and central 3D cake */
        @media (max-width: 500px) {
          .camera-item {
            top: 25% !important;
            left: 2% !important;
            width: 48px !important;
          }
          .party-hat-item {
            top: 38% !important;
            left: 2% !important;
            width: 48px !important;
            bottom: auto !important;
          }
          .flowers-pot-item {
            top: 52% !important;
            left: 2% !important;
            width: 45px !important;
            bottom: auto !important;
          }
          .polaroid-item {
            top: 66% !important;
            left: 2% !important;
            width: 55px !important;
            bottom: auto !important;
          }
          .balloon-item {
            top: 24% !important;
            right: 2% !important;
            width: 45px !important;
          }
          .sticky-note-item {
            top: 36% !important;
            right: 2% !important;
            width: 80px !important;
            padding: 6px !important;
          }
          .sticky-note-text {
            font-size: 11px !important;
            line-height: 1.2 !important;
          }
          .mug-item {
            top: 56% !important;
            right: 2% !important;
            width: 42px !important;
            bottom: auto !important;
          }
        }

          /* Mobile Speech Bubble modal centering */
          .custom-speech-bubble-container {
            position: fixed;
            inset: 0;
            left: 0;
            top: 0;
            width: 100vw;
            height: 100vh;
            transform: none;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 999999;
          }
          .custom-speech-bubble-overlay {
            display: block;
            position: absolute;
            inset: 0;
            background: rgba(10, 5, 20, 0.6);
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
            animation: fadeInOverlay 0.25s ease forwards;
          }
          .custom-speech-bubble {
            width: 290px;
            padding: 24px 28px;
            border-radius: 24px;
            font-size: 23px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
            text-align: center;
            animation: popCenter 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
            background: linear-gradient(135deg, #ffffff 0%, #fffbf5 100%);
            border: 3px solid #1e1610;
          }
          .custom-speech-bubble-tail-outer,
          .custom-speech-bubble-tail-inner {
            display: none;
          }
        }

        @keyframes fadeInOverlay {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes popCenter {
          0% { transform: scale(0.85); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>

      {/* 3D Spinning Cake centered behind text */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 19,
        pointerEvents: 'none',
      }}>
        <Cake3D />
      </div>

      {/* Header Container for Center Text */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 680,
        zIndex: 25,
        textAlign: 'center',
      }}>
        <h1 style={{
          fontFamily: 'Caveat, cursive', fontSize: 'clamp(60px,8vw,90px)', fontWeight: 800,
          color: '#2a1a22', lineHeight: 1.1, margin: 0,
          textShadow: '0 4px 20px rgba(255,255,255,0.9), 0 0 40px rgba(255,255,255,1)'
        }}>
          Happy Birthday Madam Vritika!
        </h1>
      </div>

      {/* Action Button Container at the Bottom */}
      <div style={{
        position: 'absolute',
        bottom: '12%',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 25,
        textAlign: 'center',
      }}>
        <button 
          className="btn-primary" 
          onClick={() => {
            setIsStarting(true)
            onNext()
          }} 
          disabled={isStarting}
          style={{ 
            fontSize: 18, 
            padding: '16px 48px',
            opacity: isStarting ? 0.8 : 1,
            cursor: isStarting ? 'not-allowed' : 'pointer',
            boxShadow: '0 10px 30px rgba(255, 123, 154, 0.4)'
          }}
        >
          {isStarting ? "Let's Begin... 💖" : "Let's Begin ✨"}
        </button>
      </div>

      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: 0,
        width: '100%',
        textAlign: 'center',
        zIndex: 25,
        pointerEvents: 'none',
      }}>
        <p style={{
          fontFamily: 'DM Sans, sans-serif', fontSize: 19, fontWeight: 600,
          color: '#4a3a28', lineHeight: 1.6, margin: 0,
          textShadow: '0 2px 10px rgba(255,255,255,0.9), 0 0 15px rgba(255,255,255,1)'
        }}>
          A little corner of the internet made especially for you.
        </p>
      </div>

      {/* ── DESK OBJECTS ── all pinned to bottom */}

  {/* Camera */}
  <svg
    className="floating-item camera-item"
    onClick={(e) => triggerBubble("wo camera camera kya jisme ham dono ki pics na capture ho.. hahaha! 📸", e)}
    viewBox="0 0 130 115"
  >
    <defs>
      <linearGradient id="camgrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff" stopOpacity=".18" />
        <stop offset="100%" stopColor="#000" stopOpacity=".08" />
      </linearGradient>
    </defs>
    <rect x="4" y="22" width="122" height="88" rx="14" fill="#f4879a" />
    <rect x="4" y="22" width="122" height="88" rx="14" fill="url(#camgrad)" />
    <rect x="30" y="10" width="60" height="18" rx="6" fill="#e8708a" />
    <rect x="38" y="13" width="22" height="12" rx="4" fill="#d06078" />
    <rect x="70" y="13" width="16" height="10" rx="3" fill="#f8e0b0" />
    <circle cx="65" cy="70" r="30" fill="#d06078" />
    <circle cx="65" cy="70" r="25" fill="#1a1010" />
    <circle cx="65" cy="70" r="20" fill="#0d0808" />
    <circle cx="65" cy="70" r="14" fill="#1a1818" />
    <circle cx="65" cy="70" r="8" fill="#2a2626" />
    <ellipse cx="58" cy="63" rx="4" ry="3" fill="rgba(255,255,255,.25)" />
    <rect x="8" y="62" width="8" height="24" rx="4" fill="#e8708a" />
    <rect x="114" y="62" width="8" height="24" rx="4" fill="#e8708a" />
    <rect x="25" y="100" width="80" height="6" rx="3" fill="#d06078" />
    <rect x="14" y="90" width="102" height="14" rx="3" fill="#fce4ea" opacity=".6" />
    <text x="65" y="101" textAnchor="middle" fontSize="8" fontFamily="sans-serif" fill="#c06078" fontWeight="600">instax mini</text>
  </svg>

  {/* Flowers Pot */}
  <svg
    className="floating-item flowers-pot-item"
    onClick={(e) => triggerBubble("sooocha ki tumko flowers pasand honge too ye lo virtual phoolll... mhm! 🌸", e)}
    viewBox="0 0 80 110"
  >
    {/* Pot */}
    <polygon points="18,74 62,74 54,105 26,105" fill="#d4b080" stroke="#b08858" strokeWidth="1" />
    <rect x="14" y="68" width="52" height="7" rx="3" fill="#b08858" />
    <ellipse cx="40" cy="74" rx="22" ry="4" fill="#8a5c38" />
    
    {/* Stems */}
    <path d="M 40 70 Q 30 50 25 35" fill="none" stroke="#4a8040" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M 40 70 Q 40 45 42 30" fill="none" stroke="#4a8040" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M 40 70 Q 50 50 58 38" fill="none" stroke="#4a8040" strokeWidth="2.5" strokeLinecap="round" />

    {/* Leaves */}
    <path d="M 32 55 Q 22 52 24 45 Q 31 48 32 55" fill="#5aaa50" />
    <path d="M 45 52 Q 55 50 53 42 Q 47 45 45 52" fill="#4a9440" />

    {/* Flower 1 (Left - Pink) */}
    <circle cx="25" cy="35" r="7" fill="#ff8da1" />
    <circle cx="19" cy="31" r="5" fill="#ffb3c1" />
    <circle cx="31" cy="39" r="5" fill="#ffb3c1" />
    <circle cx="19" cy="39" r="5" fill="#ffb3c1" />
    <circle cx="31" cy="31" r="5" fill="#ffb3c1" />
    <circle cx="25" cy="35" r="3.5" fill="#ffd966" />

    {/* Flower 2 (Center - Yellow/Orange) */}
    <circle cx="42" cy="30" r="8" fill="#ffd966" />
    <circle cx="35" cy="25" r="5.5" fill="#ffe599" />
    <circle cx="49" cy="35" r="5.5" fill="#ffe599" />
    <circle cx="35" cy="35" r="5.5" fill="#ffe599" />
    <circle cx="49" cy="25" r="5.5" fill="#ffe599" />
    <circle cx="42" cy="30" r="4" fill="#e06666" />

    {/* Flower 3 (Right - Purple) */}
    <circle cx="58" cy="38" r="6" fill="#c8aee8" />
    <circle cx="53" cy="34" r="4.5" fill="#d9c5f2" />
    <circle cx="63" cy="42" r="4.5" fill="#d9c5f2" />
    <circle cx="53" cy="42" r="4.5" fill="#d9c5f2" />
    <circle cx="63" cy="34" r="4.5" fill="#d9c5f2" />
    <circle cx="58" cy="38" r="3" fill="#ffeb3b" />
  </svg>

  {/* Polaroid photos */}
  <svg
    className="floating-item polaroid-item"
    onClick={(e) => triggerBubble("hard luck yaa! wish we cud have clicked pics n.. 🥺📸", e)}
    viewBox="0 0 150 90"
  >
    <defs>
      <filter id="pshadow" x="-10%" y="-10%" width="130%" height="130%">
        <feDropShadow dx="1" dy="2" stdDeviation="3" floodOpacity=".15" />
      </filter>
      <clipPath id="pic1">
        <rect x="14" y="16" width="58" height="46" rx="1" />
      </clipPath>
      <clipPath id="pic2">
        <rect x="78" y="20" width="58" height="46" rx="1" />
      </clipPath>
    </defs>
    <g transform="rotate(-6,50,70)">
      <rect x="8" y="10" width="70" height="72" rx="2" fill="white" filter="url(#pshadow)" />
      <rect x="14" y="16" width="58" height="46" rx="1" fill="#eee" />
      <image href="/tanisha_animated_1.png" x="14" y="16" width="58" height="46" preserveAspectRatio="xMidYMid slice" clipPath="url(#pic1)" />
    </g>
    <g transform="rotate(4,105,70)">
      <rect x="72" y="14" width="70" height="72" rx="2" fill="white" filter="url(#pshadow)" />
      <rect x="78" y="20" width="58" height="46" rx="1" fill="#eee" />
      <image href="/tanisha_animated_2.png" x="78" y="20" width="58" height="46" preserveAspectRatio="xMidYMid slice" clipPath="url(#pic2)" />
    </g>
  </svg>

  {/* Mug */}
  <svg
    className="floating-item mug-item"
    onClick={(e) => triggerBubble("we shd try ek baar.. saath me coffee pine ka.. kya kehti ho?? ☕", e)}
    viewBox="0 0 115 105"
  >
    <path d="M28,18 Q24,10 28,4" fill="none" stroke="#c8a888" strokeWidth="2.5" strokeLinecap="round"
      style={{ animation: 'steam 2s 0s ease-in-out infinite', transformOrigin: '28px 11px' }} />
    <path d="M44,14 Q40,6 44,0" fill="none" stroke="#c8a888" strokeWidth="2.5" strokeLinecap="round"
      style={{ animation: 'steam 2s .5s ease-in-out infinite', transformOrigin: '44px 7px' }} />
    <path d="M60,18 Q56,10 60,4" fill="none" stroke="#c8a888" strokeWidth="2.5" strokeLinecap="round"
      style={{ animation: 'steam 2s 1s ease-in-out infinite', transformOrigin: '60px 11px' }} />
    <path d="M10,28 Q8,90 14,95 L76,95 Q82,90 80,28 Z" fill="#f0d8c0" />
    <path d="M10,28 L80,28 Q82,24 78,22 L12,22 Q8,24 10,28Z" fill="#e8ccb0" />
    <ellipse cx="45" cy="24" rx="35" ry="6" fill="#e8ccb0" />
    <ellipse cx="45" cy="26" rx="32" ry="5" fill="#c8a070" opacity=".5" />
    <path d="M80,42 Q104,42 104,62 Q104,82 80,82" fill="none" stroke="#e0c8a8" strokeWidth="9" strokeLinecap="round" />
    <path d="M80,42 Q100,42 100,62 Q100,80 80,80" fill="none" stroke="#f0d8c0" strokeWidth="4" strokeLinecap="round" />
    <path d="M45,60 C45,56 40,52 36,56 C32,60 36,68 45,74 C54,68 58,60 54,56 C50,52 45,56 45,60Z" fill="#f4879a" opacity=".85" />
    <path d="M10,28 Q8,90 14,95 L28,95 L28,28 Z" fill="rgba(255,255,255,.12)" />
  </svg>

  {/* Balloon (NEW) */}
  <svg
    className="floating-item balloon-item"
    onClick={(e) => triggerBubble("Up, up and away! Happy Birthday! 🎈", e)}
    viewBox="0 0 80 140"
  >
    <path d="M 40 10 C 20 10 10 30 10 50 C 10 75 35 90 40 95 C 45 90 70 75 70 50 C 70 30 60 10 40 10 Z" fill="#ff99c8" />
    <polygon points="35,95 45,95 40,105" fill="#e56b9f" />
    <path d="M 40 105 Q 30 120 45 135" fill="none" stroke="#e56b9f" strokeWidth="2" strokeLinecap="round" />
    <ellipse cx="25" cy="35" rx="5" ry="10" fill="white" opacity="0.4" transform="rotate(-30 25 35)" />
  </svg>

  {/* Party Hat (NEW) */}
  <svg
    className="floating-item party-hat-item"
    onClick={(e) => triggerBubble("Party time! Put this on! 🥳🎉", e)}
    viewBox="0 0 100 120"
  >
    <polygon points="20,100 80,100 50,30" fill="#fcf6ba" />
    <circle cx="50" cy="30" r="12" fill="#ffafcc" />
    <path d="M 25 85 Q 50 95 75 85" fill="none" stroke="#e56b9f" strokeWidth="8" strokeLinecap="round" />
    <path d="M 35 60 Q 50 70 65 60" fill="none" stroke="#e56b9f" strokeWidth="8" strokeLinecap="round" />
    <circle cx="20" cy="100" r="5" fill="#a2d2ff" />
    <circle cx="40" cy="100" r="5" fill="#a2d2ff" />
    <circle cx="60" cy="100" r="5" fill="#a2d2ff" />
    <circle cx="80" cy="100" r="5" fill="#a2d2ff" />
  </svg>

  {/* Dim Overlay */}
  <div style={{
    position: 'absolute', inset: 0,
    background: 'rgba(26, 16, 37, 0.4)',
    backdropFilter: lightsOn ? 'none' : 'blur(8px) brightness(0.6)',
    WebkitBackdropFilter: lightsOn ? 'none' : 'blur(8px) brightness(0.6)',
    opacity: lightsOn ? 0 : 1, transition: 'all 1.5s ease',
    zIndex: 25, pointerEvents: lightsOn ? 'none' : 'auto'
  }} />

  {/* Helpful Messages */}
  {showTurnOnMessage && !lightsOn && !showBillMessage && !isHoveringLights && (
    <div style={{
      position: 'absolute', top: 130, left: 0, width: '100%',
      display: 'flex', justifyContent: 'center', zIndex: 40, pointerEvents: 'none'
    }}>
      <div style={{
        background: 'rgba(20, 10, 30, 0.85)', backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        padding: '14px 28px', borderRadius: 30,
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        border: '1px solid rgba(255,255,255,0.1)',
        fontFamily: 'DM Sans, sans-serif', fontSize: 16, fontWeight: 500, color: '#fce4ea',
        animation: 'pop 0.5s ease forwards',
        display: 'flex', alignItems: 'center', gap: '10px',
        whiteSpace: 'nowrap', maxWidth: '90vw'
      }}>
        <span style={{ fontSize: 20 }}>🙄</span>
        Vritika, you need to turn on the light ..
      </div>
    </div>
  )}

  {showBillMessage && !isHoveringLights && (
    <div style={{
      position: 'absolute', top: 130, left: 0, width: '100%',
      display: 'flex', justifyContent: 'center', zIndex: 40, pointerEvents: 'none'
    }}>
      <div style={{
        background: 'rgba(255, 60, 100, 0.9)', backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        padding: '14px 28px', borderRadius: 30,
        boxShadow: '0 8px 32px rgba(255,60,100,0.4)',
        border: '1px solid rgba(255,255,255,0.2)',
        fontFamily: 'DM Sans, sans-serif', fontSize: 16, fontWeight: 600, color: '#fff',
        animation: 'pop 0.5s ease forwards',
        display: 'flex', alignItems: 'center', gap: '10px',
        whiteSpace: 'nowrap', maxWidth: '90vw'
      }}>
        <span style={{ fontSize: 20 }}>💸</span>
        madam ji!... bijli ka bill aap bharoge ??
      </div>
    </div>
  )}

  {/* Interactive Custom Speech Bubble — centered on mobile, at click point on desktop */}
  {bubble && (
    <div 
      className="custom-speech-bubble-container"
      onClick={() => setBubble(null)}
      style={{
        '--bubble-x': `${bubble.x}px`,
        '--bubble-y': `${bubble.y}px`
      } as React.CSSProperties}
    >
      <div className="custom-speech-bubble-overlay" />
      <div className="custom-speech-bubble">
        {bubble.text}
        <div className="custom-speech-bubble-tail-outer" />
        <div className="custom-speech-bubble-tail-inner" />
      </div>
    </div>
  )}
    </div >
  )
}
