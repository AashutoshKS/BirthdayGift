'use client'
import { useRef, useEffect, useState, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'

interface FlameProps { isBlownOut: boolean }

function Flame({ isBlownOut }: FlameProps) {
  const flameRef = useRef<THREE.Group>(null)
  const lightRef = useRef<THREE.PointLight>(null)
  const glowLightRef = useRef<THREE.PointLight>(null)
  const spark1 = useRef<THREE.Mesh>(null)
  const spark2 = useRef<THREE.Mesh>(null)
  const spark3 = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (!flameRef.current) return

    if (isBlownOut) {
      flameRef.current.scale.lerp(new THREE.Vector3(0, 0, 0), 0.12)
      if (lightRef.current) lightRef.current.intensity = THREE.MathUtils.lerp(lightRef.current.intensity, 0, 0.12)
      if (glowLightRef.current) glowLightRef.current.intensity = THREE.MathUtils.lerp(glowLightRef.current.intensity, 0, 0.12)
      if (spark1.current) spark1.current.scale.set(0, 0, 0)
      if (spark2.current) spark2.current.scale.set(0, 0, 0)
      if (spark3.current) spark3.current.scale.set(0, 0, 0)
      return
    }

    // Strong dramatic flicker
    const flicker = Math.sin(t * 13) * 0.07 + Math.cos(t * 27) * 0.03 + Math.sin(t * 47) * 0.015
    const scaleX = 1 + flicker * 0.5
    const scaleY = 1 + Math.cos(t * 15) * 0.12 + Math.sin(t * 31) * 0.05
    const scaleZ = 1 + flicker * 0.5
    flameRef.current.scale.set(scaleX, scaleY, scaleZ)

    // Organic sway
    flameRef.current.rotation.z = Math.sin(t * 7) * 0.07 + Math.cos(t * 19) * 0.03
    flameRef.current.rotation.x = Math.cos(t * 5) * 0.04

    // Pulsing warm light
    const intensity = 5 + Math.sin(t * 18) * 1.2 + Math.cos(t * 33) * 0.6
    if (lightRef.current) lightRef.current.intensity = intensity
    if (glowLightRef.current) glowLightRef.current.intensity = intensity * 0.4

    // Rising sparks
    if (spark1.current) {
      const p1 = ((t * 0.7) % 1.0)
      spark1.current.position.set(Math.sin(t * 5) * 0.07, 0.15 + p1 * 1.0, Math.cos(t * 4) * 0.07)
      spark1.current.scale.setScalar((1.0 - p1) * 1.2)
    }
    if (spark2.current) {
      const p2 = (((t + 0.33) * 0.7) % 1.0)
      spark2.current.position.set(Math.cos(t * 6) * 0.07, 0.15 + p2 * 1.0, Math.sin(t * 5) * 0.07)
      spark2.current.scale.setScalar((1.0 - p2) * 1.2)
    }
    if (spark3.current) {
      const p3 = (((t + 0.66) * 0.7) % 1.0)
      spark3.current.position.set(Math.sin(t * 8) * 0.07, 0.15 + p3 * 1.0, Math.cos(t * 6) * 0.07)
      spark3.current.scale.setScalar((1.0 - p3) * 1.2)
    }
  })

  return (
    <group ref={flameRef} position={[0, 0.65, 0]}>
      {/* Main warm flame light */}
      <pointLight ref={lightRef} color="#ff8c00" intensity={5} distance={6} decay={1.5} />
      {/* Secondary fill glow low on candle body */}
      <pointLight ref={glowLightRef} color="#ff5500" intensity={2} distance={3} decay={2} position={[0, -0.6, 0]} />

      {/* Wide base glow disc */}
      <mesh position={[0, -0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.38, 32]} />
        <meshBasicMaterial color="#ff6600" transparent opacity={0.15} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
      </mesh>
      {/* Tight glow disc */}
      <mesh position={[0, -0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.22, 32]} />
        <meshBasicMaterial color="#ff8800" transparent opacity={0.35} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
      </mesh>

      {/* Outer teardrop flame shell - big cone base + sphere tip */}
      <mesh position={[0, 0.0, 0]}>
        <coneGeometry args={[0.22, 0.70, 16, 1, true]} />
        <meshBasicMaterial color="#ff3300" transparent opacity={0.6} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.48, 0]}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshBasicMaterial color="#ff3300" transparent opacity={0.5} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Middle flame - orange */}
      <mesh position={[0, 0.02, 0]}>
        <coneGeometry args={[0.165, 0.58, 16, 1, true]} />
        <meshBasicMaterial color="#ff8800" transparent opacity={0.8} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshBasicMaterial color="#ffaa00" transparent opacity={0.8} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Inner amber layer */}
      <mesh position={[0, 0.04, 0]}>
        <coneGeometry args={[0.11, 0.46, 16, 1, true]} />
        <meshBasicMaterial color="#ffcc00" transparent opacity={0.85} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.38, 0]}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshBasicMaterial color="#ffe033" transparent opacity={0.9} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Inner bright core - yellow-white */}
      <mesh position={[0, 0.06, 0]}>
        <coneGeometry args={[0.06, 0.34, 16, 1, true]} />
        <meshBasicMaterial color="#ffee88" transparent opacity={0.95} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.32, 0]}>
        <sphereGeometry args={[0.048, 16, 16]} />
        <meshBasicMaterial color="#fffacc" transparent opacity={1.0} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Blazing hot white core tip */}
      <mesh position={[0, 0.38, 0]}>
        <sphereGeometry args={[0.024, 12, 12]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={1.0} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Rising sparks */}
      <mesh ref={spark1}>
        <sphereGeometry args={[0.028, 8, 8]} />
        <meshBasicMaterial color="#ffaa33" transparent opacity={0.9} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh ref={spark2}>
        <sphereGeometry args={[0.022, 8, 8]} />
        <meshBasicMaterial color="#ff6600" transparent opacity={0.8} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh ref={spark3}>
        <sphereGeometry args={[0.018, 8, 8]} />
        <meshBasicMaterial color="#ffdd44" transparent opacity={0.9} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  )
}

function CandleModel({ isBlownOut }: FlameProps) {
  // Generate cream blobs for top and bottom tiers
  const topCreamBlobs = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => {
      const angle = (i / 12) * Math.PI * 2
      const radius = 0.41
      return (
        <mesh key={`tc-${i}`} position={[Math.sin(angle) * radius, 0.36, Math.cos(angle) * radius]} castShadow>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>
      )
    })
  }, [])

  const bottomCreamBlobs = useMemo(() => {
    return Array.from({ length: 18 }).map((_, i) => {
      const angle = (i / 18) * Math.PI * 2
      const radius = 0.65
      return (
        <mesh key={`bc-${i}`} position={[Math.sin(angle) * radius, -0.07, Math.cos(angle) * radius]} castShadow>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>
      )
    })
  }, [])

  // Sprinkles on top tier
  const topSprinkles = useMemo(() => {
    const colors = ['#ff6b6b', '#ffd23f', '#10ac84', '#2e86de', '#ee5253', '#f368e0']
    return Array.from({ length: 25 }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2
      const radius = 0.1 + Math.random() * 0.28
      const col = colors[i % colors.length]
      return (
        <mesh 
          key={`ts-${i}`} 
          position={[Math.sin(angle) * radius, 0.38, Math.cos(angle) * radius]} 
          rotation={[Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]}
          castShadow
        >
          <cylinderGeometry args={[0.01, 0.01, 0.05, 6]} />
          <meshStandardMaterial color={col} roughness={0.4} />
        </mesh>
      )
    })
  }, [])

  // Sprinkles on bottom tier
  const bottomSprinkles = useMemo(() => {
    const colors = ['#ff6b6b', '#ffd23f', '#10ac84', '#2e86de', '#ee5253', '#f368e0']
    return Array.from({ length: 40 }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2
      const radius = 0.48 + Math.random() * 0.15
      const col = colors[i % colors.length]
      return (
        <mesh 
          key={`bs-${i}`} 
          position={[Math.sin(angle) * radius, -0.05, Math.cos(angle) * radius]} 
          rotation={[Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]}
          castShadow
        >
          <cylinderGeometry args={[0.012, 0.012, 0.06, 6]} />
          <meshStandardMaterial color={col} roughness={0.4} />
        </mesh>
      )
    })
  }, [])

  return (
    <group position={[0, -0.3, 0]}>
      {/* Gold cake plate/stand */}
      <group position={[0, -0.55, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.85, 0.9, 0.05, 40]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh position={[0, -0.15, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.18, 0.28, 0.3, 32]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.15} />
        </mesh>
      </group>

      {/* Bottom tier: Lavender/pink frosting */}
      <mesh position={[0, -0.25, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.7, 0.7, 0.45, 40]} />
        <meshStandardMaterial color="#ff9ff3" roughness={0.35} metalness={0.05} />
      </mesh>

      {/* Top tier: Mint green frosting */}
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.45, 0.45, 0.4, 40]} />
        <meshStandardMaterial color="#55efc4" roughness={0.35} metalness={0.05} />
      </mesh>

      {/* Cream blobs decorations */}
      {topCreamBlobs}
      {bottomCreamBlobs}

      {/* Sprinkles */}
      {topSprinkles}
      {bottomSprinkles}

      {/* Candle on top of the cake */}
      <mesh position={[0, 0.48, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.26, 16]} />
        <meshStandardMaterial color="#ffd23f" roughness={0.3} />
      </mesh>
      {/* Candle spiral stripes */}
      <mesh position={[0, 0.48, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 0.06, 16]} />
        <meshStandardMaterial color="#ee5253" roughness={0.3} />
      </mesh>
      
      {/* Wick */}
      <mesh position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.005, 0.005, 0.05, 8]} />
        <meshStandardMaterial color="#111" roughness={0.9} />
      </mesh>

      {/* Flame */}
      <Flame isBlownOut={isBlownOut} />
    </group>
  )
}

interface GatewayProps {
  onUnlock: () => void
}

const MESSAGES = [
  "Wait for the clock to strike midnight...",
  "Tanisha, a magical birthday journey is waiting for you...",
  "Every layer holds a memory, every gift has a story...",
  "Or do you know the secret phrase to unlock early?"
]

export default function CandleGatewayPage({ onUnlock }: GatewayProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, total: 999999 })
  const [msgIndex, setMsgIndex] = useState(0)
  const [clickCount, setClickCount] = useState(0)
  const [showPasswordBox, setShowPasswordBox] = useState(false)
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [isBlownOut, setIsBlownOut] = useState(false)
  const [isFading, setIsFading] = useState(false)
  const [fallingEmojis, setFallingEmojis] = useState<any[]>([])

  const textRef = useRef<HTMLParagraphElement>(null)
  const pageRef = useRef<HTMLDivElement>(null)

  // Target date: June 2, 2026 00:00:00
  const TARGET_DATE = useMemo(() => new Date(2026, 5, 2, 0, 0, 0), [])

  // Generate falling emojis on mount
  useEffect(() => {
    const emojisList = ['🥳', '🎉', '✨', '🎈', '🎂', '🎁', '💖', '🧸', '🍭', '🎀', '🪄', '🕯️']
    const generated = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      char: emojisList[i % emojisList.length],
      left: Math.random() * 100,
      fontSize: 16 + Math.random() * 22,
      duration: 6 + Math.random() * 9,
      delay: Math.random() * -15, // Spread them out immediately
      opacity: 0.15 + Math.random() * 0.45
    }))
    setFallingEmojis(generated)
  }, [])

  useEffect(() => {
    const updateCountdown = () => {
      const diff = TARGET_DATE.getTime() - Date.now()
      if (diff <= 0) {
        // Countdown finished, blow out candle and unlock automatically!
        setIsBlownOut(true)
        setTimeout(() => {
          setIsFading(true)
          setTimeout(onUnlock, 1200)
        }, 1000)
        return
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
      const minutes = Math.floor((diff / (1000 * 60)) % 60)
      const seconds = Math.floor((diff / 1000) % 60)

      setTimeLeft({ days, hours, minutes, seconds, total: diff })
    }

    updateCountdown()
    const timer = setInterval(updateCountdown, 1000)
    return () => clearInterval(timer)
  }, [TARGET_DATE, onUnlock])

  // Message rotation
  useEffect(() => {
    const rotationTimer = setInterval(() => {
      if (!textRef.current) return
      gsap.to(textRef.current, {
        opacity: 0,
        y: -10,
        duration: 0.6,
        onComplete: () => {
          setMsgIndex((prev) => (prev + 1) % MESSAGES.length)
          gsap.fromTo(textRef.current,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.6 }
          )
        }
      })
    }, 4500)
    return () => clearInterval(rotationTimer)
  }, [])

  const handleLockClick = () => {
    const nextCount = clickCount + 1
    setClickCount(nextCount)
    if (nextCount >= 5) {
      setShowPasswordBox(true)
      setClickCount(0)
    }
  }

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password.trim().toLowerCase() === 'my friend') {
      setIsBlownOut(true)
      setShowPasswordBox(false)
      setErrorMsg('')
      
      // Play a blowout/magic chime sound if desired (using Web Audio API or default sound)
      // Transition out
      setTimeout(() => {
        setIsFading(true)
        setTimeout(onUnlock, 1200)
      }, 1200)
    } else {
      setErrorMsg("Incorrect secret passphrase. Try again!")
      setPassword('')
      setTimeout(() => setErrorMsg(''), 3000)
    }
  }

  return (
    <div 
      ref={pageRef}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'radial-gradient(ellipse at 50% 35%, #1f0b30 0%, #0e0520 45%, #060110 100%)',
        zIndex: 999999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        transition: 'opacity 1.2s ease-in-out',
        opacity: isFading ? 0 : 1,
        pointerEvents: isFading ? 'none' : 'auto',
        fontFamily: 'Nunito, sans-serif'
      }}
    >
      {/* 3D Candle Scene + CSS flame glow overlay */}
      <div style={{ width: '100%', height: '48vh', minHeight: 360, position: 'relative' }}>
        {/* CSS warm aura simulating bloom around flame */}
        <div style={{
          position: 'absolute',
          top: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 180,
          height: 180,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,140,0,0.22) 0%, rgba(255,80,0,0.10) 40%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 5,
          filter: 'blur(8px)'
        }} />
        <Canvas shadows camera={{ position: [0, 0.6, 4.8], fov: 40 }}>
          {/* Very dim ambient so flame is the hero */}
          <ambientLight intensity={0.06} />
          {/* Cool blue rim from behind for depth separation */}
          <directionalLight position={[-2, 4, -3]} intensity={0.3} color="#8899cc" />
          {/* Warm front key on wax body */}
          <directionalLight position={[1, 5, 4]} intensity={0.5} color="#ffe8c0" castShadow shadow-mapSize={[1024, 1024]} />
          <Suspense fallback={null}>
            <CandleModel isBlownOut={isBlownOut} />
          </Suspense>
          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            maxPolarAngle={Math.PI / 2 + 0.15}
            minPolarAngle={Math.PI / 4}
          />
        </Canvas>
      </div>

      {/* Countdown UI */}
      <div style={{ textAlign: 'center', marginTop: 0, padding: '0 20px', zIndex: 10 }}>
        <h2 style={{
          fontFamily: 'Caveat, cursive',
          fontSize: 34,
          background: 'linear-gradient(135deg, #fcd34d, #f97316, #fcd34d)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          margin: '0 0 18px 0',
          letterSpacing: '0.02em',
          textShadow: 'none',
          filter: 'drop-shadow(0 0 12px rgba(253,211,77,0.4))'
        }}>
          ✨ Countdown to the Magic ✨
        </h2>

        {/* Counter cards */}
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginBottom: 22 }}>
          {[
            { label: 'Days', val: timeLeft.days },
            { label: 'Hours', val: timeLeft.hours },
            { label: 'Mins', val: timeLeft.minutes },
            { label: 'Secs', val: timeLeft.seconds }
          ].map((item, i) => (
            <div 
              key={i} 
              style={{
                background: 'linear-gradient(145deg, rgba(255,140,0,0.12), rgba(255,60,0,0.06))',
                border: '1.5px solid rgba(253, 211, 77, 0.35)',
                borderRadius: 16,
                padding: '14px 18px',
                minWidth: 78,
                boxShadow: '0 4px 24px rgba(255,120,0,0.15), inset 0 1px 0 rgba(255,255,255,0.06)',
                textAlign: 'center',
                backdropFilter: 'blur(8px)'
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 900, color: '#fcd34d', letterSpacing: '-0.02em', lineHeight: 1 }}>
                {String(item.val).padStart(2, '0')}
              </div>
              <div style={{ fontSize: 10, color: 'rgba(253,211,77,0.55)', textTransform: 'uppercase', letterSpacing: '0.12em', marginTop: 4, fontWeight: 700 }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Rotating message */}
        <p 
          ref={textRef} 
          style={{
            fontStyle: 'italic',
            fontSize: 16,
            color: 'rgba(255, 255, 255, 0.75)',
            minHeight: 24,
            lineHeight: 1.5,
            margin: '0 auto 40px auto',
            maxWidth: 400
          }}
        >
          {MESSAGES[msgIndex]}
        </p>

        {/* Locked Access trigger */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <button 
            onClick={handleLockClick}
            style={{
              background: 'rgba(253, 211, 77, 0.1)',
              border: '1.5px solid rgba(253, 211, 77, 0.4)',
              width: 52,
              height: 52,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: 22,
              color: '#fcd34d',
              transition: 'transform 0.2s, box-shadow 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1)'
              e.currentTarget.style.boxShadow = '0 0 15px rgba(253, 211, 77, 0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            🔒
          </button>
          <span style={{ fontSize: 11, color: 'rgba(255, 255, 255, 0.4)', marginTop: 8 }}>
            Tapped {clickCount}/5 times
          </span>
        </div>
      </div>

      {/* Secret Password Popup Modal */}
      {showPasswordBox && (
        <div 
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(10, 5, 22, 0.85)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100
          }}
        >
          <div 
            style={{
              background: 'linear-gradient(135deg, #1f132e 0%, #11091b 100%)',
              border: '1px solid rgba(253, 211, 77, 0.3)',
              borderRadius: 24,
              padding: '40px 32px',
              width: '90vw',
              maxWidth: 380,
              textAlign: 'center',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)'
            }}
          >
            <div style={{ fontSize: 44, marginBottom: 12 }}>🕯️🗝️</div>
            <h3 style={{ fontFamily: 'Caveat, cursive', fontSize: 32, color: '#fcd34d', margin: '0 0 12px 0' }}>
              Secret Early Access
            </h3>
            <p style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.5, margin: '0 0 24px 0' }}>
              Enter the secret word to blow out the candle and begin the birthday journey:
            </p>

            <form onSubmit={handlePasswordSubmit}>
              <input 
                type="text" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Who is this website for?..."
                autoFocus
                style={{
                  width: '100%',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1.5px solid rgba(253, 211, 77, 0.2)',
                  borderRadius: 12,
                  padding: '12px 16px',
                  color: '#fff',
                  fontSize: 16,
                  textAlign: 'center',
                  outline: 'none',
                  marginBottom: 16,
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#fcd34d'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(253, 211, 77, 0.2)'}
              />

              {errorMsg && (
                <div style={{ fontSize: 13, color: '#f87171', marginBottom: 16, fontWeight: 600 }}>
                  {errorMsg}
                </div>
              )}

              <div style={{ display: 'flex', gap: 12 }}>
                <button 
                  type="button"
                  onClick={() => { setShowPasswordBox(false); setErrorMsg('') }}
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: '1.5px solid rgba(255,255,255,0.15)',
                    color: 'rgba(255,255,255,0.7)',
                    borderRadius: 12,
                    padding: '12px 0',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  style={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #fcd34d, #d97706)',
                    border: 'none',
                    color: '#11091b',
                    borderRadius: 12,
                    padding: '12px 0',
                    fontWeight: 800,
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(253, 211, 77, 0.3)'
                  }}
                >
                  Unlock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Falling Emojis Background */}
      {fallingEmojis.map((e) => (
        <div 
          key={e.id}
          style={{
            position: 'absolute',
            left: `${e.left}%`,
            fontSize: `${e.fontSize}px`,
            opacity: e.opacity,
            animation: `fall ${e.duration}s linear infinite, sway ${4 + Math.random() * 4}s ease-in-out infinite alternate`,
            animationDelay: `${e.delay}s`,
            pointerEvents: 'none',
            zIndex: 1,
            top: -50
          }}
        >
          {e.char}
        </div>
      ))}

      <style>{`
        @keyframes fall {
          0% { top: -60px; }
          100% { top: 105vh; }
        }
        @keyframes sway {
          0% { transform: translateX(-20px) rotate(0deg); }
          100% { transform: translateX(20px) rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
