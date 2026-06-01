'use client'
import { useRef, useEffect, useMemo, useState } from 'react'
import gsap from 'gsap'

interface Props { onNext: () => void; onPrev: () => void }

// Helper component for floating clouds
const CloudFluff = ({ bottom, left, right, size, opacity = 1, delay = 0 }: any) => {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    gsap.to(ref.current, {
      y: '+=12',
      duration: 3 + Math.random() * 2,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      delay
    })
  }, [delay])
  
  return (
    <div ref={ref} style={{
      position: 'absolute', bottom, left, right,
      width: size, height: size,
      borderRadius: '50%',
      background: 'linear-gradient(180deg, rgba(185, 120, 225, 0.95) 0%, rgba(135, 65, 175, 1) 100%)',
      opacity,
      boxShadow: 'inset 0 15px 30px rgba(255,255,255,0.12)'
    }} />
  )
}

export default function FinalSurprisePage({ onNext, onPrev }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const lightsRef = useRef<SVGSVGElement>(null)
  const modalRef = useRef<HTMLDivElement>(null)
  const [showModal, setShowModal] = useState(false)

  const handleSurpriseClick = () => {
    setShowModal(true)
    // Animate the modal in
    setTimeout(() => {
      if (!modalRef.current) return
      gsap.fromTo(modalRef.current,
        { scale: 0.6, opacity: 0, y: 40 },
        { scale: 1, opacity: 1, y: 0, duration: 0.55, ease: 'back.out(1.8)' }
      )
    }, 10)
  }

  const handleCloseModal = () => {
    if (!modalRef.current) return
    gsap.to(modalRef.current, {
      scale: 0.7, opacity: 0, y: 30, duration: 0.3, ease: 'back.in(1.5)',
      onComplete: () => setShowModal(false)
    })
  }

  // Generate deterministic but random-looking glitter positions
  const glitter = useMemo(() => Array.from({ length: 45 }, (_, i) => ({
    left: (i * 17.3) % 100,
    top: (i * 23.7) % 100,
    size: i % 2 === 0 ? '+' : '.',
    scale: 0.6 + (i % 5) * 0.2,
    opacity: 0.2 + (i % 4) * 0.15,
    duration: 2 + (i % 3) * 1.5,
    delay: (i % 5) * 0.5
  })), [])

  useEffect(() => {
    // Float the letter card in smoothly
    gsap.fromTo(cardRef.current, 
      { y: 50, opacity: 0, rotateZ: -5, scale: 0.9 }, 
      { y: 0, opacity: 1, rotateZ: -2, scale: 1, duration: 1.5, ease: 'back.out(1.2)' }
    )
    
    // Gentle continuous hover for the card
    gsap.to(cardRef.current, {
      y: '+=8',
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut'
    })

    // Swinging Fairy Lights
    gsap.fromTo(lightsRef.current,
      { rotateZ: -0.5, transformOrigin: 'top center' },
      { rotateZ: 0.5, duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut' }
    )

    // Pulsating Glowing Bulbs
    gsap.to('.bulb-glow', {
      opacity: 0.45,
      scale: 1.2,
      duration: 1.5,
      stagger: { each: 0.3, yoyo: true, repeat: -1 },
      ease: 'sine.inOut',
      transformOrigin: 'center center'
    })

    // 3D Parallax Mouse Tracking
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      
      const xPos = (clientX / innerWidth - 0.5) * 2 
      const yPos = (clientY / innerHeight - 0.5) * 2

      // Card 3D Tilt
      gsap.to(cardRef.current, {
        rotateY: xPos * 8,
        rotateX: -yPos * 8,
        duration: 1,
        ease: 'power2.out',
        transformPerspective: 1000
      })

      // Background Clouds Parallax Shift
      gsap.to('.clouds-parallax', {
        x: -xPos * 15,
        y: -yPos * 10,
        duration: 1.5,
        ease: 'power2.out'
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div ref={containerRef} className="card" style={{ 
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      background: 'radial-gradient(circle at 50% 30%, #763b87 0%, #522769 50%, #301444 100%)',
      overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      
      {/* Glitter Stars & Firefly Bugs */}
      {glitter.map((g, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${g.left}%`, top: `${g.top}%`,
          color: '#ffefa0',
          fontSize: g.size === '+' ? `${18 * g.scale}px` : `${32 * g.scale}px`,
          opacity: g.opacity,
          animation: `twinkle ${g.duration}s ease-in-out infinite alternate ${g.delay}s`,
          textShadow: '0 0 6px rgba(255, 239, 160, 0.9)',
          fontFamily: 'sans-serif',
          lineHeight: 0,
          pointerEvents: 'none'
        }}>
          {g.size}
        </div>
      ))}

      {/* Fairy Lights SVG String */}
      <svg ref={lightsRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '30vh', pointerEvents: 'none', zIndex: 1 }} preserveAspectRatio="none" viewBox="0 0 1000 150">
        {/* Wires */}
        <path d="M-50,20 Q150,110 350,30 Q550,120 750,40 Q900,110 1050,30" fill="none" stroke="rgba(255,240,180,0.3)" strokeWidth="1.5" />
        <path d="M-50,60 Q100,10 250,50 Q450,130 650,20 Q850,70 1050,50" fill="none" stroke="rgba(255,240,180,0.15)" strokeWidth="1" />
        
        {/* Light Bulbs */}
        {[
          {x: 50, y: 55}, {x: 180, y: 78}, {x: 280, y: 55}, {x: 350, y: 30},
          {x: 450, y: 75}, {x: 550, y: 88}, {x: 650, y: 70}, {x: 750, y: 40},
          {x: 850, y: 80}, {x: 950, y: 65}, {x: 120, y: 25}, {x: 600, y: 50}
        ].map((pos, i) => (
          <g key={i}>
            <line x1={pos.x} y1={pos.y - 12} x2={pos.x} y2={pos.y} stroke="rgba(255,240,180,0.5)" strokeWidth="1.5" />
            <circle cx={pos.x} cy={pos.y} r="3" fill="#ffefa0" />
            <circle cx={pos.x} cy={pos.y} r="12" fill="#ffefa0" opacity="0.35" filter="blur(4px)" className="bulb-glow" style={{ transformBox: 'fill-box' }} />
            <circle cx={pos.x} cy={pos.y} r="28" fill="#ffefa0" opacity="0.15" filter="blur(8px)" />
          </g>
        ))}
      </svg>

      {/* Clouds Parallax Layer */}
      <div className="clouds-parallax" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        {/* Clouds Bottom Left */}
        <CloudFluff bottom={-80} left={-100} size={300} opacity={0.8} delay={0} />
        <CloudFluff bottom={-20} left={100} size={180} opacity={0.7} delay={0.5} />
        <CloudFluff bottom={40} left={-40} size={220} opacity={0.85} delay={1.2} />
        <CloudFluff bottom={-50} left={220} size={150} opacity={0.6} delay={0.8} />

        {/* Clouds Bottom Right */}
        <CloudFluff bottom={-100} right={-80} size={350} opacity={0.8} delay={0.2} />
        <CloudFluff bottom={30} right={30} size={240} opacity={0.85} delay={1.5} />
        <CloudFluff bottom={-30} right={180} size={170} opacity={0.7} delay={0.7} />
        <CloudFluff bottom={-10} right={280} size={130} opacity={0.5} delay={1.1} />
      </div>

      {/* The Paper Letter Card */}
      <div ref={cardRef} style={{
        position: 'relative',
        background: '#fcf6f9', // Pale pink-white paper
        width: 'clamp(320px, 85vw, 680px)',
        padding: 'clamp(40px, 5vw, 60px) clamp(30px, 4vw, 50px)',
        borderRadius: 4,
        boxShadow: '0 24px 60px rgba(0,0,0,0.25), inset 0 0 40px rgba(255,255,255,0.7)',
        transform: 'rotate(-2deg)', // Initial rotation, overridden by GSAP
        textAlign: 'center',
        zIndex: 10
      }}>
        <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 'clamp(32px, 4vw, 42px)', color: '#3d3338', margin: '0 0 16px 0', fontWeight: 600 }}>
          One Last Thing... <span style={{ color: '#ff7b9a', fontSize: '0.85em', verticalAlign: 'middle' }}>♡</span>
        </h2>
        
        <p style={{ fontFamily: 'Nunito, sans-serif', fontSize: 'clamp(14px, 1.5vw, 17px)', color: '#5d5358', fontWeight: 700, margin: '0 0 35px 0', letterSpacing: '0.2px' }}>
          You&apos;ve made so many days better just by being you.
        </p>

        <h1 style={{ fontFamily: 'Caveat, cursive', fontSize: 'clamp(52px, 6vw, 68px)', color: '#3d3338', margin: '0 0 25px 0', letterSpacing: '1px', fontWeight: 700 }}>
          Happy Birthday!
        </h1>

        <p style={{ fontFamily: 'Nunito, sans-serif', fontSize: 'clamp(15px, 1.8vw, 18px)', color: '#5d5358', fontWeight: 700, margin: '0 0 30px 0', lineHeight: 1.6, letterSpacing: '0.2px' }}>
          Keep shining, keep smiling and<br/>keep being YOU!
        </p>

        <svg viewBox="0 0 24 24" style={{ width: 56, height: 56, stroke: '#ff7b9a', strokeWidth: 2, fill: 'none', margin: '0 auto', display: 'block' }}>
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>

        {/* Overlapping Pill Button */}
        <button 
          onClick={handleSurpriseClick}
          style={{
            position: 'absolute',
            bottom: -24, 
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'linear-gradient(90deg, #b062c9, #974db0)',
            color: 'white',
            border: 'none',
            borderRadius: 30,
            padding: '14px 38px',
            fontSize: '16px',
            fontWeight: 800,
            fontFamily: 'Nunito, sans-serif',
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(136, 59, 163, 0.45), inset 0 2px 4px rgba(255,255,255,0.25)',
            whiteSpace: 'nowrap',
            transition: 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.2s ease',
            zIndex: 11
          }}
          onMouseEnter={(e) => { 
            e.currentTarget.style.transform = 'translateX(-50%) translateY(-3px)'; 
            e.currentTarget.style.boxShadow = '0 12px 28px rgba(136, 59, 163, 0.55), inset 0 2px 4px rgba(255,255,255,0.25)' 
          }}
          onMouseLeave={(e) => { 
            e.currentTarget.style.transform = 'translateX(-50%) translateY(0)'; 
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(136, 59, 163, 0.45), inset 0 2px 4px rgba(255,255,255,0.25)' 
          }}
        >
          Here&apos;s Your Surprise ✨
        </button>
      </div>

      {/* Back Button (Subtle, to not distract from the card) */}
      <button onClick={onPrev} style={{ 
        position: 'absolute', bottom: 30, left: 40, zIndex: 10,
        background: 'rgba(255, 255, 255, 0.15)', border: '1px solid rgba(255, 255, 255, 0.2)',
        padding: '10px 24px', borderRadius: 20, color: '#e0d0f0',
        fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s',
        fontFamily: 'Nunito, sans-serif', backdropFilter: 'blur(10px)'
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)' }}
      onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)' }}
      >
        ← Back
      </button>

      {/* NO-SURPRISE MODAL */}
      {showModal && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 50,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(30, 0, 50, 0.65)',
          backdropFilter: 'blur(6px)'
        }} onClick={handleCloseModal}>
          <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              background: 'linear-gradient(145deg, #2a0040, #3d0060)',
              border: '1.5px solid rgba(200, 140, 255, 0.35)',
              borderRadius: 24,
              padding: '48px 44px 40px',
              maxWidth: 460,
              width: '90vw',
              textAlign: 'center',
              boxShadow: '0 30px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(200,140,255,0.1), inset 0 1px 0 rgba(255,255,255,0.08)'
            }}
          >
            {/* Emoji top */}
            <div style={{ fontSize: 56, marginBottom: 18, lineHeight: 1 }}>😈</div>
            
            {/* Title */}
            <h3 style={{
              fontFamily: 'Caveat, cursive',
              fontSize: 38,
              color: '#e8b4ff',
              margin: '0 0 16px',
              fontWeight: 700,
              letterSpacing: '0.5px'
            }}>
              noo there is no surprise!
            </h3>

            {/* Message */}
            <p style={{
              fontFamily: 'Nunito, sans-serif',
              fontSize: 18,
              color: '#d4a8f0',
              lineHeight: 1.7,
              margin: '0 0 32px',
              fontWeight: 600
            }}>
              baaki ke baad me lena surprises...<br />
              <span style={{ color: '#f0c0ff', fontStyle: 'italic' }}>that&apos;s it for now!</span> muehehehehe 😏
            </p>

            {/* Divider */}
            <div style={{ width: 60, height: 2, background: 'linear-gradient(90deg, transparent, #b06adf, transparent)', margin: '0 auto 28px' }} />

            {/* Close button */}
            <button
              onClick={handleCloseModal}
              style={{
                background: 'linear-gradient(90deg, #b062c9, #8a3db0)',
                color: 'white', border: 'none', borderRadius: 30,
                padding: '13px 36px', fontSize: 16, fontWeight: 800,
                fontFamily: 'Nunito, sans-serif', cursor: 'pointer',
                boxShadow: '0 8px 22px rgba(136, 59, 163, 0.5)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                marginRight: 12
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 28px rgba(136,59,163,0.6)' }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 22px rgba(136,59,163,0.5)' }}
            >
              okay fine 🙄
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes twinkle {
          0% { transform: scale(1); opacity: 0.2; }
          100% { transform: scale(1.3); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
