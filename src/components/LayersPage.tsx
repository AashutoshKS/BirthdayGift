'use client'
import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Canvas } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'

interface Props { onNext: () => void; onPrev: () => void; playSFX: (url: string) => void; toggleMusic?: () => void; isPlaying?: boolean }

const CONFETTI_COLORS = ['#9fb1eb', '#f6a5c0', '#a0e2ce', '#f3d88b', '#c492e8', '#ffb347', '#87ceeb']
const CONFETTI_DATA = Array.from({ length: 55 }, (_, i) => ({
  id: i,
  x: (i * 3.7 + 7) % 100,
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  size: 7 + (i % 4) * 4,
  delay: (i * 0.12) % 5,
  duration: 4 + (i % 3) * 2,
  shape: i % 3 === 0 ? 'circle' : i % 3 === 1 ? 'square' : 'rect',
  rotation: (i * 53) % 360
}))

const layers = [
  {
    id: 1,
    label: '1',
    layerName: 'Layer 1',
    color: '#ffd1d1',
    title: 'The Launchpad!',
    message: 'Happy birthday memsaab... idk how it will make ya feel at this moment.. its just i wanted to do what i did so yea.. seat ki peeti baandh loo.. kuch crazy hone wala hai',
  },
  {
    id: 2,
    label: '2',
    layerName: 'Layer 2',
    color: '#ffdfb3',
    title: 'The Beginning..',
    message: 'I still remember the first day we had our first chat.. I was numb! I suck at talking but the way u used to respond was something which i cannot explain..not even in front of you so I am writing here.. haha',
  },
  {
    id: 3,
    label: '3',
    layerName: 'Layer 3',
    color: '#fff2b2',
    title: 'Across Midway',
    message: 'Yeah and what else... could not stop myself to come to ya after seeing uh sitting alone in the class and both of us know how much we did "jhall maarna" of college.. xD',
  },
  {
    id: 4,
    label: '4',
    layerName: 'Layer 4',
    color: '#c4fad1',
    title: 'Interval',
    message: 'Yeah like I said I suck at talking.. a few days of overthinking that went by my head and how fool of me that I did not even say hey properly after that.. PG jaake post regretss.. ehhh! I hat mehh..',
  },
  {
    id: 5,
    label: 'Final',
    layerName: 'Final',
    color: '#d6bbfd',
    title: 'END is BEGINNING',
    message: 'Tanisha you are amazing the way you talk you present yourself the way you do whatever you do is so so cool... \n\nHappy Birthday Bud!!',
  },
]

export default function LayersPage({ onNext, onPrev, playSFX }: Props) {
  const [unlocked, setUnlocked] = useState(0)
  const [viewed, setViewed] = useState(0)
  const [isNoteOpen, setIsNoteOpen] = useState(false)
  const [bursts, setBursts] = useState<{ id: number; color: string; shape: string }[]>([])
  const current = layers[viewed]
  
  const container = useRef<HTMLDivElement>(null)
  const playedWowRef = useRef(false)

  const playWow = () => {
    if (!playedWowRef.current) {
      playedWowRef.current = true
      playSFX('https://api.memes.co.in/media/memesvideo/sound/wow_5kP2CyP.mp3')
    }
  }

  useEffect(() => {
    playWow()
  }, [])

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
      // Trigger confetti burst before going next!
      const newBursts = Array.from({ length: 100 }, (_, i) => ({ 
        id: i, 
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        shape: i % 3 === 0 ? 'circle' : i % 3 === 1 ? 'square' : 'rect'
      }))
      setBursts(newBursts)
      setTimeout(() => {
        const cx = window.innerWidth / 2
        const by = window.innerHeight + 30
        newBursts.forEach((b) => {
          gsap.fromTo(`.burst-${b.id}`,
            { x: cx, y: by, scale: 0, rotation: 0, opacity: 1 },
            {
              x: cx + (Math.random() - 0.5) * window.innerWidth * 1.4,
              y: by - Math.random() * window.innerHeight * 1.4,
              scale: Math.random() * 1.8 + 0.4,
              rotation: Math.random() * 900,
              opacity: 0,
              duration: 1.4 + Math.random() * 2,
              ease: 'power3.out'
            }
          )
        })
        setTimeout(onNext, 1800)
      }, 50)
    }
  }

  const handleEnvelopeClick = (index: number) => {
    if (index <= unlocked) {
      setViewed(index)
      setIsNoteOpen(true)
      if (index === 0) {
        playWow()
      }
      gsap.fromTo('.note-content', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.5)' })
      
      setTimeout(() => {
        const noteContainer = document.querySelector('.note-container');
        if (noteContainer) {
          noteContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  }

  return (
    <div ref={container} className="card" style={{ background: '#e6dbfb', minHeight: '100vh', position: 'relative' }}>
      
      {/* Falling Confetti Paper Wraps */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        {CONFETTI_DATA.map(p => (
          <div key={p.id} style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: -60,
            width: p.shape === 'rect' ? p.size * 2 : p.size,
            height: p.size,
            borderRadius: p.shape === 'circle' ? '50%' : 2,
            background: p.color,
            opacity: 0.85,
            animation: `confettiFall ${p.duration}s ${p.delay}s linear infinite`,
            transform: `rotate(${p.rotation}deg)`
          }} />
        ))}
      </div>

      {/* Burst Confetti (on Finish) */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 20 }}>
        {bursts.map(b => (
          <div key={b.id} className={`burst-${b.id}`} style={{
            position: 'absolute', top: 0, left: 0,
            width: b.shape === 'rect' ? 24 : 14,
            height: 14,
            borderRadius: b.shape === 'circle' ? '50%' : 2,
            background: b.color,
            opacity: 0
          }} />
        ))}
      </div>
      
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
        padding: '20px 40px 140px 40px',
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
        <div className={`note-container ${isNoteOpen ? 'mobile-open' : ''}`} style={{ position: 'relative', marginTop: 20, perspective: 1000 }}>
          <div style={{
            position: 'relative',
            width: 'clamp(380px, 45vw, 550px)',
            minHeight: 480,
            background: '#fffbf0',
            borderRadius: 12,
            boxShadow: '4px 12px 40px rgba(0,0,0,0.15)',
            padding: '70px 50px 80px 80px',
          }}>
            {/* Close button for mobile note popup */}
            <button 
              className="mobile-close-btn"
              onClick={() => setIsNoteOpen(false)}
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                background: 'rgba(0,0,0,0.05)',
                border: 'none',
                width: 32,
                height: 32,
                borderRadius: '50%',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: 20,
                color: '#8a6a3a',
                zIndex: 100
              }}
            >
              &times;
            </button>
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
            <div className="note-action-btn-wrapper">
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
                  e.currentTarget.style.transform = 'scale(1.08) translateY(-4px)'; 
                  e.currentTarget.style.background = '#a870ea';
                  e.currentTarget.style.boxShadow = '0 12px 28px rgba(184, 134, 238, 0.6)';
                }}
                onMouseLeave={(e) => { 
                  e.currentTarget.style.transform = 'scale(1) translateY(0)'; 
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
        style={{ position: 'fixed', bottom: 20, left: 20, fontSize: 16, padding: '12px 28px', background: 'rgba(255,255,255,0.7)', color: '#554865', borderRadius: 25, fontWeight: 600, border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', zIndex: 50 }}>
        ← Back
      </button>

    </div>
  )
}
