'use client'
import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'

interface Props { onPrev: () => void; goTo: (n: number) => void }

// Precise pastel colors from the screenshot
const CONFETTI_COLORS = ['#9fb1eb', '#f6a5c0', '#a0e2ce', '#f3d88b', '#c492e8']

interface Piece {
  id: number; x: number; color: string; size: number;
  delay: number; duration: number; shape: string; rotation: number;
}

// Generated once at module load
const CONFETTI_DATA: Piece[] = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: (i * 3.7 + 7) % 100,
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  size: 8 + (i % 4) * 4,
  delay: (i * 0.1) % 4,
  duration: 4 + (i % 3) * 2,
  shape: i % 2 === 0 ? 'circle' : 'square',
  rotation: (i * 45) % 360
}))

export default function CelebrationPage({ onPrev, goTo }: Props) {
  const [wished, setWished] = useState(false)
  const [bursts, setBursts] = useState<{ id: number; color: string; shape: string }[]>([])
  const stickyRef = useRef<HTMLDivElement>(null)

  const handleWish = () => {
    if (wished) return
    setWished(true)
    
    // Quick pop animation for the sticky note
    gsap.to(stickyRef.current, { scale: 1.08, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' })
    
    // Generate massive confetti burst elements
    const newBursts = Array.from({ length: 120 }, (_, i) => ({ 
      id: i, 
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      shape: i % 2 === 0 ? 'circle' : 'square'
    }))
    setBursts(newBursts)
    
    // Animate the burst pieces shooting from the center bottom
    setTimeout(() => {
      const centerX = window.innerWidth / 2
      const bottomY = window.innerHeight + 50
      
      newBursts.forEach((b) => {
        gsap.fromTo(`.burst-${b.id}`, 
          { x: centerX, y: bottomY, scale: 0, rotation: 0, opacity: 1 },
          { 
            x: centerX + (Math.random() - 0.5) * window.innerWidth * 1.2, 
            y: bottomY - (Math.random() * window.innerHeight * 1.3),
            scale: Math.random() * 1.5 + 0.5,
            rotation: Math.random() * 1000,
            opacity: 0,
            duration: 1.5 + Math.random() * 2.5,
            ease: 'power3.out'
          }
        )
      })
    }, 50)
  }

  return (
    <div className="card" style={{ 
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      background: '#fdfbf5', // Warm pale cream background
      overflow: 'hidden',
      display: 'flex', flexDirection: 'column', alignItems: 'center'
    }}>
      
      {/* Background Falling Confetti */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        {CONFETTI_DATA.map(p => (
          <div key={p.id} style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: -50,
            width: p.size,
            height: p.size,
            borderRadius: p.shape === 'circle' ? '50%' : 2,
            background: p.color,
            opacity: 0.9,
            animation: `confettiFall ${p.duration}s ${p.delay}s linear infinite`,
            transform: `rotate(${p.rotation}deg)`
          }} />
        ))}
      </div>

      {/* Explosion Burst Confetti (Generated on click) */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 20 }}>
        {bursts.map(b => (
          <div key={b.id} className={`burst-${b.id}`} style={{
            position: 'absolute', top: 0, left: 0,
            width: 14, height: 14,
            borderRadius: b.shape === 'circle' ? '50%' : 2,
            background: b.color,
            opacity: 0
          }} />
        ))}
      </div>

      <div style={{ position: 'relative', zIndex: 5, marginTop: '8%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        {/* Title Header */}
        <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 'clamp(42px, 6vw, 64px)', color: '#333', marginBottom: 5 }}>
          It&apos;s Your Day! <span style={{ fontSize: '0.85em' }}>🎉</span>
        </h2>
        <p style={{ fontFamily: 'Nunito, sans-serif', color: '#555', fontSize: 'clamp(16px, 2vw, 20px)', fontWeight: 600, marginBottom: 40 }}>
          Enjoy it to the fullest!
        </p>

        {/* Realistic Folded Sticky Note */}
        <div ref={stickyRef} style={{
          position: 'relative',
          width: 'clamp(300px, 80vw, 480px)',
          padding: '40px 30px',
          background: '#e9b6f5', // Pastel purple note color
          boxShadow: '3px 8px 25px rgba(0,0,0,0.1)',
          transform: 'rotate(-2deg)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center'
        }}>
           {/* The folded corner trick */}
           <div style={{
             position: 'absolute', bottom: 0, right: 0,
             borderBottom: '45px solid #fdfbf5', // Matches page background perfectly to create the 'cut'
             borderLeft: '45px solid #d4a2e6', // Darker purple fold color
             boxShadow: '-4px -4px 8px rgba(0,0,0,0.06)'
           }} />
           
           <p style={{ 
             fontFamily: 'Caveat, cursive', fontSize: 'clamp(28px, 4vw, 36px)', 
             color: '#462752', textAlign: 'center', lineHeight: 1.4, margin: 0,
             fontWeight: 600
           }}>
             You deserve all the<br/>happiness in the world ♡
           </p>
           
           {/* Drawn Hearts at bottom of note */}
           <div style={{ display: 'flex', gap: '40px', marginTop: 25, zIndex: 1 }}>
             <span style={{ color: '#ff6699', fontSize: 32, transform: 'rotate(-12deg)' }}>♡</span>
             <span style={{ color: '#ff6699', fontSize: 32, transform: 'translateY(10px)' }}>♡</span>
             <span style={{ color: '#ff6699', fontSize: 32, transform: 'rotate(12deg)' }}>♡</span>
           </div>
        </div>

        {/* Action Buttons (Replaced the 4 icons) */}
        <div style={{ display: 'flex', gap: 20, marginTop: 70 }}>
          <button onClick={handleWish} style={{
            background: wished ? '#5aaa50' : 'linear-gradient(90deg, #ff7ba0, #ff9bb8)',
            color: 'white', border: 'none', borderRadius: 30,
            padding: '16px 40px', fontSize: '20px', fontWeight: 800,
            fontFamily: 'Nunito, sans-serif', cursor: 'pointer',
            boxShadow: wished ? '0 6px 20px rgba(90, 170, 80, 0.4)' : '0 6px 20px rgba(255, 123, 160, 0.4)',
            transition: 'all 0.3s ease',
            display: 'flex', alignItems: 'center', gap: 8
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)' }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)' }}
          >
            {wished ? 'Wish Granted! 💖' : 'Make a Wish ✨'}
          </button>
        </div>

        <button onClick={() => goTo(0)} style={{
          marginTop: 25, background: 'none', border: 'none',
          color: '#888', fontFamily: 'Nunito, sans-serif', fontWeight: 700,
          fontSize: 16, cursor: 'pointer',
          textDecoration: 'underline', transition: 'color 0.2s'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.color = '#555' }}
        onMouseLeave={(e) => { e.currentTarget.style.color = '#888' }}
        >
          Restart Journey ↺
        </button>
      </div>
    </div>
  )
}
