'use client'
import { useEffect, useState } from 'react'

interface Props { onPrev: () => void; goTo: (n: number) => void }

const CONFETTI_COLORS = ['#f4879a', '#c8aee8', '#80a8d0', '#f9d96e', '#5aaa50', '#f0d8c0', '#ff9999', '#aaddff']

interface Piece {
  id: number; x: number; color: string; size: number;
  delay: number; duration: number; shape: string;
}

const gifts2 = [
  { emoji: '🎵', label: 'Playlist for you' },
  { emoji: '📸', label: 'Photo dump' },
  { emoji: '🎁', label: 'A tiny gift' },
  { emoji: '🫂', label: 'Hug via screen' },
]

export default function CelebrationPage({ onPrev, goTo }: Props) {
  const [pieces, setPieces] = useState<Piece[]>([])
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const arr: Piece[] = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      size: 6 + Math.random() * 8,
      delay: Math.random() * 3,
      duration: 3 + Math.random() * 3,
      shape: Math.random() > 0.5 ? 'circle' : 'square',
    }))
    setPieces(arr)
  }, [])

  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      {/* warm pastel bg */}
      <div style={{ position: 'absolute', inset: 0, borderRadius: 24, background: 'linear-gradient(160deg,#fff5f8 0%,#faf0e4 60%,#f0f5ff 100%)' }} />

      {/* Confetti */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {pieces.map(p => (
          <div key={p.id} style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: -20,
            width: p.size,
            height: p.size,
            borderRadius: p.shape === 'circle' ? '50%' : 2,
            background: p.color,
            opacity: 0.8,
            animation: `confettiFall ${p.duration}s ${p.delay}s linear infinite`,
          }} />
        ))}
      </div>

      <div style={{ position: 'relative', zIndex: 1, padding: '40px 40px 70px', textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 8, animation: 'float 2s ease-in-out infinite' }}>🎉</div>
        <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 52, color: '#2a1e10', marginBottom: 4 }}>
          It&apos;s Your Day! 🎂
        </h2>
        <p style={{ color: '#7a6050', fontSize: 15, marginBottom: 28 }}>Enjoy it to the fullest!</p>

        {/* Message box */}
        <div style={{
          background: 'rgba(255,255,255,.85)', backdropFilter: 'blur(8px)',
          borderRadius: 20, padding: '24px 32px',
          boxShadow: '0 4px 24px rgba(0,0,0,.06)', maxWidth: 480, margin: '0 auto 32px',
          border: '1.5px solid rgba(244,135,154,.3)',
        }}>
          <p style={{ fontFamily: 'Caveat, cursive', fontSize: 26, color: '#3a2060', lineHeight: 1.5 }}>
            You deserve all the happiness in the world ♡
          </p>
        </div>

        {/* Gift icons row */}
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginBottom: 36 }}>
          {gifts2.map((g, i) => (
            <button key={i} onClick={() => setActive(active === g.label ? null : g.label)} style={{
              background: active === g.label ? '#fce4ea' : '#fff',
              border: `2px solid ${active === g.label ? '#f4879a' : '#e8ddd0'}`,
              borderRadius: 16, padding: '16px 14px', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              boxShadow: '0 4px 14px rgba(0,0,0,.06)',
              transition: 'all 0.2s',
              transform: active === g.label ? 'scale(1.06) translateY(-3px)' : 'scale(1)',
              minWidth: 90,
            }}>
              <span style={{ fontSize: 28 }}>{g.emoji}</span>
              <span style={{ fontSize: 12, color: '#5a4a38', fontWeight: 500 }}>{g.label}</span>
            </button>
          ))}
        </div>

        {active && (
          <div style={{
            background: '#fce4ea', borderRadius: 12, padding: '14px 24px',
            fontSize: 14, color: '#6a2030', marginBottom: 24, maxWidth: 400, margin: '0 auto 24px',
            animation: 'pop 0.3s ease forwards',
          }}>
            {active === 'Playlist for you' && '🎵 A playlist full of songs that remind me of you — check your messages!'}
            {active === 'Photo dump' && '📸 All our best candid shots live in my camera roll forever ♡'}
            {active === 'A tiny gift' && '🎁 Something small but full of love is on its way to you!'}
            {active === 'Hug via screen' && '🫂 *squeezes you through the screen* — the warmest hug from me!'}
          </div>
        )}

        <button className="btn-primary" onClick={() => goTo(0)} style={{ marginRight: 12 }}>
          Start Over 🔄
        </button>
      </div>

      <button className="btn-purple" onClick={onPrev}
        style={{ position: 'absolute', bottom: 20, left: 40, fontSize: 13, padding: '8px 20px' }}>← Back</button>
    </div>
  )
}
