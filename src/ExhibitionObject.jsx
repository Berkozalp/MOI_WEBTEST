import React, { useRef, useState, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Text, Float, Html } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { Key, Vase, Cube, Lipstick, Ball } from './Objects'

const ObjectMap = {
    key: Key,
    vase: Vase,
    cube: Cube,
    lipstick: Lipstick,
    ball: Ball,
}

export function ExhibitionObject({ type, basePosition, isFocused, onFocus, onBlur }) {
    const ref = useRef()
    const contentRef = useRef()
    const [isHovered, setIsHovered] = useState(false)
    const [isDragging, setIsDragging] = useState(false)
    const [tooltipVisible, setTooltipVisible] = useState(false)
    const { viewport, camera } = useThree()

    useFrame((state, delta) => {
        if (!isFocused && !isDragging) {
            // Subtle idle rotation
            contentRef.current.rotation.y += delta * 0.2
            contentRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.05
        }
    })

    useEffect(() => {
        if (isFocused) {
            // Calculate world position to counteract row movement for perfect centering
            const worldPos = new THREE.Vector3()
            ref.current.getWorldPosition(worldPos)

            // We want the object at [0, 0, 4] in world space
            // Since it's nested in a row group that's moving, we animate relative
            // However, a simpler way is to just use 'ref.current.position' and animate to 
            // the inverse of the parent's current world-X/Y

            const parent = ref.current.parent
            const parentWorldPos = new THREE.Vector3()
            parent.getWorldPosition(parentWorldPos)

            gsap.to(ref.current.position, {
                x: -parentWorldPos.x,
                y: -parentWorldPos.y,
                z: 6.5, // Locked Focus Depth
                duration: 0.8,
                ease: 'expo.out',
                onComplete: () => {
                    setTooltipVisible(true)
                }
            })
            gsap.to(contentRef.current.rotation, {
                x: 0,
                y: 0,
                z: 0,
                duration: 1,
                ease: 'power4.out',
            })
        } else {
            setTooltipVisible(false)
            // Return to grid (Gravity Point)
            gsap.to(ref.current.position, {
                x: basePosition[0],
                y: basePosition[1],
                z: basePosition[2],
                duration: 1.2,
                ease: 'expo.out',
            })
        }
    }, [isFocused, basePosition])

    const handleClick = (e) => {
        e.stopPropagation()
        if (isFocused) {
            onBlur()
        } else {
            onFocus()
        }
    }

    const handlePointerDown = (e) => {
        if (isFocused) return
        e.stopPropagation()
        setIsDragging(true)
        e.target.setPointerCapture(e.pointerId)
    }

    const handlePointerUp = (e) => {
        if (isFocused) return
        setIsDragging(false)
        e.target.releasePointerCapture(e.pointerId)

        // Snap back to gravity point if dragged
        gsap.to(ref.current.position, {
            x: basePosition[0],
            y: basePosition[1],
            z: basePosition[2],
            duration: 0.8,
            ease: 'elastic.out(1, 0.75)',
        })
    }

    const handlePointerMove = (e) => {
        if (isDragging && !isFocused) {
            // Use camera's unproject or just movement for simplicity
            // Here we move the parent group 'ref' while dragging
            ref.current.position.x += e.movementX / viewport.factor
            ref.current.position.y -= e.movementY / viewport.factor

            contentRef.current.rotation.y += e.movementX * 0.01
            contentRef.current.rotation.x += e.movementY * 0.01
        }
    }

    const ObjectComponent = ObjectMap[type] || Cube

    return (
        <group ref={ref} position={basePosition}>
            <group
                ref={contentRef}
                onClick={handleClick}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerMove={handlePointerMove}
                onPointerOver={() => setIsHovered(true)}
                onPointerOut={() => setIsHovered(false)}
            >
                <ObjectComponent />
            </group>

            {isFocused && (
                <Html
                    position={[1.8, 0, 0]}
                    center
                    style={{
                        opacity: tooltipVisible ? 1 : 0,
                        transition: 'opacity 1s ease-in-out',
                        pointerEvents: 'none'
                    }}
                >
                    <div className="tooltip">
                        <h3>{type.toUpperCase()}</h3>
                        <p>Curated for the MOI Exhibition. Experience the harmony of form and function.</p>
                    </div>
                </Html>
            )}
        </group>
    )
}
