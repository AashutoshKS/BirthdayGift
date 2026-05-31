'use client'
import { useState } from 'react'

interface Props { onNext: () => void; onPrev: () => void }

const layers = [
  {
    id: 1,
    label: '1',
    layerName: 'Layer 1',
    color: '#ffd1d1',
    title: 'A little smile for you 😊',
    message: 'Just wanted to start with a little dose of happiness! Hope this makes you smile like you make everyone else.',
  },
  {
    id: 2,
    label: '2',
    layerName: 'Layer 2',
    color: '#ffdfb3',
    title: 'You are genuinely amazing ✨',
    message: 'Not in a "I have to say this because it\'s your birthday" way. In a "I notice how you show up for people every single day" way.',
  },
  {
    id: 3,
    label: '3',
    layerName: 'Layer 3',
    color: '#fff2b2',
    title: 'Your laugh is contagious 😄',
    message: 'Seriously. The world is objectively a better place when you\'re laughing. Never let anyone dim that light.',
  },
  {
    id: 4,
    label: '4',
    layerName: 'Layer 4',
    color: '#c4fad1',
    title: 'Thank you for being YOU 💛',
    message: 'For the random check-ins, the silly memes, the long talks. You make the ordinary feel special.',
  },
  {
    id: 5,
    label: 'Final',
    layerName: 'Final',
    color: '#d6bbfd',
    title: 'Happy Birthday, Tanisha! 🎂',
    message: 'May this year bring you everything you\'ve been quietly wishing for — and even the things you haven\'t dared to wish yet. You deserve it all. Every single bit. ♡',
  },
]

export default function LayersPage({ onNext, onPrev }: Props) {
  const [unlocked, setUnlocked] = useState(0)
  
  // The currently viewed note (allows viewing past ones)
  const [viewed, setViewed] = useState(0)

  const current = layers[viewed]
  
  const handleNextLayer = () => {
    if (viewed === unlocked && unlocked < layers.length - 1) {
      setUnlocked(u => u + 1)
      setViewed(v => v + 1)
    } else if (viewed < unlocked) {
      setViewed(v => v + 1)
    } else if (unlocked === layers.length - 1) {
      onNext()
    }
  }

  return (
    <div className="card" style={{ background: '#e6dbfb', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background decorations (Hearts) */}
      <div style={{ position: 'absolute', top: '15%', left: '10%', fontSize: 24, opacity: 0.5, transform: 'rotate(-15deg)' }}>💖</div>
      <div style={{ position: 'absolute', top: '20%', right: '15%', fontSize: 32, opacity: 0.6, transform: 'rotate(20deg)' }}>🤍</div>
      <div style={{ position: 'absolute', bottom: '15%', left: '20%', fontSize: 20, opacity: 0.7, transform: 'rotate(-5deg)' }}>💕</div>
      <div style={{ position: 'absolute', bottom: '25%', right: '10%', fontSize: 28, opacity: 0.4, transform: 'rotate(15deg)' }}>💖</div>

      {/* Header */}
      <div style={{ textAlign: 'center', paddingTop: '60px', marginBottom: '50px', position: 'relative', zIndex: 10 }}>
        <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 'clamp(36px, 6vw, 54px)', color: '#32283e', margin: 0, textShadow: '0 2px 4px rgba(255,255,255,0.5)' }}>
          Open the Layers
        </h2>
        <p style={{ fontSize: 16, color: '#554865', marginTop: 8, fontWeight: 500 }}>
          Each layer has something just for you.
        </p>
      </div>

      {/* Main Content Flex */}
      <div style={{ 
        display: 'flex', 
        flexDirection: 'row', 
        justifyContent: 'center', 
        alignItems: 'center', 
        gap: 'clamp(40px, 8vw, 100px)',
        padding: '0 20px',
        flexWrap: 'wrap'
      }}>
        
        {/* Left Side: Envelope Stack */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {layers.map((l, i) => {
            const isLocked = i > unlocked;
            const isFinal = i === layers.length - 1;
            
            return (
              <div 
                key={l.id} 
                onClick={() => !isLocked && setViewed(i)}
                style={{
                  position: 'relative',
                  width: 'clamp(240px, 25vw, 300px)',
                  height: isFinal ? 120 : 100, // Bottom one is fully visible
                  background: l.color,
                  borderRadius: '6px',
                  zIndex: 10 - i,
                  marginTop: i === 0 ? 0 : -50,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  border: '1px solid rgba(0,0,0,0.05)',
                  cursor: isLocked ? 'not-allowed' : 'pointer',
                  transition: 'transform 0.2s',
                  transform: viewed === i ? 'translateX(10px)' : 'none',
                  opacity: isLocked ? 0.7 : 1,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                {/* Envelope Flap (Top Polygon) */}
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  height: '60%',
                  background: 'rgba(0,0,0,0.06)',
                  clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                  borderTopLeftRadius: 6,
                  borderTopRightRadius: 6,
                }} />
                
                {/* Content */}
                <div style={{ 
                  fontFamily: 'Caveat, cursive', 
                  fontSize: isFinal ? 28 : 24, 
                  color: '#32283e',
                  marginTop: isFinal ? -20 : -10,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}>
                  {l.label}
                  {isFinal && isLocked && (
                    <div style={{ display: 'flex', gap: 40, marginTop: 10, opacity: 0.6 }}>
                      <span style={{ fontSize: 16 }}>🔒</span>
                      <span style={{ fontSize: 16 }}>🔒</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Right Side: The Note */}
        <div style={{ position: 'relative', marginTop: 20 }}>
          <div style={{
            position: 'relative',
            width: 'clamp(300px, 35vw, 420px)',
            minHeight: 380,
            background: '#fffbf0',
            borderRadius: 8,
            boxShadow: '2px 8px 30px rgba(0,0,0,0.1)',
            padding: '50px 40px 60px 60px',
            animation: 'pop 0.4s ease forwards'
          }}>
            {/* Purple Tape */}
            <div style={{ 
              position: 'absolute', 
              top: -12, 
              left: '50%', 
              transform: 'translateX(-50%) rotate(-2deg)', 
              width: 140, 
              height: 32, 
              background: '#b886ee', 
              opacity: 0.85,
              boxShadow: '1px 2px 4px rgba(0,0,0,0.1)'
            }} />

            {/* Notebook Holes */}
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 18, 
              position: 'absolute', 
              left: 15, 
              top: 40, 
              bottom: 40, 
              justifyContent: 'flex-start' 
            }}>
              {Array.from({length: 12}).map((_, i) => (
                <div key={i} style={{ 
                  width: 14, 
                  height: 14, 
                  borderRadius: '50%', 
                  background: '#e6dbfb', // Same as page bg to look like a hole
                  boxShadow: 'inset 2px 2px 5px rgba(0,0,0,0.15)' 
                }} />
              ))}
            </div>

            {/* Note Content */}
            <div key={current.id} style={{ animation: 'fadeIn 0.5s ease' }}>
              <h4 style={{ fontFamily: 'Caveat, cursive', fontSize: 26, color: '#a37b56', textAlign: 'center', marginBottom: 20 }}>
                {current.layerName}
              </h4>
              <h3 style={{ fontFamily: 'Caveat, cursive', fontSize: 26, color: '#2a1e10', marginBottom: 24, textAlign: 'center' }}>
                {current.title}
              </h3>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#4a3a28', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
                {current.message}
              </p>
            </div>

            {/* Action Button at bottom center */}
            <div style={{ position: 'absolute', bottom: -20, left: '50%', transform: 'translateX(-50%)' }}>
              <button 
                onClick={handleNextLayer}
                style={{ 
                  background: '#b886ee', 
                  color: 'white', 
                  padding: '12px 32px', 
                  borderRadius: 30, 
                  border: 'none', 
                  boxShadow: '0 4px 15px rgba(184, 134, 238, 0.4)', 
                  fontWeight: 600, 
                  fontSize: 15,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  transition: 'transform 0.2s, background 0.2s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateX(-50%) scale(1.05)'; e.currentTarget.style.background = '#a870ea' }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateX(-50%) scale(1)'; e.currentTarget.style.background = '#b886ee' }}
              >
                {unlocked === layers.length - 1 && viewed === unlocked ? 'Finish →' : `Open Layer ${Math.min(unlocked + 2, layers.length)} ▶`}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Back */}
      <button className="btn-purple" onClick={onPrev}
        style={{ position: 'absolute', bottom: 20, left: 40, fontSize: 13, padding: '8px 20px', background: 'rgba(255,255,255,0.5)', color: '#554865' }}>
        ← Back
      </button>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
