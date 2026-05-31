'use client'
import { useState } from 'react'

interface Props { onNext: () => void; onPrev: () => void }

const gifts = [
  { x: 200, y: 200, emoji: '🧸', label: 'Teddy hug!', msg: 'A virtual hug from the fluffiest bear. You deserve all the comfort in the world 🐻' },
  { x: 380, y: 160, emoji: '💻', label: 'A wish!', msg: 'May every project you work on this year bring you joy and (a little bit of) success ✨' },
  { x: 560, y: 220, emoji: '🎁', label: 'A surprise!', msg: 'This one\'s a secret. Just know that something amazing is on its way for you 🎉' },
  { x: 300, y: 300, emoji: '🌸', label: 'Kindness!', msg: 'Sending you all the flowers, warmth, and soft energy today ♡' },
  { x: 500, y: 310, emoji: '🍰', label: 'Cake slice!', msg: 'A whole imaginary slice of the fluffiest cake, just for you. No sharing required 🎂' },
  { x: 680, y: 150, emoji: '🎵', label: 'A song!', msg: 'Every great memory has a soundtrack. You\'re the main character of yours 🎶' },
]

export default function GiftRoomPage({ onNext, onPrev }: Props) {
  const [opened, setOpened] = useState<Set<number>>(new Set())
  const [active, setActive] = useState<number | null>(null)

  const toggle = (i: number) => {
    setOpened(prev => { const n = new Set(prev); n.add(i); return n })
    setActive(active === i ? null : i)
  }

  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      {/* Room bg */}
      <div style={{ position: 'absolute', inset: 0 }}>
        {/* window wall */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '62%', background: 'linear-gradient(180deg,#e8f4f8 0%,#f5f0e8 100%)' }} />
        {/* floor */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '38%', background: 'linear-gradient(to bottom,#d4c4a0 0%,#c8b890 100%)' }} />
        {/* circular rug */}
        <div style={{
          position: 'absolute', bottom: '20%', left: '50%', transform: 'translateX(-50%)',
          width: 280, height: 120, borderRadius: '50%',
          background: 'radial-gradient(ellipse at center,#f0e0d0 0%,#e0c8b0 100%)',
          border: '3px solid #d4b898',
        }} />
        {/* window */}
        <div style={{
          position: 'absolute', top: 30, left: 40, width: 100, height: 130,
          background: 'linear-gradient(135deg,#c8e8f8 0%,#a0d0f0 100%)',
          borderRadius: 4, border: '4px solid #d0c8b8',
          boxShadow: 'inset 0 0 20px rgba(255,255,255,.4)',
        }}>
          <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
            <div style={{ borderRight: '2px solid #d0c8b8', borderBottom: '2px solid #d0c8b8' }} />
            <div style={{ borderBottom: '2px solid #d0c8b8' }} />
            <div style={{ borderRight: '2px solid #d0c8b8' }} />
            <div />
          </div>
        </div>
        {/* curtains */}
        <div style={{ position: 'absolute', top: 24, left: 28, width: 28, height: 140, background: '#f0e0d0', borderRadius: '0 0 40px 0' }} />
        <div style={{ position: 'absolute', top: 24, left: 136, width: 28, height: 140, background: '#f0e0d0', borderRadius: '0 0 0 40px' }} />

        {/* bookshelf */}
        <div style={{ position: 'absolute', top: 40, right: 30, width: 130, height: 160, background: '#c8a870', borderRadius: 4 }}>
          {[0, 1, 2].map(row => (
            <div key={row} style={{ display: 'flex', padding: '4px 4px', gap: 3, marginTop: row === 0 ? 4 : 0 }}>
              {['#e88090', '#80b0e8', '#90c890', '#f0d070', '#e09870'].slice(row, row + 4).map((c, j) => (
                <div key={j} style={{ width: 20, height: 36, background: c, borderRadius: 2 }} />
              ))}
            </div>
          ))}
        </div>

        {/* plant on desk */}
        <div style={{ position: 'absolute', bottom: '36%', right: 50, fontSize: 32 }}>🌿</div>

        {/* lamp */}
        <div style={{ position: 'absolute', bottom: '36%', left: 175 }}>
          <div style={{ width: 12, height: 60, background: '#c8a870', margin: '0 auto' }} />
          <div style={{ width: 50, height: 0, borderLeft: '25px solid transparent', borderRight: '25px solid transparent', borderBottom: '30px solid #f8e0a0', marginTop: -60, marginLeft: -19 }} />
          <div style={{ width: 40, height: 10, background: '#c8a870', borderRadius: '0 0 4px 4px', marginTop: -2, marginLeft: -14 }} />
        </div>

        {/* table */}
        <div style={{ position: 'absolute', bottom: '30%', left: 160, right: 120, height: 10, background: '#b89060', borderRadius: 4 }} />
      </div>

      {/* Title */}
      <div style={{ position: 'absolute', top: 20, left: 0, right: 0, textAlign: 'center', zIndex: 10 }}>
        <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 38, color: '#2a1e10' }}>Gift Room 🎁</h2>
        <p style={{ fontSize: 13, color: '#7a6050' }}>Click on anything to see your surprise!</p>
      </div>

      {/* Clickable gifts */}
      {gifts.map((g, i) => (
        <button key={i} onClick={() => toggle(i)} style={{
          position: 'absolute', left: g.x, top: g.y,
          background: opened.has(i) ? '#fce4ea' : '#fff',
          border: `2px solid ${opened.has(i) ? '#f4879a' : '#e0d0c0'}`,
          borderRadius: '50%', width: 52, height: 52,
          fontSize: 24, cursor: 'pointer', zIndex: 15,
          boxShadow: '0 4px 16px rgba(0,0,0,.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: active === i ? 'scale(1.15)' : 'scale(1)',
          transition: 'all 0.25s ease',
        }}>
          {opened.has(i) ? g.emoji : '+'}
        </button>
      ))}

      {/* Message popup */}
      {active !== null && (
        <div style={{
          position: 'absolute', bottom: 70, left: '50%', transform: 'translateX(-50%)',
          background: '#fff', borderRadius: 16, padding: '16px 24px',
          boxShadow: '0 8px 32px rgba(0,0,0,.12)', zIndex: 30,
          maxWidth: 340, width: '90%', textAlign: 'center',
          animation: 'pop 0.3s ease forwards',
        }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>{gifts[active].emoji}</div>
          <p style={{ fontFamily: 'Caveat, cursive', fontSize: 20, color: '#2a1e10', marginBottom: 6 }}>{gifts[active].label}</p>
          <p style={{ fontSize: 14, color: '#5a4a38', lineHeight: 1.6 }}>{gifts[active].msg}</p>
        </div>
      )}

      {/* Nav */}
      <div style={{ position: 'absolute', bottom: 16, left: 40, right: 40, display: 'flex', justifyContent: 'space-between', zIndex: 20 }}>
        <button className="btn-purple" onClick={onPrev} style={{ fontSize: 13, padding: '8px 20px' }}>← Back</button>
        <button className="btn-primary" onClick={onNext} style={{ fontSize: 14, padding: '10px 24px' }}>
          {opened.size >= 3 ? 'A Note For You →' : `Find ${gifts.length - opened.size} more gifts!`}
        </button>
      </div>
    </div>
  )
}
