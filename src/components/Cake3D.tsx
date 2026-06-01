'use client'

import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera, Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function IcingDrips({ radius, y, color }: { radius: number; y: number; color: string }) {
  const [drips] = React.useState(() => Array.from({ length: 12 }).map((_, i) => {
    const angle = (i / 12) * Math.PI * 2
    const x = Math.cos(angle) * (radius + 0.05)
    const z = Math.sin(angle) * (radius + 0.05)
    const height = 0.2 + Math.random() * 0.4
    return (
      <mesh key={i} position={[x, y - height / 2 + 0.1, z]} rotation={[0, -angle, 0]}>
        <capsuleGeometry args={[0.08, height, 8, 16]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
    )
  }))

  return (
    <group>
      <mesh position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.1, 16, 64]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
      {drips}
    </group>
  )
}

function Sprinkles({ radius, y, count }: { radius: number; y: number; count: number }) {
  const [sprinkles] = React.useState(() => Array.from({ length: count }).map((_, i) => {
    const angle = Math.random() * Math.PI * 2
    const r = Math.random() * (radius - 0.1)
    const x = Math.cos(angle) * r
    const z = Math.sin(angle) * r
    const rotX = Math.random() * Math.PI
    const rotY = Math.random() * Math.PI
    const rotZ = Math.random() * Math.PI
    const colors = ['#fff', '#ffd0e8', '#ffeb99', '#c8aee8', '#a0d8ef']
    const color = colors[Math.floor(Math.random() * colors.length)]

    return (
      <mesh key={i} position={[x, y + 0.05, z]} rotation={[rotX, rotY, rotZ]}>
        <cylinderGeometry args={[0.02, 0.02, 0.15, 8]} />
        <meshStandardMaterial color={color} roughness={0.2} />
      </mesh>
    )
  }))
  return <group>{sprinkles}</group>
}

function Flame() {
  const flameRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (flameRef.current) {
      flameRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 10) * 0.1
      flameRef.current.scale.x = 1 + Math.sin(state.clock.elapsedTime * 15) * 0.05
      flameRef.current.scale.z = 1 + Math.sin(state.clock.elapsedTime * 15) * 0.05
    }
  })

  return (
    <mesh ref={flameRef} position={[0, 3.8, 0]}>
      <sphereGeometry args={[0.12, 16, 16]} />
      <meshBasicMaterial color="#ffcc00" />
      <pointLight intensity={2} color="#ffaa00" distance={5} />
    </mesh>
  )
}

function CakeModel() {
  const cakeRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (cakeRef.current) {
      cakeRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <group position={[0, -1.2, 0]}>
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.5}>
        <group ref={cakeRef}>
          {/* Plate */}
          <mesh position={[0, 0, 0]} receiveShadow castShadow>
            <cylinderGeometry args={[3, 3, 0.1, 64]} />
            <meshStandardMaterial color="#fff8f0" roughness={0.1} metalness={0.2} />
          </mesh>
          <mesh position={[0, -0.1, 0]} receiveShadow castShadow>
            <cylinderGeometry args={[3.2, 3.2, 0.1, 64]} />
            <meshStandardMaterial color="#e8ccb0" roughness={0.4} />
          </mesh>

          {/* Bottom Tier */}
          <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[2.2, 2.2, 1.2, 64]} />
            <meshStandardMaterial color="#ff5e7e" roughness={0.6} />
          </mesh>
          <IcingDrips radius={2.2} y={1.2} color="#ffb3c1" />
          <Sprinkles radius={2.2} y={1.2} count={40} />

          {/* Middle Tier */}
          <mesh position={[0, 1.7, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.6, 1.6, 1, 64]} />
            <meshStandardMaterial color="#ff8da1" roughness={0.6} />
          </mesh>
          <IcingDrips radius={1.6} y={2.2} color="#ffadc0" />
          <Sprinkles radius={1.6} y={2.2} count={30} />

          {/* Top Tier */}
          <mesh position={[0, 2.6, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.1, 1.1, 0.8, 64]} />
            <meshStandardMaterial color="#ffadc0" roughness={0.6} />
          </mesh>
          <IcingDrips radius={1.1} y={3.0} color="#ffcce0" />
          <Sprinkles radius={1.1} y={3.0} count={20} />

          {/* Candle Base */}
          <mesh position={[0, 3.4, 0]} castShadow>
            <cylinderGeometry args={[0.08, 0.08, 0.8, 16]} />
            <meshStandardMaterial color="#ffeb3b" roughness={0.4} />
          </mesh>

          {/* Flame */}
          <Flame />
        </group>
      </Float>

      <Sparkles count={50} scale={8} size={2} speed={0.4} opacity={0.5} color="#ffd0e8" position={[0, 2, 0]} />
    </group>
  )
}

export default function Cake3D() {
  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 1.5, 12]} fov={45} />
        <ambientLight intensity={0.7} />
        <hemisphereLight intensity={0.4} groundColor="#a07090" color="#ffffff" />
        <directionalLight position={[5, 8, 5]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
        <directionalLight position={[-5, 5, -5]} intensity={0.6} />
        
        <CakeModel />
      </Canvas>
    </div>
  )
}
