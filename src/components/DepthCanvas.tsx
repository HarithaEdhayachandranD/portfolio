import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface DepthSceneProps {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>
}

function ParallaxDepthField({ mouseRef }: DepthSceneProps) {
  const groupRef = useRef<THREE.Group>(null)
  const nearPointsRef = useRef<THREE.Points>(null)
  const farPointsRef = useRef<THREE.Points>(null)
  const haloRef = useRef<THREE.Mesh>(null)

  const { nearPositions, farPositions } = useMemo(() => {
    const nearCount = 64
    const farCount = 96
    const near = new Float32Array(nearCount * 3)
    const far = new Float32Array(farCount * 3)

    for (let i = 0; i < nearCount; i++) {
      near[i * 3] = (Math.random() - 0.5) * 13
      near[i * 3 + 1] = (Math.random() - 0.5) * 8.5
      near[i * 3 + 2] = Math.random() * 2.2 - 0.6
    }

    for (let i = 0; i < farCount; i++) {
      far[i * 3] = (Math.random() - 0.5) * 16
      far[i * 3 + 1] = (Math.random() - 0.5) * 10
      far[i * 3 + 2] = -Math.random() * 3.5 - 1.2
    }

    return { nearPositions: near, farPositions: far }
  }, [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const targetX = mouseRef.current.x * 0.24
    const targetY = -mouseRef.current.y * 0.16

    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, delta * 2.2)
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, delta * 2.2)
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouseRef.current.x * 0.06,
        delta * 2.0
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mouseRef.current.y * 0.04,
        delta * 2.0
      )
    }

    if (nearPointsRef.current) {
      nearPointsRef.current.rotation.z = Math.sin(t * 0.07) * 0.025
    }
    if (farPointsRef.current) {
      farPointsRef.current.rotation.z = -Math.cos(t * 0.05) * 0.018
    }
    if (haloRef.current) {
      haloRef.current.rotation.z = t * 0.035
    }
  })

  return (
    <group ref={groupRef}>
      {/* Muted grey foreground dust particles */}
      <points ref={nearPointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nearPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#878786"
          size={0.022}
          sizeAttenuation
          transparent
          opacity={0.22}
          depthWrite={false}
        />
      </points>

      {/* Light warm-grey deeper particles */}
      <points ref={farPointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[farPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#BDBDB6"
          size={0.028}
          sizeAttenuation
          transparent
          opacity={0.26}
          depthWrite={false}
        />
      </points>

      {/* Whisper-light wireframe ring for subtle spatial depth */}
      <mesh ref={haloRef} position={[0, 0, -2]}>
        <torusGeometry args={[2.5, 0.003, 8, 96]} />
        <meshBasicMaterial color="#D8D8D3" transparent opacity={0.35} />
      </mesh>
    </group>
  )
}

export function DepthCanvas({ mouseRef }: DepthSceneProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        style={{ pointerEvents: 'none' }}
      >
        <ParallaxDepthField mouseRef={mouseRef} />
      </Canvas>
    </div>
  )
}
