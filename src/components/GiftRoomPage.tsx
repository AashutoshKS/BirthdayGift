'use client'
import { useState, useRef, useEffect, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html, Text } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'
import * as THREE from 'three'
import gsap from 'gsap'

interface Props { onNext: () => void; onPrev: () => void; playSFX: (url: string) => void; toggleMusic?: () => void; isPlaying?: boolean }


function Window3D({ isOpened, isActive, onClick }: any) {
  const { paneRotation } = useSpring({
    paneRotation: isOpened ? [0, Math.PI / 3, 0] : [0, 0, 0],
    config: { tension: 120, friction: 20 }
  })

  return (
    <group position={[0, 2.2, -3.95]} onClick={(e) => { e.stopPropagation(); onClick(); }}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.2, 2.6, 0.1]} />
        <meshStandardMaterial color="#ffffff" roughness={0.8} />
      </mesh>
      
      {/* Sky behind window */}
      <mesh position={[0, 0, 0.01]}>
        <boxGeometry args={[2.0, 2.4, 0.12]} />
        <meshStandardMaterial color="#8ab5d6" />
      </mesh>

      {/* Opening Right Pane */}
      <animated.group position={[1.0, 0, 0.05]} rotation={paneRotation as any}>
        <group position={[-0.5, 0, 0]}>
          <mesh>
             <boxGeometry args={[1.0, 2.4, 0.04]} />
             <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.9} transparent opacity={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
             <boxGeometry args={[1.0, 2.4, 0.06]} />
             <meshStandardMaterial color="#ffffff" wireframe />
          </mesh>
        </group>
      </animated.group>

      {/* Static Left Pane */}
      <group position={[-0.5, 0, 0.05]}>
        <mesh>
           <boxGeometry args={[1.0, 2.4, 0.04]} />
           <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.9} transparent opacity={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
           <boxGeometry args={[1.0, 2.4, 0.06]} />
           <meshStandardMaterial color="#ffffff" wireframe />
        </mesh>
      </group>

      <Hotspot3D position={[0, -1.6, 0.2]} emoji="🪟" isOpened={isOpened} isActive={isActive} onClick={onClick} />
    </group>
  )
}

function TeddyBear3D({ isFallen, isOpened, isActive, onClick }: any) {
  const { posY, rotZ, scale } = useSpring({
    posY:  isFallen ? 0.35 : 0.05,
    rotZ:  isFallen ? -Math.PI / 2 : 0,
    scale: isOpened ? 0.88 : 0.75,
    config: isFallen
      ? { tension: 140, friction: 18 }   // heavy thud physics
      : { tension: 300, friction: 10 }
  })

  return (
    <animated.group
      position-x={-2.8}
      position-y={posY as any}
      position-z={1.2}
      rotation-y={Math.PI / 4}
      rotation-z={rotZ as any}
      scale={scale as any}
      onClick={(e: any) => { e.stopPropagation(); onClick(); }}
    >
      {/* Body */}
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial color="#a67b5b" roughness={1} />
      </mesh>
      {/* Belly */}
      <mesh position={[0, 0.4, 0.28]} castShadow>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial color="#d4a373" roughness={1} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial color="#a67b5b" roughness={1} />
      </mesh>
      {/* Snout */}
      <mesh position={[0, 0.8, 0.25]} castShadow>
        <sphereGeometry args={[0.12, 32, 32]} />
        <meshStandardMaterial color="#d4a373" roughness={1} />
      </mesh>
      {/* Nose */}
      <mesh position={[0, 0.85, 0.35]} castShadow>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#2d2d2d" roughness={0.5} />
      </mesh>
      {/* Eyes */}
      <mesh position={[-0.12, 0.95, 0.24]} castShadow>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.2} />
      </mesh>
      <mesh position={[0.12, 0.95, 0.24]} castShadow>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.2} />
      </mesh>
      {/* Ears */}
      <mesh position={[-0.22, 1.1, 0]} castShadow>
        <sphereGeometry args={[0.12, 32, 32]} />
        <meshStandardMaterial color="#a67b5b" roughness={1} />
      </mesh>
      <mesh position={[0.22, 1.1, 0]} castShadow>
        <sphereGeometry args={[0.12, 32, 32]} />
        <meshStandardMaterial color="#a67b5b" roughness={1} />
      </mesh>
      {/* Arms */}
      <mesh position={[-0.4, 0.5, 0.1]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <capsuleGeometry args={[0.1, 0.25, 16, 16]} />
        <meshStandardMaterial color="#a67b5b" roughness={1} />
      </mesh>
      <mesh position={[0.4, 0.5, 0.1]} rotation={[0, 0, -Math.PI / 4]} castShadow>
        <capsuleGeometry args={[0.1, 0.25, 16, 16]} />
        <meshStandardMaterial color="#a67b5b" roughness={1} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.2, 0.15, 0.25]} rotation={[Math.PI / 2, 0, Math.PI / 8]} castShadow>
        <capsuleGeometry args={[0.12, 0.3, 16, 16]} />
        <meshStandardMaterial color="#a67b5b" roughness={1} />
      </mesh>
      <mesh position={[0.2, 0.15, 0.25]} rotation={[Math.PI / 2, 0, -Math.PI / 8]} castShadow>
        <capsuleGeometry args={[0.12, 0.3, 16, 16]} />
        <meshStandardMaterial color="#a67b5b" roughness={1} />
      </mesh>
      <Hotspot3D position={[0, 1.4, 0]} emoji="🧸" isOpened={isOpened} isActive={isActive} onClick={onClick} />
    </animated.group>
  )
}


// 3D Hotspot Component
function Hotspot3D({ position, emoji, isOpened, isActive, onClick }: any) {
  return (
    <Html position={position} center zIndexRange={[100, 0]}>
      <div 
        onClick={(e) => { e.stopPropagation(); onClick(); }}
        style={{
          width: 32, height: 32, borderRadius: '50%',
          background: isActive ? '#f4879a' : (isOpened ? '#e8ddd0' : '#fff'),
          border: `2px solid ${isActive ? '#fff' : '#e8ddd0'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          transform: isActive ? 'scale(1.15)' : 'scale(1)',
          transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}
      >
        {isOpened && !isActive ? <span style={{ fontSize: 16 }}>{emoji}</span> : <span style={{ fontSize: 20, color: isActive ? '#fff' : '#b8a694' }}>+</span>}
      </div>
    </Html>
  )
}

function RoomArchitecture() {
  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#d4c3b3" roughness={0.9} />
      </mesh>
      
      {/* Circular Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[4, 64]} />
        <meshStandardMaterial color="#f8f4f0" roughness={1} />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 3, -4]} receiveShadow>
        <planeGeometry args={[20, 6]} />
        <meshStandardMaterial color="#f8f5f0" roughness={1} />
      </mesh>
      {/* Wainscoting */}
      <mesh position={[0, 0.5, -3.95]} receiveShadow>
        <boxGeometry args={[20, 1.0, 0.1]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.0, -3.9]} receiveShadow>
        <boxGeometry args={[20, 0.05, 0.15]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </mesh>
    </group>
  )
}

function Table3D({ children, position }: any) {
  return (
    <group position={position}>
      <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.1, 1.8]} />
        <meshStandardMaterial color="#403028" roughness={0.7} />
      </mesh>
      <mesh position={[-1.4, 0.4, -0.7]} castShadow>
        <boxGeometry args={[0.1, 0.8, 0.1]} />
        <meshStandardMaterial color="#403028" roughness={0.7} />
      </mesh>
      <mesh position={[1.4, 0.4, -0.7]} castShadow>
        <boxGeometry args={[0.1, 0.8, 0.1]} />
        <meshStandardMaterial color="#403028" roughness={0.7} />
      </mesh>
      <mesh position={[-1.4, 0.4, 0.7]} castShadow>
        <boxGeometry args={[0.1, 0.8, 0.1]} />
        <meshStandardMaterial color="#403028" roughness={0.7} />
      </mesh>
      <mesh position={[1.4, 0.4, 0.7]} castShadow>
        <boxGeometry args={[0.1, 0.8, 0.1]} />
        <meshStandardMaterial color="#403028" roughness={0.7} />
      </mesh>
      {children}
    </group>
  )
}

function Laptop3D({ isGlowing, onClick, isOpened, isActive }: any) {
  const { screenRot } = useSpring({
    screenRot: isOpened ? -Math.PI / 6 : Math.PI / 2,
    config: { tension: 120, friction: 16 }
  })

  const { emissiveIntensity } = useSpring({
    emissiveIntensity: (isOpened && isGlowing) ? 2.5 : 0.0,
    delay: isOpened ? 500 : 0,
    config: { tension: 100, friction: 18 }
  })

  const heartShape = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0.25, 0.25)
    s.bezierCurveTo(0.25, 0.25, 0.2, 0, 0, 0)
    s.bezierCurveTo(-0.3, 0, -0.3, 0.35, -0.3, 0.35)
    s.bezierCurveTo(-0.3, 0.55, -0.1, 0.77, 0.25, 0.95)
    s.bezierCurveTo(0.6, 0.77, 0.8, 0.55, 0.8, 0.35)
    s.bezierCurveTo(0.8, 0.35, 0.8, 0, 0.5, 0)
    s.bezierCurveTo(0.35, 0, 0.25, 0.25, 0.25, 0.25)
    return s
  }, [])

  return (
    <group position={[0.4, 0.87, -0.1]} rotation={[0, -0.1, 0]} onClick={(e) => { e.stopPropagation(); onClick(); }}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.05, 0.8]} />
        <meshStandardMaterial color="#e0e5eb" roughness={0.2} metalness={0.7} />
      </mesh>
      <mesh position={[0, 0.03, 0.1]}>
        <boxGeometry args={[1.1, 0.01, 0.5]} />
        <meshStandardMaterial color="#1a202c" roughness={0.9} />
      </mesh>
      
      <animated.group position={[0, 0.025, -0.38]} rotation-x={screenRot}>
        <mesh position={[0, 0.4, 0]} castShadow>
          <boxGeometry args={[1.2, 0.8, 0.03]} />
          <meshStandardMaterial color="#e0e5eb" roughness={0.2} metalness={0.7} />
        </mesh>
        <mesh position={[0, 0.4, 0.016]}>
          <planeGeometry args={[1.1, 0.7]} />
          <animated.meshStandardMaterial color="#0a192f" emissive="#ffadc0" emissiveIntensity={emissiveIntensity} />
        </mesh>
        {isOpened && (
          <mesh position={[-0.05, 0.3, 0.02]} scale={[0.3, 0.3, 0.3]} rotation={[0, 0, Math.PI]}>
            <shapeGeometry args={[heartShape]} />
            <meshBasicMaterial color="#ff4757" depthWrite={false} />
          </mesh>
        )}
      </animated.group>
      <Hotspot3D position={[0, 0.8, -0.2]} emoji="💻" isOpened={isOpened} isActive={isActive} onClick={onClick} />
    </group>
  )
}

function Lamp3D({ isOn, onClick, isOpened, isActive }: any) {
  return (
    <group position={[-1.0, 0.85, -0.3]} onClick={(e) => { e.stopPropagation(); onClick(); }}>
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.25, 0.1, 16]} />
        <meshStandardMaterial color="#cca870" metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.04, 0.5, 16]} />
        <meshStandardMaterial color="#cca870" metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.6, 0]} castShadow>
        <coneGeometry args={[0.35, 0.4, 32]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
      {isOn && <pointLight position={[0, 0.5, 0]} intensity={2.5} distance={5} color="#ffe8b0" />}
      <Hotspot3D position={[0, 0.9, 0]} emoji="💡" isOpened={isOpened} isActive={isActive} onClick={onClick} />
    </group>
  )
}

function Bookshelf3D({ isBookFallen, onClick, isOpened, isActive }: any) {
  const { position: bookPos, rotation: bookRot } = useSpring({
    // Start resting on the middle shelf plank (Y=0.85). Fall flat onto the floor (Y=0.04).
    position: isBookFallen ? [1.8, 0.04, -0.5] : [1.8, 0.85, -1.8],
    rotation: isBookFallen ? [-Math.PI / 2, 0, 0] : [0, 0, 0],
    config: { tension: 170, friction: 26 }
  })

  return (
    <group>
      {/* Hollow Open Bookshelf */}
      <group position={[1.8, 0.6, -1.8]}>
        {/* Backboard */}
        <mesh position={[0, 0, -0.15]} castShadow receiveShadow>
          <boxGeometry args={[1.5, 1.2, 0.05]} />
          <meshStandardMaterial color="#5a422d" />
        </mesh>
        {/* Left wall */}
        <mesh position={[-0.725, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.05, 1.2, 0.3]} />
          <meshStandardMaterial color="#7a5c40" />
        </mesh>
        {/* Right wall */}
        <mesh position={[0.725, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.05, 1.2, 0.3]} />
          <meshStandardMaterial color="#7a5c40" />
        </mesh>
        {/* Bottom shelf */}
        <mesh position={[0, -0.575, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.4, 0.05, 0.3]} />
          <meshStandardMaterial color="#7a5c40" />
        </mesh>
        {/* Middle shelf */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.4, 0.05, 0.3]} />
          <meshStandardMaterial color="#7a5c40" />
        </mesh>
        {/* Top shelf */}
        <mesh position={[0, 0.575, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.4, 0.05, 0.3]} />
          <meshStandardMaterial color="#7a5c40" />
        </mesh>
      </group>

      <animated.group position={bookPos as any} rotation={bookRot as any} onClick={(e) => { e.stopPropagation(); onClick(); }}>
        {/* Book Cover (Scaled Down Further to fit shelf) */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.3, 0.45, 0.08]} />
          <meshStandardMaterial color="#2c4c5e" roughness={0.7} />
        </mesh>
        {/* Book Pages */}
        <mesh position={[0.015, 0, 0]} castShadow>
          <boxGeometry args={[0.28, 0.43, 0.07]} />
          <meshStandardMaterial color="#fdf8f0" roughness={1} />
        </mesh>
        {/* Spine Detail */}
        <mesh position={[-0.145, 0, 0]} castShadow>
          <boxGeometry args={[0.015, 0.46, 0.09]} />
          <meshStandardMaterial color="#1a2d38" roughness={0.8} />
        </mesh>
        {/* Text on Cover */}
        <Text 
          position={[0, 0, 0.041]} 
          fontSize={0.08} 
          color="#e8d5b5" 
          fontWeight="bold"
          anchorX="center" 
          anchorY="middle"
        >
          Book
        </Text>
        <Hotspot3D position={[0, 0.4, 0]} emoji="📖" isOpened={isOpened} isActive={isActive} onClick={onClick} />
      </animated.group>
    </group>
  )
}

function GiftBox3D({ position, onClick, isOpen, isOpened, isActive }: any) {
  const { lidRotation, lidPosition } = useSpring({
    lidRotation: isOpen ? [Math.PI / 4, 0, 0] : [0, 0, 0],
    lidPosition: isOpen ? [0, 0.4, 0.6] : [0, 0.55, 0],
    config: { tension: 200, friction: 20 }
  })

  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(); }}>
      {/* Box Base (Hollow container) */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 0.5, 0.9]} />
        <meshStandardMaterial color="#3a0b48" />
      </mesh>
      <mesh position={[0, 0.26, 0]}>
        <boxGeometry args={[0.85, 0.5, 0.85]} />
        <meshStandardMaterial color="#1a0020" />
      </mesh>
      <mesh position={[0, 0.25, 0.46]}>
        <boxGeometry args={[0.15, 0.5, 0.02]} />
        <meshStandardMaterial color="#ff1030" />
      </mesh>
      <mesh position={[0, 0.25, -0.46]}>
        <boxGeometry args={[0.15, 0.5, 0.02]} />
        <meshStandardMaterial color="#ff1030" />
      </mesh>
      <mesh position={[0.46, 0.25, 0]}>
        <boxGeometry args={[0.02, 0.5, 0.15]} />
        <meshStandardMaterial color="#ff1030" />
      </mesh>
      <mesh position={[-0.46, 0.25, 0]}>
        <boxGeometry args={[0.02, 0.5, 0.15]} />
        <meshStandardMaterial color="#ff1030" />
      </mesh>

      {/* Box Lid */}
      <animated.group position={lidPosition as any} rotation={lidRotation as any} castShadow>
        <mesh>
          <boxGeometry args={[0.95, 0.15, 0.95]} />
          <meshStandardMaterial color="#3a0b48" />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[0.15, 0.02, 0.95]} />
          <meshStandardMaterial color="#ff1030" />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[0.95, 0.02, 0.15]} />
          <meshStandardMaterial color="#ff1030" />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <torusGeometry args={[0.12, 0.04, 16, 32]} />
          <meshStandardMaterial color="#ff1030" />
        </mesh>
        <mesh position={[0, 0.15, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.12, 0.04, 16, 32]} />
          <meshStandardMaterial color="#ff1030" />
        </mesh>
      </animated.group>

      <Hotspot3D position={[0, 0.9, 0]} emoji="🎁" isOpened={isOpened} isActive={isActive} onClick={onClick} />
    </group>
  )
}

export default function GiftRoomPage({ onNext, onPrev, playSFX, toggleMusic, isPlaying }: Props) {
  const [mounted, setMounted] = useState(false)
  const [opened, setOpened] = useState<Set<number>>(new Set())
  const [active, setActive] = useState<number | null>(null)
  const [dismissedWarning, setDismissedWarning] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  
  const [lampOn, setLampOn] = useState(true)
  const [laptopGlow, setLaptopGlow] = useState(false)
  const [bookFallen, setBookFallen] = useState(false)
  const [giftOpen, setGiftOpen] = useState(false)
  const [windowOpen, setWindowOpen] = useState(false)
  const [teddyHug, setTeddyHug] = useState(false)
  const [teddyFallen, setTeddyFallen] = useState(false)

  // Colorful click burst particles
  const [bursts, setBursts] = useState<{id: number; startX: number; startY: number; endX: number; endY: number; color: string; size: number}[]>([])
  const burstColors = ['#ff6b9d', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6b6b', '#c77dff', '#ff9f1c']
  

  const spawnBurst = (e: React.MouseEvent) => {
    const newBursts = Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2
      const distance = 40 + Math.random() * 60
      return {
        id: Date.now() + i,
        startX: e.clientX,
        startY: e.clientY,
        endX: e.clientX + Math.cos(angle) * distance,
        endY: e.clientY + Math.sin(angle) * distance,
        color: burstColors[Math.floor(Math.random() * burstColors.length)],
        size: 6 + Math.random() * 8
      }
    })
    setBursts(prev => [...prev, ...newBursts])
    setTimeout(() => {
      setBursts(prev => prev.filter(b => !newBursts.find(n => n.id === b.id)))
    }, 850)
  }

  useEffect(() => {
    setMounted(true)
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1024)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])


  const playBuzzer = (id: number) => {
    const url = (id === 3 || id === 4 || id === 6)
      ? 'https://api.memes.co.in/media/memesvideo/sound/funny-funny-correct-buzzer.mp3'
      : 'https://api.memes.co.in/media/memesvideo/sound/f07cbe66-26b2-4981-96ee-cfa9c9e5acbb_9cNwcyD.mp3'
    playSFX(url)
  }

  const toggle = (id: number) => {
    playBuzzer(id)
    setActive(active === id ? null : id)
    if (!opened.has(id)) {
      setOpened(prev => {
        const next = new Set(prev)
        next.add(id)
        return next
      })
    }
    
    if (id === 1) setLampOn(!lampOn)
    if (id === 2) setLaptopGlow(!laptopGlow)
    if (id === 3) setBookFallen(!bookFallen)
    if (id === 4) setGiftOpen(!giftOpen)
    if (id === 5) setWindowOpen(!windowOpen)
    if (id === 6) { setTeddyHug(!teddyHug); setTeddyFallen(true) }
  }

  const items = [
    { id: 1, title: 'dimag ki batti', desc: 'lamp kya kroge?? dimag ki batti wese bhi nhi jalne wali' },
    { id: 2, title: 'lapi le loo..', desc: 'pagal ho kya laptop thodi dunga yaawr..' },
    { id: 3, title: 'kitaab loge?', desc: 'haan kitab de skte gift me ..' },
    { id: 4, title: 'A Hidden Surprise', desc: 'haan ye hua surprise ab.. isko clg khulne ke baad btaata hu.. sabr rkho!!' },
    { id: 5, title: 'cuside kroge kyaaa??', desc: 'maana ki btech tough hai iska ye mtlb nhi ki khidki se kudd jaao..lol..' },
    { id: 6, title: 'Mr. Bear', desc: 'teddy kya kroge yaawrr.. aap keemd ho kya..?? aahahha' }
  ]

  const activeItem = active ? items.find(i => i.id === active) : null
  const allFound = opened.size === 6

  return (
    <div className="card" style={{ 
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      background: '#2a2220', overflow: 'hidden'
    }} onClick={spawnBurst}>
      {/* Colorful CSS ambient particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${(i * 17.3 + 5) % 95}%`,
          top: `${(i * 13.7 + 5) % 90}%`,
          width: i % 3 === 0 ? 6 : 4,
          height: i % 3 === 0 ? 6 : 4,
          borderRadius: '50%',
          background: burstColors[i % burstColors.length],
          opacity: 0.18 + (i % 5) * 0.06,
          animation: `ambientFloat ${3 + (i % 4)}s ${(i % 5) * 0.6}s ease-in-out infinite alternate`,
          pointerEvents: 'none',
          zIndex: 1
        }} />
      ))}

      {/* Click burst particles */}
      {bursts.map(b => (
        <div key={b.id} style={{
          position: 'fixed',
          left: b.startX,
          top: b.startY,
          width: b.size,
          height: b.size,
          borderRadius: '50%',
          background: b.color,
          pointerEvents: 'none',
          zIndex: 999,
          '--tx': `${b.endX - b.startX}px`,
          '--ty': `${b.endY - b.startY}px`,
          animation: 'burstParticle 0.8s cubic-bezier(0.1, 0.8, 0.3, 1) forwards'
        } as any} />
      ))}
      {/* 3D Canvas Scroll Wrapper */}
      <div 
        className="canvas-scroll-wrapper"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          zIndex: 1
        }}
      >
        <div style={{
          width: '100%',
          height: '100%',
          position: 'relative'
        }}>
          {mounted && (
            <Canvas shadows camera={{ position: [0, 2.8, 6.5], fov: 48 }} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
              <ambientLight intensity={0.6} />
              <hemisphereLight intensity={0.35} groundColor="#403030" color="#ffffff" />
              <directionalLight castShadow position={[5, 5, 2]} intensity={0.8} shadow-mapSize={[1024, 1024]} />
              
              <RoomArchitecture />
              
              <Window3D isOpened={windowOpen} onClick={() => toggle(5)} isOpenedState={opened.has(5)} isActive={active === 5} />
              <TeddyBear3D isFallen={teddyFallen} isOpened={teddyHug} onClick={() => toggle(6)} isActive={active === 6} />
              
              <Table3D position={[-1.8, 0, -1.4]}>
                <Lamp3D isOn={lampOn} onClick={() => toggle(1)} isOpened={opened.has(1)} isActive={active === 1} />
                <Laptop3D isGlowing={laptopGlow} onClick={() => toggle(2)} isOpened={opened.has(2)} isActive={active === 2} />
              </Table3D>

              <Bookshelf3D isBookFallen={bookFallen} onClick={() => toggle(3)} isOpened={opened.has(3)} isActive={active === 3} />

              <GiftBox3D position={[2.6, 0.02, 0.8]} isOpen={giftOpen} onClick={() => toggle(4)} isOpened={opened.has(4)} isActive={active === 4} />

              <OrbitControls 
                enablePan={false} 
                enableRotate={true} 
                enableZoom={true}
                maxPolarAngle={Math.PI / 2 - 0.05} 
                minDistance={3} 
                maxDistance={8} 
              />
            </Canvas>
          )}
        </div>
      </div>

      {/* Minimal Overlay UI */}
      <div style={{ position: 'absolute', top: 30, left: 0, right: 0, textAlign: 'center', pointerEvents: 'none' }}>
        <h2 style={{ fontFamily: 'Caveat', fontSize: 42, color: '#4a3a30' }}>Explore The Room</h2>
        <p style={{ color: '#6a5a50', fontSize: 16 }}>{opened.size} / 6 spots found</p>
      </div>

      {activeItem && activeItem.id === 4 && (
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '20px',
          zIndex: 99
        }}>
          <div 
            onClick={() => setActive(null)} 
            style={{
              position: 'absolute', inset: 0,
              background: 'rgba(26, 16, 37, 0.75)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              zIndex: 1
            }}
          />
          <div className="surprise-modal-box" style={{
            position: 'relative',
            background: 'linear-gradient(135deg, rgba(58, 11, 72, 0.96), rgba(26, 0, 32, 0.98))',
            border: '2px solid rgba(255, 153, 200, 0.4)',
            padding: '40px 32px 32px 32px', borderRadius: 28,
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5), inset 0 1px 2px rgba(255,255,255,0.15)',
            textAlign: 'center', width: 'clamp(300px, 90vw, 420px)', zIndex: 2,
            color: '#fff',
            animation: 'popupScale 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards'
          }}>
            <button 
              onClick={() => setActive(null)}
              style={{
                position: 'absolute', top: 16, right: 16,
                background: 'rgba(255,255,255,0.1)', border: 'none',
                width: 32, height: 32, borderRadius: '50%',
                color: 'rgba(255,255,255,0.8)', fontSize: 18,
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.8)' }}
            >
              &times;
            </button>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🎁✨</div>
            <h3 style={{ fontFamily: 'Caveat, cursive', fontSize: 36, color: '#ff99c8', margin: '0 0 16px 0', textShadow: '0 2px 10px rgba(255,153,200,0.3)' }}>
              {activeItem.title}
            </h3>
            <p style={{ fontFamily: 'Nunito, sans-serif', color: '#fbebf2', fontSize: 18, lineHeight: 1.6, margin: '0 0 28px 0' }}>
              {activeItem.desc}
            </p>
            <button 
              onClick={() => setActive(null)}
              style={{
                background: 'linear-gradient(135deg, #ff99c8, #e880a8)',
                color: 'white', border: 'none', padding: '12px 36px',
                borderRadius: 24, fontSize: 15, fontWeight: 700, fontFamily: 'Nunito, sans-serif',
                cursor: 'pointer', boxShadow: '0 4px 15px rgba(232, 128, 168, 0.4)',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(232, 128, 168, 0.6)' }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(232, 128, 168, 0.4)' }}
            >
              Ok Sabr Rakhti Hu 🤫
            </button>
          </div>
        </div>
      )}

      {activeItem && activeItem.id !== 4 && (
        <>
          <div 
            className="mobile-backdrop"
            onClick={() => setActive(null)} 
            style={{
              position: 'absolute', inset: 0,
              background: 'rgba(26, 16, 37, 0.4)',
              backdropFilter: 'blur(4px)',
              WebkitBackdropFilter: 'blur(4px)',
              zIndex: 9,
              display: 'none'
            }}
          />
          <div className="room-message-box" style={{
            position: 'absolute', bottom: 120, left: '50%', transform: 'translateX(-50%)',
            background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)',
            padding: '24px 32px', borderRadius: 16, boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
            textAlign: 'center', width: 'clamp(300px, 80vw, 400px)', zIndex: 10
          }}>
            <button 
              className="room-message-close"
              onClick={() => setActive(null)}
              style={{
                position: 'absolute', top: 12, right: 12,
                background: 'rgba(0,0,0,0.05)', border: 'none',
                width: 24, height: 24, borderRadius: '50%',
                color: '#555', fontSize: 16,
                cursor: 'pointer', display: 'none', alignItems: 'center', justifyContent: 'center'
              }}
            >
              &times;
            </button>
            <h3 style={{ fontFamily: 'Caveat', fontSize: 28, color: '#333', margin: '0 0 10px 0' }}>{activeItem.title}</h3>
            <p style={{ color: '#555', fontSize: 16, lineHeight: 1.5, margin: 0 }}>{activeItem.desc}</p>
          </div>
        </>
      )}

      {allFound && (
        <div style={{ position: 'absolute', bottom: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 10 }}>
          <button onClick={onNext} style={{
            background: 'linear-gradient(135deg, #f4c0d8, #e880a8)',
            color: 'white', border: 'none', padding: '16px 40px',
            borderRadius: 30, fontSize: 18, fontWeight: 700, fontFamily: 'Nunito',
            cursor: 'pointer', boxShadow: '0 4px 15px rgba(232, 128, 168, 0.4)'
          }}>
            Open The Final Letter 💌
          </button>
        </div>
      )}

      <button onClick={onPrev} style={{
        position: 'absolute', bottom: 30, left: 40, background: 'rgba(255,255,255,0.7)',
        border: 'none', padding: '10px 24px', borderRadius: 20, cursor: 'pointer',
        fontWeight: 700, color: '#666', fontFamily: 'Nunito', zIndex: 10
      }}>← Back</button>

      {/* Music toggle - ensure this calls the central toggle if provided */}
      <button onClick={() => { if (toggleMusic) toggleMusic() }} style={{
        position: 'absolute', bottom: 30, right: 40, background: isPlaying ? 'rgba(255,123,147,0.9)' : 'rgba(255,255,255,0.9)',
        border: 'none', padding: '10px 16px', borderRadius: 20, cursor: 'pointer',
        fontWeight: 700, color: isPlaying ? '#fff' : '#333', fontFamily: 'Nunito', zIndex: 10
      }}>{isPlaying ? 'Pause 🎵' : 'Play 🎵'}</button>

      {/* Mobile warning overlay */}
      {!dismissedWarning && isMobile && (
        <div className="mobile-warning-overlay" onClick={(e) => e.stopPropagation()} style={{
          display: 'flex',
          position: 'fixed',
          inset: 0,
          zIndex: 99999,
          background: 'rgba(26, 16, 37, 0.94)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          boxSizing: 'border-box'
        }}>
          <div className="mobile-warning-card" style={{
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: 24,
            padding: '36px 24px',
            maxWidth: 400,
            width: '100%',
            textAlign: 'center',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.15)',
            animation: 'popupScale 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards'
          }}>
            <div className="mobile-warning-icon" style={{
              fontSize: 56,
              marginBottom: 20,
              display: 'inline-block'
            }}>💻✨</div>
            <h2 className="mobile-warning-title" style={{
              fontFamily: 'Caveat, cursive',
              fontSize: 38,
              color: '#ff99c8',
              margin: '0 0 12px 0',
              textShadow: '0 2px 10px rgba(255, 153, 200, 0.2)'
            }}>Switch to Tab or Laptop Yaar!</h2>
            <p className="mobile-warning-text" style={{
              fontFamily: 'Nunito, sans-serif',
              fontSize: 16,
              color: '#e8ddd0',
              lineHeight: 1.6,
              margin: '0 0 28px 0'
            }}>
              Phone par bilkul maza nahi aayega! This interactive 3D gift room needs a larger screen to explore properly. 🥺
            </p>
            <button 
              onClick={() => setDismissedWarning(true)}
              className="mobile-warning-btn-dismiss"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                color: '#ff99c8',
                padding: '12px 28px',
                borderRadius: 30,
                fontFamily: 'Nunito, sans-serif',
                fontSize: 14,
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                outline: 'none'
              }}
            >
              I will try on phone anyway 📱
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes ambientFloat {
          0% { transform: translateY(0) scale(1); opacity: 0.15; }
          100% { transform: translateY(-20px) scale(1.15); opacity: 0.35; }
        }
        @keyframes burstParticle {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
        }

        @keyframes popupScale {
          0% { transform: scale(0.9) translateY(20px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }

        .mobile-warning-icon {
          animation: floatIcon 3s ease-in-out infinite alternate;
        }

        @keyframes floatIcon {
          0% { transform: translateY(0px) rotate(-5deg); }
          100% { transform: translateY(-10px) rotate(5deg); }
        }

        .mobile-warning-btn-dismiss:hover {
          background: #ff99c8 !important;
          color: #2a2220 !important;
          border-color: #ff99c8 !important;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(255, 153, 200, 0.3);
        }

        .mobile-warning-btn-dismiss:active {
          transform: translateY(0);
        }
      `}</style>
    </div>
  )
}
