'use client'
import { useState } from 'react'

interface Props { onNext: () => void; onPrev: () => void }

export default function FutureSelfPage({ onNext, onPrev }: Props) {
  const [opened, setOpened] = useState(false)

  return (
    <div className="card" style={{ background: 'linear-gradient(160deg,#fff5f0 0%,#faf0e8 100%)' }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 24, background: 'linear-gradient(160deg,#fff5f0 0%,#faf0e8 100%)' }} />

      {/* scattered doodles */}
      <span style={{ position: 'absolute', top: 30, right: 60, fontSize: 20, opacity: .4 }}>✦</span>
      <span style={{ position: 'absolute', top: 80, left: 40, fontSize: 14, opacity: .35 }}>♡</span>
      <span style={{ position: 'absolute', bottom: 80, right: 40, fontSize: 18, opacity: .35 }}>✿</span>
      <span style={{ position: 'absolute', bottom: 120, left: 50, fontSize: 12, opacity: .4 }}>⭐</span>

      <div style={{ position: 'relative', zIndex: 1, padding: '50px 60px', display: 'flex', gap: 60, alignItems: 'center', minHeight: 520 }}>
        {/* Letter envelope left */}
        <div style={{ flex: '0 0 240px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{
            width: 200, height: 160, background: '#f0e8d8',
            border: '2px solid #d4c0a0', borderRadius: 8,
            position: 'relative', cursor: 'pointer',
            boxShadow: '4px 6px 20px rgba(0,0,0,.08)',
            transform: 'rotate(-3deg)',
            transition: 'transform 0.3s',
          }}
            onClick={() => setOpened(true)}
          >
            {/* envelope flap */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              height: 80,
              clipPath: 'polygon(0 0, 50% 60%, 100% 0)',
              background: '#e8dac8',
              borderRadius: '8px 8px 0 0',
            }} />
            {/* wax seal */}
            <div style={{
              position: 'absolute', top: 52, left: '50%', transform: 'translateX(-50%)',
              width: 36, height: 36, borderRadius: '50%',
              background: 'linear-gradient(135deg,#f4879a,#f06080)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, boxShadow: '0 2px 8px rgba(240,96,128,.3)',
            }}>♡</div>
            <p style={{
              position: 'absolute', bottom: 20, left: 0, right: 0,
              textAlign: 'center', fontFamily: 'Caveat, cursive', fontSize: 15,
              color: '#8a7060',
            }}>
              Open this when<br />you need a little<br />reminder
            </p>
          </div>

          {!opened && (
            <button className="btn-primary" onClick={() => setOpened(true)}
              style={{ marginTop: 20, fontSize: 14, padding: '10px 28px' }}>
              Open The Note 💌
            </button>
          )}
        </div>

        {/* Note content right */}
        <div style={{ flex: 1 }}>
          <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 40, color: '#2a1e10', marginBottom: 6 }}>
            A Note For Your Future Self 💌
          </h2>

          {!opened ? (
            <p style={{ color: '#9a8070', fontSize: 15, lineHeight: 1.7, fontStyle: 'italic' }}>
              Click the envelope to open your note...
            </p>
          ) : (
            <div style={{ animation: 'fadeInUp 0.5s ease forwards' }}>
              <div style={{
                background: '#fff', borderRadius: 16, padding: '24px 28px',
                boxShadow: '0 4px 20px rgba(0,0,0,.06)',
                borderLeft: '4px solid #f4879a',
              }}>
                <p style={{ fontSize: 15, color: '#4a3a2a', lineHeight: 1.9 }}>
                  You&apos;re going to do amazing things, I just know it.
                </p>
                <p style={{ fontSize: 15, color: '#4a3a2a', lineHeight: 1.9, marginTop: 12 }}>
                  On the days you feel lost, remember how strong, kind and powerful you are.
                </p>
                <p style={{ fontSize: 15, color: '#4a3a2a', lineHeight: 1.9, marginTop: 12 }}>
                  I&apos;ll always be cheering for you. Always.
                </p>
                <p style={{ marginTop: 20, fontFamily: 'Caveat, cursive', fontSize: 20, color: '#f4879a' }}>
                  With all the love in the world,<br />
                  Someone who believes in you ♡
                </p>
              </div>

              <button className="btn-primary" onClick={onNext} style={{ marginTop: 24 }}>
                See Our Timeline →
              </button>
            </div>
          )}
        </div>
      </div>

      <button className="btn-purple" onClick={onPrev}
        style={{ position: 'absolute', bottom: 20, left: 40, fontSize: 13, padding: '8px 20px' }}>← Back</button>
    </div>
  )
}
