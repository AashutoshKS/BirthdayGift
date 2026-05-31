'use client'
import { useState } from 'react'

interface Props { onNext: () => void; onPrev: () => void }

interface Star {
  left: number; top: number; size: number; opacity: number; duration: number;
}

// Deterministic star positions computed once at module load
const STARS: Star[] = Array.from({ length: 24 }, (_, i) => ({
  left: (i * 4.2 + 3) % 100,
  top: (i * 3.7 + 5) % 80,
  size: i % 3 === 0 ? 4 : 2,
  opacity: 0.3 + (i % 5) * 0.1,
  duration: 1.5 + (i % 4) * 0.5,
}))

export default function FinalSurprisePage({ onNext, onPrev }: Props) {
  const [revealed, setRevealed] = useState(false)

  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      {/* purple dreamy bg */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(160deg,#2a1060 0%,#5a2090 50%,#8040c0 100%)',
        borderRadius: 0,
      }} />

      {/* Stars */}
      {STARS.map((s, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${s.left}%`,
          top: `${s.top}%`,
          width: s.size,
          height: s.size,
          borderRadius: '50%',
          background: '#fff',
          opacity: s.opacity,
          animation: `glow ${s.duration}s ease-in-out infinite`,
        }} />
      ))}

      {/* Clouds bottom */}
      <svg style={{ position: 'absolute', bottom: 0, left: 0, right: 0, width: '100%' }} viewBox="0 0 900 120" preserveAspectRatio="none">
        <path d="M0,80 Q150,40 300,70 Q450,100 600,60 Q750,20 900,60 L900,120 L0,120 Z" fill="rgba(200,150,255,.3)" />
        <path d="M0,95 Q200,60 400,85 Q600,110 800,75 L900,80 L900,120 L0,120 Z" fill="rgba(255,200,240,.2)" />
      </svg>

      {/* String lights */}
      <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', pointerEvents: 'none' }} viewBox="0 0 900 70">
        <path d="M-10,8 Q110,45 230,14 Q350,45 450,8 Q560,45 680,12 Q800,45 910,8"
          fill="none" stroke="rgba(255,220,100,.5)" strokeWidth="1.5" />
        {[80, 210, 360, 490, 640, 790].map((x, i) => (
          <g key={i}>
            <circle cx={x} cy={i % 2 === 0 ? 42 : 32} r="6" fill="#f9d96e" opacity=".9" />
            <circle cx={x} cy={i % 2 === 0 ? 42 : 32} r="14" fill="#f9d96e" opacity=".15" />
          </g>
        ))}
      </svg>

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 520, padding: '60px 40px' }}>
        {!revealed ? (
          <div style={{ textAlign: 'center', animation: 'fadeInUp 0.6s ease forwards' }}>
            <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 52, color: '#fff', marginBottom: 12 }}>
              One Last Thing... ♡
            </h2>
            <p style={{ color: 'rgba(255,255,255,.8)', fontSize: 15, lineHeight: 1.7, marginBottom: 32, maxWidth: 400 }}>
              You&apos;ve made so many days better just by being you. Every single one.
            </p>
            <button
              className="btn-primary"
              onClick={() => setRevealed(true)}
              style={{ background: 'linear-gradient(135deg,#f4c0d8,#e880a8)', boxShadow: '0 4px 24px rgba(240,128,168,.4)' }}
            >
              Here&apos;s Your Surprise ✨
            </button>
          </div>
        ) : (
          <div style={{
            background: 'rgba(255,255,255,.12)', backdropFilter: 'blur(20px)',
            borderRadius: 24, padding: '40px 48px', textAlign: 'center',
            border: '1.5px solid rgba(255,255,255,.25)',
            animation: 'pop 0.5s ease forwards',
            maxWidth: 520,
          }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🎂</div>
            <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 52, color: '#fff', lineHeight: 1.1, marginBottom: 16 }}>
              Happy Birthday Tanisha!
            </h2>
            <p style={{ color: 'rgba(255,255,255,.9)', fontSize: 16, lineHeight: 1.8, marginBottom: 12 }}>
              Keep shining, keep smiling
            </p>
            <p style={{ color: 'rgba(255,255,255,.9)', fontSize: 16, lineHeight: 1.8, marginBottom: 28 }}>
              and keep being <strong>YOU</strong>.
            </p>
            <div style={{ fontSize: 28, marginBottom: 28 }}>♡</div>
            <button className="btn-primary" onClick={onNext}
              style={{ background: 'linear-gradient(135deg,#f4c0d8,#e880a8)', boxShadow: '0 4px 24px rgba(240,128,168,.4)' }}>
              It&apos;s Your Day! 🎉
            </button>
          </div>
        )}
      </div>

      <button onClick={onPrev} style={{
        position: 'absolute', bottom: 20, left: 40, fontSize: 13, padding: '8px 20px',
        background: 'rgba(255,255,255,.15)', border: '1.5px solid rgba(255,255,255,.3)',
        borderRadius: 50, color: '#fff', cursor: 'pointer', backdropFilter: 'blur(10px)',
      }}>← Back</button>
    </div>
  )
}
