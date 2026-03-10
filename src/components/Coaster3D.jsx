import { useRef, useMemo, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three';

// ─── Field texture cache ─────────────────────────────────────────────────────
const _fieldCache = new Map();

function buildFieldTexture(name = '', number = '') {
  const key = `${name}|${number}`;
  if (_fieldCache.has(key)) return _fieldCache.get(key);

  const S = 512;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = S;
  const ctx = canvas.getContext('2d');
  const cx = S / 2, cy = S / 2;
  const discR  = S * 0.495;
  const fieldR = discR * 0.855; // inner area (inside the border ring)

  // 1. Grass stripes (clipped to disc)
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, discR, 0, Math.PI * 2);
  ctx.clip();
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#3d8a2a' : '#4a9f33';
    ctx.fillRect(0, (i / 12) * S, S, S / 12);
  }
  ctx.restore();

  // 2. Field markings (clipped to inner field circle)
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, fieldR, 0, Math.PI * 2);
  ctx.clip();

  const mc = '#d4c48a'; // cream/beige — matches real product
  ctx.strokeStyle = mc;
  ctx.fillStyle   = mc;
  ctx.lineWidth   = S * 0.011;
  ctx.lineCap     = 'round';

  // Outer field ring (boundary)
  ctx.beginPath();
  ctx.arc(cx, cy, fieldR * 0.95, 0, Math.PI * 2);
  ctx.stroke();

  // Half line (horizontal)
  ctx.beginPath();
  ctx.moveTo(cx - fieldR * 0.95, cy);
  ctx.lineTo(cx + fieldR * 0.95, cy);
  ctx.stroke();

  // Center circle
  ctx.beginPath();
  ctx.arc(cx, cy, fieldR * 0.22, 0, Math.PI * 2);
  ctx.stroke();

  // Center spot
  ctx.beginPath();
  ctx.arc(cx, cy, S * 0.011, 0, Math.PI * 2);
  ctx.fill();

  // Top penalty area
  const pbW = fieldR * 0.52;
  const pbH = fieldR * 0.28;
  ctx.strokeRect(cx - pbW, cy - fieldR * 0.95, pbW * 2, pbH);

  // Top goal area
  const gbW = fieldR * 0.26;
  const gbH = fieldR * 0.12;
  ctx.strokeRect(cx - gbW, cy - fieldR * 0.95, gbW * 2, gbH);

  // Bottom penalty area
  ctx.strokeRect(cx - pbW, cy + fieldR * 0.95 - pbH, pbW * 2, pbH);

  // Bottom goal area
  ctx.strokeRect(cx - gbW, cy + fieldR * 0.95 - gbH, gbW * 2, gbH);

  ctx.restore();

  // 3. Optional text in center circle
  if (name || number) {
    const textR = fieldR * 0.21;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, textR, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.fill();

    ctx.textAlign = 'center';
    if (name && number) {
      ctx.font = `bold ${S * 0.065}px Arial`;
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.textBaseline = 'middle';
      ctx.fillText(number, cx, cy + S * 0.022);
      ctx.font = `bold ${S * 0.032}px Arial`;
      ctx.fillStyle = 'rgba(255,255,255,0.72)';
      ctx.fillText(name.substring(0, 8), cx, cy - S * 0.028);
    } else if (number) {
      ctx.font = `bold ${S * 0.088}px Arial`;
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.textBaseline = 'middle';
      ctx.fillText(number, cx, cy);
    } else {
      ctx.font = `bold ${S * 0.038}px Arial`;
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.textBaseline = 'middle';
      ctx.fillText(name.substring(0, 8), cx, cy);
    }
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  _fieldCache.set(key, tex);
  return tex;
}

// ─── CoasterMesh ─────────────────────────────────────────────────────────────
function CoasterMesh({ borderColor = '#1a2744', material = 'cork', name = '', number = '', rotate = true }) {
  const groupRef = useRef();
  const mouse    = useRef({ x: 0, y: 0 });
  const fieldTex = useMemo(() => buildFieldTexture(name, number), [name, number]);

  // Visual roughness/clearcoat by material
  const surf = useMemo(() => {
    if (material === 'acrylic') return { roughness: 0.04, clearcoat: 1.0 };
    if (material === 'mdf')    return { roughness: 0.4,  clearcoat: 0.35 };
    return                            { roughness: 0.8,  clearcoat: 0.0 }; // cork
  }, [material]);

  useFrame(() => {
    if (!groupRef.current) return;
    if (rotate) groupRef.current.rotation.y += 0.005;
    const tx = mouse.current.y * 0.18;
    groupRef.current.rotation.x += (tx - groupRef.current.rotation.x) * 0.05;
  });

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const R       = 1.3;
  const H       = 0.18;
  const gap     = H + 0.032;
  const rimInner = R * 0.855;
  const corkHex  = '#9e8e7e';

  const edgeMat = { roughness: 0.22, metalness: 0.08, clearcoat: 0.85, clearcoatRoughness: 0.1 };

  return (
    <group ref={groupRef} rotation={[-0.28, 0, 0]} position={[0, 0.18, 0]}>

      {/* ── 2 stacked coasters underneath ── */}
      {[1, 2].map(i => (
        <group key={i} position={[0, -i * gap, 0]}>
          <mesh>
            <cylinderGeometry args={[R, R, H, 64, 1, true]} />
            <meshStandardMaterial color={corkHex} roughness={0.88} metalness={0} />
          </mesh>
          <mesh position={[0, H / 2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[R, 64]} />
            <meshStandardMaterial color="#8a7a6a" roughness={0.88} metalness={0} />
          </mesh>
          <mesh position={[0, -H / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <circleGeometry args={[R, 64]} />
            <meshStandardMaterial color="#7a6a5a" roughness={0.9} metalness={0} />
          </mesh>
        </group>
      ))}

      {/* ── Main coaster ── */}

      {/* Side edge — border color */}
      <mesh>
        <cylinderGeometry args={[R, R, H, 128, 1, true]} />
        <meshPhysicalMaterial color={borderColor} {...edgeMat} />
      </mesh>

      {/* Bottom face — cork texture */}
      <mesh position={[0, -H / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[R, 64]} />
        <meshStandardMaterial color={corkHex} roughness={0.88} metalness={0} />
      </mesh>

      {/* Top face — soccer field texture */}
      <mesh position={[0, H / 2 + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[R, 128]} />
        <meshPhysicalMaterial
          map={fieldTex}
          roughness={surf.roughness}
          metalness={0}
          clearcoat={surf.clearcoat}
          clearcoatRoughness={0.2}
        />
      </mesh>

      {/* Border ring on top — same color as edge */}
      <mesh position={[0, H / 2 + 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[rimInner, R * 0.995, 128]} />
        <meshPhysicalMaterial color={borderColor} {...edgeMat} />
      </mesh>

      {/* Thin cream accent line (inside border ring) */}
      <mesh position={[0, H / 2 + 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[rimInner - 0.052, rimInner, 128]} />
        <meshPhysicalMaterial color="#d4c48a" roughness={0.28} metalness={0.05} clearcoat={0.5} />
      </mesh>
    </group>
  );
}

// ─── Exported component ───────────────────────────────────────────────────────
export default function Coaster3D({
  color    = '#1a2744',
  material = 'cork',
  name     = '',
  number   = '',
  phrase   = '',
  rotate   = true,
  height   = '100%',
}) {
  return (
    <div style={{ width: '100%', height, position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 2.6, 4.6], fov: 32 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 7, 4]} intensity={1.3} castShadow />
        <directionalLight position={[-3, 2, -2]} intensity={0.35} color="#d4c48a" />
        <pointLight position={[0, 5, 2]} intensity={0.5} />

        <CoasterMesh
          borderColor={color}
          material={material}
          name={name}
          number={number}
          rotate={rotate}
        />

        <ContactShadows
          position={[0, -0.35, 0]}
          opacity={0.55}
          scale={7}
          blur={2.2}
          far={5}
        />

        <Suspense fallback={null}>
          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  );
}
