'use client'

import { useState, useEffect } from 'react'

interface Props { onNext: () => void }

export default function LandingPage({ onNext }: Props) {
  const [lightsOn, setLightsOn] = useState(false)
  const [isHoveringLights, setIsHoveringLights] = useState(false)
  const [showTurnOnMessage, setShowTurnOnMessage] = useState(false)
  const [showBillMessage, setShowBillMessage] = useState(false)
  const [candleLit, setCandleLit] = useState(true)
  const [bubble, setBubble] = useState<{ text: string; left?: string; right?: string; bottom: string } | null>(null)

  const triggerBubble = (text: string, pos: { left?: string; right?: string; bottom: string }) => {
    setBubble({ text, ...pos })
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

    if (!lightsOn) {
      setTimeout(() => setShowBillMessage(false), 0)
      timer1 = setTimeout(() => {
        setShowTurnOnMessage(true)
      }, 3000)
    } else {
      setTimeout(() => setShowTurnOnMessage(false), 0)
    }

    if (isHoveringLights) {
      timer2 = setTimeout(() => {
        setShowBillMessage(true)
      }, 10000)
    } else {
      setTimeout(() => setShowBillMessage(false), 0)
    }

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [lightsOn, isHoveringLights])

  return (
    <div className="card" style={{ background: '#faf0e4' }}>
      {/* Wall */}
      <div style={{
        position: 'absolute', bottom: '36%', top: 0, left: 0, right: 0,
        background: 'linear-gradient(180deg,#faf0e4 0%,#f7ead8 100%)',
      }} />

      {/* Desk floor */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '36%',
        background: 'linear-gradient(to bottom,#e8c99a 0%,#d4b080 100%)',
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, background: '#c9a06a' }} />
      </div>

      {/* String Lights — full width SVG */}
      <svg
        onMouseEnter={() => { setLightsOn(true); setIsHoveringLights(true); }}
        onMouseLeave={() => setIsHoveringLights(false)}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: 110, pointerEvents: 'auto', cursor: 'pointer', zIndex: 30 }}
        viewBox="0 0 1920 110" preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M-10,10 Q200,70 480,20 Q760,70 960,12 Q1160,70 1440,18 Q1700,70 1930,10"
          fill="none" stroke="#8a6a3a" strokeWidth="2" />
        <g style={{ animation: lightsOn ? 'glow 3s ease-in-out infinite' : 'none' }}>
          {[
            { x: 160, drop: 46 }, { x: 420, drop: 30 }, { x: 680, drop: 52 },
            { x: 960, drop: 18 }, { x: 1240, drop: 46 }, { x: 1500, drop: 28 }, { x: 1760, drop: 44 }
          ].map((b, i) => (
            <g key={i}>
              <line x1={b.x} y1={b.drop} x2={b.x} y2={b.drop + 14} stroke="#8a6a3a" strokeWidth="2" />
              <rect x={b.x - 5} y={b.drop + 14} width="10" height="6" rx="1" fill="#7a5a2a" />
              <ellipse cx={b.x} cy={b.drop + 26} rx="12" ry="14" fill={lightsOn ? "#f9d96e" : "#a89a7a"} stroke="#c89030" strokeWidth="1" />
              <ellipse cx={b.x} cy={b.drop + 26} rx="7" ry="8" fill={lightsOn ? "#fce97e" : "#d8c8a0"} opacity={lightsOn ? ".7" : ".3"} />
              {lightsOn && <circle cx={b.x} cy={b.drop + 26} r="28" fill="#f9d96e" opacity=".12" />}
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
      <div style={{
        position: 'absolute', right: '5%', top: '38%', width: 170,
        background: '#c8aee8', borderRadius: 2, padding: '18px 16px 20px',
        transform: 'rotate(1deg)', zIndex: 20,
        boxShadow: '2px 3px 16px rgba(0,0,0,.1)',
      }}>
        <div style={{
          position: 'absolute', top: -8, left: '50%', transform: 'translateX(-50%)',
          width: 44, height: 14, background: 'rgba(200,174,232,.6)', borderRadius: 2,
        }} />
        <p style={{ fontFamily: 'Caveat, cursive', fontSize: 22, fontWeight: 600, color: '#3a2060', lineHeight: 1.35 }}>
          you matter<br />more than you<br />know :)
        </p>
        <span style={{ display: 'block', textAlign: 'right', fontSize: 20, marginTop: 6, color: '#a060d0', fontFamily: 'Caveat, cursive' }}>♡</span>
      </div>

      <style>{`
        @keyframes orbitCake {
          0% {
            transform: translate(-50%, -50%) rotate(0deg) translateX(250px) rotate(0deg) scale(0.65);
            opacity: 0.45;
            z-index: 2;
          }
          30% {
            transform: translate(-50%, -50%) rotate(100deg) translateX(250px) rotate(-100deg) scale(0.9);
            opacity: 0.85;
            z-index: 2;
          }
          50% {
            transform: translate(-50%, -50%) rotate(180deg) translateX(250px) rotate(-180deg) scale(1.2);
            opacity: 1;
            z-index: 12;
          }
          80% {
            transform: translate(-50%, -50%) rotate(260deg) translateX(250px) rotate(-260deg) scale(0.9);
            opacity: 0.85;
            z-index: 12;
          }
          100% {
            transform: translate(-50%, -50%) rotate(360deg) translateX(250px) rotate(-360deg) scale(0.65);
            opacity: 0.45;
            z-index: 2;
          }
        }
      `}</style>

      {/* Header Container for Orbiting Cake & Center Text */}
      <div style={{
        position: 'absolute',
        top: '12%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 620,
        height: 260,
        zIndex: 10,
      }}>
        {/* Revolving Pink Birthday Cake */}
        <div style={{
          position: 'absolute',
          top: '38%',
          left: '50%',
          width: 140,
          height: 140,
          animation: 'orbitCake 12s linear infinite',
          pointerEvents: 'none',
        }}>
          <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
            {/* Cake Base Shadow */}
            <ellipse cx="50" cy="85" rx="40" ry="10" fill="rgba(0,0,0,0.12)" />
            
            {/* Stand */}
            <path d="M 35 80 Q 50 85 65 80 L 60 90 Q 50 93 40 90 Z" fill="#fce4ea" stroke="#f4879a" strokeWidth="1" />
            <ellipse cx="50" cy="80" rx="30" ry="8" fill="#fff" stroke="#f4879a" strokeWidth="1" />

            {/* Bottom Cake Layer */}
            <path d="M 25 55 L 25 75 Q 50 83 75 75 L 75 55 Z" fill="#ff8da1" stroke="#e05b70" strokeWidth="1" />
            <ellipse cx="50" cy="55" rx="25" ry="8" fill="#ffb3c1" stroke="#e05b70" strokeWidth="1" />
            <path d="M 25 55 Q 30 63 35 55 Q 40 65 45 55 Q 50 61 55 55 Q 60 66 65 55 Q 70 61 75 55" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />

            {/* Top Cake Layer */}
            <path d="M 32 35 L 32 50 Q 50 56 68 50 L 68 35 Z" fill="#ff5e7e" stroke="#c03b50" strokeWidth="1" />
            <ellipse cx="50" cy="35" rx="18" ry="6" fill="#ff8da1" stroke="#c03b50" strokeWidth="1" />
            <path d="M 32 35 Q 37 41 42 35 Q 47 43 52 35 Q 57 40 62 35 Q 65 41 68 35" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.9" />

            {/* Candle */}
            <rect x="49" y="17" width="2" height="12" fill="#ffeb3b" rx="0.5" />
            <path d="M 50 8 Q 52 13 50 16 Q 48 13 50 8" fill="#ff9800" />
            <path d="M 50 10 Q 51 13 50 15 Q 49 13 50 10" fill="#ffeb3b" />
          </svg>
        </div>

        {/* Center text */}
        <div style={{
          position: 'relative',
          textAlign: 'center',
          zIndex: 10,
        }}>
          <h1 style={{ fontFamily: 'Caveat, cursive', fontSize: 'clamp(64px,8vw,96px)', fontWeight: 700, color: '#1e1610', lineHeight: 1.1, marginBottom: 16 }}>
            Happy Birthday Madam Tanisha!
          </h1>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 18, color: '#5a4a38', lineHeight: 1.6, marginBottom: 32 }}>
            A little corner of the internet<br />made especially for you.
          </p>
          <button className="btn-primary" onClick={onNext} style={{ fontSize: 17, padding: '16px 44px' }}>
            Enter Your Birthday Space ✨
          </button>
        </div>
      </div>

      {/* ── DESK OBJECTS ── all pinned to bottom */}

  {/* Camera */}
  <svg
    onClick={() => triggerBubble("wo camera camera kya jisme ham dono ki pics na capture ho.. hahaha! 📸", { left: "8%", bottom: "calc(4% + 125px)" })}
    style={{
      position: 'absolute', bottom: '4%', left: '3%', width: 'clamp(100px,11vw,160px)', zIndex: 20,
      cursor: 'pointer', transition: 'all 0.2s ease-in-out'
    }}
    onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05) translateY(-5px)'; e.currentTarget.style.filter = 'drop-shadow(0 8px 16px rgba(0,0,0,0.15))'; }}
    onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1) translateY(0)'; e.currentTarget.style.filter = 'none'; }}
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

  {/* Plant */}
  <svg
    onClick={() => triggerBubble("I grow happy thoughts because of you, Tanisha! 🌱", { left: "20%", bottom: "calc(4% + 120px)" })}
    style={{
      position: 'absolute', bottom: '4%', left: 'clamp(160px,16%,240px)', width: 'clamp(70px,7vw,100px)', zIndex: 20,
      cursor: 'pointer', transition: 'all 0.2s ease-in-out'
    }}
    onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05) translateY(-5px)'; e.currentTarget.style.filter = 'drop-shadow(0 8px 16px rgba(0,0,0,0.15))'; }}
    onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1) translateY(0)'; e.currentTarget.style.filter = 'none'; }}
    viewBox="0 0 80 110"
  >
    <polygon points="14,70 66,70 58,105 22,105" fill="#c8956a" />
    <rect x="10" y="64" width="60" height="10" rx="4" fill="#b07848" />
    <ellipse cx="40" cy="70" rx="26" ry="6" fill="#8a5c38" />
    <line x1="40" y1="64" x2="40" y2="40" stroke="#4a8040" strokeWidth="3" />
    <path d="M40,55 Q20,38 18,18 Q32,28 40,48" fill="#5aaa50" />
    <path d="M40,50 Q60,32 64,14 Q48,26 40,46" fill="#4a9440" />
    <path d="M40,42 Q16,30 12,8 Q28,20 40,38" fill="#60b858" />
    <path d="M40,38 Q62,24 68,4 Q52,18 40,34" fill="#52a848" />
  </svg>

  {/* Candle */}
  <svg
    onClick={() => {
      const isLit = !candleLit;
      setCandleLit(isLit);
      triggerBubble(isLit ? "Candle lit again! Make a wish! 🕯️✨" : "Blow it and make a secret wish... oops, you blew it! 🕯️✨", { left: "clamp(260px,26%,360px)", bottom: "calc(36% + 120px)" });
    }}
    style={{
      position: 'absolute', bottom: 'calc(36% - 2px)', left: 'clamp(260px,26%,360px)', zIndex: 20,
      width: 48, height: 110, cursor: 'pointer', transition: 'all 0.2s ease-in-out',
      filter: candleLit ? 'drop-shadow(0 0 14px rgba(249, 192, 48, 0.65))' : 'none'
    }}
    onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
    onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
    viewBox="0 0 22 55"
  >
    {candleLit && (
      <g style={{ animation: 'flicker 1.4s ease-in-out infinite alternate', transformOrigin: '11px 12px' }}>
        <path d="M11,2 Q16,8 14,14 Q12,18 11,16 Q10,18 8,14 Q6,8 11,2Z" fill="#f9c030" />
        <path d="M11,5 Q14,10 12.5,14 Q11.5,16 11,15 Q10.5,16 9.5,14 Q8,10 11,5Z" fill="#fff0a0" opacity=".7" />
      </g>
    )}
    <line x1="11" y1="16" x2="11" y2="22" stroke="#5a3010" strokeWidth="1.5" strokeLinecap="round" />
    <rect x="3" y="22" width="16" height="30" rx="3" fill="#ffb7d5" stroke="#f4879a" strokeWidth="1" />
    <rect x="3" y="22" width="16" height="6" rx="3" fill="#f4879a" />
    <path d="M8,26 Q6,32 7,38" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
  </svg>

  {/* Polaroid photos */}
  <svg
    onClick={() => triggerBubble("hard luck yaa! wish we cud have clicked pics n.. 🥺📸", { left: "36%", bottom: "calc(4% + 105px)" })}
    style={{
      position: 'absolute', bottom: '4%', left: 'clamp(280px,29%,420px)', zIndex: 19,
      width: 'clamp(120px,14vw,200px)', cursor: 'pointer', transition: 'all 0.2s ease-in-out'
    }}
    onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05) rotate(-2deg)'; e.currentTarget.style.filter = 'drop-shadow(0 8px 16px rgba(0,0,0,0.15))'; }}
    onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1) rotate(0deg)'; e.currentTarget.style.filter = 'none'; }}
    viewBox="0 0 150 90"
  >
    <defs>
      <filter id="pshadow" x="-10%" y="-10%" width="130%" height="130%">
        <feDropShadow dx="1" dy="2" stdDeviation="3" floodOpacity=".15" />
      </filter>
    </defs>
    <g transform="rotate(-6,50,70)">
      <rect x="8" y="10" width="70" height="72" rx="2" fill="white" filter="url(#pshadow)" />
      <rect x="14" y="16" width="58" height="46" rx="1" fill="#c8b8a8" />
      <ellipse cx="35" cy="35" rx="8" ry="9" fill="#a09080" />
      <path d="M24,52 Q35,44 46,52" fill="#a09080" />
      <ellipse cx="55" cy="33" rx="8" ry="9" fill="#b0a090" />
      <path d="M44,50 Q55,42 66,50" fill="#b0a090" />
    </g>
    <g transform="rotate(4,105,70)">
      <rect x="72" y="14" width="70" height="72" rx="2" fill="white" filter="url(#pshadow)" />
      <rect x="78" y="20" width="58" height="46" rx="1" fill="#d0c0b0" />
      <ellipse cx="100" cy="36" rx="9" ry="10" fill="#b0a090" />
      <path d="M88,54 Q100,46 112,54" fill="#b0a090" />
    </g>
  </svg>

  {/* Notebook */}
  <svg
    onClick={() => triggerBubble("Write your own story, Tanisha Chauhan. It's a beautiful one 📖✍️", { right: "18%", bottom: "calc(4% + 105px)" })}
    style={{
      position: 'absolute', bottom: '4%', right: 'clamp(180px,18%,260px)', width: 'clamp(130px,14vw,200px)', zIndex: 20,
      cursor: 'pointer', transition: 'all 0.2s ease-in-out'
    }}
    onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05) translateY(-5px)'; e.currentTarget.style.filter = 'drop-shadow(0 8px 16px rgba(0,0,0,0.15))'; }}
    onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1) translateY(0)'; e.currentTarget.style.filter = 'none'; }}
    viewBox="0 0 160 95"
  >
    <rect x="0" y="5" width="148" height="88" rx="4" fill="#f0e4d0" />
    <rect x="0" y="5" width="16" height="88" rx="4" fill="#c8a870" />
    <rect x="148" y="8" width="6" height="82" rx="2" fill="#e8dcc8" />
    {[28, 40, 52, 64, 76].map(y => <line key={y} x1="24" y1={y} x2="140" y2={y} stroke="#d0c0a8" strokeWidth="1" />)}
    <g transform="rotate(15,155,80)">
      <rect x="148" y="20" width="7" height="65" rx="3" fill="#c8982a" />
      <polygon points="148,85 155,85 152,96" fill="#888" />
      <rect x="148" y="20" width="7" height="8" rx="3" fill="#e0b840" />
    </g>
  </svg>

  {/* Mug */}
  <svg
    onClick={() => triggerBubble("Warm tea, warm hugs. Happy Birthday! ☕", { right: "5%", bottom: "calc(4% + 115px)" })}
    style={{
      position: 'absolute', bottom: '4%', right: '3%', width: 'clamp(80px,9vw,120px)', zIndex: 20,
      cursor: 'pointer', transition: 'all 0.2s ease-in-out'
    }}
    onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05) rotate(5deg)'; e.currentTarget.style.filter = 'drop-shadow(0 8px 16px rgba(0,0,0,0.15))'; }}
    onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1) rotate(0deg)'; e.currentTarget.style.filter = 'none'; }}
    viewBox="0 0 90 105"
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
  {showTurnOnMessage && !lightsOn && (
    <div style={{
      position: 'absolute', top: 130, left: '50%', transform: 'translateX(-50%)',
      background: 'rgba(20, 10, 30, 0.85)', backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      padding: '14px 28px', borderRadius: 30,
      boxShadow: '0 8px 32px rgba(0,0,0,0.3)', zIndex: 40,
      border: '1px solid rgba(255,255,255,0.1)',
      fontFamily: 'DM Sans, sans-serif', fontSize: 16, fontWeight: 500, color: '#fce4ea',
      animation: 'pop 0.5s ease forwards', pointerEvents: 'none',
      display: 'flex', alignItems: 'center', gap: '10px'
    }}>
      <span style={{ fontSize: 20 }}>🙄</span>
      Tanisha, you need to turn on the light ..
    </div>
  )}

  {showBillMessage && isHoveringLights && (
    <div style={{
      position: 'absolute', top: 130, left: '50%', transform: 'translateX(-50%)',
      background: 'rgba(255, 60, 100, 0.9)', backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      padding: '14px 28px', borderRadius: 30,
      boxShadow: '0 8px 32px rgba(255,60,100,0.4)', zIndex: 40,
      border: '1px solid rgba(255,255,255,0.2)',
      fontFamily: 'DM Sans, sans-serif', fontSize: 16, fontWeight: 600, color: '#fff',
      animation: 'pop 0.5s ease forwards', pointerEvents: 'none',
      display: 'flex', alignItems: 'center', gap: '10px'
    }}>
      <span style={{ fontSize: 20 }}>💸</span>
      Tanisha, bijli ka bill kon bharega ??? Tanisha you need to turn off the light
    </div>
  )}

  {/* Interactive Custom Speech Bubble */}
  {bubble && (
    <div style={{
      position: 'absolute',
      ...(bubble.left ? { left: bubble.left, transform: 'translateX(-50%)' } : { right: bubble.right, transform: 'translateX(50%)' }),
      bottom: bubble.bottom,
      background: '#fff',
      border: '3px solid #1e1610',
      borderRadius: '16px',
      padding: '12px 18px',
      width: '260px',
      zIndex: 100,
      boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
      fontFamily: 'Caveat, cursive',
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#1e1610',
      animation: 'pop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
    }}>
      {bubble.text}
      {/* Arrow pointing down */}
      <div style={{
        position: 'absolute',
        bottom: '-12px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '0',
        height: '0',
        borderLeft: '10px solid transparent',
        borderRight: '10px solid transparent',
        borderTop: '12px solid #1e1610',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-8px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '0',
        height: '0',
        borderLeft: '8px solid transparent',
        borderRight: '8px solid transparent',
        borderTop: '10px solid #fff',
      }} />
    </div>
  )}
    </div >
  )
}
