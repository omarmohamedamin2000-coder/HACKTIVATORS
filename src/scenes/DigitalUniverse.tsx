import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles, Stars } from '@react-three/drei'
import * as THREE from 'three'

type PointerPoint = { x: number; y: number }
type SharedMotion = { progress: MutableRefObject<number>; pointer: MutableRefObject<PointerPoint> }
type UniverseProps = { motion: SharedMotion; className?: string; mobile?: boolean }

function Planet() {
  const planet = useRef<THREE.Group>(null)
  useFrame((_, delta) => { if (planet.current) planet.current.rotation.y += delta * 0.018 })
  return (
    <group ref={planet} position={[4.7, -1.05, -5.8]}>
      <mesh>
        <sphereGeometry args={[2.8, 96, 96]} />
        <meshPhysicalMaterial color="#142b43" roughness={0.94} metalness={0.02} />
      </mesh>
      <mesh scale={1.018}>
        <sphereGeometry args={[2.8, 80, 80]} />
        <meshBasicMaterial color="#41a8dc" transparent opacity={0.13} side={THREE.BackSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh scale={1.035}>
        <sphereGeometry args={[2.8, 64, 64]} />
        <meshBasicMaterial color="#82cfff" transparent opacity={0.045} side={THREE.BackSide} depthWrite={false} />
      </mesh>
      <mesh rotation={[1.34, 0.1, -0.18]}>
        <torusGeometry args={[3.4, 0.012, 6, 200]} />
        <meshBasicMaterial color="#70b9df" transparent opacity={0.3} />
      </mesh>
    </group>
  )
}

function OriginCore() {
  const core = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!core.current) return
    core.current.rotation.y = state.clock.elapsedTime * 0.09
    core.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.14) * 0.035
  })
  return (
    <group ref={core} position={[-2.5, 0.25, -1.2]}>
      <mesh>
        <icosahedronGeometry args={[0.62, 3]} />
        <meshPhysicalMaterial color="#a4f5ff" emissive="#12bfe8" emissiveIntensity={0.65} roughness={0.2} metalness={0.72} transmission={0.28} transparent opacity={0.8} />
      </mesh>
      <mesh scale={1.38}>
        <icosahedronGeometry args={[0.62, 2]} />
        <meshBasicMaterial color="#18d9ff" wireframe transparent opacity={0.16} />
      </mesh>
      <mesh rotation={[0.2, 0.5, 0.35]}>
        <torusGeometry args={[0.94, 0.009, 8, 120]} />
        <meshBasicMaterial color="#d2b777" transparent opacity={0.48} />
      </mesh>
      <pointLight color="#18d9ff" intensity={1.4} distance={4.5} />
    </group>
  )
}

function EngineNozzle({ position, flame, progressRef }: { position: [number, number, number]; flame: boolean; progressRef: MutableRefObject<number> }) {
  const outer = useRef<THREE.Mesh>(null)
  const inner = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    const p = progressRef.current
    const descent = 1 - THREE.MathUtils.smoothstep(p, 0.075, 0.12)
    const launch = THREE.MathUtils.smoothstep(p, 0.9, 0.965)
    const power = Math.max(0.025, Math.max(descent * 0.65, launch))
    if (outer.current) outer.current.scale.y = power * (1.55 + Math.sin(state.clock.elapsedTime * 19) * 0.1)
    if (inner.current) inner.current.scale.y = power * (1.12 + Math.sin(state.clock.elapsedTime * 23) * 0.07)
    if (outer.current) outer.current.visible = flame && power > 0.04
    if (inner.current) inner.current.visible = flame && power > 0.04
  })
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.095, 0.19, 0.42, 48, 1, true]} />
        <meshPhysicalMaterial color="#303d4a" metalness={0.94} roughness={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.2, 0]}>
        <torusGeometry args={[0.175, 0.025, 8, 48]} />
        <meshStandardMaterial color="#171f29" metalness={0.88} roughness={0.42} />
      </mesh>
      <mesh ref={outer} position={[0, -0.83, 0]}>
        <coneGeometry args={[0.235, 1.35, 32, 1, true]} />
        <meshBasicMaterial color="#ff9f45" transparent opacity={0.56} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={inner} position={[0, -0.66, 0]}>
        <coneGeometry args={[0.125, 1.05, 32, 1, true]} />
        <meshBasicMaterial color="#fff0c1" transparent opacity={0.85} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function Rocket({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const rocket = useRef<THREE.Group>(null)
  const bodyGeometry = useMemo(() => new THREE.LatheGeometry([
    new THREE.Vector2(0.0, -1.34), new THREE.Vector2(0.16, -1.34), new THREE.Vector2(0.235, -1.23),
    new THREE.Vector2(0.255, -1.02), new THREE.Vector2(0.255, 0.74), new THREE.Vector2(0.238, 0.92),
    new THREE.Vector2(0.2, 1.05), new THREE.Vector2(0.14, 1.18), new THREE.Vector2(0.055, 1.34), new THREE.Vector2(0, 1.39),
  ], 96), [])
  const bodyMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d5dce1', metalness: 0.82, roughness: 0.24, clearcoat: 0.65, clearcoatRoughness: 0.2 }), [])
  const darkMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#222d38', metalness: 0.92, roughness: 0.34 }), [])
  const landingPulse = useRef<THREE.Mesh>(null)
  const dust = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!rocket.current) return
    const progress = progressRef.current
    const descent = THREE.MathUtils.smoothstep(progress, 0.0, 0.115)
    const launch = THREE.MathUtils.smoothstep(progress, 0.9, 0.985)
    const landedY = -1.13
    const y = THREE.MathUtils.lerp(5.25, landedY, descent) + launch * 8.8
    const sway = (1 - descent) * Math.sin(state.clock.elapsedTime * 0.8) * 0.025
    rocket.current.position.y = THREE.MathUtils.damp(rocket.current.position.y, y + sway, 3.2, delta)
    rocket.current.position.x = THREE.MathUtils.damp(rocket.current.position.x, 3.35 - launch * 0.55, 2.2, delta)
    rocket.current.rotation.z = THREE.MathUtils.damp(rocket.current.rotation.z, -0.018 - launch * 0.12, 2.5, delta)
    const impact = Math.exp(-Math.pow((progress - 0.117) / 0.018, 2))
    if (landingPulse.current) {
      landingPulse.current.scale.setScalar(0.45 + impact * 2.8)
      const material = landingPulse.current.material as THREE.MeshBasicMaterial
      material.opacity = 0.52 * impact
    }
    if (dust.current) {
      dust.current.children.forEach((child, index) => {
        const puff = child as THREE.Mesh
        const angle = (index / dust.current!.children.length) * Math.PI * 2
        const radius = 0.8 + impact * 1.3
        puff.position.set(Math.cos(angle) * radius, -1.75 + impact * 0.1, Math.sin(angle) * radius * 0.58)
        puff.scale.setScalar(0.18 + impact * 0.55)
        const mat = puff.material as THREE.MeshBasicMaterial
        mat.opacity = 0.14 * impact
      })
    }
  })

  return (
    <group ref={rocket} position={[3.35, 5.25, 0.2]} scale={0.92}>
      <mesh geometry={bodyGeometry} material={bodyMaterial} castShadow receiveShadow />
      {/* Thermal protection and service bands */}
      <mesh position={[0, -0.84, 0]}><cylinderGeometry args={[0.257, 0.257, 0.075, 96]} /><meshStandardMaterial color="#303b46" metalness={0.65} roughness={0.55} /></mesh>
      <mesh position={[0, 0.65, 0]}><cylinderGeometry args={[0.257, 0.257, 0.025, 96]} /><meshStandardMaterial color="#aab8c3" metalness={0.82} roughness={0.28} /></mesh>
      <mesh position={[0, -1.13, 0]} material={darkMaterial}><cylinderGeometry args={[0.27, 0.27, 0.22, 96]} /></mesh>
      <mesh position={[0, -1.27, 0]}><torusGeometry args={[0.24, 0.023, 10, 96]} /><meshStandardMaterial color="#85929d" metalness={0.9} roughness={0.3} /></mesh>
      {/* Small external access panels and structural seams */}
      {[-0.56, -0.42, 0.1, 0.26, 0.42].map((y) => (
        <mesh key={y} position={[0, y, 0]}><torusGeometry args={[0.256, 0.004, 5, 96]} /><meshBasicMaterial color="#7c8b98" transparent opacity={0.58} /></mesh>
      ))}
      <mesh position={[0, 0.3, 0.255]}><boxGeometry args={[0.105, 0.21, 0.009]} /><meshStandardMaterial color="#263d51" metalness={0.55} roughness={0.38} /></mesh>
      <mesh position={[0, 0.3, 0.264]}><boxGeometry args={[0.072, 0.16, 0.006]} /><meshBasicMaterial color="#0b1b2b" /></mesh>
      {/* Four-engine cluster */}
      {([-0.105, 0.105] as const).flatMap((x) => ([-0.105, 0.105] as const).map((z) => (
        <EngineNozzle key={`${x}-${z}`} position={[x, -1.39, z]} flame progressRef={progressRef} />
      )))}
      {/* Landing legs with hydraulic braces */}
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * 0.32, -1.45, 0]} rotation={[0, 0, side * -0.48]}><boxGeometry args={[0.055, 0.58, 0.065]} /><meshStandardMaterial color="#64727d" metalness={0.88} roughness={0.32} /></mesh>
          <mesh position={[side * 0.43, -1.72, 0]} rotation={[0, 0, Math.PI / 2]}><boxGeometry args={[0.065, 0.22, 0.095]} /><meshStandardMaterial color="#303b46" metalness={0.85} roughness={0.35} /></mesh>
        </group>
      ))}
      <pointLight position={[0, -1.65, 0]} color="#ff9d56" intensity={2.2} distance={5} />
      <group ref={dust}>
        {Array.from({ length: 12 }, (_, index) => <mesh key={index}><sphereGeometry args={[0.45, 16, 12]} /><meshBasicMaterial color="#9ca9b3" transparent opacity={0} depthWrite={false} /></mesh>)}
      </group>
      <mesh ref={landingPulse} position={[0, -1.72, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.72, 0.79, 96]} />
        <meshBasicMaterial color="#a9eaff" transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  )
}

function LaunchPlatform() {
  const platform = useRef<THREE.Group>(null)
  useFrame((state) => { if (platform.current) platform.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.06) * 0.006 })
  return (
    <group ref={platform} position={[3.35, -2.92, -0.35]}>
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <cylinderGeometry args={[1.65, 1.82, 0.22, 12]} />
        <meshPhysicalMaterial color="#222c37" metalness={0.9} roughness={0.42} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045, 0]}>
        <torusGeometry args={[1.47, 0.018, 8, 160]} />
        <meshStandardMaterial color="#8397a8" metalness={0.82} roughness={0.28} emissive="#10263c" emissiveIntensity={0.2} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.052, 0]}>
        <torusGeometry args={[1.12, 0.008, 6, 160]} />
        <meshBasicMaterial color="#65b4d8" transparent opacity={0.55} />
      </mesh>
      {[-1, 1].map((side) => <group key={side} position={[side * 1.12, 0.7, -0.35]}>
        <mesh><boxGeometry args={[0.1, 1.45, 0.1]} /><meshStandardMaterial color="#394855" metalness={0.85} roughness={0.4} /></mesh>
        <mesh position={[side * -0.08, 0.55, 0]}><boxGeometry args={[0.34, 0.07, 0.09]} /><meshStandardMaterial color="#63727d" metalness={0.84} roughness={0.38} /></mesh>
      </group>)}
      <pointLight position={[0, 0.35, 0]} color="#d1eaff" intensity={1.2} distance={3.8} />
    </group>
  )
}

function OrbitPath() {
  const geometry = useMemo(() => {
    const points = [new THREE.Vector3(-5.5, -1.4, -1.5), new THREE.Vector3(-3.6, -0.1, -0.1), new THREE.Vector3(-1.2, 1.15, -0.8), new THREE.Vector3(1.6, 0.82, -1.2), new THREE.Vector3(4.7, 1.25, -2.5), new THREE.Vector3(5.8, -0.85, -2.2)]
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 140, 0.009, 6, false)
  }, [])
  return <mesh geometry={geometry}><meshBasicMaterial color="#42dfff" transparent opacity={0.45} /></mesh>
}

function MilestoneNodes() {
  const nodes = useMemo(() => [[-3.9, -0.22, -0.2], [-1.9, 0.8, -0.35], [0.15, 1.04, -0.65], [2.25, 0.85, -1.25], [4.6, 0.1, -2.1]] as [number, number, number][], [])
  return <group>{nodes.map((position, index) => <group key={index} position={position}>
    <mesh><sphereGeometry args={[index === 0 ? 0.11 : 0.065, 24, 24]} /><meshStandardMaterial color={index % 2 ? '#b58cff' : '#7ceeff'} emissive={index % 2 ? '#813dff' : '#0cbfe9'} emissiveIntensity={1.2} roughness={0.25} metalness={0.35} /></mesh>
    <mesh scale={index === 0 ? 1.85 : 1.6}><sphereGeometry args={[0.11, 20, 20]} /><meshBasicMaterial color={index % 2 ? '#bb79ff' : '#45ddff'} transparent opacity={0.1} /></mesh>
  </group>)}</group>
}

function CameraRig({ motion, mobile }: { motion: SharedMotion; mobile: boolean }) {
  useFrame(({ camera }, delta) => {
    const progress = motion.progress.current
    const pointer = motion.pointer.current
    const launch = THREE.MathUtils.smoothstep(progress, 0.9, 0.985)
    const targetX = (mobile ? 0.5 : 0.42) - pointer.x * (mobile ? 0.07 : 0.2)
    const targetY = 0.12 + Math.sin(progress * Math.PI * 1.45) * 0.2 + pointer.y * 0.1 + launch * 0.52
    const targetZ = (mobile ? 16 : 13) - launch * 0.7
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 1.9, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 1.9, delta)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 1.9, delta)
    camera.lookAt(0.85, -0.1 + launch * 0.5, -0.95)
  })
  return null
}

function UniverseScene({ motion, mobile }: UniverseProps) {
  return (
    <>
      <color attach="background" args={['#020611']} />
      <fog attach="fog" args={['#020611', 13, 42]} />
      <ambientLight intensity={0.48} />
      <hemisphereLight args={['#b2d6ed', '#07101d', 0.62]} />
      <directionalLight position={[-5, 7, 5]} color="#dae9f3" intensity={1.6} />
      <pointLight position={[-4, 4, 4]} color="#1769ac" intensity={1.25} distance={18} />
      <pointLight position={[5, 2, 1]} color="#9a52fa" intensity={0.65} distance={18} />
      <Stars radius={95} depth={65} count={mobile ? 650 : 1500} factor={2.8} saturation={0.18} fade speed={0.12} />
      <Sparkles count={mobile ? 16 : 38} scale={[16, 10, 9]} size={1.35} speed={0.08} opacity={0.34} color="#a8d9f0" />
      <Planet />
      <OriginCore />
      <OrbitPath />
      <MilestoneNodes />
      <LaunchPlatform />
      <Rocket progressRef={motion.progress} />
      <CameraRig motion={motion} mobile={mobile ?? false} />
    </>
  )
}

export default function DigitalUniverseCanvas({ motion, className = '', mobile = false }: UniverseProps) {
  const [reducedMotion, setReducedMotion] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(preference.matches)
    update()
    preference.addEventListener?.('change', update)
    return () => preference.removeEventListener?.('change', update)
  }, [])
  return (
    <div className={`digital-universe-canvas ${className}`} aria-hidden="true">
      {reducedMotion ? <div className="universe-fallback" /> : (
        <Canvas dpr={mobile ? [1, 1.15] : [1, 1.5]} camera={{ position: [0.42, 0.12, mobile ? 16 : 13], fov: 40, near: 0.1, far: 120 }} gl={{ alpha: true, antialias: !mobile, powerPreference: 'high-performance' }} fallback={<div className="universe-fallback" />} frameloop="always">
          <UniverseScene motion={motion} mobile={mobile} />
        </Canvas>
      )}
    </div>
  )
}
