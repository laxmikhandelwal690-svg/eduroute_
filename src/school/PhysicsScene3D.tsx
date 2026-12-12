import { Html, Line, OrbitControls } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Vec3, ProjectilePoint, FieldCharge } from "./physicsLabModel";

type Props = {
  mode: "vectors" | "projectile" | "field";
  a: Vec3;
  b: Vec3;
  cross: Vec3;
  projectile: ProjectilePoint[];
  charges: FieldCharge[];
  field: { position: Vec3; field: Vec3; magnitude: number }[];
};

function KeyboardOrbit() {
  const { gl } = useThree();
  const ref = useRef<any>(null);
  useEffect(() => { gl.domElement.tabIndex = 0; ref.current?.listenToKeyEvents?.(gl.domElement); }, [gl]);
  return <OrbitControls ref={ref} enablePan={false} enableDamping dampingFactor={0.08} minDistance={4} maxDistance={14} />;
}

function Arrow3D({ from = [0,0,0] as [number,number,number], to, color }: { from?: [number,number,number]; to: [number,number,number]; color: string }) {
  const dir = useMemo(() => new THREE.Vector3(to[0]-from[0], to[1]-from[1], to[2]-from[2]), [from, to]);
  const len = dir.length();
  if (len < 0.001) return null;
  const mid: [number,number,number] = [from[0] + dir.x/2, from[1] + dir.y/2, from[2] + dir.z/2];
  const quaternion = useMemo(() => {
    const q = new THREE.Quaternion();
    q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    return q;
  }, [dir]);
  return (
    <group>
      <mesh position={mid} quaternion={quaternion}>
        <cylinderGeometry args={[0.04, 0.04, Math.max(0.1, len - 0.28), 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} />
      </mesh>
      <mesh position={to} quaternion={quaternion}>
        <coneGeometry args={[0.11, 0.28, 14]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.7} />
      </mesh>
    </group>
  );
}

function Axes() {
  return (
    <group>
      <Arrow3D to={[3.2, 0, 0]} color="#ef4444" />
      <Arrow3D to={[0, 3.2, 0]} color="#22c55e" />
      <Arrow3D to={[0, 0, 3.2]} color="#60a5fa" />
      <Html position={[3.4, 0, 0]} center><div className="s-3d-hotspot">X</div></Html>
      <Html position={[0, 3.4, 0]} center><div className="s-3d-hotspot">Y</div></Html>
      <Html position={[0, 0, 3.4]} center><div className="s-3d-hotspot">Z</div></Html>
      <gridHelper args={[8, 8, "#334155", "#1e293b"]} position={[0, -0.01, 0]} />
    </group>
  );
}

function VectorMode({ a, b, cross }: { a: Vec3; b: Vec3; cross: Vec3 }) {
  const points = useMemo(() => [new THREE.Vector3(0,0,0), new THREE.Vector3(a.x,a.y,a.z), new THREE.Vector3(a.x+b.x,a.y+b.y,a.z+b.z), new THREE.Vector3(b.x,b.y,b.z)], [a,b]);
  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry().setFromPoints(points);
    g.setIndex([0,1,2, 0,2,3]);
    g.computeVertexNormals();
    return g;
  }, [points]);
  return (
    <group>
      <Axes />
      <Arrow3D to={[a.x, a.y, a.z]} color="#38bdf8" />
      <Arrow3D to={[b.x, b.y, b.z]} color="#f472b6" />
      <Arrow3D to={[cross.x, cross.y, cross.z]} color="#fbbf24" />
      <mesh geometry={geom}>
        <meshStandardMaterial color="#a78bfa" transparent opacity={0.18} side={THREE.DoubleSide} />
      </mesh>
      <Line points={[[0,0,0],[a.x+b.x,a.y+b.y,a.z+b.z]]} color="#94a3b8" dashed dashSize={0.15} gapSize={0.08} />
      <Html position={[a.x, a.y, a.z]} center><div className="s-3d-hotspot">A</div></Html>
      <Html position={[b.x, b.y, b.z]} center><div className="s-3d-hotspot">B</div></Html>
      <Html position={[cross.x, cross.y, cross.z]} center><div className="s-3d-hotspot">A×B</div></Html>
    </group>
  );
}

function ProjectileMode({ projectile }: { projectile: ProjectilePoint[] }) {
  const points = useMemo(() => projectile.map((p) => [p.x * 0.18, p.y * 0.18, 0] as [number,number,number]), [projectile]);
  const last = projectile[projectile.length - 1];
  const maxH = Math.max(...projectile.map((p) => p.y));
  return (
    <group>
      <gridHelper args={[10, 10, "#334155", "#1e293b"]} position={[2.5, -0.01, 0]} />
      <mesh rotation={[-Math.PI/2,0,0]} position={[2.5,-0.02,0]}><planeGeometry args={[10,6]} /><meshStandardMaterial color="#14532d" roughness={1} /></mesh>
      <Arrow3D to={[3,0,0]} color="#ef4444" />
      <Arrow3D to={[0,2.5,0]} color="#22c55e" />
      {points.length > 1 && <Line points={points} color="#38bdf8" lineWidth={2} />}
      {points.filter((_, i) => i % 4 === 0).map((p, i) => (
        <mesh key={i} position={p}><sphereGeometry args={[0.05, 10, 10]} /><meshStandardMaterial color="#7dd3fc" emissive="#38bdf8" emissiveIntensity={0.8} /></mesh>
      ))}
      {last && <mesh position={[last.x * 0.18, 0.05, 0]}><cylinderGeometry args={[0.12,0.12,0.1,16]} /><meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.6} /></mesh>}
      <Html position={[0, maxH * 0.18 + 0.4, 0]} center><div className="s-3d-hotspot">Max height</div></Html>
      <Html position={[(last?.x ?? 0) * 0.18, 0.35, 0]} center><div className="s-3d-hotspot">Range</div></Html>
    </group>
  );
}

function FieldMode({ charges, field }: { charges: FieldCharge[]; field: { position: Vec3; field: Vec3; magnitude: number }[] }) {
  return (
    <group>
      <Axes />
      {charges.map((charge) => (
        <group key={charge.id} position={[charge.position.x, charge.position.y, charge.position.z]}>
          <mesh>
            <sphereGeometry args={[0.32, 24, 24]} />
            <meshStandardMaterial color={charge.q >= 0 ? "#ef4444" : "#3b82f6"} emissive={charge.q >= 0 ? "#ef4444" : "#3b82f6"} emissiveIntensity={0.8} />
          </mesh>
          <Html position={[0, 0.55, 0]} center><div className="s-3d-hotspot">{charge.q >= 0 ? `+${charge.q}` : `${charge.q}`}</div></Html>
        </group>
      ))}
      {field.map((item, i) => {
        const dir = new THREE.Vector3(item.field.x, item.field.y, item.field.z);
        const len = dir.length();
        if (len < 0.05) return null;
        const norm = dir.clone().normalize();
        const tip = new THREE.Vector3(item.position.x + norm.x * 0.6, item.position.y + norm.y * 0.6, item.position.z + norm.z * 0.6);
        return <Arrow3D key={i} from={[item.position.x, item.position.y, item.position.z]} to={[tip.x, tip.y, tip.z]} color="#a78bfa" />;
      })}
    </group>
  );
}

export default function PhysicsScene3D(props: Props) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [4.5, 3.5, 5.5], fov: 45 }} gl={{ antialias: true, alpha: false }}>
      <color attach="background" args={["#0f172a"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 6, 4]} intensity={1.4} />
      <pointLight position={[-4, 3, -2]} intensity={0.5} color="#c4b5fd" />
      {props.mode === "vectors" && <VectorMode a={props.a} b={props.b} cross={props.cross} />}
      {props.mode === "projectile" && <ProjectileMode projectile={props.projectile} />}
      {props.mode === "field" && <FieldMode charges={props.charges} field={props.field} />}
      <KeyboardOrbit />
    </Canvas>
  );
}
