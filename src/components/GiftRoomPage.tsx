'use client'
import { useState } from 'react'

interface Props { onNext: () => void; onPrev: () => void }

const gifts = [
  { id: 'laptop', top: '65%', left: '48%', emoji: '💻', msg: 'pagal ho ky alaptop thodi dunga gift meh!' },
  { id: 'bookshelf', top: '40%', left: '90%', emoji: '📚', msg: 'haan koi acha book de skta..' },
  { id: 'lamp', top: '62%', left: '36%', emoji: '💡', msg: 'lamp ka kya krogi dimag ki batti waise hi bujhi rhegi..' },
  { id: 'window', top: '35%', left: '10%', emoji: '🪟', msg: 'yha se kudne ka iraada hai kya..' },
  { id: 'teddy', top: '75%', left: '23%', emoji: '🧸', msg: 'yaawr teddy to bcche lete hai.. aap bcche ho kya??' },
  { id: 'giftbox', top: '85%', left: '88%', emoji: '🎁', msg: 'ye surprise haii.. milo to deta hu!' },
]

export default function GiftRoomPage({ onNext, onPrev }: Props) {
  const [opened, setOpened] = useState<Set<number>>(new Set())
  const [active, setActive] = useState<number | null>(null)

  const toggle = (i: number) => {
    setOpened(prev => { const n = new Set(prev); n.add(i); return n })
    setActive(active === i ? null : i)
  }

  return (
    <div className="card" style={{ 
      backgroundImage: 'url(/cozy_room_bg.png)', 
      backgroundSize: 'cover', 
      backgroundPosition: 'center',
      position: 'relative',
      overflow: 'hidden',
      minHeight: '100vh'
    }}>
      {/* Title Overlay */}
      <div style={{ position: 'absolute', top: 40, left: 0, right: 0, textAlign: 'center', zIndex: 10 }}>
        <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 64, color: '#32283e', margin: 0, textShadow: '0 2px 10px rgba(255,255,255,1), 0 0 30px rgba(255,255,255,1)' }}>
          Gift Room 🎁
        </h2>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 20, color: '#4a3a28', fontWeight: 600, marginTop: 12, textShadow: '0 2px 5px rgba(255,255,255,1)' }}>
          Click on anything to see your surprise!
        </p>
      </div>

      {/* Clickable hotspots */}
      {gifts.map((g, i) => (
        <button key={i} onClick={() => toggle(i)} style={{
          position: 'absolute', left: g.left, top: g.top,
          transform: `translate(-50%, -50%) ${active === i ? 'scale(1.15)' : 'scale(1)'}`,
          background: '#ffffff',
          border: `2px solid #d4c5f9`,
          borderRadius: '50%', width: 56, height: 56,
          fontSize: opened.has(i) ? 30 : 28, cursor: 'pointer', zIndex: 15,
          color: '#b886ee',
          fontWeight: 400,
          boxShadow: '0 4px 12px rgba(184, 134, 238, 0.4), 0 0 10px rgba(255, 255, 255, 0.8)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        }}>
          {opened.has(i) ? g.emoji : '+'}
        </button>
      ))}

      {/* Message popup */}
      {active !== null && (
        <div style={{
          position: 'absolute', bottom: 120, left: '50%', transform: 'translateX(-50%) rotate(-2deg)',
          background: '#fffbf0', borderRadius: 8, padding: '30px 40px',
          boxShadow: '4px 12px 40px rgba(0,0,0,.2)', zIndex: 30,
          maxWidth: 480, width: '90%', textAlign: 'center',
          animation: 'pop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
        }}>
          {/* Tape */}
          <div style={{ 
            position: 'absolute', top: -16, left: '50%', transform: 'translateX(-50%) rotate(3deg)', 
            width: 140, height: 38, background: 'rgba(184, 134, 238, 0.85)', 
            boxShadow: '2px 4px 8px rgba(0,0,0,0.1)', borderRadius: 2
          }} />
          <div style={{ fontSize: 54, marginBottom: 16 }}>{gifts[active].emoji}</div>
          <p style={{ fontFamily: 'Caveat, cursive', fontSize: 36, color: '#32283e', lineHeight: 1.4, margin: 0 }}>
            {gifts[active].msg}
          </p>
        </div>
      )}

      {/* Nav */}
      <div style={{ position: 'absolute', bottom: 30, left: 40, right: 40, display: 'flex', justifyContent: 'space-between', zIndex: 20 }}>
        <button className="btn-purple" onClick={onPrev} style={{ fontSize: 16, padding: '12px 28px', background: 'rgba(255,255,255,0.8)', color: '#554865', borderRadius: 25, border: 'none', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          ← Back
        </button>
        <button className="btn-primary" onClick={onNext} style={{ fontSize: 16, padding: '12px 32px', background: '#b886ee', color: 'white', borderRadius: 25, border: 'none', fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 16px rgba(184, 134, 238, 0.4)' }}>
          {opened.size >= gifts.length ? 'A Note For You →' : `Find ${gifts.length - opened.size} more gifts!`}
        </button>
      </div>
    </div>
  )
}
