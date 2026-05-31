'use client'
import { useState } from 'react'

interface Props { onNext: () => void; onPrev: () => void }

const items = [
  { emoji: '🌅', label: 'Sunsets', bg: '#ffd8a8', content: 'Every sunset is a reminder that endings can be beautiful too.' },
  { emoji: '📸', label: 'Random clicks', bg: '#f0e0d0', content: 'The unplanned shots always turn out to be the best ones.' },
  { emoji: '☕', label: 'Coffee dates', bg: '#d4a88a', content: 'Long talks over warm cups — the best kind of therapy.' },
  { emoji: '🐱', label: 'Cat videos', bg: '#e8d4c0', content: 'Because cats are just tiny chaotic therapists, right?' },
  { emoji: '🎧', label: 'The playlist', bg: '#c8b4d8', content: 'Every song on repeat has a story. And yours is beautiful.' },
  { emoji: '🌀', label: 'Our chaos', bg: '#fff3a0', content: 'Chaos but make it fun 😂 — our unofficial motto.' },
  { emoji: '🌧️', label: 'Rainy days', bg: '#b8d4e8', content: 'Rain is just the sky telling you to slow down and breathe.' },
  { emoji: '📚', label: 'Book talks', bg: '#d0c8b0', content: 'Because good books deserve long conversations.' },
]

export default function RemindPage({ onNext, onPrev }: Props) {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <div className="card" style={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '40px clamp(24px,6vw,80px) 70px' }}>
      {/* bg */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg,#fff9f0 0%,#fdf0e8 100%)', borderRadius: 24 }} />

      {/* deco stars */}
      <span style={{ position: 'absolute', top: 20, right: 40, fontSize: 18, opacity: .5 }}>⭐</span>
      <span style={{ position: 'absolute', top: 60, left: 30, fontSize: 12, opacity: .4 }}>✦</span>
      <span style={{ position: 'absolute', bottom: 80, right: 60, fontSize: 14, opacity: .4 }}>♡</span>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 8 }}>
          <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 46, fontWeight: 700, color: '#2a1e10' }}>
            Things That Remind Me Of You ♡
          </h2>
          <p style={{ color: '#7a6050', fontSize: 15, marginTop: 4 }}>Click on any item!</p>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginTop: 24 }}>
          {items.map((item, i) => (
            <button
              key={i}
              onClick={() => setSelected(selected === i ? null : i)}
              style={{
                background: selected === i ? item.bg : '#fff',
                border: selected === i ? `2px solid ${item.bg}` : '2px solid #ece4d8',
                borderRadius: 16,
                padding: '16px 10px',
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'all 0.25s ease',
                transform: selected === i ? 'scale(1.04)' : 'scale(1)',
                boxShadow: selected === i ? '0 6px 20px rgba(0,0,0,.1)' : '0 2px 8px rgba(0,0,0,.04)',
              }}
            >
              <div style={{ fontSize: 36, marginBottom: 6 }}>{item.emoji}</div>
              <div style={{ fontSize: 13, color: '#4a3a2a', fontWeight: 500 }}>{item.label}</div>
              {selected === i && (
                <div style={{
                  marginTop: 8, fontSize: 12, color: '#5a3a20', lineHeight: 1.4,
                  animation: 'fadeInUp 0.3s ease forwards'
                }}>
                  {item.content}
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Nav */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32 }}>
          <button className="btn-purple" onClick={onPrev} style={{ fontSize: 14, padding: '10px 24px' }}>← Back</button>
          <button className="btn-primary" onClick={onNext}>Open Your Layers →</button>
        </div>
      </div>
    </div>
  )
}
