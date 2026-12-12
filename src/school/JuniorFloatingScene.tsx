import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

import { playfulToys, playfulGradeToys } from "./JuniorPlayfulProps";

function Objects({
  grade,
  activityPulse,
  onFailure,
  onReady,
}: {
  grade: number;
  activityPulse: number;
  onFailure: () => void;
  onReady: () => void;
}) {
  const announced = useRef(false);
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { gl } = useThree();
  useEffect(() => {
    const move = (event: PointerEvent) => {
      pointer.current = {
        x: (event.clientX / innerWidth - 0.5) * 0.2,
        y: (event.clientY / innerHeight - 0.5) * 0.15,
      };
    };
    const lost = (event: Event) => {
      event.preventDefault();
      onFailure();
    };
    window.addEventListener("pointermove", move, { passive: true });
    gl.domElement.addEventListener("webglcontextlost", lost);
    return () => {
      window.removeEventListener("pointermove", move);
      gl.domElement.removeEventListener("webglcontextlost", lost);
    };
  }, [gl, onFailure]);
  useFrame((_, delta) => {
    if (!group.current) return;
    if (!announced.current) {
      announced.current = true;
      onReady();
    }
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      pointer.current.x,
      4,
      delta,
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      pointer.current.y,
      4,
      delta,
    );
  });
  const positions: [number, number, number][] = [
    [1.2, 0.85, -0.3],
    [-1.2, 0, 0],
    [1.15, -0.95, -0.2],
  ];
  return (
    <group ref={group}>
      {(playfulGradeToys[grade] || playfulGradeToys[6]).map((kind, i) => {
        const Toy = playfulToys[kind];
        return (
          <Float
            key={kind}
            position={positions[i]}
            speed={1 + i * 0.15 + Math.min(activityPulse, 5) * 0.08}
            rotationIntensity={0.18}
            floatIntensity={0.22}
            floatingRange={[-0.08, 0.08]}
          >
            <group
              rotation={[0.08, (i - 1.5) * 0.17, i % 2 ? 0.12 : -0.1]}
              scale={kind === "atom" ? 0.98 : 1.1}
            >
              <Toy />
            </group>
          </Float>
        );
      })}
    </group>
  );
}
export default function JuniorFloatingScene({
  grade,
  activityPulse,
  onFailure,
  onReady,
}: {
  grade: number;
  activityPulse: number;
  onFailure: () => void;
  onReady: () => void;
}) {
  return (
    <Canvas
      className="pointer-events-none"
      data-toys={(playfulGradeToys[grade] || playfulGradeToys[6]).join(" ")}
      aria-hidden="true"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.6], fov: 40 }}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      fallback={null}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[6, 8, 5]} intensity={1.6} color="#FFFBEB" />
      <directionalLight
        position={[-6, -4, 3]}
        intensity={0.45}
        color="#A7F3D0"
      />
      <Objects
        grade={grade}
        activityPulse={activityPulse}
        onFailure={onFailure}
        onReady={onReady}
      />
    </Canvas>
  );
}
