import { useRef } from 'react'
import * as THREE from 'three'

export default function BurjKhalifa({ scale = 1 }: { scale?: number }) {
  const group = useRef<THREE.Group>(null)

  const silverMaterial = { color: '#c0c8d4', metalness: 0.9, roughness: 0.2 }
  const glassMaterial = { color: '#4a90d9', metalness: 0.8, roughness: 0.1, transparent: true, opacity: 0.7 }
  const darkMaterial = { color: '#2c3e50', metalness: 0.7, roughness: 0.3 }

  return (
    <group ref={group} scale={scale} position={[0, -0.2, 0]}>
      {/* Main central tower shaft */}
      <mesh position={[0, 4, 0]}>
        <cylinderGeometry args={[0.15, 0.5, 8, 6]} />
        <meshStandardMaterial {...silverMaterial} />
      </mesh>

      {/* Upper spire */}
      <mesh position={[0, 9, 0]}>
        <cylinderGeometry args={[0.02, 0.12, 2, 8]} />
        <meshStandardMaterial {...silverMaterial} />
      </mesh>

      {/* Antenna tip */}
      <mesh position={[0, 10.3, 0]}>
        <cylinderGeometry args={[0.005, 0.02, 0.6, 8]} />
        <meshStandardMaterial color="#ffffff" metalness={1} roughness={0} />
      </mesh>

      {/* Wing 1 - front */}
      <mesh position={[0, 3, 0.25]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.3, 6, 0.15]} />
        <meshStandardMaterial {...glassMaterial} />
      </mesh>
      <mesh position={[0, 5.5, 0.18]}>
        <boxGeometry args={[0.2, 3, 0.08]} />
        <meshStandardMaterial {...glassMaterial} />
      </mesh>

      {/* Wing 2 - back-left */}
      <mesh position={[-0.22, 3, -0.12]} rotation={[0, (2 * Math.PI) / 3, 0]}>
        <boxGeometry args={[0.3, 6, 0.15]} />
        <meshStandardMaterial {...glassMaterial} />
      </mesh>
      <mesh position={[-0.15, 5.5, -0.1]} rotation={[0, (2 * Math.PI) / 3, 0]}>
        <boxGeometry args={[0.2, 3, 0.08]} />
        <meshStandardMaterial {...glassMaterial} />
      </mesh>

      {/* Wing 3 - back-right */}
      <mesh position={[0.22, 3, -0.12]} rotation={[0, (4 * Math.PI) / 3, 0]}>
        <boxGeometry args={[0.3, 6, 0.15]} />
        <meshStandardMaterial {...glassMaterial} />
      </mesh>
      <mesh position={[0.15, 5.5, -0.1]} rotation={[0, (4 * Math.PI) / 3, 0]}>
        <boxGeometry args={[0.2, 3, 0.08]} />
        <meshStandardMaterial {...glassMaterial} />
      </mesh>

      {/* Setback tiers - base wider sections */}
      <mesh position={[0, 0.75, 0]}>
        <cylinderGeometry args={[0.6, 0.8, 1.5, 3]} />
        <meshStandardMaterial {...darkMaterial} />
      </mesh>

      <mesh position={[0, 1.8, 0]}>
        <cylinderGeometry args={[0.5, 0.6, 1, 3]} />
        <meshStandardMaterial {...darkMaterial} />
      </mesh>

      {/* Horizontal ring details */}
      {[2.5, 3.5, 4.5, 5.5, 6.5].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <torusGeometry args={[0.3 - i * 0.04, 0.01, 8, 16]} />
          <meshStandardMaterial color="#a8b5c4" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}

      {/* Base platform */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[1.2, 1.4, 0.2, 6]} />
        <meshStandardMaterial color="#34495e" metalness={0.3} roughness={0.7} />
      </mesh>
    </group>
  )
}
