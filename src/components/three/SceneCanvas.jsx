/**
 * Fullscreen 3D world: fixed behind UI. Procedural geometry only.
 * Floor, fog, neon rim + cyan/red lights, particles, energy core + ring, hologram character.
 * Camera driven by scroll (useScrollCamera). Optim: client-only mount, dpr cap, instanced particles.
 */
import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useScrollCamera } from '@/hooks/useScrollCamera'
import { initMouseParallax } from '@/lib/mouseParallax'

const canvasStyle = {
  position: 'fixed',
  inset: 0,
  width: '100vw',
  height: '100vh',
  zIndex: -1,
  pointerEvents: 'none',
  overflow: 'hidden',
}

function FogScene() {
  const scene = useThree((s) => s.scene)
  useEffect(() => {
    scene.fog = new THREE.Fog('#020617', 6, 22)
    return () => { scene.fog = null }
  }, [scene])
  return null
}

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
      <planeGeometry args={[80, 80, 1, 1]} />
      <meshStandardMaterial color="#050a12" metalness={0.9} roughness={0.85} emissive="#030712" />
    </mesh>
  )
}

function RimLights() {
  const refs = useRef([null, null, null])
  useFrame((state) => {
    const t = state.clock.elapsedTime
    const f = 1 + (Math.sin(t * 23) * 0.02 + Math.sin(t * 17) * 0.015)
    refs.current[0] && (refs.current[0].intensity = 0.5 * f)
    refs.current[1] && (refs.current[1].intensity = 0.4 * f)
    refs.current[2] && (refs.current[2].intensity = 0.3 * f)
  })
  return (
    <>
      <pointLight ref={(r) => (refs.current[0] = r)} position={[-8, 4, -6]} intensity={0.5} color="#4f46e5" />
      <pointLight ref={(r) => (refs.current[1] = r)} position={[8, 3, -5]} intensity={0.4} color="#06b6d4" />
      <pointLight ref={(r) => (refs.current[2] = r)} position={[0, 6, 2]} intensity={0.3} color="#6366f1" />
    </>
  )
}

function AccentLights() {
  const cyanRefs = useRef([null, null, null])
  const redRefs = useRef([null, null])
  useFrame((state) => {
    const t = state.clock.elapsedTime
    const fc = 1 + (Math.sin(t * 19) * 0.018 + Math.sin(t * 13) * 0.012)
    const fr = 1 + Math.sin(t * 11) * 0.03
    cyanRefs.current[0] && (cyanRefs.current[0].intensity = 0.25 * fc)
    cyanRefs.current[1] && (cyanRefs.current[1].intensity = 0.2 * fc)
    cyanRefs.current[2] && (cyanRefs.current[2].intensity = 0.15 * fc)
    redRefs.current[0] && (redRefs.current[0].intensity = 0.2 * fr)
    redRefs.current[1] && (redRefs.current[1].intensity = 0.15 * fr)
  })
  return (
    <>
      <pointLight ref={(r) => (cyanRefs.current[0] = r)} position={[-4, 1, 3]} intensity={0.25} color="#0ea5e9" distance={12} />
      <pointLight ref={(r) => (cyanRefs.current[1] = r)} position={[5, 0.5, 2]} intensity={0.2} color="#22d3ee" distance={10} />
      <pointLight ref={(r) => (cyanRefs.current[2] = r)} position={[0, -0.5, -2]} intensity={0.15} color="#06b6d4" distance={8} />
      <pointLight ref={(r) => (redRefs.current[0] = r)} position={[-2, 0.5, 2]} intensity={0.2} color="#ef4444" distance={10} />
      <pointLight ref={(r) => (redRefs.current[1] = r)} position={[2, -0.3, 1]} intensity={0.15} color="#dc2626" distance={8} />
    </>
  )
}

const PARTICLE_COUNT = 72
const SPREAD = 14

function Particles() {
  const meshRef = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const { positions, phases } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const phases = new Float32Array(PARTICLE_COUNT * 3)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * SPREAD * 2
      positions[i * 3 + 1] = (Math.random() - 0.5) * SPREAD
      positions[i * 3 + 2] = (Math.random() - 0.5) * SPREAD * 2
      phases[i * 3] = Math.random() * Math.PI * 2
      phases[i * 3 + 1] = Math.random() * Math.PI * 2
      phases[i * 3 + 2] = Math.random() * Math.PI * 2
    }
    return { positions, phases }
  }, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const px = positions[i * 3]
      const py = positions[i * 3 + 1]
      const pz = positions[i * 3 + 2]
      const phx = phases[i * 3]
      const phy = phases[i * 3 + 1]
      const phz = phases[i * 3 + 2]
      dummy.position.set(
        px + Math.sin(t * 0.4 + phx) * 0.8,
        py + Math.cos(t * 0.35 + phy) * 0.6,
        pz + Math.sin(t * 0.45 + phz) * 0.8
      )
      dummy.scale.setScalar(0.015 + Math.sin(t + phx) * 0.008)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[null, null, PARTICLE_COUNT]}>
      <sphereGeometry args={[1, 6, 5]} />
      <meshBasicMaterial color="#67e8f9" transparent opacity={0.7} toneMapped={false} />
    </instancedMesh>
  )
}

function EnergyCore() {
  const innerRef = useRef()
  const wireRef = useRef()
  const ringRef = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (wireRef.current) {
      wireRef.current.rotation.y = t * 0.15
      const p = 0.85 + Math.sin(t * 1.2) * 0.15
      wireRef.current.scale.setScalar(p)
      wireRef.current.material && (wireRef.current.material.opacity = 0.32 + Math.sin(t * 0.5) * 0.04)
    }
    if (innerRef.current) {
      innerRef.current.scale.setScalar(0.92 + Math.sin(t * 0.8) * 0.08)
      innerRef.current.material && (innerRef.current.material.opacity = 0.88 + Math.sin(t * 0.6) * 0.06)
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 2
      ringRef.current.rotation.z = t * 0.25
    }
  })

  return (
    <group position={[0, 0.2, 0]}>
      <mesh ref={innerRef}>
        <sphereGeometry args={[0.5, 24, 20]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.92} toneMapped={false} />
      </mesh>
      <mesh ref={wireRef}>
        <sphereGeometry args={[0.65, 24, 20]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.35} wireframe toneMapped={false} />
      </mesh>
      <mesh ref={ringRef}>
        <torusGeometry args={[0.85, 0.04, 16, 48]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.5} toneMapped={false} />
      </mesh>
    </group>
  )
}

const CHAR_POS = [0.5, -0.05, 0]

function HologramCharacter() {
  const groupRef = useRef()
  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    groupRef.current.position.y = CHAR_POS[1] + Math.sin(t * 0.6) * 0.02
    groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.06
  })

  const glow = '#22d3ee'
  const wire = '#67e8f9'
  return (
    <group ref={groupRef} position={CHAR_POS} scale={0.5}>
      <group position={[0, 0.5, 0]}>
        <mesh><sphereGeometry args={[0.12, 12, 8]} /><meshBasicMaterial color={glow} transparent opacity={0.25} toneMapped={false} /></mesh>
        <mesh><sphereGeometry args={[0.12, 12, 8]} /><meshBasicMaterial color={wire} wireframe transparent opacity={0.9} toneMapped={false} /></mesh>
      </group>
      <group position={[0, 0.2, 0]}>
        <mesh><cylinderGeometry args={[0.08, 0.1, 0.35, 10]} /><meshBasicMaterial color={glow} transparent opacity={0.2} toneMapped={false} /></mesh>
        <mesh><cylinderGeometry args={[0.08, 0.1, 0.35, 10]} /><meshBasicMaterial color={wire} wireframe transparent opacity={0.85} toneMapped={false} /></mesh>
      </group>
      <group position={[0, -0.12, 0]}>
        {[[-0.06, -0.15], [0.06, -0.15]].map(([x, y], i) => (
          <group key={i} position={[x, y, 0]}>
            <mesh><cylinderGeometry args={[0.04, 0.04, 0.3, 8]} /><meshBasicMaterial color={glow} transparent opacity={0.2} toneMapped={false} /></mesh>
            <mesh><cylinderGeometry args={[0.04, 0.04, 0.3, 8]} /><meshBasicMaterial color={wire} wireframe transparent opacity={0.8} toneMapped={false} /></mesh>
          </group>
        ))}
      </group>
    </group>
  )
}

function ScrollCameraController() {
  useScrollCamera()
  return null
}

function Scene() {
  return (
    <>
      <color attach="background" args={['#020617']} />
      <FogScene />
      <ambientLight intensity={0.25} />
      <RimLights />
      <AccentLights />
      <Floor />
      <Particles />
      <EnergyCore />
      <HologramCharacter />
      <ScrollCameraController />
    </>
  )
}

export function SceneCanvas({ children }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
    return initMouseParallax()
  }, [])

  return (
    <>
      {mounted && (
        <div style={canvasStyle} aria-hidden>
          <Canvas
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', stencil: false }}
            camera={{ position: [0, 2, 8], fov: 60 }}
            dpr={[1, 2]}
            frameloop="always"
          >
            <Scene />
          </Canvas>
        </div>
      )}
      <div className="relative z-0">{children}</div>
    </>
  )
}
