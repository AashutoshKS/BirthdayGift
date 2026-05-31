'use client'
import { useState, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Canvas } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'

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
  const [viewed, setViewed] = useState(0)
  const current = layers[viewed]
  
  const container = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.to('.bg-heart', {
      y: -30,
      rotation: '+=15',
      yoyo: true,
      repeat: -1,
      duration: 3,
      ease: 'sine.inOut',
      stagger: { each: 0.4, from: 'random' }
    })

    gsap.from('.envelope-item', {
      y: -150,
      opacity: 0,
      rotationX: -45,
      duration: 1.2,
      stagger: 0.2,
      ease: 'back.out(1.2)'
    })

    gsap.from('.note-container', {
      x: 150,
      opacity: 0,
      rotationY: -30,
      duration: 1.5,
      ease: 'power3.out',
      delay: 0.6
    })
  }, { scope: container })

  const handleNextLayer = () => {
    if (viewed === unlocked && unlocked < layers.length - 1) {
      setUnlocked(u => u + 1)
      setViewed(v => v + 1)
      gsap.fromTo('.note-content', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.5)' })
    } else if (viewed < unlocked) {
      setViewed(v => v + 1)
      gsap.fromTo('.note-content', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.5)' })
    } else if (unlocked === layers.length - 1) {
      onNext()
    }
  }

  const handleEnvelopeClick = (index: number) => {
    if (index <= unlocked) {
      setViewed(index)
      gsap.fromTo('.note-content', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.5)' })
    }
  }

  return (
    <div ref={container} className="card" style={{ background: '#e6dbfb', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      
      {/* 3JS Background Elements */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
          <ambientLight intensity={1} />
          <Sparkles count={150} size={4} scale={15} color="#ffffff" opacity={0.6} speed={0.4} />
          <Sparkles count={50} size={6} scale={15} color="#ffd1d1" opacity={0.4} speed={0.2} />
        </Canvas>
      </div>

      {/* Background decorations (Hearts) */}
      <div className="bg-heart" style={{ position: 'absolute', top: '15%', left: '10%', fontSize: 36, opacity: 0.6, transform: 'rotate(-15deg)', zIndex: 1 }}>💖</div>
      <div className="bg-heart" style={{ position: 'absolute', top: '20%', right: '15%', fontSize: 44, opacity: 0.7, transform: 'rotate(20deg)', zIndex: 1 }}>🤍</div>
      <div className="bg-heart" style={{ position: 'absolute', bottom: '15%', left: '20%', fontSize: 32, opacity: 0.8, transform: 'rotate(-5deg)', zIndex: 1 }}>💕</div>
      <div className="bg-heart" style={{ position: 'absolute', bottom: '25%', right: '10%', fontSize: 40, opacity: 0.5, transform: 'rotate(15deg)', zIndex: 1 }}>💖</div>

      {/* Header */}
      <div style={{ textAlign: 'center', paddingTop: '70px', marginBottom: '60px', position: 'relative', zIndex: 10 }}>
        <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 'clamp(48px, 8vw, 72px)', color: '#32283e', margin: 0, textShadow: '0 4px 10px rgba(255,255,255,0.8)' }}>
          Open the Layers
        </h2>
        <p style={{ fontSize: 20, color: '#554865', marginTop: 12, fontWeight: 500, textShadow: '0 2px 5px rgba(255,255,255,0.8)' }}>
          Each layer has something just for you.
        </p>
      </div>

      {/* Main Content Flex */}
      <div style={{ 
        display: 'flex', 
        flexDirection: 'row', 
        justifyContent: 'center', 
        alignItems: 'center', 
        gap: 'clamp(60px, 10vw, 150px)',
        padding: '0 40px',
        flexWrap: 'wrap',
        position: 'relative',
        zIndex: 10
      }}>
        
        {/* Left Side: Envelope Stack */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', perspective: 1000 }}>
          {layers.map((l, i) => {
            const isLocked = i > unlocked;
            const isFinal = i === layers.length - 1;
            
            return (
              <div 
                key={l.id} 
                className="envelope-item"
                onClick={() => handleEnvelopeClick(i)}
                style={{
                  position: 'relative',
                  width: 'clamp(320px, 35vw, 420px)',
                  height: isFinal ? 160 : 130, // Bottom one is fully visible
                  background: l.color,
                  borderRadius: '12px',
                  zIndex: viewed === i ? 20 : 10 - i,
                  marginTop: i === 0 ? 0 : -65,
                  boxShadow: viewed === i ? '12px 16px 40px rgba(0,0,0,0.2)' : '0 8px 24px rgba(0,0,0,0.15)',
                  border: '1px solid rgba(0,0,0,0.08)',
                  cursor: isLocked ? 'not-allowed' : 'pointer',
                  transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s',
                  transform: viewed === i ? 'translateX(40px) translateY(-15px) scale(1.08) rotate(2deg)' : 'none',
                  filter: isLocked ? 'brightness(0.9) grayscale(0.2)' : 'brightness(1)',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  transformStyle: 'preserve-3d'
                }}
                onMouseEnter={(e) => { if (!isLocked && viewed !== i) e.currentTarget.style.transform = 'translateX(15px) scale(1.02)' }}
                onMouseLeave={(e) => { if (!isLocked && viewed !== i) e.currentTarget.style.transform = 'none' }}
              >
                {/* Envelope Flap (Top Polygon) */}
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  height: '65%',
                  background: 'rgba(0,0,0,0.06)',
                  clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                  borderTopLeftRadius: 12,
                  borderTopRightRadius: 12,
                }} />
                
                {/* Content */}
                <div style={{ 
                  fontFamily: 'Caveat, cursive', 
                  fontSize: isFinal ? 38 : 34, 
                  color: '#32283e',
                  marginTop: isFinal ? -20 : -10,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textShadow: '0 2px 4px rgba(255,255,255,0.4)'
                }}>
                  {l.label}
                  {isFinal && isLocked && (
                    <div style={{ display: 'flex', gap: 60, marginTop: 15, opacity: 0.7 }}>
                      <span style={{ fontSize: 22 }}>🔒</span>
                      <span style={{ fontSize: 22 }}>🔒</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Right Side: The Note */}
        <div className="note-container" style={{ position: 'relative', marginTop: 20, perspective: 1000 }}>
          <div style={{
            position: 'relative',
            width: 'clamp(380px, 45vw, 550px)',
            minHeight: 480,
            background: '#fffbf0',
            borderRadius: 12,
            boxShadow: '4px 12px 40px rgba(0,0,0,0.15)',
            padding: '70px 50px 80px 80px',
          }}>
            {/* Purple Tape */}
            <div style={{ 
              position: 'absolute', 
              top: -16, 
              left: '50%', 
              transform: 'translateX(-50%) rotate(-3deg)', 
              width: 180, 
              height: 40, 
              background: '#b886ee', 
              opacity: 0.9,
              boxShadow: '2px 4px 8px rgba(0,0,0,0.15)',
              borderRadius: 2
            }} />

            {/* Notebook Holes */}
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 22, 
              position: 'absolute', 
              left: 20, 
              top: 50, 
              bottom: 50, 
              justifyContent: 'flex-start' 
            }}>
              {Array.from({length: 12}).map((_, i) => (
                <div key={i} style={{ 
                  width: 18, 
                  height: 18, 
                  borderRadius: '50%', 
                  background: '#e6dbfb', // Same as page bg to look like a hole
                  boxShadow: 'inset 3px 3px 6px rgba(0,0,0,0.2)' 
                }} />
              ))}
            </div>

            {/* Note Content */}
            <div className="note-content" key={current.id}>
              <h4 style={{ fontFamily: 'Caveat, cursive', fontSize: 32, color: '#a37b56', textAlign: 'center', marginBottom: 25 }}>
                {current.layerName}
              </h4>
              <h3 style={{ fontFamily: 'Caveat, cursive', fontSize: 38, color: '#2a1e10', marginBottom: 30, textAlign: 'center', lineHeight: 1.2 }}>
                {current.title}
              </h3>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 19, color: '#4a3a28', lineHeight: 1.9, whiteSpace: 'pre-wrap', fontWeight: 500 }}>
                {current.message}
              </p>
            </div>

            {/* Action Button at bottom center */}
            <div style={{ position: 'absolute', bottom: -25, left: '50%', transform: 'translateX(-50%)' }}>
              <button 
                onClick={handleNextLayer}
                style={{ 
                  background: '#b886ee', 
                  color: 'white', 
                  padding: '16px 42px', 
                  borderRadius: 40, 
                  border: 'none', 
                  boxShadow: '0 8px 24px rgba(184, 134, 238, 0.5)', 
                  fontWeight: 700, 
                  fontSize: 18,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  transition: 'transform 0.2s, background 0.2s, boxShadow 0.2s'
                }}
                onMouseEnter={(e) => { 
                  e.currentTarget.style.transform = 'translateX(-50%) scale(1.08) translateY(-4px)'; 
                  e.currentTarget.style.background = '#a870ea';
                  e.currentTarget.style.boxShadow = '0 12px 28px rgba(184, 134, 238, 0.6)';
                }}
                onMouseLeave={(e) => { 
                  e.currentTarget.style.transform = 'translateX(-50%) scale(1) translateY(0)'; 
                  e.currentTarget.style.background = '#b886ee';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(184, 134, 238, 0.5)';
                }}
              >
                {unlocked === layers.length - 1 && viewed === unlocked ? 'Finish ✨' : `Open Layer ${Math.min(unlocked + 2, layers.length)} ▶`}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Back */}
      <button className="btn-purple" onClick={onPrev}
        style={{ position: 'absolute', bottom: 30, left: 50, fontSize: 16, padding: '12px 28px', background: 'rgba(255,255,255,0.7)', color: '#554865', borderRadius: 25, fontWeight: 600, border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        ← Back
      </button>

    </div>
  )
}
