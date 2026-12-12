import { Html, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type Props = {
  mode: "optics" | "waves" | "earth";
  angle: number;
  mediumN: number;
  focalLength: number;
  frequency: number;
  amplitude: number;
  waveMode: "single" | "interference";
  rain: number;
  wind: number;
  temp: number;
};

function KeyboardOrbit() {
  const { gl } = useThree();
  const ref = useRef<any>(null);
  useEffect(() => { gl.domElement.tabIndex = 0; ref.current?.listenToKeyEvents?.(gl.domElement); }, [gl]);
  return <OrbitControls ref={ref} enablePan={false} enableDamping dampingFactor={0.08} minDistance={4} maxDistance={12} />;
}

function OpticsBench({ angle, mediumN, focalLength }: { angle: number; mediumN: number; focalLength: number }) {
  const incidentRad = (Math.min(80, Math.max(5, angle)) * Math.PI) / 180;
  const sin2 = (1 / mediumN) * Math.sin(incidentRad);
  const tir = Math.abs(sin2) > 1;
  const refractedRad = tir ? 0 : Math.asin(sin2);
  const rayLen = 2.2;
  const source: [number, number, number] = [-Math.sin(incidentRad) * rayLen, Math.cos(incidentRad) * rayLen, 0];
  const hit: [number, number, number] = [0, 0, 0];
  const reflected: [number, number, number] = [Math.sin(incidentRad) * rayLen, Math.cos(incidentRad) * rayLen, 0];
  const refracted: [number, number, number] = [Math.sin(refractedRad) * rayLen, -Math.cos(refractedRad) * rayLen, 0];
  return (
    <group>
      {/* table */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial color="#1e293b" roughness={0.85} metalness={0.1} />
      </mesh>
      {/* medium block */}
      <mesh position={[0, -0.75, 0]}>
        <boxGeometry args={[4.6, 1.5, 2.2]} />
        <meshPhysicalMaterial color={mediumN > 2 ? "#e9d5ff" : mediumN > 1.4 ? "#bfdbfe" : "#dbeafe"} transparent opacity={0.35} roughness={0.05} metalness={0} transmission={0.2} />
      </mesh>
      {/* normal line */}
      <Line points={[[0, 1.8, 0], [0, -1.8, 0]]} color="#94a3b8" dashed />
      {/* incident ray */}
      <Line points={[source, hit]} color="#f43f5e" />
      {/* reflected ray */}
      <Line points={[hit, reflected]} color="#fb7185" />
      {/* refracted ray */}
      {!tir && <Line points={[hit, refracted]} color="#38bdf8" />}
      {tir && <Html position={[0.8, -0.5, 0]} center><div className="s-3d-hotspot">Total internal reflection</div></Html>}
      {/* laser source */}
      <mesh position={source}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color="#f43f5e" emissive="#f43f5e" emissiveIntensity={2} /></mesh>
      {/* lens */}
      <group position={[2.4, -0.75, 0]}>
        <mesh rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.9, 0.9, 0.12, 32]} />
          <meshPhysicalMaterial color="#bae6fd" transparent opacity={0.35} roughness={0.05} />
        </mesh>
        <mesh position={[0, -1.0, 0]}><boxGeometry args={[0.08, 0.8, 0.08]} /><meshStandardMaterial color="#94a3b8" /></mesh>
      </group>
      {/* focal point marker */}
      <mesh position={[2.4 + Math.min(2.5, focalLength / 10), -0.75, 0]}><sphereGeometry args={[0.08, 12, 12]} /><meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={1.5} /></mesh>
      <Html position={[-2.1, 1.6, 0]} center><div className="s-3d-hotspot">Laser</div></Html>
      <Html position={[0, -1.8, 0]} center><div className="s-3d-hotspot">n = {mediumN.toFixed(2)}</div></Html>
      <Html position={[2.4, 0.5, 0]} center><div className="s-3d-hotspot">Lens f={focalLength}cm</div></Html>
    </group>
  );
}

function Line({ points, color, dashed = false }: { points: [number, number, number][]; color: string; dashed?: boolean }) {
  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry().setFromPoints(points.map((p) => new THREE.Vector3(...p)));
    return g;
  }, [points]);
  const material = useMemo(() => {
    if (dashed) {
      const m = new THREE.LineDashedMaterial({ color, dashSize: 0.15, gapSize: 0.1, transparent: true, opacity: 0.7 });
      return m;
    }
    return new THREE.LineBasicMaterial({ color, linewidth: 2 });
  }, [color, dashed]);
  const line = useMemo(() => {
    const l = new THREE.Line(geom, material);
    if (dashed) l.computeLineDistances();
    return l;
  }, [geom, material, dashed]);
  return <primitive object={line} />;
}

function WaveTank({ frequency, amplitude, waveMode }: { frequency: number; amplitude: number; waveMode: "single" | "interference" }) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const geom = mesh.current.geometry as THREE.PlaneGeometry;
    const pos = geom.attributes.position;
    const t = clock.elapsedTime;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const d1 = Math.sqrt((x + (waveMode === "interference" ? 1.2 : 0)) ** 2 + y * y);
      const d2 = Math.sqrt((x - 1.2) ** 2 + y * y);
      const k = frequency * 1.2;
      const a = amplitude / 220;
      const w1 = Math.sin(d1 * k - t * frequency * 2) * a * Math.exp(-d1 * 0.12);
      const w2 = waveMode === "interference" ? Math.sin(d2 * k - t * frequency * 2) * a * Math.exp(-d2 * 0.12) : 0;
      pos.setZ(i, w1 + w2);
    }
    pos.needsUpdate = true;
    geom.computeVertexNormals();
  });
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]}>
        <boxGeometry args={[7.5, 5.5, 0.4]} />
        <meshStandardMaterial color="#0f172a" metalness={0.2} roughness={0.7} />
      </mesh>
      <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.9, 0]}>
        <planeGeometry args={[7, 5, 80, 60]} />
        <meshPhysicalMaterial color="#38bdf8" transparent opacity={0.82} roughness={0.15} metalness={0.1} clearcoat={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[waveMode === "interference" ? -1.2 : 0, -0.75, 0]}><sphereGeometry args={[0.12, 16, 16]} /><meshStandardMaterial color="#fde68a" emissive="#fbbf24" emissiveIntensity={1.8} /></mesh>
      {waveMode === "interference" && <mesh position={[1.2, -0.75, 0]}><sphereGeometry args={[0.12, 16, 16]} /><meshStandardMaterial color="#f9a8d4" emissive="#f472b6" emissiveIntensity={1.8} /></mesh>}
      <Html position={[0, 1.3, 0]} center><div className="s-3d-hotspot">{waveMode === "interference" ? "Two-source interference" : "Single-source ripple"}</div></Html>
    </group>
  );
}

function EarthSystems({ rain, wind, temp }: { rain: number; wind: number; temp: number }) {
  const globe = useRef<THREE.Group>(null);
  const clouds = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (globe.current) globe.current.rotation.y += delta * 0.12;
    if (clouds.current) clouds.current.rotation.y += delta * (0.18 + wind * 0.15);
  });
  const hot = (temp - 20) / 20;
  return (
    <group>
      <group ref={globe}>
        <mesh>
          <sphereGeometry args={[1.55, 40, 32]} />
          <meshStandardMaterial color={hot > 0.5 ? "#65a30d" : "#16a34a"} roughness={0.9} />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.58, 32, 24]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.22} roughness={0.4} />
        </mesh>
        {/* simple continents blobs */}
        {[[0.8,0.8,0.9],[ -0.9,0.3,1.0],[0.2,-0.8,1.1],[-0.2,1.1,-0.8]].map((p,i) => (
          <mesh key={i} position={p as [number,number,number]}>
            <sphereGeometry args={[0.45, 14, 12]} />
            <meshStandardMaterial color={i===2 ? "#ca8a04" : "#4d7c0f"} roughness={1} />
          </mesh>
        ))}
      </group>
      <group ref={clouds}>
        {[0,1,2,3,4,5].map((i) => (
          <mesh key={i} position={[Math.cos(i)*1.9, Math.sin(i*1.3)*0.5, Math.sin(i)*1.9]} scale={0.8 + rain * 0.5}>
            <sphereGeometry args={[0.18, 12, 12]} />
            <meshStandardMaterial color="#e2e8f0" transparent opacity={0.35 + rain * 0.35} />
          </mesh>
        ))}
      </group>
      <mesh>
        <sphereGeometry args={[1.85, 32, 24]} />
        <meshStandardMaterial color="#93c5fd" transparent opacity={0.08} side={THREE.BackSide} />
      </mesh>
      <Html position={[0, 2.2, 0]} center><div className="s-3d-hotspot">Temp {Math.round(temp)}°C · Rain {rain.toFixed(2)}</div></Html>
    </group>
  );
}

export default function OpticsScene3D(props: Props) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.6, 6.5], fov: 45 }} gl={{ antialias: true, alpha: false }}>
      <color attach="background" args={["#0f172a"]} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 5, 4]} intensity={1.5} />
      <pointLight position={[-4, 2, 3]} intensity={0.6} color="#7dd3fc" />
      {props.mode === "optics" && <OpticsBench angle={props.angle} mediumN={props.mediumN} focalLength={props.focalLength} />}
      {props.mode === "waves" && <WaveTank frequency={props.frequency} amplitude={props.amplitude} waveMode={props.waveMode} />}
      {props.mode === "earth" && <EarthSystems rain={props.rain} wind={props.wind} temp={props.temp} />}
      <KeyboardOrbit />
    </Canvas>
  );
}
