import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

type Chamber = 'projects' | 'skills' | 'credentials' | 'contact' | null;
type Level = 'root' | 'chamber' | 'project';

interface WebGLBackgroundProps {
  level: Level;
  chamber: Chamber;
}

const FORMATION_PRESETS: Record<
  string,
  {
    camZ: number;
    camOffsetX: number;
    camOffsetY: number;
    ringScale: number;
    ringTiltX: number;
    ringTiltY: number;
    cloudSpread: number;
  }
> = {
  root: {
    camZ: 7.0,
    camOffsetX: 0,
    camOffsetY: 0,
    ringScale: 1.0,
    ringTiltX: 0,
    ringTiltY: 0,
    cloudSpread: 1.0,
  },
  projects: {
    camZ: 5.4,
    camOffsetX: -0.6,
    camOffsetY: 0.25,
    ringScale: 1.18,
    ringTiltX: 0.35,
    ringTiltY: -0.4,
    cloudSpread: 1.2,
  },
  skills: {
    camZ: 5.8,
    camOffsetX: 0.5,
    camOffsetY: -0.2,
    ringScale: 0.92,
    ringTiltX: -0.4,
    ringTiltY: 0.45,
    cloudSpread: 0.85,
  },
  credentials: {
    camZ: 5.6,
    camOffsetX: 0.2,
    camOffsetY: 0.45,
    ringScale: 1.1,
    ringTiltX: 0.55,
    ringTiltY: 0.2,
    cloudSpread: 1.05,
  },
  contact: {
    camZ: 5.2,
    camOffsetX: -0.3,
    camOffsetY: -0.35,
    ringScale: 0.88,
    ringTiltX: -0.25,
    ringTiltY: -0.5,
    cloudSpread: 0.9,
  },
  project: {
    camZ: 4.1,
    camOffsetX: 0.0,
    camOffsetY: 0.1,
    ringScale: 1.32,
    ringTiltX: 0.65,
    ringTiltY: 0.55,
    cloudSpread: 1.35,
  },
};

function getPresetKey(level: Level, chamber: Chamber) {
  if (level === 'project') return 'project';
  if (level === 'chamber' && chamber) return chamber;
  return 'root';
}

// ─── Deep-Space Starfield (+Z Forward Drift + 600ms Spatial Warp) ───────────
function DeepSpaceStarfield({
  mouseRef,
  warpRef,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  warpRef: React.MutableRefObject<number>;
}) {
  const starsRef = useRef<THREE.Points>(null!);
  const dustRef = useRef<THREE.Points>(null!);
  const STAR_COUNT = 900;
  const DUST_COUNT = 340;
  const Z_MIN = -28;
  const Z_MAX = 7.5;
  const Z_SPAN = Z_MAX - Z_MIN;

  const starData = useMemo(() => {
    const positions = new Float32Array(STAR_COUNT * 3);
    const speeds = new Float32Array(STAR_COUNT);
    for (let i = 0; i < STAR_COUNT; i++) {
      // Keep a slight radial distribution so stars feel volumetric
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.2 + Math.random() * 17;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius * 0.68;
      positions[i * 3 + 2] = Z_MIN + Math.random() * Z_SPAN;
      speeds[i] = 0.45 + Math.random() * 0.95;
    }
    return { positions, speeds };
  }, []);

  const dustData = useMemo(() => {
    const positions = new Float32Array(DUST_COUNT * 3);
    const colors = new Float32Array(DUST_COUNT * 3);
    const speeds = new Float32Array(DUST_COUNT);
    const cAlabaster = new THREE.Color('#F3F3F0');
    const cAmber = new THREE.Color('#FF5A26');
    const cChartreuse = new THREE.Color('#D4FF33');

    for (let i = 0; i < DUST_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = Z_MIN + Math.random() * Z_SPAN;
      speeds[i] = 0.25 + Math.random() * 0.55;

      const pick = Math.random();
      const col = pick < 0.72 ? cAlabaster : pick < 0.87 ? cAmber : cChartreuse;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    return { positions, colors, speeds };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    // 600ms smooth spatial warp decay
    let warpFactor = 1.0;
    if (warpRef.current > 0) {
      const progress = warpRef.current / 0.6;
      warpFactor = 1.0 + Math.sin(progress * Math.PI) * 14.0;
      warpRef.current = Math.max(0, warpRef.current - dt);
    }

    if (starsRef.current) {
      const geo = starsRef.current.geometry;
      const pos = geo.attributes.position.array as Float32Array;
      for (let i = 0; i < STAR_COUNT; i++) {
        let z = pos[i * 3 + 2] + starData.speeds[i] * dt * warpFactor;
        if (z > Z_MAX) {
          z = Z_MIN + ((z - Z_MAX) % Z_SPAN);
        }
        pos[i * 3 + 2] = z;
      }
      geo.attributes.position.needsUpdate = true;
      starsRef.current.rotation.z = THREE.MathUtils.lerp(
        starsRef.current.rotation.z,
        mouseRef.current.x * -0.05,
        0.04
      );
    }

    if (dustRef.current) {
      const geo = dustRef.current.geometry;
      const pos = geo.attributes.position.array as Float32Array;
      for (let i = 0; i < DUST_COUNT; i++) {
        let z = pos[i * 3 + 2] + dustData.speeds[i] * dt * (1 + (warpFactor - 1) * 0.7);
        if (z > Z_MAX) {
          z = Z_MIN + ((z - Z_MAX) % Z_SPAN);
        }
        pos[i * 3 + 2] = z;
      }
      geo.attributes.position.needsUpdate = true;
      dustRef.current.rotation.z = THREE.MathUtils.lerp(
        dustRef.current.rotation.z,
        mouseRef.current.x * 0.04,
        0.03
      );
    }
  });

  return (
    <>
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[starData.positions, 3]}
            count={STAR_COUNT}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.032}
          color="#F3F3F0"
          transparent
          opacity={0.48}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustData.positions, 3]}
            count={DUST_COUNT}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[dustData.colors, 3]}
            count={DUST_COUNT}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          vertexColors
          transparent
          opacity={0.18}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

// ─── Animated Point Cloud ───────────────────────────────────────────────────
function PointCloud({
  mouseRef,
  presetKey,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  presetKey: string;
}) {
  const pointsRef = useRef<THREE.Points>(null!);
  const spreadRef = useRef(1.0);
  const COUNT = 900;

  const positions = useMemo(() => {
    const arr = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.4 + Math.random() * 2.5;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  const basePositions = useMemo(() => Float32Array.from(positions), [positions]);
  const timeOffsets = useMemo(() => {
    const arr = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) arr[i] = Math.random() * Math.PI * 2;
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
    const targetSpread = FORMATION_PRESETS[presetKey].cloudSpread;
    spreadRef.current = THREE.MathUtils.lerp(spreadRef.current, targetSpread, 0.04);

    const geo = pointsRef.current.geometry;
    const pos = geo.attributes.position.array as Float32Array;
    const s = spreadRef.current;

    for (let i = 0; i < COUNT; i++) {
      const offset = timeOffsets[i];
      const wave = Math.sin(t * 0.4 + offset) * 0.05;
      pos[i * 3] = basePositions[i * 3] * s + wave;
      pos[i * 3 + 1] = basePositions[i * 3 + 1] * s + Math.cos(t * 0.3 + offset) * 0.05;
      pos[i * 3 + 2] = basePositions[i * 3 + 2] * s + wave * 0.5;
    }
    geo.attributes.position.needsUpdate = true;
    pointsRef.current.rotation.y = THREE.MathUtils.lerp(
      pointsRef.current.rotation.y,
      t * 0.02 + mouseRef.current.x * 0.3,
      0.06
    );
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      mouseRef.current.y * 0.15,
      0.06
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={COUNT}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#D4FF33"
        transparent
        opacity={0.34}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ─── Lens Ring Sculpture ────────────────────────────────────────────────────
function LensRings({
  mouseRef,
  presetKey,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  presetKey: string;
}) {
  const groupRef = useRef<THREE.Group>(null!);

  const rings = useMemo(() => {
    return [
      { radius: 1.75, tube: 0.005, segments: 128, color: '#FF5A26', opacity: 0.5, speed: 0.014, tilt: 0 },
      { radius: 2.35, tube: 0.004, segments: 128, color: '#D4FF33', opacity: 0.32, speed: -0.01, tilt: Math.PI / 4 },
      { radius: 3.05, tube: 0.0025, segments: 128, color: '#8E929B', opacity: 0.22, speed: 0.007, tilt: Math.PI / 2.5 },
      { radius: 3.75, tube: 0.002, segments: 128, color: '#F3F3F0', opacity: 0.12, speed: -0.004, tilt: Math.PI / 6 },
    ];
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const preset = FORMATION_PRESETS[presetKey];

    const targetRotY = t * 0.015 + mouseRef.current.x * 0.38 + preset.ringTiltY;
    const targetRotX = mouseRef.current.y * 0.2 + preset.ringTiltX;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.045);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.045);

    const nextScale = THREE.MathUtils.lerp(groupRef.current.scale.x, preset.ringScale, 0.045);
    groupRef.current.scale.setScalar(nextScale);

    groupRef.current.children.forEach((child, i) => {
      child.rotation.z = t * rings[i].speed;
    });
  });

  return (
    <group ref={groupRef}>
      {rings.map((ring, i) => (
        <mesh key={i} rotation={[ring.tilt, 0, 0]}>
          <torusGeometry args={[ring.radius, ring.tube, 8, ring.segments]} />
          <meshBasicMaterial
            color={ring.color}
            transparent
            opacity={ring.opacity}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

// ─── Geometric Reticle ──────────────────────────────────────────────────────
function CentralReticle({ presetKey }: { presetKey: string }) {
  const ref = useRef<THREE.Group>(null!);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.z = t * 0.09;
    ref.current.rotation.y = t * 0.04;
    const targetScale = presetKey === 'project' ? 1.25 : presetKey === 'root' ? 1.0 : 1.1;
    const s = THREE.MathUtils.lerp(ref.current.scale.x, targetScale, 0.04);
    ref.current.scale.setScalar(s);
  });

  return (
    <group ref={ref}>
      <mesh>
        <octahedronGeometry args={[0.38, 0]} />
        <meshBasicMaterial color="#FF5A26" transparent opacity={0.22} wireframe />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.75, 0]} />
        <meshBasicMaterial color="#D4FF33" transparent opacity={0.12} wireframe />
      </mesh>
    </group>
  );
}

// ─── Camera parallax & chamber dive morph ───────────────────────────────────
function CameraController({
  mouseRef,
  presetKey,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  presetKey: string;
}) {
  const { camera } = useThree();
  useFrame(() => {
    const preset = FORMATION_PRESETS[presetKey];
    const targetX = mouseRef.current.x * 0.75 + preset.camOffsetX;
    const targetY = mouseRef.current.y * -0.35 + preset.camOffsetY;
    const targetZ = preset.camZ;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.045);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

// ─── Main Scene ─────────────────────────────────────────────────────────────
function Scene({
  mouseRef,
  presetKey,
  warpRef,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  presetKey: string;
  warpRef: React.MutableRefObject<number>;
}) {
  return (
    <>
      <CameraController mouseRef={mouseRef} presetKey={presetKey} />
      <DeepSpaceStarfield mouseRef={mouseRef} warpRef={warpRef} />
      <PointCloud mouseRef={mouseRef} presetKey={presetKey} />
      <LensRings mouseRef={mouseRef} presetKey={presetKey} />
      <CentralReticle presetKey={presetKey} />
    </>
  );
}

// ─── Exported Background ────────────────────────────────────────────────────
export default function WebGLBackground({ level, chamber }: WebGLBackgroundProps) {
  const mouseRef = useRef({ x: 0, y: 0 });
  const warpRef = useRef(0);
  const firstMountRef = useRef(true);
  const presetKey = getPresetKey(level, chamber);

  // Trigger 600ms forward-drift spatial warp whenever user dives into or transitions chambers
  useEffect(() => {
    if (firstMountRef.current) {
      firstMountRef.current = false;
      return;
    }
    warpRef.current = 0.6;
  }, [level, chamber]);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };
    const handleTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const t = e.touches[0];
        mouseRef.current = {
          x: (t.clientX / window.innerWidth) * 2 - 1,
          y: (t.clientY / window.innerHeight) * 2 - 1,
        };
      }
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('touchmove', handleTouch, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleTouch);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
        style={{ background: 'transparent' }}
        dpr={Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 1.5)}
      >
        <Scene mouseRef={mouseRef} presetKey={presetKey} warpRef={warpRef} />
      </Canvas>
    </div>
  );
}
