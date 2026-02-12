import { useRef, useMemo, useState, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';

/* ────────────────────────────────────────────
   Dotted-sphere particle system (globe vibe)
   ──────────────────────────────────────────── */
function DottedSphere({ radius = 2.6, count = 2000 }) {
    const ref = useRef();
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            // Fibonacci sphere distribution for even spacing
            const y = 1 - (i / (count - 1)) * 2;
            const r = Math.sqrt(1 - y * y);
            const theta = ((Math.PI * (3 - Math.sqrt(5))) * i);
            pos[i * 3] = Math.cos(theta) * r * radius;
            pos[i * 3 + 1] = y * radius;
            pos[i * 3 + 2] = Math.sin(theta) * r * radius;
        }
        return pos;
    }, [radius, count]);

    useFrame(() => {
        if (ref.current) {
            ref.current.rotation.y += 0.0008;
        }
    });

    return (
        <points ref={ref}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    array={positions}
                    count={count}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.012}
                color="#1B8A4A"
                transparent
                opacity={0.25}
                sizeAttenuation
                depthWrite={false}
            />
        </points>
    );
}

/* ────────────────────────────────────────────
   Orbiting ring (like the globe arcs)
   ──────────────────────────────────────────── */
function OrbitRing({ radius = 2.1, color = '#F5C518', tilt = [0.3, 0, 0], speed = 0.3 }) {
    const ref = useRef();

    useFrame((state) => {
        if (ref.current) {
            ref.current.rotation.z = state.clock.elapsedTime * speed;
        }
    });

    const curve = useMemo(() => {
        const points = [];
        for (let i = 0; i <= 128; i++) {
            const angle = (i / 128) * Math.PI * 2;
            points.push(new THREE.Vector3(
                Math.cos(angle) * radius,
                Math.sin(angle) * radius,
                0
            ));
        }
        return new THREE.CatmullRomCurve3(points, true);
    }, [radius]);

    const tubeGeo = useMemo(() =>
        new THREE.TubeGeometry(curve, 128, 0.008, 8, true)
        , [curve]);

    return (
        <group rotation={tilt}>
            <mesh ref={ref} geometry={tubeGeo}>
                <meshBasicMaterial color={color} transparent opacity={0.4} />
            </mesh>
        </group>
    );
}

/* ────────────────────────────────────────────
   Orbiting dot (like the blue pulsing marker)
   ──────────────────────────────────────────── */
function OrbitDot({ radius = 2.1, color = '#F5C518', tilt = [0.3, 0, 0], speed = 0.3, size = 0.06 }) {
    const ref = useRef();
    const glowRef = useRef();

    useFrame((state) => {
        if (ref.current) {
            const t = state.clock.elapsedTime * speed;
            ref.current.position.x = Math.cos(t) * radius;
            ref.current.position.y = Math.sin(t) * radius;
            ref.current.position.z = 0;
        }
        if (glowRef.current) {
            glowRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 3) * 0.3);
        }
    });

    return (
        <group rotation={tilt}>
            <group ref={ref}>
                <mesh>
                    <sphereGeometry args={[size, 16, 16]} />
                    <meshBasicMaterial color={color} />
                </mesh>
                {/* Glow ring */}
                <mesh ref={glowRef}>
                    <ringGeometry args={[size * 1.5, size * 2.5, 32]} />
                    <meshBasicMaterial color={color} transparent opacity={0.3} side={THREE.DoubleSide} />
                </mesh>
            </group>
        </group>
    );
}

/* ────────────────────────────────────────────
   Procedural soccer ball texture generator
   ──────────────────────────────────────────── */
function createSoccerBallTexture() {
    const size = 2048;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // White base
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, size, size);

    // Truncated icosahedron face centers (the 12 pentagonal centers)
    const phi = (1 + Math.sqrt(5)) / 2; // golden ratio

    // Icosahedron vertices (normalized) — these become the pentagon centers
    const icosaVerts = [
        [0, 1, phi], [0, -1, phi], [0, 1, -phi], [0, -1, -phi],
        [1, phi, 0], [-1, phi, 0], [1, -phi, 0], [-1, -phi, 0],
        [phi, 0, 1], [-phi, 0, 1], [phi, 0, -1], [-phi, 0, -1]
    ].map(v => {
        const len = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
        return [v[0] / len, v[1] / len, v[2] / len];
    });

    // Compute the 20 hexagonal centers (icosahedron face centers)
    const icoFaces = [
        [0, 1, 8], [0, 1, 9], [0, 4, 8], [0, 4, 5], [0, 5, 9],
        [1, 6, 8], [1, 6, 7], [1, 7, 9], [2, 3, 10], [2, 3, 11],
        [2, 4, 10], [2, 4, 5], [2, 5, 11], [3, 6, 10], [3, 6, 7],
        [3, 7, 11], [4, 8, 10], [5, 9, 11], [6, 8, 10], [7, 9, 11]
    ];
    const hexCenters = icoFaces.map(f => {
        const cx = (icosaVerts[f[0]][0] + icosaVerts[f[1]][0] + icosaVerts[f[2]][0]) / 3;
        const cy = (icosaVerts[f[0]][1] + icosaVerts[f[1]][1] + icosaVerts[f[2]][1]) / 3;
        const cz = (icosaVerts[f[0]][2] + icosaVerts[f[1]][2] + icosaVerts[f[2]][2]) / 3;
        const len = Math.sqrt(cx * cx + cy * cy + cz * cz);
        return [cx / len, cy / len, cz / len];
    });

    // Helper: 3D point from UV in equirectangular
    function uvTo3D(u, v) {
        const theta = u * Math.PI * 2;
        const phiAngle = v * Math.PI;
        const x = Math.sin(phiAngle) * Math.cos(theta);
        const y = Math.cos(phiAngle);
        const z = Math.sin(phiAngle) * Math.sin(theta);
        return [x, y, z];
    }

    // Angular distance on unit sphere
    function angDist(a, b) {
        const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
        return Math.acos(Math.min(1, Math.max(-1, dot)));
    }

    // Smooth interpolation for anti-aliased edges
    function smoothstep(edge0, edge1, x) {
        const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
        return t * t * (3 - 2 * t);
    }

    // Lerp colors
    function lerpColor(r1, g1, b1, r2, g2, b2, t) {
        return [
            Math.round(r1 + (r2 - r1) * t),
            Math.round(g1 + (g2 - g1) * t),
            Math.round(b1 + (b2 - b1) * t)
        ];
    }

    const seamHalfWidth = 0.018;
    const edgeSmooth = 0.012; // smoothing range for anti-aliasing

    // Colors
    const white = [235, 235, 235];
    const dark = [18, 18, 22];
    const seam = [50, 50, 55];

    // Pre-build combined centers with type flags for efficiency
    // type: 0 = pentagon (icosa vertex), 1 = hexagon (face center)
    const allCenters = [
        ...icosaVerts.map(c => ({ pos: c, type: 0 })),
        ...hexCenters.map(c => ({ pos: c, type: 1 }))
    ];

    // Draw pixel by pixel with anti-aliasing
    const imageData = ctx.getImageData(0, 0, size, size);
    const data = imageData.data;

    for (let py = 0; py < size; py++) {
        for (let px = 0; px < size; px++) {
            const u = px / size;
            const v = py / size;
            const p3d = uvTo3D(u, v);

            // Find the two closest centers (Voronoi cell + neighbor)
            let d1 = Infinity, d2 = Infinity;
            let type1 = 1; // type of closest center
            for (const c of allCenters) {
                const d = angDist(p3d, c.pos);
                if (d < d1) {
                    d2 = d1;
                    d1 = d;
                    type1 = c.type;
                } else if (d < d2) {
                    d2 = d;
                }
            }
            const voronoiEdgeDist = d2 - d1; // 0 at the boundary

            const idx = (py * size + px) * 4;

            // Base panel color: pentagon (type 0) = dark, hexagon (type 1) = white
            let r, g, b;
            if (type1 === 0) {
                [r, g, b] = [dark[0], dark[1], dark[2]];
            } else {
                [r, g, b] = [white[0], white[1], white[2]];
            }

            // Seam line at Voronoi edges (panel boundaries) with smooth AA
            const seamAmount = 1.0 - smoothstep(seamHalfWidth - edgeSmooth, seamHalfWidth + edgeSmooth, voronoiEdgeDist);
            [r, g, b] = lerpColor(r, g, b, seam[0], seam[1], seam[2], seamAmount * 0.85);

            data[idx] = r;
            data[idx + 1] = g;
            data[idx + 2] = b;
            data[idx + 3] = 255;
        }
    }

    ctx.putImageData(imageData, 0, 0);

    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = 16;
    texture.generateMipmaps = true;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    return texture;
}

/* ────────────────────────────────────────────
   Bump texture for surface detail
   ──────────────────────────────────────────── */
function createSoccerBallBump() {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Neutral gray base
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);

    // Add a subtle leather grain noise
    const imageData = ctx.getImageData(0, 0, size, size);
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
        const noise = (Math.random() - 0.5) * 20;
        data[i] = 128 + noise;
        data[i + 1] = 128 + noise;
        data[i + 2] = 128 + noise;
    }
    ctx.putImageData(imageData, 0, 0);

    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = 4;
    return texture;
}

/* ────────────────────────────────────────────
   Main Soccer Ball mesh with realistic look
   ──────────────────────────────────────────── */
function SoccerBallMesh() {
    const meshRef = useRef();
    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.08;
        }
    });

    // Create procedural texture + bump
    const { map, bumpMap } = useMemo(() => {
        return {
            map: createSoccerBallTexture(),
            bumpMap: createSoccerBallBump(),
        };
    }, []);

    return (
        <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.3}>
            <group ref={meshRef}>
                {/* Main ball — smooth sphere with soccer texture */}
                <mesh
                    onPointerOver={() => setHovered(true)}
                    onPointerOut={() => setHovered(false)}
                    castShadow
                >
                    <sphereGeometry args={[1.6, 64, 64]} />
                    <meshPhysicalMaterial
                        map={map}
                        bumpMap={bumpMap}
                        bumpScale={0.015}
                        roughness={0.4}
                        metalness={0.0}
                        clearcoat={0.6}
                        clearcoatRoughness={0.25}
                        envMapIntensity={1.2}
                    />
                </mesh>

                {/* Inner glow sphere */}
                <mesh scale={1.65}>
                    <sphereGeometry args={[1, 32, 32]} />
                    <meshBasicMaterial
                        color="#1B8A4A"
                        transparent
                        opacity={hovered ? 0.06 : 0.03}
                        side={THREE.BackSide}
                    />
                </mesh>
            </group>
        </Float>
    );
}

/* ────────────────────────────────────────────
   Glow halo behind the ball
   ──────────────────────────────────────────── */
function GlowHalo() {
    return (
        <mesh rotation={[0, 0, 0]}>
            <ringGeometry args={[1.8, 3.2, 64]} />
            <meshBasicMaterial
                color="#1B8A4A"
                transparent
                opacity={0.04}
                side={THREE.DoubleSide}
            />
        </mesh>
    );
}

/* ────────────────────────────────────────────
   Scene: brings it all together
   ──────────────────────────────────────────── */
function Scene() {
    return (
        <>
            {/* Lights */}
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1.2} />
            <directionalLight position={[-3, 2, -3]} intensity={0.3} color="#F5C518" />
            <pointLight position={[0, 3, 2]} intensity={0.6} color="#1B8A4A" />

            {/* Main soccer ball */}
            <SoccerBallMesh />

            {/* Orbiting rings (like the globe reference) */}
            <OrbitRing radius={2.4} color="#2563EB" tilt={[-0.3, 0.5, 0.1]} speed={-0.18} />
            <OrbitRing radius={2.0} color="#DC2626" tilt={[0.6, -0.3, -0.2]} speed={0.32} />

            {/* Orbiting dots with pulsing glow */}
            <OrbitDot radius={2.4} color="#2563EB" tilt={[-0.3, 0.5, 0.1]} speed={-0.18} size={0.04} />
            <OrbitDot radius={2.0} color="#DC2626" tilt={[0.6, -0.3, -0.2]} speed={0.32} size={0.04} />

            {/* Environment for PBR reflections */}
            <Environment preset="studio" />

            {/* Interactive drag controls */}
            <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.8}
                minPolarAngle={Math.PI / 4}
                maxPolarAngle={Math.PI * 3 / 4}
                dampingFactor={0.05}
                rotateSpeed={0.6}
            />
        </>
    );
}

/* ────────────────────────────────────────────
   Exported component (drop-in replacement)
   ──────────────────────────────────────────── */
export default function SoccerBall3D({ height = '100%' }) {
    return (
        <div
            style={{
                width: '100%',
                height,
                position: 'relative',
                cursor: 'grab',
            }}
            onMouseDown={(e) => e.currentTarget.style.cursor = 'grabbing'}
            onMouseUp={(e) => e.currentTarget.style.cursor = 'grab'}
        >
            <Canvas
                camera={{ position: [0, 0.5, 5.5], fov: 40 }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
            >
                <Scene />
            </Canvas>

            {/* Hint overlay */}
            <div style={{
                position: 'absolute',
                bottom: 16,
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                background: 'rgba(0,0,0,0.04)',
                backdropFilter: 'blur(8px)',
                borderRadius: '20px',
                border: '1px solid rgba(0,0,0,0.06)',
                fontSize: '0.7rem',
                color: 'rgba(0,0,0,0.4)',
                pointerEvents: 'none',
                userSelect: 'none',
                letterSpacing: '0.03em',
            }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z" />
                    <path d="M2 12h20" />
                    <path d="M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10A15 15 0 0 1 12 2Z" />
                </svg>
                Arrastra para interactuar
            </div>
        </div>
    );
}
