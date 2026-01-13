import { Environment, useScroll, Float, Stars } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useRef } from 'react'
import DroneModel from './DroneModel'

export default function Scene() {
    const scroll = useScroll()
    const groupRef = useRef()

    useFrame((state) => {
        const r1 = scroll.range(0, 1)

        // Cleaner background: Light clean transitions
        // From Pure White/Off-White to subtle gray
        const c0 = new THREE.Color('#FAFAFA')
        const c1 = new THREE.Color('#EAEAEA')

        // Subtle darkening/lightening based on scroll
        state.scene.background.lerpColors(c0, c1, Math.sin(r1 * Math.PI))

        if (groupRef.current) {
            groupRef.current.rotation.y = r1 * Math.PI * 0.5
        }
    })

    return (
        <>

            <color attach="background" args={['#FAFAFA']} />

            {/* Studio Lighting Setup for "Clean Modern" look - Brighter for light mode */}
            <ambientLight intensity={1.5} />

            {/* Main key light - cool white */}
            <spotLight
                position={[10, 10, 10]}
                angle={0.25}
                penumbra={1}
                intensity={3}
                castShadow
                color="#f0f0f5"
            />

            {/* Rim light - helps separate drone from dark bg */}
            <spotLight
                position={[-10, 5, -10]}
                angle={0.5}
                penumbra={1}
                intensity={2}
                color="#444"
            />

            {/* Floating Group */}
            <group ref={groupRef}>
                <Float
                    speed={2}
                    rotationIntensity={0.2}
                    floatIntensity={0.5}
                    floatingRange={[-0.1, 0.1]}
                >
                    <DroneModel />
                </Float>
            </group>

            {/* Decorative shapes - Minimal wireframes or metallic looks instead of bright colors */}
            <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.3}>
                <mesh position={[-3, 2, -2]}>
                    <icosahedronGeometry args={[0.1, 0]} />
                    <meshStandardMaterial color="#222" roughness={0.1} metalness={0.9} />
                </mesh>
            </Float>

            <Float speed={2} rotationIntensity={0.3} floatIntensity={0.4}>
                <mesh position={[3.5, -1, -5]}>
                    <octahedronGeometry args={[0.2, 0]} />
                    <meshStandardMaterial color="#111" roughness={0.1} metalness={0.9} />
                </mesh>
            </Float>

            {/* Subtle stars - reduced count for 'cleaner' look */}
            {/* Removed Stars for clean light look */}

            <Environment preset="studio" />
        </>
    )
}
