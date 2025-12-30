import React, { useMemo } from 'react'
import * as THREE from 'three'
import { RoundedBox, Float } from '@react-three/drei'

export function Key(props) {
  return (
    <group {...props}>
      {/* Key head */}
      <mesh castShadow receiveShadow position={[0, 0.4, 0]}>
        <torusGeometry args={[0.2, 0.05, 16, 32]} />
        <meshStandardMaterial color="#8a7e6a" roughness={0.4} metalness={0.6} />
      </mesh>
      {/* Key shaft */}
      <mesh castShadow receiveShadow position={[0, -0.1, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.8, 16]} />
        <meshStandardMaterial color="#8a7e6a" roughness={0.4} metalness={0.6} />
      </mesh>
      {/* Key bits */}
      <mesh castShadow receiveShadow position={[0.05, -0.4, 0]}>
        <boxGeometry args={[0.1, 0.05, 0.03]} />
        <meshStandardMaterial color="#8a7e6a" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh castShadow receiveShadow position={[0.05, -0.3, 0]}>
        <boxGeometry args={[0.1, 0.05, 0.03]} />
        <meshStandardMaterial color="#8a7e6a" roughness={0.4} metalness={0.6} />
      </mesh>
    </group>
  )
}

export function Vase(props) {
  const points = useMemo(() => {
    const pts = []
    for (let i = 0; i < 10; i++) {
      pts.push(new THREE.Vector2(Math.sin(i * 0.4) * 0.3 + 0.2, (i - 5) * 0.2))
    }
    return pts
  }, [])

  return (
    <group {...props}>
      <mesh castShadow receiveShadow>
        <latheGeometry args={[points, 32]} />
        <meshStandardMaterial color="#ded1b8" roughness={0.8} />
      </mesh>
    </group>
  )
}

export function Cube(props) {
  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.2}>
      <RoundedBox castShadow receiveShadow args={[0.8, 0.8, 0.8]} radius={0.05} smoothness={4} {...props}>
        <meshStandardMaterial color="#7a6b5a" roughness={0.7} />
      </RoundedBox>
    </Float>
  )
}

export function Lipstick(props) {
  return (
    <group {...props}>
      {/* Base */}
      <mesh castShadow receiveShadow position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.6, 32]} />
        <meshStandardMaterial color="#333333" roughness={0.2} metalness={0.8} />
      </mesh>
      {/* Inner tube */}
      <mesh castShadow receiveShadow position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.4, 32]} />
        <meshStandardMaterial color="#c0c0c0" roughness={0.1} metalness={1} />
      </mesh>
      {/* Color Part */}
      <mesh castShadow receiveShadow position={[0, 0.4, 0]} rotation={[0.4, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.3, 32]} />
        <meshStandardMaterial color="#a63d40" roughness={0.4} />
      </mesh>
    </group>
  )
}

export function Ball(props) {
  return (
    <mesh castShadow receiveShadow {...props}>
      <sphereGeometry args={[0.4, 64, 64]} />
      <meshStandardMaterial color="#d4a373" roughness={0.9} />
    </mesh>
  )
}
