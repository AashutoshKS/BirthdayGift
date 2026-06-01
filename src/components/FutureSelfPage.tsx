'use client'
import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'

interface Props { onNext: () => void; onPrev: () => void }

export default function FutureSelfPage({ onNext, onPrev }: Props) {
  const [opened, setOpened] = useState(false)
  
  const containerRef = useRef<HTMLDivElement>(null)
  const envelopeRef = useRef<HTMLDivElement>(null)
  const topFlapRef = useRef<HTMLDivElement>(null)
  const stringSealRef = useRef<HTMLDivElement>(null)
  const noteRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const nextButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    // Initial entrance animation
    gsap.fromTo(envelopeRef.current, 
      { y: 80, opacity: 0, rotateZ: -10 }, 
      { y: 0, opacity: 1, rotateZ: -2, duration: 1.4, ease: 'back.out(1.2)' }
    )
    
    // Continuous floating animation
    gsap.to(envelopeRef.current, {
      y: '+=15',
      rotation: '+=1.5',
      duration: 3.5,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut'
    })

    // 3D Tilt Effect on mousemove
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      
      const xPos = (clientX / innerWidth - 0.5) * 2 
      const yPos = (clientY / innerHeight - 0.5) * 2

      gsap.to(envelopeRef.current, {
        rotateY: xPos * 12,
        rotateX: -yPos * 12,
        duration: 1,
        ease: 'power2.out',
        transformPerspective: 1200
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleOpen = () => {
    if (opened) return
    setOpened(true)
    
    const isMobile = window.innerWidth < 768
    const offset = isMobile ? 0 : 320
    const envY = isMobile ? -220 : 0
    const noteY = isMobile ? 180 : 0
    
    const tl = gsap.timeline()
    
    // Hide 'Open' Button
    tl.to(buttonRef.current, { scale: 0, opacity: 0, duration: 0.3, ease: 'back.in(1.5)' }, 0)
    
    // 1. Break the seal
    tl.to(stringSealRef.current, { opacity: 0, scale: 0.8, y: 20, duration: 0.4, ease: 'power2.in' }, 0)
    
    // 2. Open top flap in 3D
    tl.to(topFlapRef.current, { rotateX: 180, duration: 0.7, ease: 'power2.inOut' }, 0.4)
    
    // As the flap passes 90 degrees, swap its z-index so it goes BEHIND the note!
    tl.set(topFlapRef.current, { zIndex: 1 }, 0.7)
    
    // 3. Fade in note and slide UP out of the envelope
    tl.to(noteRef.current, { opacity: 1, duration: 0.2 }, 0.7)
    tl.to(noteRef.current, { y: -260, scale: 0.85, duration: 0.7, ease: 'power2.out' }, 0.8)
    
    // 4. Envelope moves Left, Note moves Right (relative to envelope)
    tl.to(envelopeRef.current, {
      x: -offset,
      y: envY,
      rotateZ: -8,
      duration: 1.2,
      ease: 'power3.inOut'
    }, 1.6)
    
    tl.to(noteRef.current, {
      x: offset * 2, // Double offset because it's a child of the envelope!
      y: noteY,
      scale: 1,
      rotateZ: 6,
      duration: 1.2,
      ease: 'power3.inOut'
    }, 1.6)

    // 5. Show 'Next' Button
    tl.fromTo(nextButtonRef.current, 
      { scale: 0, opacity: 0, y: 30 }, 
      { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.5)', display: 'flex' }, 
      2.4
    )
  }

  return (
    <div ref={containerRef} className="card" style={{ 
      position: 'fixed',
      top: 0, left: 0, width: '100vw', height: '100vh',
      background: '#fcecf0',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      {/* Scattered background elements */}
      <div style={{ position: 'absolute', top: '10%', left: '15%', opacity: 0.6, fontSize: 14 }}>✦</div>
      <div style={{ position: 'absolute', top: '25%', right: '12%', opacity: 0.4, fontSize: 18, color: '#ff7b93' }}>❤</div>
      <div style={{ position: 'absolute', bottom: '15%', left: '8%', opacity: 0.3, fontSize: 24, color: '#ff7b93' }}>❤</div>
      <div style={{ position: 'absolute', bottom: '20%', right: '18%', opacity: 0.5, fontSize: 16 }}>✦</div>
      <div style={{ position: 'absolute', top: '40%', left: '5%', opacity: 0.5, fontSize: 12 }}>✨</div>
      <div style={{ position: 'absolute', top: '60%', right: '5%', opacity: 0.6, fontSize: 14 }}>✨</div>

      <h2 style={{ 
        position: 'absolute', top: '10%',
        fontFamily: 'Caveat, cursive', fontSize: 'clamp(36px, 5vw, 48px)', 
        color: '#2d3748', margin: 0, fontWeight: 700, zIndex: 10
      }}>
        A Note For Your Future Self <span style={{ color: '#ff7b93' }}>❤</span>
      </h2>

      {/* Stage for Envelope */}
      <div style={{ 
        position: 'relative', width: '100%', height: '60%',
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        zIndex: 5, marginTop: '2%'
      }}>
        
        {/* The Realistic Envelope (Contains the Note) */}
        <div 
          ref={envelopeRef}
          style={{
            position: 'absolute',
            width: 340, height: 340,
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            zIndex: 2,
            transformStyle: 'preserve-3d'
          }}
        >
          {/* Envelope Back (Inside) */}
          <div style={{
            position: 'absolute', inset: 0, borderRadius: 8,
            background: '#d6b996',
            boxShadow: '0 16px 40px rgba(0,0,0,0.1)',
            zIndex: 0
          }} />

          {/* Top Flap (Starts zIndex 5, flips open and goes to zIndex 1) */}
          <div ref={topFlapRef} style={{ 
            position: 'absolute', top: 0, left: 0, right: 0, height: '55%', 
            transformOrigin: 'top center', zIndex: 5, transformStyle: 'preserve-3d' 
          }}>
             <div style={{ position: 'absolute', inset: 0, filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.12))', backfaceVisibility: 'hidden' }}>
               <div style={{ width: '100%', height: '100%', background: '#f5e8d5', clipPath: 'polygon(0 0, 50% 100%, 100% 0)', borderRadius: '8px 8px 0 0' }} />
             </div>
             <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateX(180deg)' }}>
               <div style={{ width: '100%', height: '100%', background: '#e0c29f', clipPath: 'polygon(0 0, 50% 100%, 100% 0)', borderRadius: '8px 8px 0 0' }} />
             </div>
          </div>

          {/* Notebook Paper (Starts INSIDE the envelope pocket, scaled down slightly) */}
          <div ref={noteRef} style={{
            position: 'absolute',
            background: '#fcf6eb',
            width: 360, height: 380,
            borderRadius: 6,
            boxShadow: '0 12px 32px rgba(0,0,0,0.12), inset 0 0 20px rgba(255,255,255,0.5)',
            padding: '45px 30px 40px 55px',
            zIndex: 2, // Sits between Back (0/1) and Front (3)
            opacity: 0,
            transform: 'scale(0.7) translateY(40px)', // Starts smaller and lower inside the pocket
            pointerEvents: opened ? 'auto' : 'none'
          }}>
            <div style={{
              position: 'absolute', top: 0, bottom: 0, left: 0, width: 25,
              background: 'radial-gradient(circle at 12px 18px, #fcecf0 5px, transparent 5.5px)',
              backgroundSize: '25px 36px', backgroundRepeat: 'repeat-y',
              borderRight: '1.5px solid rgba(220, 200, 180, 0.5)'
            }} />
            <div style={{
              position: 'absolute', top: -10, right: -15, width: 70, height: 26,
              background: 'rgba(225, 205, 185, 0.8)', transform: 'rotate(25deg)',
              boxShadow: '0 2px 5px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.4)', borderRadius: 2
            }} />
            <div style={{ 
              fontFamily: 'Nunito, sans-serif', fontWeight: 700, color: '#4a5568', 
              fontSize: '16px', lineHeight: 1.9, letterSpacing: '0.3px'
            }}>
              <p style={{ margin: '0 0 24px 0' }}>You&apos;re going to do amazing things, I just know it.</p>
              <p style={{ margin: '0 0 24px 0' }}>On the days you feel lost, remember how strong, kind and powerful you are.</p>
              <p style={{ margin: '0 0 24px 0' }}>I&apos;ll always be cheering for you!</p>
            </div>
            <div style={{ textAlign: 'center', marginTop: 30, color: '#ff7b93', fontSize: 24, animation: opened ? 'pulse 2s infinite' : 'none' }}>
              ❤
            </div>
          </div>

          {/* Envelope Front Flaps (Left, Right, Bottom) */}
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '55%', filter: 'drop-shadow(2px 0 4px rgba(0,0,0,0.08))', zIndex: 3, pointerEvents: 'none' }}>
             <div style={{ width: '100%', height: '100%', background: '#ebd5b9', clipPath: 'polygon(0 0, 100% 50%, 0 100%)', borderRadius: '8px 0 0 8px' }} />
          </div>
          <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '55%', filter: 'drop-shadow(-2px 0 4px rgba(0,0,0,0.08))', zIndex: 3, pointerEvents: 'none' }}>
             <div style={{ width: '100%', height: '100%', background: '#ebd5b9', clipPath: 'polygon(100% 0, 0 50%, 100% 100%)', borderRadius: '0 8px 8px 0' }} />
          </div>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '60%', filter: 'drop-shadow(0 -2px 4px rgba(0,0,0,0.1))', zIndex: 4, pointerEvents: 'none' }}>
             <div style={{ width: '100%', height: '100%', background: '#f0dec4', clipPath: 'polygon(0 100%, 50% 0, 100% 100%)', borderRadius: '0 0 8px 8px' }} />
          </div>

          {/* Seal Layer (String and Taped Note) */}
          <div 
            ref={stringSealRef}
            onClick={handleOpen}
            onMouseEnter={(e) => !opened && gsap.to(envelopeRef.current, { scale: 1.05, duration: 0.3, ease: 'power2.out' })}
            onMouseLeave={(e) => !opened && gsap.to(envelopeRef.current, { scale: 1, duration: 0.3, ease: 'power2.out' })}
            style={{ position: 'absolute', inset: 0, zIndex: 6, cursor: opened ? 'default' : 'pointer' }}
          >
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: '25%', width: 2.5, background: '#c8a67d', boxShadow: '1px 0 3px rgba(0,0,0,0.2)' }} />
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 2.5, background: '#c8a67d', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
            
            <div style={{ position: 'absolute', top: '50%', left: '25%', transform: 'translate(-50%, -50%)', width: 8, height: 8, borderRadius: '50%', background: '#b89265' }}>
              <div style={{ position: 'absolute', top: -22, left: -16, width: 20, height: 28, border: '2.5px solid #b89265', borderRadius: '20px 20px 0 20px', transform: 'rotate(25deg)' }} />
              <div style={{ position: 'absolute', top: -22, left: 4, width: 20, height: 28, border: '2.5px solid #b89265', borderRadius: '20px 20px 20px 0', transform: 'rotate(-25deg)' }} />
              <div style={{ position: 'absolute', top: 5, left: -24, width: 24, height: 14, border: '2.5px solid #b89265', borderRadius: '20px 0 20px 20px', transform: 'rotate(-15deg)' }} />
              <div style={{ position: 'absolute', top: 5, left: 6, width: 24, height: 14, border: '2.5px solid #b89265', borderRadius: '0 20px 20px 20px', transform: 'rotate(15deg)' }} />
            </div>
            
            <div style={{
              position: 'absolute', top: '22%', left: '35%',
              width: 170, height: 170,
              background: '#fbf7ed', transform: 'rotate(-5deg)',
              boxShadow: '3px 8px 20px rgba(0,0,0,0.12), inset 0 0 10px rgba(0,0,0,0.02)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '15px', textAlign: 'center'
            }}>
              <div style={{
                position: 'absolute', top: -14, left: '45%',
                transform: 'translateX(-50%) rotate(3deg)',
                width: 55, height: 26, background: 'rgba(225, 205, 185, 0.8)',
                boxShadow: '0 2px 4px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.4)', borderRadius: 2
              }} />
              <p style={{ fontFamily: 'Caveat, cursive', color: '#db6c7b', fontSize: '24px', lineHeight: 1.3, fontWeight: 600, margin: 0 }}>
                Open this whenever you need a little reminder.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: '10%', zIndex: 10 }}>
        <button 
          ref={buttonRef} onClick={handleOpen}
          style={{ 
            background: 'linear-gradient(90deg, #ff7b93, #ff94a7)',
            color: 'white', border: 'none', borderRadius: 30,
            padding: '16px 42px', fontSize: '18px', fontWeight: 700,
            fontFamily: 'Nunito, sans-serif', cursor: 'pointer',
            boxShadow: '0 8px 25px rgba(255, 123, 147, 0.4), inset 0 2px 0 rgba(255,255,255,0.3)',
            display: opened ? 'none' : 'flex', alignItems: 'center', gap: 10,
            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(255, 123, 147, 0.5), inset 0 2px 0 rgba(255,255,255,0.3)' }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 123, 147, 0.4), inset 0 2px 0 rgba(255,255,255,0.3)' }}
        >
          Open The Note 💌
        </button>
        <button 
          ref={nextButtonRef} onClick={onNext}
          style={{ 
            background: 'linear-gradient(90deg, #ff7b93, #ff94a7)',
            color: 'white', border: 'none', borderRadius: 30,
            padding: '16px 42px', fontSize: '18px', fontWeight: 700,
            fontFamily: 'Nunito, sans-serif', cursor: 'pointer',
            boxShadow: '0 8px 25px rgba(255, 123, 147, 0.4), inset 0 2px 0 rgba(255,255,255,0.3)',
            display: 'none', alignItems: 'center', gap: 10,
            opacity: 0, transform: 'scale(0)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(255, 123, 147, 0.5), inset 0 2px 0 rgba(255,255,255,0.3)' }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 123, 147, 0.4), inset 0 2px 0 rgba(255,255,255,0.3)' }}
        >
          Next Surprise →
        </button>
      </div>

      <button onClick={onPrev} style={{ 
        position: 'absolute', bottom: 30, left: 40, zIndex: 10,
        background: 'rgba(255, 255, 255, 0.6)', border: 'none',
        padding: '10px 24px', borderRadius: 20, color: '#718096',
        fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s',
        fontFamily: 'Nunito, sans-serif', boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
      onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.6)'; e.currentTarget.style.transform = 'translateY(0)' }}
      >
        ← Back
      </button>

      <style>{`
        @keyframes pulse { 0% { transform: scale(1); } 50% { transform: scale(1.15); } 100% { transform: scale(1); } }
      `}</style>
    </div>
  )
}
