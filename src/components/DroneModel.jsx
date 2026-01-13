import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useScroll, useGLTF, Center } from '@react-three/drei'

export default function DroneModel() {
    const ref = useRef()
    const scroll = useScroll()
    const { scene } = useGLTF('/drone.glb')

    useFrame((state, delta) => {
        const r1 = scroll.range(0, 1)
        const time = state.clock.elapsedTime

        if (ref.current) {
            // Dynamic position based on scroll
            // Move drone from center-right to center-left as we scroll
            const xOffset = Math.sin(r1 * Math.PI * 2) * 1.5
            // yOffset calculation
            const yOffset = Math.cos(r1 * Math.PI) * 0.5

            ref.current.position.x = xOffset
            ref.current.position.y = yOffset + Math.sin(time * 2) * 0.05
            ref.current.position.z = -1 + Math.sin(r1 * Math.PI) * 0.5

            // Playful rotation
            ref.current.rotation.y = Math.PI * 0.75 + (r1 * Math.PI * 4) + Math.sin(time) * 0.1
            ref.current.rotation.x = Math.sin(r1 * Math.PI * 2) * 0.2 + Math.cos(time * 0.5) * 0.05
            ref.current.rotation.z = Math.cos(r1 * Math.PI * 3) * 0.1

            // Keep breathing scale but maybe subtler?
            const baseScale = 12
            const scaleVariation = 1 + Math.sin(time * 1.5) * 0.02
            ref.current.scale.setScalar(baseScale * scaleVariation)
        }
    })

    return (
        <group ref={ref}>
            <Center>
                <primitive object={scene} />
            </Center>
        </group>
    )
}
