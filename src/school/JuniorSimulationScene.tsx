import { Html, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { CreationInput } from "./creationModel";
import type { WeatherSnapshot } from "./weatherModel";
import { weatherToSimulationEffect } from "./weatherModel";

type EvalResult = {
  safe: boolean;
  water: number;
  served: string[];
  profit: number;
  waste: number;
  sold: number;
};

type SceneProps = {
  grade: number;
  activityPulse: number;
  weather: WeatherSnapshot | null;
  input: CreationInput;
  result: EvalResult | null;
  running: boolean;
  onFailure: () => void;
  onReady: () => void;
};

function useProceduralTexture(kind: "water" | "terrain" | "concrete" | "solar") {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    if (kind === "water") {
      const g = ctx.createLinearGradient(0, 0, 128, 128);
      g.addColorStop(0, "#7dd3fc"); g.addColorStop(0.5, "#38bdf8"); g.addColorStop(1, "#0ea5e9");
      ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 220; i++) { ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.18})`; ctx.fillRect(Math.random() * 128, Math.random() * 128, 2, 1); }
    } else if (kind === "terrain") {
      const g = ctx.createLinearGradient(0, 0, 0, 128);
      g.addColorStop(0, "#86efac"); g.addColorStop(1, "#65a30d");
      ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 260; i++) { ctx.fillStyle = `rgba(20,83,45,${Math.random() * 0.12})`; ctx.fillRect(Math.random() * 128, Math.random() * 128, 2, 2); }
    } else if (kind === "concrete") {
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 500; i++) { const v = 180 + Math.random() * 50; ctx.fillStyle = `rgba(${v},${v},${v},0.35)`; ctx.fillRect(Math.random() * 128, Math.random() * 128, 1, 1); }
    } else {
      ctx.fillStyle = "#1e3a8a"; ctx.fillRect(0, 0, 128, 128);
      ctx.strokeStyle = "rgba(147,197,253,0.55)"; ctx.lineWidth = 2;
      for (let x = 8; x < 128; x += 20) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 128); ctx.stroke(); }
      for (let y = 8; y < 128; y += 20) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(128, y); ctx.stroke(); }
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 2);
    texture.needsUpdate = true;
    return texture;
  }, [kind]);
}

function Hotspot({ position, label }: { position: [number, number, number]; label: string }) {
  return (
    <Html position={position} center distanceFactor={8} style={{ pointerEvents: "none" }}>
      <div className="s-3d-hotspot">{label}</div>
    </Html>
  );
}

function Rain({ intensity, wind }: { intensity: number; wind: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(() => Array.from({ length: 180 }, () => ({ x: (Math.random() - 0.5) * 10, y: Math.random() * 6, z: (Math.random() - 0.5) * 8, s: 0.5 + Math.random() })), []);
  useFrame((_, delta) => {
    if (!ref.current) return;
    for (let i = 0; i < 180; i++) {
      const p = seeds[i];
      p.y -= delta * (3.5 + p.s * 2.5) * (0.4 + intensity);
      p.x += delta * wind * 0.4;
      if (p.y < -0.2) { p.y = 5.5; p.x = (Math.random() - 0.5) * 10; }
      dummy.position.set(p.x, p.y, p.z);
      dummy.scale.set(0.015, 0.18 + intensity * 0.12, 0.015);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.visible = intensity > 0.05;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, 180]} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#bfdbfe" transparent opacity={0.55} />
    </instancedMesh>
  );
}

function SunMoon({ condition, pulse }: { condition: string; pulse: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = 3.4 + Math.sin(clock.elapsedTime * 0.4) * 0.08;
    const s = 1 + Math.min(pulse, 8) * 0.01;
    ref.current.scale.setScalar(s);
  });
  const isRain = condition === "rain" || condition === "storm";
  return (
    <group position={[2.8, 3.4, -2.5]}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshStandardMaterial color={isRain ? "#cbd5e1" : "#fde68a"} emissive={isRain ? "#94a3b8" : "#fbbf24"} emissiveIntensity={isRain ? 0.4 : 1.4} />
      </mesh>
      {(condition === "cloudy" || isRain) && (
        <>
          <mesh position={[-0.2, -0.15, 0.2]}><sphereGeometry args={[0.32, 16, 16]} /><meshStandardMaterial color="#dbe4ee" roughness={1} /></mesh>
          <mesh position={[0.2, -0.1, 0.15]}><sphereGeometry args={[0.28, 16, 16]} /><meshStandardMaterial color="#cfd8e3" roughness={1} /></mesh>
        </>
      )}
    </group>
  );
}

function DamWorld({ weather, input, result, running, pulse }: { weather: WeatherSnapshot | null; input: CreationInput; result: EvalResult | null; running: boolean; pulse: number }) {
  const waterTex = useProceduralTexture("water");
  const terrainTex = useProceduralTexture("terrain");
  const concreteTex = useProceduralTexture("concrete");
  const waterRef = useRef<THREE.Mesh>(null);
  const turbineRef = useRef<THREE.Group>(null);
  const effect = weatherToSimulationEffect(weather ?? { temperatureC: 30, rainfallMm: 0.2, windKmh: 8, cloudCoverPct: 20, weatherCode: 1, condition: "clear" } as WeatherSnapshot);
  const level = ((result?.water ?? 55) / 100) * 1.6 + effect.rainIntensity * 0.25;
  const safeOpen = input.rules[0];
  const hasPump = input.rules[1];
  const hasAlert = input.rules[2];
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (waterRef.current) {
      const geom = waterRef.current.geometry as THREE.PlaneGeometry;
      const pos = geom.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getY(i);
        const wave = Math.sin(x * 1.8 + t * (1.2 + effect.rainIntensity)) * 0.05 + Math.cos(z * 1.4 + t * 1.1) * 0.04;
        pos.setZ(i, wave);
      }
      pos.needsUpdate = true;
      geom.computeVertexNormals();
      waterRef.current.position.y = -0.8 + level;
    }
    if (turbineRef.current) turbineRef.current.rotation.z -= 0.01 + (safeOpen ? 0.03 : 0.005) + (running ? 0.03 : 0);
  });
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.05, 0]} receiveShadow>
        <planeGeometry args={[12, 10, 1, 1]} />
        <meshStandardMaterial map={terrainTex ?? undefined} color="#7fb36a" roughness={1} />
      </mesh>
      {/* hills / terrain contours */}
      {[[-3.8, -0.5, -2.8, 1.8], [3.8, -0.45, -2.4, 1.6], [0, -0.35, -4.0, 2.4]].map((h, i) => (
        <mesh key={i} position={[h[0], h[1], h[2]]}>
          <sphereGeometry args={[h[3], 20, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={i === 2 ? "#86a06a" : "#7d9a63"} roughness={1} />
        </mesh>
      ))}
      {/* reservoir bed */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.2, -0.95, 0.6]}>
        <planeGeometry args={[5.8, 4.2, 1, 1]} />
        <meshStandardMaterial color="#8b7355" roughness={1} />
      </mesh>
      {/* water */}
      <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]} position={[-1.2, -0.2, 0.6]}>
        <planeGeometry args={[5.5, 4, 28, 22]} />
        <meshPhysicalMaterial map={waterTex ?? undefined} color="#7dd3fc" transparent opacity={0.78} roughness={0.15} metalness={0.1} clearcoat={0.6} />
      </mesh>
      {/* dam wall */}
      <mesh position={[1.5, -0.1, 0.6]} castShadow receiveShadow>
        <boxGeometry args={[0.45, 2.2, 4.4]} />
        <meshStandardMaterial map={concreteTex ?? undefined} color="#d7dde5" roughness={0.7} metalness={0.1} />
      </mesh>
      {/* gate */}
      <mesh position={[1.25, -0.45 + (safeOpen ? 0.55 : 0), 0.6]}>
        <boxGeometry args={[0.08, 0.9, 1.0]} />
        <meshStandardMaterial color={safeOpen ? "#34d399" : "#fb7185"} emissive={safeOpen ? "#10b981" : "#f43f5e"} emissiveIntensity={0.6} />
      </mesh>
      {/* spillway water */}
      {safeOpen && (
        <mesh position={[2.2, -0.75, 0.6]} rotation={[0, 0, -0.35]}>
          <boxGeometry args={[1.2, 0.08, 0.7]} />
          <meshStandardMaterial color="#93c5fd" transparent opacity={0.7} emissive="#7dd3fc" emissiveIntensity={0.3} />
        </mesh>
      )}
      {/* turbine */}
      <group ref={turbineRef} position={[2.4, -0.7, 0.6]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2]}>
            <boxGeometry args={[0.7, 0.08, 0.08]} />
            <meshStandardMaterial color="#f8fafc" metalness={0.4} roughness={0.25} />
          </mesh>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.1, 0.1, 0.14, 16]} /><meshStandardMaterial color="#94a3b8" metalness={0.5} /></mesh>
      </group>
      {/* pump/alert indicators */}
      <mesh position={[-0.4, 0.3, 2.2]}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial color={hasPump ? "#22c55e" : "#94a3b8"} emissive={hasPump ? "#22c55e" : "#000"} emissiveIntensity={hasPump ? 1.2 : 0} />
      </mesh>
      <mesh position={[0.1, 0.3, 2.2]}>
        <coneGeometry args={[0.14, 0.28, 16]} />
        <meshStandardMaterial color={hasAlert ? "#f59e0b" : "#94a3b8"} emissive={hasAlert ? "#f59e0b" : "#000"} emissiveIntensity={hasAlert ? 1.3 : 0} />
      </mesh>
      {/* village houses */}
      {[ [3.3, -0.75, 1.6], [4.0, -0.75, 0.9], [3.6, -0.75, -0.2] ].map((p, i) => (
        <group key={i} position={p as [number,number,number]}>
          <mesh><boxGeometry args={[0.55, 0.45, 0.55]} /><meshStandardMaterial color={["#fde68a","#fbcfe8","#bfdbfe"][i]} roughness={0.8} /></mesh>
          <mesh position={[0, 0.35, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.45, 0.35, 4]} /><meshStandardMaterial color="#b45309" roughness={0.9} /></mesh>
        </group>
      ))}
      <Hotspot position={[-1.2, 1.1, 0.6]} label={weather ? `${weather.city}: ${weather.rainfallMm}mm rain` : "Reservoir"} />
      <Hotspot position={[1.5, 1.25, 0.6]} label={safeOpen ? "Gate OPEN" : "Gate CLOSED"} />
      <Hotspot position={[3.6, 0.1, 1.0]} label={result ? (result.safe ? "Village safe" : "Risk: overflow") : "Village"} />
      <SunMoon condition={weather?.condition ?? "clear"} pulse={pulse} />
      <Rain intensity={effect.rainIntensity} wind={effect.windIntensity * (weather?.windKmh ?? 8) / 10} />
    </group>
  );
}

function EcoWorld({ weather, input, result, pulse }: { weather: WeatherSnapshot | null; input: CreationInput; result: EvalResult | null; pulse: number }) {
  const effect = weatherToSimulationEffect(weather ?? { temperatureC: 30, rainfallMm: 0, windKmh: 10, cloudCoverPct: 30, weatherCode: 1, condition: "clear" } as WeatherSnapshot);
  const solarTex = useProceduralTexture("solar");
  const gear = useRef<THREE.Group>(null);
  const panel = useRef<THREE.Group>(null);
  const boxes = useRef<THREE.Group>(null);
  const profit = result?.profit ?? 0;
  const waste = result?.waste ?? 0;
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (gear.current) gear.current.rotation.z -= 0.01 + (pulse > 0 ? 0.02 : 0);
    if (panel.current) panel.current.rotation.x = -0.5 + effect.solarIntensity * 0.35 + Math.sin(t * 0.4) * 0.03;
    if (boxes.current) boxes.current.children.forEach((child, i) => { child.position.y = 0.2 + Math.sin(t * 1.5 + i) * 0.05; });
  });
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.05, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#a7c97a" roughness={1} />
      </mesh>
      {/* factory */}
      <mesh position={[-2.2, -0.2, -0.8]} castShadow>
        <boxGeometry args={[2.2, 1.6, 1.8]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.5} metalness={0.05} />
      </mesh>
      <mesh position={[-2.2, 0.85, -0.8]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.7, 0.8, 4]} />
        <meshStandardMaterial color="#fb7185" roughness={0.7} />
      </mesh>
      {/* chimney */}
      <mesh position={[-1.5, 1.2, -1.2]}><cylinderGeometry args={[0.16, 0.2, 1.2, 14]} /><meshStandardMaterial color="#cbd5e1" /></mesh>
      {/* solar panel */}
      <group ref={panel} position={[-2.8, 1.1, 0.5]}>
        <mesh><boxGeometry args={[1.4, 0.06, 0.9]} /><meshStandardMaterial map={solarTex ?? undefined} color="#60a5fa" metalness={0.3} roughness={0.2} emissive="#1d4ed8" emissiveIntensity={0.2 + effect.solarIntensity * 0.8} /></mesh>
        <mesh position={[0, -0.45, 0]}><cylinderGeometry args={[0.05, 0.05, 0.8, 10]} /><meshStandardMaterial color="#94a3b8" /></mesh>
      </group>
      {/* gear/conveyor */}
      <group position={[0.1, -0.25, 0.2]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}><boxGeometry args={[3.2, 1.2, 0.12]} /><meshStandardMaterial color="#64748b" metalness={0.3} roughness={0.4} /></mesh>
        <group ref={gear} position={[-1.1, -0.35, 0.75]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.33, 0.08, 10, 24]} /><meshStandardMaterial color="#f59e0b" metalness={0.4} /></mesh>
          {[0,1,2,3,4,5].map((i) => <mesh key={i} position={[Math.cos(i*Math.PI/3)*0.32, Math.sin(i*Math.PI/3)*0.32, 0]}><boxGeometry args={[0.08,0.16,0.1]} /><meshStandardMaterial color="#fbbf24" /></mesh>)}
        </group>
        <group ref={gear} position={[1.1, -0.35, 0.75]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.33, 0.08, 10, 24]} /><meshStandardMaterial color="#f59e0b" metalness={0.4} /></mesh>
        </group>
      </group>
      {/* product boxes */}
      <group ref={boxes}>
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={i} position={[-1.1 + i * 0.55, 0.2, 0.2]} castShadow>
            <boxGeometry args={[0.32, 0.28, 0.32]} />
            <meshStandardMaterial color={i < Math.round((input.packaging / 10) * 5) ? "#86efac" : "#fcd34d"} roughness={0.7} />
          </mesh>
        ))}
      </group>
      {/* market stall */}
      <group position={[2.6, -0.45, 0.8]}>
        <mesh position={[0, 0.35, 0]}><boxGeometry args={[1.8, 0.08, 1.2]} /><meshStandardMaterial color={profit > 0 ? "#86efac" : "#fca5a5"} /></mesh>
        {[[-0.75,-0.1,-0.5],[0.75,-0.1,-0.5],[-0.75,-0.1,0.5],[0.75,-0.1,0.5]].map((p,i)=>(<mesh key={i} position={p as [number,number,number]}><cylinderGeometry args={[0.05,0.05,0.8,8]} /><meshStandardMaterial color="#92400e" /></mesh>))}
        <mesh position={[0, -0.25, 0]}><boxGeometry args={[1.7, 0.5, 1.0]} /><meshStandardMaterial color="#fff7ed" roughness={0.8} /></mesh>
      </group>
      {/* waste / recycle bins */}
      <mesh position={[2.0, -0.75, -1.8]}><cylinderGeometry args={[0.28,0.32,0.6,12]} /><meshStandardMaterial color="#64748b" /></mesh>
      <mesh position={[2.8, -0.75, -1.8]}><cylinderGeometry args={[0.28,0.32,0.6,12]} /><meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={input.packaging >= 5 ? 0.5 : 0.1} /></mesh>
      {/* waste cloud */}
      {waste > 20 && <mesh position={[2.0, 0.1, -1.8]}><sphereGeometry args={[0.25 + waste/200, 14, 14]} /><meshStandardMaterial color="#94a3b8" transparent opacity={0.35} /></mesh>}
      <Hotspot position={[-2.2, 1.8, -0.8]} label={`Solar ${Math.round(effect.solarIntensity*100)}%`} />
      <Hotspot position={[2.6, 0.8, 0.8]} label={result ? (profit > 0 ? `Profit ₹${profit}` : `Loss ₹${Math.abs(profit)}`) : `Price ₹${input.price}`} />
      <Hotspot position={[2.8, 0.1, -1.8]} label={`Waste ${result?.waste ?? "?"} items`} />
      <SunMoon condition={weather?.condition ?? "clear"} pulse={pulse} />
      <Rain intensity={effect.rainIntensity * 0.7} wind={effect.windIntensity} />
    </group>
  );
}

function GridWorld({ weather, input, result, running, pulse }: { weather: WeatherSnapshot | null; input: CreationInput; result: EvalResult | null; running: boolean; pulse: number }) {
  const effect = weatherToSimulationEffect(weather ?? { temperatureC: 32, rainfallMm: 0, windKmh: 10, cloudCoverPct: 25, weatherCode: 1, condition: "clear" } as WeatherSnapshot);
  const solarTex = useProceduralTexture("solar");
  const pulseRef = useRef<THREE.Group>(null);
  const served = result?.served ?? input.priority.slice(0, 2);
  const nodes: { name: string; pos: [number,number,number]; color: string }[] = [
    { name: "Hospital ICU", pos: [2.8, -0.2, 1.4], color: "#ef4444" },
    { name: "Metro Transit", pos: [2.8, -0.2, -0.6], color: "#3b82f6" },
    { name: "EV Chargers", pos: [-2.8, -0.2, -1.0], color: "#22c55e" },
    { name: "Streetlights", pos: [-2.8, -0.2, 1.2], color: "#f59e0b" },
  ];
  useFrame(({ clock }) => {
    if (!pulseRef.current) return;
    const t = clock.elapsedTime;
    pulseRef.current.children.forEach((child, i) => {
      const p = (t * (0.8 + (running ? 0.6 : 0)) + i * 0.3) % 1;
      child.position.x = -0.8 + p * 2.0;
      child.position.y = 0.45 + Math.sin(p * Math.PI) * 0.08;
    });
  });
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.05, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#64748b" roughness={0.95} />
      </mesh>
      {/* roads */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.03, 0.2]}><planeGeometry args={[12, 1.1]} /><meshStandardMaterial color="#334155" /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.03, -1.8]}><planeGeometry args={[1.1, 8]} /><meshStandardMaterial color="#334155" /></mesh>
      {/* power station */}
      <mesh position={[0, -0.2, 0.2]} castShadow><boxGeometry args={[1.5, 1.4, 1.2]} /><meshStandardMaterial color="#475569" metalness={0.2} roughness={0.5} /></mesh>
      <mesh position={[0, 0.85, 0.2]}><cylinderGeometry args={[0.35,0.45,0.7,12]} /><meshStandardMaterial color="#94a3b8" /></mesh>
      {/* solar */}
      <mesh position={[-0.2, 0.45, -1.6]} rotation={[-0.5 + effect.solarIntensity*0.2, 0.4, 0]}><boxGeometry args={[1.6,0.06,1]} /><meshStandardMaterial map={solarTex ?? undefined} color="#60a5fa" emissive="#2563eb" emissiveIntensity={0.2 + effect.solarIntensity*0.8} /></mesh>
      {/* power lines */}
      {nodes.map((n) => (
        <group key={n.name}>
          <mesh position={[(n.pos[0] / 2), 0.35, n.pos[2] / 2 + 0.1]} rotation={[0, 0, n.pos[0] > 0 ? -0.18 : 0.18]}>
            <boxGeometry args={[Math.abs(n.pos[0]) * 0.85, 0.04, 0.04]} />
            <meshStandardMaterial color={served.includes(n.name) ? "#fde68a" : "#475569"} emissive={served.includes(n.name) ? "#fbbf24" : "#000"} emissiveIntensity={served.includes(n.name) ? 0.9 : 0} />
          </mesh>
          {/* building/node */}
          <mesh position={n.pos} castShadow>
            <boxGeometry args={[1.0, n.name === "Hospital ICU" ? 1.2 : 0.9, 0.9]} />
            <meshStandardMaterial color={n.color} roughness={0.45} metalness={0.1} emissive={served.includes(n.name) ? n.color : "#111827"} emissiveIntensity={served.includes(n.name) ? 0.45 : 0.05} />
          </mesh>
          <Hotspot position={[n.pos[0], n.pos[1] + 1.0, n.pos[2]]} label={`${n.name}${served.includes(n.name) ? " • ON" : " • OFF"}`} />
          {/* streetlight glow */}
          {n.name === "Streetlights" && served.includes(n.name) && <pointLight position={[n.pos[0], 0.8, n.pos[2]]} intensity={1.2} distance={2.2} color="#fde68a" />}
        </group>
      ))}
      {/* current pulses */}
      <group ref={pulseRef}>
        {[0,1,2,3,4].map((i) => (
          <mesh key={i} position={[-0.8, 0.45, 0.2]}>
            <sphereGeometry args={[0.06, 10, 10]} />
            <meshStandardMaterial color="#fde68a" emissive="#fbbf24" emissiveIntensity={1.8} />
          </mesh>
        ))}
      </group>
      <Hotspot position={[0, 1.55, 0.2]} label={`Wind ${weather?.windKmh ?? 10} km/h`} />
      <SunMoon condition={weather?.condition ?? "clear"} pulse={pulse} />
      <Rain intensity={effect.rainIntensity * 0.6} wind={effect.windIntensity} />
    </group>
  );
}

function KeyboardOrbitControls() {
  const { gl } = useThree();
  const ref = useRef<any>(null);
  useEffect(() => {
    gl.domElement.tabIndex = 0;
    gl.domElement.style.outline = "none";
    const el = gl.domElement;
    ref.current?.listenToKeyEvents?.(el);
  }, [gl]);
  return <OrbitControls ref={ref} enablePan={false} enableDamping dampingFactor={0.08} minDistance={5.5} maxDistance={11} maxPolarAngle={Math.PI / 2.05} minPolarAngle={0.45} />;
}

function SceneContents({ grade, weather, input, result, running, pulse, onReady }: Omit<SceneProps, "onFailure" | "activityPulse"> & { pulse: number }) {
  const ready = useRef(false);
  useFrame(() => { if (!ready.current) { ready.current = true; onReady(); } });
  const condition = weather?.condition ?? "clear";
  const fogColor = condition === "storm" ? "#64748b" : condition === "rain" ? "#94a3b8" : condition === "cloudy" ? "#cbd5e1" : "#dbeafe";
  return (
    <>
      <color attach="background" args={[fogColor]} />
      <fog attach="fog" args={[fogColor, 8, 18]} />
      <ambientLight intensity={condition === "clear" ? 0.9 : 0.7} />
      <hemisphereLight args={["#dbeafe", "#4d7c0f", condition === "clear" ? 0.8 : 0.55]} />
      <directionalLight position={[4, 6, 3]} intensity={condition === "rain" || condition === "storm" ? 0.8 : 1.6} castShadow />
      <directionalLight position={[-4, 3, -2]} intensity={0.35} color="#bfdbfe" />
      {grade === 6 && <DamWorld weather={weather} input={input} result={result} running={running} pulse={pulse} />}
      {grade === 7 && <EcoWorld weather={weather} input={input} result={result} pulse={pulse} />}
      {grade === 8 && <GridWorld weather={weather} input={input} result={result} running={running} pulse={pulse} />}
      <KeyboardOrbitControls />
    </>
  );
}

export default function JuniorSimulationScene(props: SceneProps) {
  const { onFailure, onReady, activityPulse, ...rest } = props;
  return (
    <Canvas
      aria-label={`Class ${props.grade} 3D simulation`}
      dpr={[1, 1.75]}
      camera={{ position: [0, 2.8, 7.5], fov: 42 }}
      shadows
      gl={{ alpha: false, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.domElement.tabIndex = 0;
        gl.domElement.setAttribute("role", "img");
        gl.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); onFailure(); }, { once: true });
      }}
    >
      <SceneContents {...rest} pulse={activityPulse} onReady={onReady} />
    </Canvas>
  );
}
