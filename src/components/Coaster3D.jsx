import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function Coaster({ color = '#1B8A4A', accentColor = '#F5C518', rotate = true }) {
    const meshRef = useRef();
    const mouse = useRef({ x: 0, y: 0 });

    useFrame((state) => {
        if (!meshRef.current) return;
        if (rotate) {
            // Gentle auto-rotation
            meshRef.current.rotation.y += 0.003;
        }
        // Subtle cursor-driven rotation
        const targetX = mouse.current.y * 0.15;
        const targetZ = -mouse.current.x * 0.15;
        meshRef.current.rotation.x += (targetX - meshRef.current.rotation.x) * 0.05;
        meshRef.current.rotation.z += (targetZ - meshRef.current.rotation.z) * 0.05;
    });

    // Track mouse for interactive rotation
    if (typeof window !== 'undefined') {
        window.addEventListener('mousemove', (e) => {
            mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
            mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
        }, { passive: true });
    }

    // Create beveled coaster geometry
    const geometry = useMemo(() => {
        const shape = new THREE.Shape();
        const radius = 1.2;
        shape.moveTo(radius, 0);
        shape.absarc(0, 0, radius, 0, Math.PI * 2, false);

        const extrudeSettings = {
            steps: 1,
            depth: 0.08,
            bevelEnabled: true,
            bevelThickness: 0.015,
            bevelSize: 0.015,
            bevelSegments: 4,
        };

        return new THREE.ExtrudeGeometry(shape, extrudeSettings);
    }, []);

    // Create inlay ring geometry for top design
    const ringGeo = useMemo(() => {
        const geo = new THREE.RingGeometry(0.65, 0.75, 64);
        return geo;
    }, []);

    const innerRingGeo = useMemo(() => {
        const geo = new THREE.RingGeometry(0.35, 0.42, 64);
        return geo;
    }, []);

    return (
        <group ref={meshRef} rotation={[-0.3, 0, 0]} position={[0, 0.1, 0]}>
            {/* Main coaster body */}
            <mesh geometry={geometry} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <meshPhysicalMaterial
                    color={color}
                    roughness={0.3}
                    metalness={0.05}
                    clearcoat={0.6}
                    clearcoatRoughness={0.25}
                    envMapIntensity={1.2}
                />
            </mesh>

            {/* Top design - accent ring */}
            <mesh geometry={ringGeo} position={[0, 0.055, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <meshPhysicalMaterial
                    color={accentColor}
                    roughness={0.2}
                    metalness={0.3}
                    clearcoat={0.8}
                    emissive={accentColor}
                    emissiveIntensity={0.15}
                />
            </mesh>

            {/* Inner accent ring */}
            <mesh geometry={innerRingGeo} position={[0, 0.056, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <meshPhysicalMaterial
                    color="#2563EB"
                    roughness={0.2}
                    metalness={0.3}
                    clearcoat={0.8}
                    emissive="#2563EB"
                    emissiveIntensity={0.1}
                />
            </mesh>

            {/* Center circle (logo area) */}
            <mesh position={[0, 0.057, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.3, 64]} />
                <meshPhysicalMaterial
                    color="#0A0A0B"
                    roughness={0.15}
                    metalness={0.1}
                    clearcoat={0.9}
                    clearcoatRoughness={0.1}
                />
            </mesh>

            {/* Rubber base */}
            <mesh position={[0, -0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[1.15, 1.15, 0.02, 64]} />
                <meshStandardMaterial
                    color="#1A1A1D"
                    roughness={0.85}
                    metalness={0}
                />
            </mesh>
        </group>
    );
}

export default function Coaster3D({ color, accentColor, rotate = true, height = '100%' }) {
    return (
        <div style={{ width: '100%', height, position: 'relative' }}>
            <Canvas
                camera={{ position: [0, 1.8, 3], fov: 35 }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
            >
                <ambientLight intensity={0.4} />
                <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
                <directionalLight position={[-3, 2, -3]} intensity={0.3} color="#F5C518" />
                <spotLight position={[0, 8, 0]} intensity={0.5} angle={0.3} penumbra={0.8} />

                <Coaster color={color} accentColor={accentColor} rotate={rotate} />

                <ContactShadows
                    position={[0, -0.06, 0]}
                    opacity={0.4}
                    scale={5}
                    blur={2.5}
                    far={4}
                />

                <Environment preset="studio" />
            </Canvas>
        </div>
    );
}
