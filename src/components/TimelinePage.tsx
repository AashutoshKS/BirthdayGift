'use client'
import { useState } from 'react'

interface Props { onNext: () => void; onPrev: () => void }

const memories = [
  { emoji: '😂', date: 'That random day', caption: 'We laughed for 2 hours', color: '#fce4ea' },
  { emoji: '🤝', date: 'The most unexpected deep talk', caption: 'Changed how I see things', color: '#e8f0fe' },
  { emoji: '🎮', date: 'Reels wars', caption: 'The championship battle 🏆', color: '#e8fce4' },
  { emoji: '🍕', date: 'Food + You =', caption: 'Best combo, another core memory', color: '#fff9e0' },
  { emoji: '✨', date: 'Another day', caption: 'Another core memory 💕', color: '#f4eefe' },
  { emoji: '🌅', date: 'That evening', caption: 'We stayed until the stars came out', color: '#fef3e8' },
  { emoji: '📱', date: '2am text', caption: '"Are you awake?" — always yes for you', color: '#fce4ea' },
]

export default function TimelinePage({ onNext, onPrev }: Props) {
  const [idx, setIdx] = useState(0)

  const visible = [
    memories[(idx) % memories.length],
    memories[(idx + 1) % memories.length],
    memories[(idx + 2) % memories.length],
    memories[(idx + 3) % memories.length],
  ]

  return (
    <div className="card" style={{ background: 'linear-gradient(160deg,#fff9f0 0%,#fdf0e8 100%)' }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 24, background: 'linear-gradient(160deg,#fff9f0 0%,#fdf0e8 100%)' }} />

      <div style={{ position: 'relative', zIndex: 1, padding: '40px 40px 70px' }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 46, color: '#2a1e10' }}>Our Little Timeline ♡</h2>
          <p style={{ color: '#7a6050', fontSize: 14, marginTop: 4 }}>Some of my favourite memories with you.</p>
        </div>

        {/* Timeline line */}
        <div style={{ position: 'relative' }}>
          <div style={{ height: 3, background: 'linear-gradient(to right,#f4879a,#c8aee8,#f4879a)', borderRadius: 2, marginBottom: 0 }} />

          {/* Dots */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: -6, marginBottom: 20 }}>
            {visible.map((_, i) => (
              <div key={i} style={{ width: 14, height: 14, borderRadius: '50%', background: '#f4879a', border: '3px solid #fff', boxShadow: '0 0 0 2px #f4879a' }} />
            ))}
          </div>

          {/* Memory cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
            {visible.map((m, i) => (
              <div key={i} style={{
                background: m.color,
                borderRadius: 16,
                padding: '20px 14px',
                textAlign: 'center',
                boxShadow: '0 4px 16px rgba(0,0,0,.06)',
                border: '1.5px solid rgba(0,0,0,.05)',
                animation: `fadeInUp 0.4s ease ${i * 0.1}s both`,
              }}>
                {/* Photo frame */}
                <div style={{
                  width: '100%', aspectRatio: '1',
                  background: 'rgba(255,255,255,.7)',
                  borderRadius: 10,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 40, marginBottom: 10,
                  border: '2px solid rgba(255,255,255,.9)',
                  boxShadow: '0 2px 8px rgba(0,0,0,.08)',
                }}>
                  {m.emoji}
                </div>
                <p style={{ fontFamily: 'Caveat, cursive', fontSize: 16, color: '#4a3a2a', fontWeight: 600 }}>{m.date}</p>
                <p style={{ fontSize: 12, color: '#7a6050', marginTop: 4, lineHeight: 1.4 }}>{m.caption}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel nav */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 24 }}>
          <button onClick={() => setIdx(i => (i - 1 + memories.length) % memories.length)} style={{
            width: 36, height: 36, borderRadius: '50%',
            background: '#fff', border: '2px solid #e8ddd0', cursor: 'pointer',
            fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,.06)',
          }}>‹</button>
          {memories.map((_, i) => (
            <div key={i} style={{
              width: 8, height: 8, borderRadius: '50%',
              background: i === idx % memories.length ? '#f4879a' : '#d4c8b8',
              cursor: 'pointer', transition: 'background 0.2s',
              alignSelf: 'center',
            }} onClick={() => setIdx(i)} />
          ))}
          <button onClick={() => setIdx(i => (i + 1) % memories.length)} style={{
            width: 36, height: 36, borderRadius: '50%',
            background: '#fff', border: '2px solid #e8ddd0', cursor: 'pointer',
            fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,.06)',
          }}>›</button>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 16, left: 40, right: 40, display: 'flex', justifyContent: 'space-between', zIndex: 10 }}>
        <button className="btn-purple" onClick={onPrev} style={{ fontSize: 13, padding: '8px 20px' }}>← Back</button>
        <button className="btn-primary" onClick={onNext}>One Last Thing →</button>
      </div>
    </div>
  )
}
