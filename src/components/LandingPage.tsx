'use client'

import { useState, useEffect } from 'react'

interface Props { onNext: () => void }

export default function LandingPage({ onNext }: Props) {
  const [lightsOn, setLightsOn] = useState(false)
  const [isHoveringLights, setIsHoveringLights] = useState(false)
  const [showTurnOnMessage, setShowTurnOnMessage] = useState(false)
  const [showBillMessage, setShowBillMessage] = useState(false)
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

      {/* Desk floor surface */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '36%',
        background: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 10px, rgba(0,0,0,0.035) 10px, rgba(0,0,0,0.035) 20px), linear-gradient(to bottom, #d2a679 0%, #b08258 75%, #8c603a 100%)',
        boxShadow: 'inset 0 15px 30px rgba(0,0,0,0.12)',
        borderTop: '5px solid #e8c4a0',
        zIndex: 18,
      }}>
        {/* Soft shadow cast on the table top by the background wall */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '40px',
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.08), transparent)',
          pointerEvents: 'none'
        }} />
        
        {/* Shiny table finish reflection */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 60%, rgba(0,0,0,0.06) 100%)',
          pointerEvents: 'none'
        }} />
      </div>

      {/* String Lights — full width SVG */}
      <svg
        onMouseEnter={() => { setLightsOn(true); setIsHoveringLights(true); }}
        onMouseLeave={() => setIsHoveringLights(false)}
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
        @keyframes sparkle {
          0%,100% { opacity:0; transform:scale(0) rotate(0deg); }
          50%      { opacity:1; transform:scale(1) rotate(180deg); }
        }
      `}</style>

      {/* 3D Spinning Cake centered behind text */}
      <div style={{
        position: 'absolute',
        top: '3%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 280,
        height: 280,
        zIndex: 5,
        perspective: '900px',
        pointerEvents: 'none',
        animation: 'cakeFloat 5s ease-in-out infinite',
      }}>
        {/* Ground shadow */}
        <div style={{
          position: 'absolute',
          bottom: -14,
          left: '50%',
          width: '65%',
          height: 28,
          background: 'radial-gradient(ellipse, rgba(120,60,20,0.32) 0%, transparent 75%)',
          animation: 'cakeShadowPulse 5s ease-in-out infinite',
          borderRadius: '50%',
        }} />

        {/* Spinning cake wrapper */}
        <div style={{
          width: '100%',
          height: '100%',
          animation: 'cakeSpin 8s linear infinite',
          transformStyle: 'preserve-3d',
        }}>
          <svg viewBox="0 0 180 210" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
            <defs>
              {/* Cake body gradients */}
              <linearGradient id="tierBot" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"  stopColor="#ff5577" />
                <stop offset="35%" stopColor="#ff8da1" />
                <stop offset="65%" stopColor="#ff8da1" />
                <stop offset="100%" stopColor="#c04060" />
              </linearGradient>
              <linearGradient id="tierMid" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"  stopColor="#e0405e" />
                <stop offset="35%" stopColor="#ff6a86" />
                <stop offset="65%" stopColor="#ff6a86" />
                <stop offset="100%" stopColor="#b03050" />
              </linearGradient>
              <linearGradient id="tierTop" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"  stopColor="#d03050" />
                <stop offset="35%" stopColor="#ff5e7e" />
                <stop offset="65%" stopColor="#ff5e7e" />
                <stop offset="100%" stopColor="#a02040" />
              </linearGradient>

              {/* Frosting/top ellipse */}
              <radialGradient id="frostBot" cx="50%" cy="40%" r="55%">
                <stop offset="0%"  stopColor="#ffd0da" />
                <stop offset="100%" stopColor="#ffa8bc" />
              </radialGradient>
              <radialGradient id="frostMid" cx="50%" cy="40%" r="55%">
                <stop offset="0%"  stopColor="#ffbece" />
                <stop offset="100%" stopColor="#ff8da1" />
              </radialGradient>
              <radialGradient id="frostTop" cx="50%" cy="40%" r="55%">
                <stop offset="0%"  stopColor="#ffadc0" />
                <stop offset="100%" stopColor="#ff7090" />
              </radialGradient>

              {/* Plate */}
              <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"  stopColor="#fff8f0" />
                <stop offset="100%" stopColor="#f0d8c0" />
              </linearGradient>
              <linearGradient id="plateRim" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"  stopColor="#e8ccb0" />
                <stop offset="100%" stopColor="#c8a888" />
              </linearGradient>

              {/* Candle */}
              <linearGradient id="candleGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"  stopColor="#ffcce0" />
                <stop offset="40%" stopColor="#fff" />
                <stop offset="100%" stopColor="#ffaac8" />
              </linearGradient>

              {/* Flame glow */}
              <radialGradient id="flameGlow" cx="50%" cy="80%" r="60%">
                <stop offset="0%"  stopColor="rgba(255,200,50,0.8)" />
                <stop offset="100%" stopColor="rgba(255,100,0,0)" />
              </radialGradient>

              {/* Highlight */}
              <linearGradient id="shine" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"  stopColor="rgba(255,255,255,0.5)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
            </defs>

            {/* ── PLATE ── */}
            <ellipse cx="90" cy="188" rx="68" ry="13" fill="url(#plateRim)" />
            <ellipse cx="90" cy="185" rx="64" ry="11" fill="url(#plate)" />
            <ellipse cx="90" cy="183" rx="56" ry="8"  fill="rgba(255,255,255,0.6)" />

            {/* ── BOTTOM TIER ── */}
            {/* Side */}
            <path d="M 28 148 L 28 178 Q 90 190 152 178 L 152 148 Z" fill="url(#tierBot)" />
            {/* Wavy icing drip */}
            <path d="M 28 152 Q 38 160 48 152 Q 58 162 68 152 Q 78 160 90 152 Q 102 160 112 152 Q 122 162 132 152 Q 142 160 152 152" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="3.5" strokeLinecap="round" />
            {/* Top face */}
            <ellipse cx="90" cy="148" rx="62" ry="16" fill="url(#frostBot)" />
            {/* Highlight arc */}
            <ellipse cx="90" cy="144" rx="45" ry="8"  fill="url(#shine)" />
            {/* Edge rim */}
            <ellipse cx="90" cy="148" rx="62" ry="16" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />

            {/* ── MID TIER ── */}
            <path d="M 46 104 L 46 140 Q 90 152 134 140 L 134 104 Z" fill="url(#tierMid)" />
            <path d="M 46 108 Q 56 116 66 108 Q 76 118 88 108 Q 100 118 112 108 Q 122 116 134 108" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="3" strokeLinecap="round" />
            {/* Pink sprinkles */}
            {[
              [60,122,15],[80,130,45],[104,126,20],[120,118,-10],
              [72,115,35],[96,135,-25],[115,130,10]
            ].map(([sx,sy,rot], i) => (
              <rect key={i} x={sx} y={sy} width="8" height="3" rx="1.5"
                fill={['#fff','#ffd0e8','#ffeb99','#c8aee8','#a0d8ef'][i%5]}
                transform={`rotate(${rot},${sx+4},${sy+1.5})`} opacity="0.9" />
            ))}
            <ellipse cx="90" cy="104" rx="44" ry="12" fill="url(#frostMid)" />
            <ellipse cx="90" cy="100" rx="32" ry="7"  fill="url(#shine)" />
            <ellipse cx="90" cy="104" rx="44" ry="12" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />

            {/* ── TOP TIER ── */}
            <path d="M 60 68 L 60 96 Q 90 108 120 96 L 120 68 Z" fill="url(#tierTop)" />
            <path d="M 60 72 Q 69 80 78 72 Q 87 82 96 72 Q 105 80 120 72" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="2.5" strokeLinecap="round" />
            {[
              [68,82,30],[85,90,55],[102,84,-15],[76,76,-30]
            ].map(([sx,sy], i) => (
              <circle key={i} cx={sx} cy={sy} r="3"
                fill={['#ffd966','#ff8da1','#c8aee8','#fff'][i%4]} opacity="0.85" />
            ))}
            <ellipse cx="90" cy="68" rx="30" ry="9" fill="url(#frostTop)" />
            <ellipse cx="90" cy="64" rx="20" ry="5" fill="url(#shine)" />

            {/* ── CANDLE ── */}
            <rect x="83" y="30" width="14" height="36" rx="3" fill="url(#candleGrad)" stroke="rgba(255,160,200,0.5)" strokeWidth="0.8" />
            {/* Candle wax texture */}
            <line x1="85" y1="40" x2="85" y2="60" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" />

            {/* ── FLAME ── */}
            <g style={{ animation: 'flameFlicker 0.4s ease-in-out infinite', transformOrigin: '90px 28px' }}>
              {/* Outer glow */}
              <ellipse cx="90" cy="22" rx="14" ry="18" fill="url(#flameGlow)" />
              {/* Outer flame */}
              <path d="M 90 4 Q 100 14 97 24 Q 94 30 90 28 Q 86 30 83 24 Q 80 14 90 4 Z" fill="#ff9800" opacity="0.9" />
              {/* Inner flame */}
              <path d="M 90 10 Q 96 18 94 24 Q 92 28 90 27 Q 88 28 86 24 Q 84 18 90 10 Z" fill="#ffeb3b" opacity="0.95" />
              {/* Core white */}
              <ellipse cx="90" cy="24" rx="3" ry="4" fill="rgba(255,255,255,0.9)" />
            </g>

            {/* ── SPARKLES ── */}
            {[
              [40,  60,  '1.0s'], [140, 72,  '1.7s'],
              [30, 130,  '2.3s'], [152, 112, '0.5s'],
              [76,  30,  '1.2s'], [108, 26,  '0.9s']
            ].map(([sx, sy, delay], i) => (
              <g key={i} style={{ animation: `sparkle 2.4s ${delay} ease-in-out infinite` }}>
                <path d={`M ${sx} ${Number(sy)-8} L ${Number(sx)+2} ${sy} L ${Number(sx)+8} ${sy} L ${Number(sx)+2} ${Number(sy)+3} L ${Number(sx)+4} ${Number(sy)+10} L ${sx} ${Number(sy)+5} L ${Number(sx)-4} ${Number(sy)+10} L ${Number(sx)-2} ${Number(sy)+3} L ${Number(sx)-8} ${sy} L ${Number(sx)-2} ${sy} Z`}
                  fill={['#f9d96e','#ff8da1','#c8aee8','#ffd0e8','#ffeb3b','#80c8ff'][i]}
                  opacity="0.85"
                  style={{ transformOrigin: `${sx}px ${sy}px` }}
                />
              </g>
            ))}

          </svg>
        </div>
      </div>

      {/* Header Container for Center Text */}
      <div style={{
        position: 'absolute',
        top: '12%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 680,
        zIndex: 10,
        textAlign: 'center',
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

  {/* Flowers Pot */}
  <svg
    onClick={() => triggerBubble("sooocha ki tumko flowers pasand honge too y elo virtual phoolll... mhm! 🌸", { left: "20%", bottom: "calc(4% + 120px)" })}
    style={{
      position: 'absolute', bottom: '4%', left: 'clamp(160px,16%,240px)', width: 'clamp(85px,9vw,120px)', zIndex: 20,
      cursor: 'pointer', transition: 'all 0.2s ease-in-out'
    }}
    onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05) translateY(-5px)'; e.currentTarget.style.filter = 'drop-shadow(0 8px 16px rgba(0,0,0,0.15))'; }}
    onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1) translateY(0)'; e.currentTarget.style.filter = 'none'; }}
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

  {/* Candle */}
  <svg
    style={{
      position: 'absolute', bottom: 'calc(36% - 2px)', left: 'clamp(260px,26%,360px)', zIndex: 20,
      width: 48, height: 110, transition: 'all 0.2s ease-in-out',
      filter: 'drop-shadow(0 0 14px rgba(249, 192, 48, 0.65))'
    }}
    viewBox="0 0 22 55"
  >
    <g style={{ animation: 'flicker 1.4s ease-in-out infinite alternate', transformOrigin: '11px 12px' }}>
      <path d="M11,2 Q16,8 14,14 Q12,18 11,16 Q10,18 8,14 Q6,8 11,2Z" fill="#f9c030" />
      <path d="M11,5 Q14,10 12.5,14 Q11.5,16 11,15 Q10.5,16 9.5,14 Q8,10 11,5Z" fill="#fff0a0" opacity=".7" />
    </g>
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
