'use client'
import { useState, useRef, useEffect, useMemo } from 'react'
import gsap from 'gsap'

interface Props { onNext: () => void; onPrev: () => void }

export default function FutureSelfPage({ onNext, onPrev }: Props) {
  const [opened, setOpened] = useState(false)
  
  const containerRef = useRef<HTMLDivElement>(null)
  const envelopeSceneRef = useRef<HTMLDivElement>(null)
  
  const envelopeBackRef = useRef<HTMLDivElement>(null)
  const envelopeFrontRef = useRef<HTMLDivElement>(null)
  
  const topFlapRef = useRef<HTMLDivElement>(null)
  const stringSealRef = useRef<HTMLDivElement>(null)
  const noteRef = useRef<HTMLDivElement>(null)
  
  const buttonRef = useRef<HTMLButtonElement>(null)
  const nextButtonRef = useRef<HTMLButtonElement>(null)

  const particles = useMemo(() => {
    return Array.from({ length: 35 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 14 + 10,
      type: Math.random() > 0.6 ? '❤' : '✨',
      color: Math.random() > 0.6 ? '#ff7b93' : '#ffd700',
      opacity: Math.random() * 0.4 + 0.2
    }))
  }, [])

  const fallingItems = useMemo(() => {
    const icons = ['❤', '✨', '🌸', '💌', '🎈']
    const colors = ['#ff7b93', '#ffd700', '#f6ad55', '#fc8181', '#f687b3']
    return Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      duration: `${10 + Math.random() * 10}s`,
      size: 14 + Math.random() * 16,
      icon: icons[i % icons.length],
      color: colors[i % colors.length],
      opacity: 0.2 + Math.random() * 0.4
    }))
  }, [])

  useEffect(() => {
    // Background Particles Animation
    gsap.to('.bg-particle', {
      y: '-=40',
      x: '+=20',
      rotation: '+=30',
      duration: 'random(3, 5)',
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      stagger: { each: 0.1, from: 'random' }
    })

    // Floating animation for side 3D items
    gsap.to('.floating-item-3d', {
      y: '+=12',
      rotation: 'random(-3, 3)',
      duration: 'random(3, 4)',
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      stagger: 0.2
    })

    // Initial entrance animation
    gsap.fromTo(envelopeSceneRef.current, 
      { y: 100, opacity: 0, rotateZ: -5 }, 
      { y: 0, opacity: 1, rotateZ: 0, duration: 1.4, ease: 'back.out(1.2)' }
    )
    
    // Continuous floating animation (we attach it to the scene wrapper)
    gsap.to(envelopeSceneRef.current, {
      y: '+=15',
      rotation: '+=1',
      duration: 3.5,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut'
    })

    // 3D Tilt Effect on mousemove
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || opened) return
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      
      const xPos = (clientX / innerWidth - 0.5) * 2 
      const yPos = (clientY / innerHeight - 0.5) * 2

      gsap.to(envelopeSceneRef.current, {
        rotateY: xPos * 12,
        rotateX: -yPos * 12,
        duration: 1,
        ease: 'power2.out',
        transformPerspective: 1200
      })

      // Tilt left and right floating 3D groups
      gsap.to('.floating-item-3d', {
        rotateY: (i) => i === 0 ? 15 + xPos * 15 : -15 + xPos * 15,
        rotateX: 10 - yPos * 15,
        x: xPos * 10,
        y: yPos * 10,
        duration: 1.2,
        ease: 'power2.out',
        transformPerspective: 1000
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [opened])

  const handleOpen = () => {
    if (opened) return
    setOpened(true)
    
    // Stop floating + tilt
    gsap.killTweensOf(envelopeSceneRef.current)
    gsap.to(envelopeSceneRef.current, { rotateX: 0, rotateY: 0, rotation: 0, duration: 0.5 })
    
    const tl = gsap.timeline()
    
    // 0. Hide open button
    tl.to(buttonRef.current, { scale: 0, opacity: 0, duration: 0.25, ease: 'back.in(1.5)' }, 0)
    
    // 1. Fade seal out
    tl.to(stringSealRef.current, { opacity: 0, scale: 0.85, duration: 0.35, ease: 'power2.in' }, 0)
    
    // 2. Flap opens — rotates backward 180deg
    tl.to(topFlapRef.current, { rotateX: 180, duration: 0.65, ease: 'power2.inOut' }, 0.3)
    tl.set(topFlapRef.current, { zIndex: 0 }, 0.6) // flap goes behind note
    
    // 3. Note fades in and slides UPWARD out of envelope pocket
    //    Note starts at translateY(100px). We animate to translateY(-220px) = fully extracted above envelope.
    tl.to(noteRef.current, { opacity: 1, duration: 0.15 }, 0.6)
    tl.to(noteRef.current, { 
      y: -260,        // slide up out of the pocket
      duration: 0.85, 
      ease: 'power2.out' 
    }, 0.7)
    
    // 4. Envelope body drops away elegantly
    tl.to([envelopeBackRef.current, envelopeFrontRef.current], {
      y: 500,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.in'
    }, 1.3)
    
    // 5. Note glides to screen center and scales up for reading
    tl.to(noteRef.current, {
      y: -90,
      x: 0,
      scale: window.innerWidth < 768 ? 1.05 : 1.25,
      rotateZ: 0,
      boxShadow: '0 20px 55px rgba(0,0,0,0.13)',
      duration: 1.0,
      ease: 'back.out(1.05)'
    }, 1.8)

    // 6. Show Next button
    tl.fromTo(nextButtonRef.current, 
      { scale: 0, opacity: 0, y: 20 }, 
      { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.5)', display: 'flex' }, 
      2.5
    )
  }

  return (
    <div ref={containerRef} className="card" style={{ 
      position: 'fixed',
      top: 0, left: 0, width: '100vw', height: '100vh',
      background: 'radial-gradient(ellipse at 60% 40%, #fff1f4 0%, #fce8f0 60%, #f8dff0 100%)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>
      {/* Animated Particles Background */}
      {particles.map(p => (
        <div key={p.id} className="bg-particle" style={{
          position: 'absolute',
          left: `${p.x}vw`,
          top: `${p.y}vh`,
          fontSize: p.size,
          color: p.color,
          opacity: p.opacity,
          pointerEvents: 'none',
          zIndex: 0
        }}>
          {p.type}
        </div>
      ))}

      {/* Falling Items */}
      {fallingItems.map((item) => (
        <div
          key={item.id}
          className="falling-item"
          style={{
            position: 'absolute',
            top: '-5%',
            left: item.left,
            fontSize: item.size,
            color: item.color,
            opacity: item.opacity,
            pointerEvents: 'none',
            zIndex: 1,
            animation: `driftFall ${item.duration} linear infinite`,
            animationDelay: item.delay,
            willChange: 'transform, opacity'
          }}
        >
          {item.icon}
        </div>
      ))}

      {/* Left side floating 3D elements */}
      <div 
        className="floating-item-3d" 
        style={{
          position: 'absolute',
          left: '6%',
          bottom: '15%',
          width: 150,
          height: 180,
          zIndex: 4,
          perspective: 1000
        }}
      >
        <div style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transform: 'rotateY(15deg) rotateX(10deg)'
        }}>
          {/* Polaroid 1 */}
          <div style={{
            position: 'absolute',
            width: 110, height: 130,
            background: '#fff',
            boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
            borderRadius: 4,
            padding: 8,
            transform: 'rotate(-8deg) translateZ(10px)',
          }}>
            <div style={{ width: '100%', height: '75%', background: '#ffafcc', borderRadius: 2 }} />
            <p style={{ fontFamily: 'Caveat', fontSize: 16, margin: '6px 0 0 0', textAlign: 'center', color: '#4a5568' }}>best days 💖</p>
          </div>
          {/* Polaroid 2 */}
          <div style={{
            position: 'absolute',
            width: 110, height: 130,
            background: '#fff',
            boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
            borderRadius: 4,
            padding: 8,
            transform: 'rotate(8deg) translateZ(25px) translate(20px, 15px)',
          }}>
            <div style={{ width: '100%', height: '75%', background: '#a2d2ff', borderRadius: 2 }} />
            <p style={{ fontFamily: 'Caveat', fontSize: 16, margin: '6px 0 0 0', textAlign: 'center', color: '#4a5568' }}>you & me ✨</p>
          </div>
        </div>
      </div>

      {/* Right side floating 3D elements */}
      <div 
        className="floating-item-3d" 
        style={{
          position: 'absolute',
          right: '8%',
          bottom: '18%',
          width: 160,
          height: 160,
          zIndex: 4,
          perspective: 1000
        }}
      >
        <div style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transform: 'rotateY(-15deg) rotateX(10deg)'
        }}>
          {/* A cute cup of tea / tea bag floating */}
          <div style={{
            position: 'absolute',
            width: 90, height: 80,
            background: 'linear-gradient(135deg, #ffd1dc, #ffafcc)',
            borderRadius: '10px 10px 40px 40px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            transform: 'translateZ(30px) rotate(5deg) translate(20px, 40px)'
          }}>
            {/* Cup Handle */}
            <div style={{
              position: 'absolute',
              right: -15, top: 15,
              width: 25, height: 40,
              border: '6px solid #ffafcc',
              borderRadius: '50%',
              zIndex: -1
            }} />
            {/* Steam waves */}
            <div style={{
              position: 'absolute', top: -20, left: 25,
              fontSize: 18, color: '#ffb3c1',
              animation: 'pulse 1.8s infinite alternate'
            }}>☕</div>
          </div>
          {/* A cute birthday cake slice or gift */}
          <div style={{
            position: 'absolute',
            width: 110, height: 70,
            background: '#ffc6ff',
            borderRadius: 4,
            boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
            transform: 'translateZ(10px) rotate(-5deg)'
          }}>
             {/* Ribbon stripe */}
             <div style={{ position: 'absolute', left: '45%', top: 0, bottom: 0, width: 12, background: '#ffd6ff' }} />
             <div style={{ position: 'absolute', left: 0, right: 0, top: '40%', height: 12, background: '#ffd6ff' }} />
             {/* Bow */}
             <div style={{
               position: 'absolute', top: -12, left: '40%',
               width: 24, height: 16, background: '#ffd6ff',
               borderRadius: '12px 12px 0 0'
             }} />
          </div>
        </div>
      </div>

      {/* Title — in flow, not absolute, so it never gets clipped */}
      <h2 style={{ 
        paddingTop: 48,
        fontFamily: 'Caveat, cursive', fontSize: 'clamp(32px, 4.5vw, 52px)', 
        color: '#2d3748', margin: 0, fontWeight: 700, zIndex: 10,
        whiteSpace: 'nowrap', textAlign: 'center', flexShrink: 0
      }}>
        A Note For Your Future Self <span style={{ color: '#ff7b93' }}>❤</span>
      </h2>

      {/* Envelope Stage — fills remaining space, centers the envelope */}
      <div style={{ 
        flex: 1,
        position: 'relative', width: '100%',
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        zIndex: 5,
      }}>
        {/* 
          ARCHITECTURE:
          envelopeSceneRef   — animates (float, tilt). Contains everything.
            envelopeBackRef  — the tan body + top flap. Drops away on open.
            noteRef          — the paper letter. Starts hidden inside pocket (translateY 100px),
                               slides out upward, then centers.
            envelopeFrontRef — left/right/bottom pocket flaps + seal. Drops away on open.
        */}
        <div 
          ref={envelopeSceneRef}
          style={{
            position: 'absolute',
            width: 340, height: 240,
            display: 'flex', justifyContent: 'center', alignItems: 'flex-end',
            zIndex: 2,
            transformStyle: 'preserve-3d'
          }}
        >
          {/* ENVELOPE BACK LAYER */}
          <div ref={envelopeBackRef} style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
            <div style={{
              position: 'absolute', inset: 0, borderRadius: 8,
              background: 'linear-gradient(160deg, #e8c99a 0%, #d6b07a 100%)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.12)'
            }} />
            
            {/* Top Flap */}
            <div ref={topFlapRef} style={{ 
              position: 'absolute', top: 0, left: 0, right: 0, height: '65%', 
              transformOrigin: 'top center', zIndex: 5, transformStyle: 'preserve-3d' 
            }}>
               <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden' }}>
                 <div style={{ width: '100%', height: '100%', background: 'linear-gradient(160deg, #f5e4c0 0%, #edd5a3 100%)', clipPath: 'polygon(0 0, 50% 92%, 100% 0)' }} />
               </div>
               <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateX(180deg)' }}>
                 <div style={{ width: '100%', height: '100%', background: 'linear-gradient(160deg, #e0c28a 0%, #d0af75 100%)', clipPath: 'polygon(0 0, 50% 92%, 100% 0)' }} />
               </div>
            </div>
          </div>

          {/* THE NOTE — starts at bottom of envelope scene (Y=100 means fully inside pocket) */}
          <div ref={noteRef} style={{
            position: 'absolute',
            bottom: 0,       /* anchored to bottom of scene container */
            left: '50%',
            transform: 'translateX(-50%) translateY(100px)', /* 100px = fully hidden inside pocket */
            background: '#fefcf3',
            width: 290, height: 340,
            borderRadius: 4,
            boxShadow: '0 8px 24px rgba(0,0,0,0.10)',
            padding: '36px 28px 28px 50px',
            zIndex: 2,
            opacity: 0,
            pointerEvents: opened ? 'auto' : 'none',
            willChange: 'transform, opacity'
          }}>
            {/* Notebook lines */}
            <div style={{
              position: 'absolute', top: 0, bottom: 0, left: 0, width: 24,
              background: 'radial-gradient(circle at 12px 20px, #fce4ec 5px, transparent 5.5px)',
              backgroundSize: '24px 38px', backgroundRepeat: 'repeat-y',
              borderRight: '2px solid rgba(255,140,170,0.25)'
            }} />
            {/* Top margin line */}
            <div style={{ position: 'absolute', top: 48, left: 0, right: 0, height: 1.5, background: 'rgba(255,150,180,0.2)' }} />
            {/* Corner tape */}
            <div style={{
              position: 'absolute', top: -10, right: 20, width: 60, height: 22,
              background: 'rgba(225, 205, 185, 0.75)', transform: 'rotate(22deg)',
              boxShadow: '0 2px 4px rgba(0,0,0,0.07)', borderRadius: 2
            }} />
            <div style={{ 
              fontFamily: 'Nunito, sans-serif', fontWeight: 600, color: '#4a5568', 
              fontSize: '15px', lineHeight: 1.85
            }}>
              <p style={{ margin: '0 0 20px 0' }}>You&apos;re going to do amazing things, I just know it.</p>
              <p style={{ margin: '0 0 20px 0' }}>On the days you feel lost, remember how strong, kind and powerful you are.</p>
              <p style={{ margin: 0 }}>I&apos;ll always be cheering for you!</p>
            </div>
            <div style={{ textAlign: 'center', marginTop: 24, color: '#ff7b93', fontSize: 22, animation: opened ? 'pulse 2s infinite' : 'none' }}>
              ❤
            </div>
          </div>

          {/* ENVELOPE FRONT LAYER */}
          <div ref={envelopeFrontRef} style={{ position: 'absolute', inset: 0, zIndex: 3 }}>
            {/* Left pocket flap */}
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '57%', pointerEvents: 'none' }}>
               <div style={{ width: '100%', height: '100%', background: 'linear-gradient(to right, #e6c48a, #ddb870)', clipPath: 'polygon(0 0, 100% 50%, 0 100%)', borderRadius: '8px 0 0 8px' }} />
            </div>
            {/* Right pocket flap */}
            <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '57%', pointerEvents: 'none' }}>
               <div style={{ width: '100%', height: '100%', background: 'linear-gradient(to left, #e6c48a, #ddb870)', clipPath: 'polygon(100% 0, 0 50%, 100% 100%)', borderRadius: '0 8px 8px 0' }} />
            </div>
            {/* Bottom pocket flap */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '62%', pointerEvents: 'none' }}>
               <div style={{ width: '100%', height: '100%', background: 'linear-gradient(to top, #f0d8a8, #e8ca90)', clipPath: 'polygon(0 100%, 50% 0, 100% 100%)', borderRadius: '0 0 8px 8px' }} />
            </div>

            {/* Seal / Clickable area */}
            <div 
              ref={stringSealRef}
              onClick={handleOpen}
              onMouseEnter={() => !opened && gsap.to(envelopeSceneRef.current, { scale: 1.04, duration: 0.3, ease: 'power2.out' })}
              onMouseLeave={() => !opened && gsap.to(envelopeSceneRef.current, { scale: 1, duration: 0.3, ease: 'power2.out' })}
              style={{ position: 'absolute', inset: 0, zIndex: 6, cursor: opened ? 'default' : 'pointer' }}
            >
              {/* Twine strings */}
              <div style={{ position: 'absolute', top: 0, bottom: 0, left: '25%', width: 2, background: 'rgba(160,110,50,0.5)' }} />
              <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 2, background: 'rgba(160,110,50,0.5)' }} />
              {/* Bow knot center */}
              <div style={{ position: 'absolute', top: '50%', left: '25%', transform: 'translate(-50%, -50%)' }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#a07040', margin: 'auto' }} />
                <div style={{ position: 'absolute', top: -20, left: -14, width: 18, height: 26, border: '2px solid #a07040', borderRadius: '18px 18px 0 18px', transform: 'rotate(22deg)' }} />
                <div style={{ position: 'absolute', top: -20, left: 5, width: 18, height: 26, border: '2px solid #a07040', borderRadius: '18px 18px 18px 0', transform: 'rotate(-22deg)' }} />
              </div>

              {/* Sticky note label */}
              <div style={{
                position: 'absolute', top: '18%', left: '34%',
                width: 160, height: 155,
                background: '#fffdf0',
                transform: 'rotate(-4deg)',
                boxShadow: '2px 6px 18px rgba(0,0,0,0.10)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '12px', textAlign: 'center'
              }}>
                <div style={{
                  position: 'absolute', top: -12, left: '50%',
                  transform: 'translateX(-50%) rotate(2deg)',
                  width: 50, height: 20, background: 'rgba(225, 205, 175, 0.8)',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.06)', borderRadius: 2
                }} />
                <p style={{ fontFamily: 'Caveat, cursive', color: '#db6c7b', fontSize: '21px', lineHeight: 1.35, fontWeight: 600, margin: 0 }}>
                  Open this whenever you need a little reminder.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ position: 'absolute', bottom: '8%', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        <button 
          ref={buttonRef} onClick={handleOpen}
          style={{ 
            background: 'linear-gradient(90deg, #ff7b93, #ff94a7)',
            color: 'white', border: 'none', borderRadius: 30,
            padding: '15px 40px', fontSize: '17px', fontWeight: 700,
            fontFamily: 'Nunito, sans-serif', cursor: 'pointer',
            boxShadow: '0 8px 25px rgba(255, 123, 147, 0.4)',
            display: opened ? 'none' : 'flex', alignItems: 'center', gap: 10,
            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(255, 123, 147, 0.5)' }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 123, 147, 0.4)' }}
        >
          Open The Note 💌
        </button>
        <button 
          ref={nextButtonRef} onClick={onNext}
          style={{ 
            background: 'linear-gradient(90deg, #ff7b93, #ff94a7)',
            color: 'white', border: 'none', borderRadius: 30,
            padding: '15px 40px', fontSize: '17px', fontWeight: 700,
            fontFamily: 'Nunito, sans-serif', cursor: 'pointer',
            boxShadow: '0 8px 25px rgba(255, 123, 147, 0.4)',
            display: 'none', alignItems: 'center', gap: 10,
            opacity: 0,
            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(255, 123, 147, 0.5)' }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 123, 147, 0.4)' }}
        >
          Next Surprise →
        </button>
      </div>

      <button onClick={onPrev} style={{ 
        position: 'absolute', bottom: 28, left: 36, zIndex: 10,
        background: 'rgba(255, 255, 255, 0.6)', border: 'none',
        padding: '10px 22px', borderRadius: 20, color: '#718096',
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
        @keyframes driftFall {
          0% {
            transform: translateY(-20px) translateX(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(105vh) translateX(80px) rotate(360deg);
            opacity: 0;
          }
        }
        @media (max-width: 900px) {
          .floating-item-3d {
            display: none !important;
          }
        }
      `}</style>
    </div>
  )
}
