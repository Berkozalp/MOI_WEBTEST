import React from 'react'
import { EffectComposer, Noise, DepthOfField, Vignette } from '@react-three/postprocessing'

import { useThree } from '@react-three/fiber'

export function PostProcessing({ isAnyFocused, viewDistance }) {
    const { camera } = useThree()

    // Dynamically calculate focus to lock onto Z=6.5 in world space
    // Objects are at Z=6.5 when focused. Camera is at viewDistance.
    const distance = viewDistance - 6.5
    const focus = distance / camera.far

    return (
        <EffectComposer disableNormalPass>
            <DepthOfField
                focusDistance={focus}
                focalLength={0.02}     // Much wider sharp zone for absolute clarity
                bokehScale={isAnyFocused ? 8 : 0} // More subtle bokeh for professional look
                height={1024}
            />
            <Noise opacity={0.015} />
            <Vignette eskil={false} offset={0.02} darkness={0.4} />
        </EffectComposer>
    )
}
