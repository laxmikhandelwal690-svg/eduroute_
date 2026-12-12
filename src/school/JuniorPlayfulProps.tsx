import { useRef } from "react";
import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Locally constructed toys: no model files, environment maps or network assets. */
function SoftBox({
  size,
  position = [0, 0, 0],
  color,
  radius = 0.08,
  rotation = [0, 0, 0],
}: {
  size: [number, number, number];
  position?: [number, number, number];
  color: string;
  radius?: number;
  rotation?: [number, number, number];
}) {
  return (
    <RoundedBox
      args={size}
      position={position}
      rotation={rotation}
      radius={radius}
      smoothness={3}
    >
      <meshStandardMaterial color={color} roughness={0.35} />
    </RoundedBox>
  );
}
export function GameConsole() {
  return (
    <group rotation={[0.2, -0.45, 0.15]}>
      <SoftBox size={[1.1, 1.55, 0.24]} radius={0.1} color="#A7F3D0" />
      <SoftBox
        size={[0.8, 0.65, 0.06]}
        radius={0.025}
        position={[0, 0.28, 0.14]}
        color="#1E293B"
      />
      <SoftBox
        size={[0.26, 0.08, 0.06]}
        radius={0.025}
        position={[-0.24, -0.3, 0.15]}
        color="#334155"
      />
      <SoftBox
        size={[0.08, 0.26, 0.06]}
        radius={0.025}
        position={[-0.24, -0.3, 0.15]}
        color="#334155"
      />
      {[
        [0.25, -0.24, "#F43F5E"],
        [0.11, -0.38, "#FBBF24"],
      ].map(([x, y, color]) => (
        <mesh key={String(color)} position={[Number(x), Number(y), 0.16]}>
          <sphereGeometry args={[0.075, 16, 12]} />
          <meshStandardMaterial color={String(color)} />
        </mesh>
      ))}
      <SoftBox
        size={[0.25, 0.025, 0.02]}
        radius={0.008}
        position={[0.18, -0.6, 0.13]}
        color="#62aa91"
      />
    </group>
  );
}
export function ToyRocket() {
  return (
    <group rotation={[0.1, 0.3, -0.35]}>
      <mesh>
        <cylinderGeometry args={[0.2, 0.3, 1.05, 24]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.76, 0]}>
        <coneGeometry args={[0.2, 0.48, 24]} />
        <meshStandardMaterial color="#F97316" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.14, 0.24]}>
        <sphereGeometry args={[0.11, 16, 12]} />
        <meshStandardMaterial
          color="#38BDF8"
          metalness={0.3}
          roughness={0.15}
        />
      </mesh>
      {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle) => (
        <mesh
          key={angle}
          position={[Math.sin(angle) * 0.28, -0.36, Math.cos(angle) * 0.28]}
          rotation={[0, angle, 0]}
        >
          <boxGeometry args={[0.06, 0.38, 0.28]} />
          <meshStandardMaterial color="#F97316" />
        </mesh>
      ))}
      <mesh position={[0, -0.64, 0]} rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[0.13, 0.3, 16]} />
        <meshStandardMaterial
          color="#FBBF24"
          emissive="#F59E0B"
          emissiveIntensity={0.25}
        />
      </mesh>
    </group>
  );
}
export function StoryBook() {
  return (
    <group rotation={[0.35, 0.35, -0.15]}>
      {[-1, 1].map((side) => (
        <group
          key={side}
          position={[side * 0.38, 0, 0]}
          rotation={[0, -side * 0.2, 0]}
        >
          <SoftBox size={[0.82, 1.1, 0.08]} radius={0.03} color="#F59E0B" />
          <SoftBox
            size={[0.74, 1, 0.11]}
            radius={0.02}
            position={[0, 0, 0.06]}
            color="#FFFBEB"
          />
          {[-0.28, -0.13, 0.02, 0.17, 0.32].map((y) => (
            <SoftBox
              key={y}
              size={[0.48, 0.018, 0.012]}
              radius={0.005}
              position={[0, y, 0.12]}
              color="#d7c9a4"
            />
          ))}
        </group>
      ))}
    </group>
  );
}
function Propeller() {
  const rotor = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (rotor.current) rotor.current.rotation.y += Math.min(delta, 0.05) * 4;
  });
  return (
    <group ref={rotor} position={[0, 0.08, 0]}>
      <SoftBox size={[0.57, 0.025, 0.075]} radius={0.01} color="#FB923C" />
      <SoftBox size={[0.075, 0.025, 0.57]} radius={0.01} color="#FDBA74" />
    </group>
  );
}
export function MiniDrone() {
  return (
    <group rotation={[0.35, -0.3, 0.1]}>
      <SoftBox size={[0.58, 0.2, 0.58]} radius={0.08} color="#0D9488" />
      {[-1, 1].flatMap((x) =>
        [-1, 1].map((z) => (
          <group key={`${x}:${z}`} position={[x * 0.52, 0.05, z * 0.52]}>
            <mesh
              position={[-x * 0.23, -0.02, -z * 0.23]}
              rotation={[0, x * z > 0 ? -0.78 : 0.78, 0]}
            >
              <boxGeometry args={[0.68, 0.06, 0.08]} />
              <meshStandardMaterial color="#334155" />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.07, 0.07, 0.12, 12]} />
              <meshStandardMaterial color="#334155" />
            </mesh>
            <Propeller />
          </group>
        )),
      )}
      <mesh position={[0, -0.05, 0.32]}>
        <sphereGeometry args={[0.075, 12, 12]} />
        <meshStandardMaterial color="#1E293B" />
      </mesh>
    </group>
  );
}
export function OrbitingAtom() {
  const orbit = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (orbit.current) orbit.current.rotation.y += Math.min(delta, 0.05) * 0.45;
  });
  return (
    <group rotation={[0.2, 0.3, 0]}>
      <mesh>
        <sphereGeometry args={[0.25, 24, 16]} />
        <meshStandardMaterial
          color="#6366F1"
          emissive="#4F46E5"
          emissiveIntensity={0.35}
        />
      </mesh>
      <group ref={orbit}>
        {[0, Math.PI / 3, -Math.PI / 3].map((rot) => (
          <group key={rot} rotation={[Math.PI / 2.4, rot, 0]}>
            <mesh>
              <torusGeometry args={[0.82, 0.025, 8, 48]} />
              <meshStandardMaterial color="#84CC16" />
            </mesh>
            <mesh position={[0.82, 0, 0]}>
              <sphereGeometry args={[0.075, 12, 10]} />
              <meshStandardMaterial color="#FBBF24" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
export function VRHeadset() {
  return (
    <group rotation={[0.15, -0.45, 0.1]}>
      <SoftBox size={[1.25, 0.6, 0.52]} radius={0.17} color="#F8FAFC" />
      <RoundedBox
        args={[1.14, 0.46, 0.08]}
        radius={0.035}
        smoothness={3}
        position={[0, 0, 0.28]}
      >
        <meshStandardMaterial
          color="#1E1B4B"
          metalness={0.65}
          roughness={0.18}
        />
      </RoundedBox>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.13]}>
        <torusGeometry args={[0.48, 0.045, 8, 40]} />
        <meshStandardMaterial color="#8d93ba" />
      </mesh>
    </group>
  );
}
export const playfulToys = {
  console: GameConsole,
  rocket: ToyRocket,
  book: StoryBook,
  drone: MiniDrone,
  atom: OrbitingAtom,
  vr: VRHeadset,
};
export type PlayfulToy = keyof typeof playfulToys;
export const playfulGradeToys: Record<number, PlayfulToy[]> = {
  6: ["console", "rocket", "book"],
  7: ["drone", "book", "rocket"],
  8: ["vr", "atom", "drone"],
};
