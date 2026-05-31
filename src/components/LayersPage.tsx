'use client'
import { useState } from 'react'

interface Props { onNext: () => void; onPrev: () => void }

const layers = [
  {
    label: 'Layer 1',
    color: '#fce4ea',
    border: '#f4879a',
    title: 'A little smile for you 😊',
    message: 'Just wanted to start with a little dose of happiness! Hope this makes you smile like you make everyone else.',
  },
  {
    label: 'Layer 2',
    color: '#e8f0fe',
    border: '#80a8d0',
    title: 'You are genuinely amazing ✨',
    message: 'Not in a "I have to say this because it\'s your birthday" way. In a "I notice how you show up for people every single day" way.',
  },
  {
    label: 'Layer 3',
    color: '#f0fce8',
    border: '#5aaa50',
    title: 'Your laugh is contagious 😄',
    message: 'Seriously. The world is objectively a better place when you\'re laughing. Never let anyone dim that light.',
  },
  {
    label: 'Layer 4',
    color: '#fff9e0',
    border: '#f9c030',
    title: 'Thank you for being YOU 💛',
    message: 'For the random check-ins, the silly memes, the long talks. You make the ordinary feel special.',
  },
  {
    label: 'Final ✨',
    color: '#f4eefe',
    border: '#c8aee8',
    title: 'Happy Birthday, Tanisha! 🎂',
    message: 'May this year bring you everything you&apos;ve been quietly wishing for — and even the things you haven&apos;t dared to wish yet. You deserve it all. Every single bit. ♡',
  },
]

export default function LayersPage({ onNext, onPrev }: Props) {
  const [unlocked, setUnlocked] = useState(0)
  const current = unlocked < layers.length ? layers[unlocked] : null

  return (
    <div className="card" style={{ background: 'linear-gradient(160deg,#f4eefe 0%,#faf0e4 100%)' }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 0, background: 'linear-gradient(160deg,#f4eefe 0%,#faf0e4 100%)' }} />

      <div style={{ position: 'relative', zIndex: 1, padding: 'clamp(24px,4vh,56px) clamp(24px,5vw,64px) 70px', display: 'flex', gap: 'clamp(24px,4vw,56px)', alignItems: 'flex-start', minHeight: '100vh' }}>

        {/* Left — layer stack */}
        <div style={{ flex: '0 0 180px' }}>
          <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 36, color: '#2a1e10', marginBottom: 8 }}>Open the Layers</h2>
          <p style={{ fontSize: 13, color: '#7a6050', marginBottom: 24 }}>Each layer has something just for you.</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {layers.map((l, i) => (
              <div key={i} style={{
                padding: '10px 16px',
                borderRadius: 10,
                background: i < unlocked ? l.color : i === unlocked ? '#fff' : '#ece4d8',
                border: `2px solid ${i < unlocked ? l.border : i === unlocked ? l.border : '#d4c8b8'}`,
                color: i <= unlocked ? '#3a2060' : '#a09080',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 14,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'all 0.3s ease',
              }}>
                {l.label}
                <span>{i < unlocked ? '✓' : i === unlocked ? '🔓' : '🔒'}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — message */}
        <div style={{ flex: 1 }}>
          {current ? (
            <div style={{
              background: current.color,
              border: `2px solid ${current.border}`,
              borderRadius: 20,
              padding: '28px 28px 24px',
              minHeight: 280,
              boxShadow: '0 8px 32px rgba(0,0,0,.06)',
              animation: 'pop 0.4s ease forwards',
            }}>
              {/* sticky tape */}
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <div style={{ display: 'inline-block', background: 'rgba(255,255,255,.6)', borderRadius: 4, padding: '4px 28px', fontSize: 12, color: '#8a7060' }}>
                  {current.label}
                </div>
              </div>
              <h3 style={{ fontFamily: 'Caveat, cursive', fontSize: 28, color: '#2a1e10', marginBottom: 12 }}>
                {current.title}
              </h3>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#5a4a38', lineHeight: 1.7 }}>
                {current.message}
              </p>

              <div style={{ marginTop: 24, textAlign: 'center' }}>
                <button
                  className="btn-purple"
                  onClick={() => setUnlocked(u => u + 1)}
                >
                  {unlocked < layers.length - 1 ? `Open Layer ${unlocked + 2} →` : 'Next Section →'}
                </button>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', paddingTop: 60 }}>
              <div style={{ fontSize: 64 }}>🎉</div>
              <h3 style={{ fontFamily: 'Caveat, cursive', fontSize: 36, color: '#2a1e10', marginTop: 16 }}>All layers opened!</h3>
              <p style={{ color: '#7a6050', marginTop: 8, marginBottom: 24 }}>You&apos;ve uncovered every little note ♡</p>
              <button className="btn-primary" onClick={onNext}>Continue the Journey →</button>
            </div>
          )}
        </div>
      </div>

      {/* Back */}
      <button className="btn-purple" onClick={onPrev}
        style={{ position: 'absolute', bottom: 20, left: 40, fontSize: 13, padding: '8px 20px' }}>← Back</button>
    </div>
  )
}
