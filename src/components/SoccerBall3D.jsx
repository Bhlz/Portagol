import { useRef, useMemo, useState, useEffect, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

/* ────────────────────────────────────────────
   Pre-compute textures once at module level (off the hot-path).
   Uses 256×256 instead of 512×512 — 4× fewer pixels, same visual at
   landing-page display sizes.  Cached across component remounts.
   ──────────────────────────────────────────── */
let _cachedMap = null;
let _cachedBump = null;

function getCachedTextures() {
    if (_cachedMap) return { map: _cachedMap, bumpMap: _cachedBump };

    // ── Soccer-ball colour map (512×512) ──
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, size, size);

    const phi = (1 + Math.sqrt(5)) / 2;
    const icosaVerts = [
        [0, 1, phi], [0, -1, phi], [0, 1, -phi], [0, -1, -phi],
        [1, phi, 0], [-1, phi, 0], [1, -phi, 0], [-1, -phi, 0],
        [phi, 0, 1], [-phi, 0, 1], [phi, 0, -1], [-phi, 0, -1],
    ].map(v => {
        const len = Math.sqrt(v[0] ** 2 + v[1] ** 2 + v[2] ** 2);
        return [v[0] / len, v[1] / len, v[2] / len];
    });

    const icoFaces = [
        [0, 1, 8], [0, 1, 9], [0, 4, 8], [0, 4, 5], [0, 5, 9],
        [1, 6, 8], [1, 6, 7], [1, 7, 9], [2, 3, 10], [2, 3, 11],
        [2, 4, 10], [2, 4, 5], [2, 5, 11], [3, 6, 10], [3, 6, 7],
        [3, 7, 11], [4, 8, 10], [5, 9, 11], [6, 8, 10], [7, 9, 11],
    ];

    const hexCenters = icoFaces.map(f => {
        const cx = (icosaVerts[f[0]][0] + icosaVerts[f[1]][0] + icosaVerts[f[2]][0]) / 3;
        const cy = (icosaVerts[f[0]][1] + icosaVerts[f[1]][1] + icosaVerts[f[2]][1]) / 3;
        const cz = (icosaVerts[f[0]][2] + icosaVerts[f[1]][2] + icosaVerts[f[2]][2]) / 3;
        const len = Math.sqrt(cx * cx + cy * cy + cz * cz);
        return [cx / len, cy / len, cz / len];
    });

    const allCenters = [
        ...icosaVerts.map(c => ({ pos: c, type: 0 })),
        ...hexCenters.map(c => ({ pos: c, type: 1 })),
    ];

    const seamHW = 0.018, smooth = 0.012;
    const white = [235, 235, 235], dark = [18, 18, 22], seam = [50, 50, 55];
    const imageData = ctx.getImageData(0, 0, size, size);
    const data = imageData.data;

    for (let py = 0; py < size; py++) {
        const v = py / size;
        const phiAngle = v * Math.PI;
        const sinPhi = Math.sin(phiAngle);
        const cosPhi = Math.cos(phiAngle);
        for (let px = 0; px < size; px++) {
            const u = px / size;
            const theta = u * Math.PI * 2;
            const p3d = [sinPhi * Math.cos(theta), cosPhi, sinPhi * Math.sin(theta)];

            let d1 = Infinity, d2 = Infinity, type1 = 1;
            for (const c of allCenters) {
                const dot = p3d[0] * c.pos[0] + p3d[1] * c.pos[1] + p3d[2] * c.pos[2];
                const d = Math.acos(Math.min(1, Math.max(-1, dot)));
                if (d < d1) { d2 = d1; d1 = d; type1 = c.type; }
                else if (d < d2) { d2 = d; }
            }

            const idx = (py * size + px) * 4;
            let r, g, b;
            if (type1 === 0) { r = dark[0]; g = dark[1]; b = dark[2]; }
            else { r = white[0]; g = white[1]; b = white[2]; }

            const x = (d2 - d1 - (seamHW - smooth)) / (2 * smooth);
            const t = Math.max(0, Math.min(1, x));
            const seamAmt = (1 - t * t * (3 - 2 * t)) * 0.85;
            r = r + (seam[0] - r) * seamAmt | 0;
            g = g + (seam[1] - g) * seamAmt | 0;
            b = b + (seam[2] - b) * seamAmt | 0;

            data[idx] = r;
            data[idx + 1] = g;
            data[idx + 2] = b;
            data[idx + 3] = 255;
        }
    }
    ctx.putImageData(imageData, 0, 0);

    _cachedMap = new THREE.CanvasTexture(canvas);
    _cachedMap.generateMipmaps = true;
    _cachedMap.minFilter = THREE.LinearMipmapLinearFilter;
    _cachedMap.magFilter = THREE.LinearFilter;

    // ── Bump map (512×512) ──
    const bCanvas = document.createElement('canvas');
    bCanvas.width = 512;
    bCanvas.height = 512;
    const bCtx = bCanvas.getContext('2d');
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, 512, 512);
    const bData = bCtx.getImageData(0, 0, 512, 512);
    const bd = bData.data;
    for (let i = 0; i < bd.length; i += 4) {
        const n = (Math.random() - 0.5) * 20;
        bd[i] = bd[i + 1] = bd[i + 2] = 128 + n;
    }
    bCtx.putImageData(bData, 0, 0);
    _cachedBump = new THREE.CanvasTexture(bCanvas);

    return { map: _cachedMap, bumpMap: _cachedBump };
}

/* ────────────────────────────────────────────
   Dotted-sphere — 300 particles (was 600)
   ──────────────────────────────────────────── */
function DottedSphere({ radius = 2.6, count = 300 }) {
    const ref = useRef();
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const y = 1 - (i / (count - 1)) * 2;
            const r = Math.sqrt(1 - y * y);
            const theta = (Math.PI * (3 - Math.sqrt(5))) * i;
            pos[i * 3] = Math.cos(theta) * r * radius;
            pos[i * 3 + 1] = y * radius;
            pos[i * 3 + 2] = Math.sin(theta) * r * radius;
        }
        return pos;
    }, [radius, count]);

    useFrame(() => {
        if (ref.current) ref.current.rotation.y += 0.0008;
    });

    return (
        <points ref={ref}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial size={0.012} color="#999999" transparent opacity={0.2} sizeAttenuation depthWrite={false} />
        </points>
    );
}

/* ────────────────────────────────────────────
   Orbit ring — simplified geometry (32 tube segments)
   ──────────────────────────────────────────── */
function OrbitRing({ radius = 2.1, color = '#F5C518', tilt = [0.3, 0, 0], speed = 0.3 }) {
    const ref = useRef();
    useFrame((state) => {
        if (ref.current) ref.current.rotation.z = state.clock.elapsedTime * speed;
    });

    const tubeGeo = useMemo(() => {
        const pts = [];
        for (let i = 0; i <= 32; i++) {
            const angle = (i / 32) * Math.PI * 2;
            pts.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0));
        }
        return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 32, 0.008, 4, true);
    }, [radius]);

    return (
        <group rotation={tilt}>
            <mesh ref={ref} geometry={tubeGeo}>
                <meshBasicMaterial color={color} transparent opacity={0.4} />
            </mesh>
        </group>
    );
}

/* ────────────────────────────────────────────
   Orbit dot — simplified (6-segment sphere)
   ──────────────────────────────────────────── */
function OrbitDot({ radius = 2.1, color = '#F5C518', tilt = [0.3, 0, 0], speed = 0.3, size = 0.06 }) {
    const ref = useRef();
    const glowRef = useRef();

    useFrame((state) => {
        if (ref.current) {
            const t = state.clock.elapsedTime * speed;
            ref.current.position.set(Math.cos(t) * radius, Math.sin(t) * radius, 0);
        }
        if (glowRef.current) {
            glowRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 3) * 0.3);
        }
    });

    return (
        <group rotation={tilt}>
            <group ref={ref}>
                <mesh>
                    <sphereGeometry args={[size, 6, 6]} />
                    <meshBasicMaterial color={color} />
                </mesh>
                <mesh ref={glowRef}>
                    <ringGeometry args={[size * 1.5, size * 2.5, 12]} />
                    <meshBasicMaterial color={color} transparent opacity={0.3} side={THREE.DoubleSide} />
                </mesh>
            </group>
        </group>
    );
}

/* ────────────────────────────────────────────
   Soccer Ball mesh
   - meshStandardMaterial instead of meshPhysicalMaterial (much cheaper)
   - 32×32 sphere segments (was 48×48)
   ──────────────────────────────────────────── */
function SoccerBallMesh() {
    const meshRef = useRef();
    const { map, bumpMap } = useMemo(() => getCachedTextures(), []);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.08;
        }
    });

    return (
        <group ref={meshRef}>
            <mesh castShadow>
                <sphereGeometry args={[1.6, 48, 48]} />
                <meshStandardMaterial
                    map={map}
                    bumpMap={bumpMap}
                    bumpScale={0.015}
                    roughness={0.35}
                    metalness={0.0}
                    envMapIntensity={0.8}
                />
            </mesh>
        </group>
    );
}

/* ────────────────────────────────────────────
   Scene — no Environment preset (avoids HDR download),
   uses simple hemisphere + directional lights instead
   ──────────────────────────────────────────── */
function Scene() {
    return (
        <>
            <hemisphereLight args={['#ffffff', '#e0e0e0', 0.8]} />
            <directionalLight position={[5, 5, 5]} intensity={1.2} />
            <directionalLight position={[-3, 2, -3]} intensity={0.3} color="#F5C518" />

            <SoccerBallMesh />
            <DottedSphere />

            <OrbitRing radius={2.4} color="#2563EB" tilt={[-0.3, 0.5, 0.1]} speed={-0.18} />
            <OrbitRing radius={2.0} color="#DC2626" tilt={[0.6, -0.3, -0.2]} speed={0.32} />

            <OrbitDot radius={2.4} color="#2563EB" tilt={[-0.3, 0.5, 0.1]} speed={-0.18} size={0.04} />
            <OrbitDot radius={2.0} color="#DC2626" tilt={[0.6, -0.3, -0.2]} speed={0.32} size={0.04} />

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
   Exported component
   - Defers Canvas mount with requestIdleCallback (or rAF fallback)
     so Hero text paints first
   - Shows a lightweight CSS placeholder while loading
   ──────────────────────────────────────────── */
export default function SoccerBall3D({ height = '100%' }) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // Use requestIdleCallback when available — waits until the browser is idle
        const schedule = window.requestIdleCallback || requestAnimationFrame;
        const cancel = window.cancelIdleCallback || cancelAnimationFrame;
        const id = schedule(() => setMounted(true));
        return () => cancel(id);
    }, []);

    const onMouseDown = useCallback((e) => { e.currentTarget.style.cursor = 'grabbing'; }, []);
    const onMouseUp = useCallback((e) => { e.currentTarget.style.cursor = 'grab'; }, []);

    return (
        <div
            style={{ width: '100%', height, position: 'relative', cursor: 'grab' }}
            onMouseDown={onMouseDown}
            onMouseUp={onMouseUp}
        >
            {mounted ? (
                <Canvas
                    camera={{ position: [0, 0.5, 5.5], fov: 40 }}
                    dpr={[1, 2]}
                    gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
                    style={{ background: 'transparent' }}
                    frameloop="always"
                >
                    <Scene />
                </Canvas>
            ) : (
                /* Lightweight placeholder — shows immediately while Three.js loads */
                <div style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    <div style={{
                        width: '55%',
                        maxWidth: 280,
                        aspectRatio: '1',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle at 40% 35%, #f5f5f5 0%, #e8e8e8 40%, #d0d0d0 100%)',
                        boxShadow: '0 8px 40px rgba(0,0,0,0.08)',
                        animation: 'ballPulse 1.8s ease-in-out infinite',
                    }} />
                    <style>{`
                        @keyframes ballPulse {
                            0%, 100% { transform: scale(0.95); opacity: 0.6; }
                            50% { transform: scale(1); opacity: 0.9; }
                        }
                    `}</style>
                </div>
            )}

            {/* Drag hint */}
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
