import React from 'react'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera, SoftShadows, Environment, ContactShadows, useAspect } from '@react-three/drei'
import { ExhibitionGrid } from './ExhibitionGrid'
import { PostProcessing } from './PostProcessing'

import { useControls } from 'leva'

export function Scene() {
    const [focusedIndex, setFocusedIndex] = React.useState(null)
    const isAnyFocused = focusedIndex !== null

    const { slideSpeed, viewDistance } = useControls({
        slideSpeed: { value: 0.5, min: 0, max: 2, step: 0.1 },
        viewDistance: { value: 10, min: 5, max: 20, step: 0.5 }
    })

    return (
        <Canvas shadows dpr={[1, 2]}>
            <PerspectiveCamera makeDefault position={[0, 0, viewDistance]} fov={35} />

            {/* Background color */}
            <color attach="background" args={['#FFF9E5']} />

            {/* Lighting - Natural daylight feel */}
            <ambientLight intensity={0.4} />
            <directionalLight
                position={[0, 10, 10]} // More centered lighting for straight shadows
                intensity={1.5}
                castShadow
                shadow-mapSize={[2048, 2048]}
                shadow-bias={-0.0005}
            />
            <pointLight
                position={[0, 5, 5]}
                intensity={1}
                color="#fff"
                castShadow
                shadow-mapSize={[1024, 1024]}
            />

            <SoftShadows size={1.5} samples={32} focus={0.5} />

            <ExhibitionGrid
                focusedIndex={focusedIndex}
                setFocusedIndex={setFocusedIndex}
                slideSpeed={slideSpeed}
            />

            {/* Background wall shadows - Pinned extremely close for clean attachment */}
            <mesh position={[0, 0, -2.5]} receiveShadow>
                <planeGeometry args={[200, 200]} />
                <meshStandardMaterial color="#FFF9E5" transparent opacity={0.6} />
            </mesh>

            <PostProcessing isAnyFocused={isAnyFocused} viewDistance={viewDistance} />
        </Canvas>
    )
}
