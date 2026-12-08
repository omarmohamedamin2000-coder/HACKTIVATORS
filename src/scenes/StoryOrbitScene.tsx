import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles, useTexture } from '@react-three/drei'
import * as THREE from 'three'

type Props = {
  backgroundImage: string
  artifactImage: string
  artifactFit: 'cover' | 'document' | 'emblem'
  selectedIndex: number
  reducedMotion: boolean
}

function PhotoBackdrop({ src }: { src: string }) {
  const texture = useTexture(src)
  const aspect = useMemo(() => {
    const image = texture.image as HTMLImageElement | undefined
    return image?.width && image?.height ? image.width / image.height : 1.55
  }, [texture])
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8

  return (
    <group position={[0, 0, -5.4]}>
      <mesh scale={[aspect * 9.2, 9.2, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={texture} toneMapped={false} transparent opacity={0.62} />
      </mesh>
      <mesh position={[0, 0, .025]} scale={[aspect * 9.2, 9.2, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial color="#020b18" transparent opacity={0.48} depthWrite={false} />
      </mesh>
    </group>
  )
}

function BrandCore() {
  const emblem = useTexture('/assets/hacktivators-emblem.png')
  const group = useRef<THREE.Group>(null)
  emblem.colorSpace = THREE.SRGBColorSpace
  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, Math.sin(state.clock.elapsedTime * .16) * .12, 1.2, delta)
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * .12) * .025
  })
  return (
    <group ref={group} position={[-1.9, 0, .58]}>
      <mesh>
        <planeGeometry args={[1.02, 1.02]} />
        <meshBasicMaterial map={emblem} transparent toneMapped={false} opacity={0.78} depthWrite={false} />
      </mesh>
      <mesh rotation={[0, 0, .2]}>
        <torusGeometry args={[.82, .009, 8, 128]} />
        <meshBasicMaterial color="#18d9ff" transparent opacity={.46} />
      </mesh>
      <pointLight color="#18d9ff" intensity={1.15} distance={4.2} />
    </group>
  )
}

function OrbitMarkers({ selectedIndex }: { selectedIndex: number }) {
  const orbit = useRef<THREE.Group>(null)
  const positions = useMemo(() => Array.from({ length: 7 }, (_, index) => {
    const angle = (index / 7) * Math.PI * 2 - Math.PI / 2
    return [Math.cos(angle) * 2.05, Math.sin(angle) * 1.22, .15 + Math.sin(angle * 2) * .22] as [number, number, number]
  }), [])

  useFrame((state, delta) => {
    if (!orbit.current) return
    const target = -selectedIndex * (Math.PI * 2 / 7) * .28
    orbit.current.rotation.z = THREE.MathUtils.damp(orbit.current.rotation.z, target + Math.sin(state.clock.elapsedTime * .08) * .012, 2.2, delta)
  })

  return (
    <group ref={orbit} position={[-1.9, 0, 0]}>
      {positions.map((position, index) => {
        const active = index === selectedIndex
        return (
          <group key={index} position={position}>
            <mesh>
              <sphereGeometry args={[active ? .16 : .095, 32, 32]} />
              <meshPhysicalMaterial
                color={active ? '#d7fbff' : '#53758e'}
                emissive={active ? '#18d9ff' : '#0b2944'}
                emissiveIntensity={active ? 1.6 : .22}
                roughness={.2}
                metalness={.38}
                clearcoat={1}
                clearcoatRoughness={.12}
                transparent
                opacity={active ? .98 : .75}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2.3, .18, .2]}>
              <torusGeometry args={[active ? .3 : .2, .008, 8, 72]} />
              <meshBasicMaterial color={active ? '#18d9ff' : '#8d74d9'} transparent opacity={active ? .82 : .25} />
            </mesh>
            {active && <pointLight color="#18d9ff" intensity={1.3} distance={2.3} />}
          </group>
        )
      })}
    </group>
  )
}

function OrbitStructure({ reducedMotion, selectedIndex }: { reducedMotion: boolean; selectedIndex: number }) {
  const structure = useRef<THREE.Group>(null)
  useFrame((state, delta) => {
    if (!structure.current || reducedMotion) return
    structure.current.rotation.y = THREE.MathUtils.damp(structure.current.rotation.y, Math.sin(state.clock.elapsedTime * .11) * .075, 1.2, delta)
    structure.current.rotation.x = THREE.MathUtils.damp(structure.current.rotation.x, Math.cos(state.clock.elapsedTime * .09) * .035, 1.1, delta)
  })
  return (
    <group ref={structure} position={[-1.9, 0, 0]}>
      <mesh rotation={[1.1, .15, -.18]}>
        <torusGeometry args={[2.48, .012, 8, 220]} />
        <meshBasicMaterial color="#18d9ff" transparent opacity={.5} />
      </mesh>
      <mesh rotation={[.86, -.08, .28]}>
        <torusGeometry args={[2.78, .006, 8, 220]} />
        <meshBasicMaterial color="#a56be8" transparent opacity={.27} />
      </mesh>
      <mesh rotation={[1.28, .22, -.37]}>
        <torusGeometry args={[1.92, .005, 8, 220]} />
        <meshBasicMaterial color="#f5c65b" transparent opacity={.3} />
      </mesh>
      <OrbitMarkers selectedIndex={selectedIndex} />
    </group>
  )
}

function PhotoArtifact({ src, fit, reducedMotion }: { src: string; fit: Props['artifactFit']; reducedMotion: boolean }) {
  const texture = useTexture(src)
  const frame = useRef<THREE.Group>(null)
  const image = texture.image as HTMLImageElement | undefined
  const aspect = fit === 'emblem' ? 1 : (image?.width && image?.height ? image.width / image.height : 1.45)
  const width = fit === 'emblem' ? 2.02 : Math.min(2.95, Math.max(2.05, 2.1 * aspect))
  const height = width / aspect
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8

  useFrame((state, delta) => {
    if (!frame.current || reducedMotion) return
    frame.current.position.y = .08 + Math.sin(state.clock.elapsedTime * .43) * .075
    frame.current.rotation.y = THREE.MathUtils.damp(frame.current.rotation.y, -.18 + Math.sin(state.clock.elapsedTime * .22) * .045, 1.15, delta)
    frame.current.rotation.x = THREE.MathUtils.damp(frame.current.rotation.x, -.035 + Math.cos(state.clock.elapsedTime * .17) * .018, 1.15, delta)
  })

  const rail = .035
  return (
    <group ref={frame} position={[2.18, .12, .82]} rotation={[0, -.18, 0]}>
      <mesh position={[0, 0, -.075]}>
        <boxGeometry args={[width + .22, height + .22, .13]} />
        <meshPhysicalMaterial color="#081b2b" metalness={.88} roughness={.24} clearcoat={1} clearcoatRoughness={.18} />
      </mesh>
      <mesh position={[0, 0, .005]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={texture} toneMapped={false} transparent={fit === 'emblem'} opacity={fit === 'emblem' ? .95 : 1} />
      </mesh>
      <mesh position={[0, height / 2 + .11, .015]}>
        <boxGeometry args={[width + .22, rail, .055]} />
        <meshStandardMaterial color="#18d9ff" emissive="#18d9ff" emissiveIntensity={.8} metalness={.7} roughness={.3} />
      </mesh>
      <mesh position={[0, -height / 2 - .11, .015]}>
        <boxGeometry args={[width + .22, rail, .055]} />
        <meshStandardMaterial color="#8d66d6" emissive="#7d4cc7" emissiveIntensity={.42} metalness={.7} roughness={.3} />
      </mesh>
      <mesh position={[-width / 2 - .11, 0, .015]}>
        <boxGeometry args={[rail, height + .22, .055]} />
        <meshStandardMaterial color="#18d9ff" emissive="#18d9ff" emissiveIntensity={.5} metalness={.7} roughness={.3} />
      </mesh>
      <mesh position={[width / 2 + .11, 0, .015]}>
        <boxGeometry args={[rail, height + .22, .055]} />
        <meshStandardMaterial color="#8d66d6" emissive="#7d4cc7" emissiveIntensity={.35} metalness={.7} roughness={.3} />
      </mesh>
      <mesh position={[0, 0, -.16]}>
        <boxGeometry args={[width + .46, height + .46, .025]} />
        <meshBasicMaterial color="#18d9ff" transparent opacity={.075} />
      </mesh>
      <pointLight position={[0, 0, .65]} color="#18d9ff" intensity={.45} distance={4.2} />
    </group>
  )
}

function CameraRig({ selectedIndex, reducedMotion }: { selectedIndex: number; reducedMotion: boolean }) {
  useFrame(({ camera, pointer }, delta) => {
    if (reducedMotion) return
    const chapterDrift = (selectedIndex - 3) * .075
    const targetX = chapterDrift + pointer.x * .22
    const targetY = pointer.y * .12
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 1.3, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 1.3, delta)
    camera.lookAt(-.15, 0, -1.25)
  })
  return null
}

function ArtifactPlaceholder({ selectedIndex }: { selectedIndex: number }) {
  const tint = selectedIndex % 3 === 0 ? '#18d9ff' : selectedIndex % 3 === 1 ? '#a56be8' : '#f5c65b'
  return (
    <group position={[2.18, .12, .82]}>
      <mesh>
        <torusGeometry args={[1.05, .035, 12, 96]} />
        <meshBasicMaterial color={tint} transparent opacity={.55} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[.52, 2]} />
        <meshPhysicalMaterial color="#0a2034" emissive={tint} emissiveIntensity={.28} metalness={.72} roughness={.22} clearcoat={1} />
      </mesh>
    </group>
  )
}

function SceneContents({ backgroundImage, artifactImage, artifactFit, selectedIndex, reducedMotion }: Props) {
  return (
    <>
      <ambientLight intensity={.7} />
      <directionalLight position={[4, 5, 6]} intensity={1.25} color="#d8f5ff" />
      <pointLight position={[-4, 1, 2]} intensity={1.4} color="#18d9ff" distance={11} />
      <pointLight position={[3, -3, 1]} intensity={.8} color="#b56cff" distance={8} />
      <PhotoBackdrop src={backgroundImage} />
      <OrbitStructure reducedMotion={reducedMotion} selectedIndex={selectedIndex} />
      <BrandCore />
      <Suspense fallback={<ArtifactPlaceholder selectedIndex={selectedIndex} />}>
        <PhotoArtifact src={artifactImage} fit={artifactFit} reducedMotion={reducedMotion} />
      </Suspense>
      <Sparkles count={reducedMotion ? 18 : 64} scale={[12, 7, 4]} size={1.35} speed={reducedMotion ? 0 : .16} opacity={.58} color="#9cdfff" />
      <CameraRig selectedIndex={selectedIndex} reducedMotion={reducedMotion} />
    </>
  )
}

export default function StoryOrbitScene({ backgroundImage, artifactImage, artifactFit, selectedIndex, reducedMotion }: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 48, near: .1, far: 60 }}
      dpr={[1, 1.4]}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      frameloop={reducedMotion ? 'demand' : 'always'}
      style={{ position: 'absolute', inset: 0 }}
      fallback={<div className="story-webgl-fallback" aria-hidden="true" />}
    >
      <Suspense fallback={null}>
        <SceneContents backgroundImage={backgroundImage} artifactImage={artifactImage} artifactFit={artifactFit} selectedIndex={selectedIndex} reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  )
}
