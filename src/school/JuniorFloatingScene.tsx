import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

type ToyKind =
  | "controller"
  | "book"
  | "rocket"
  | "magnifier"
  | "drone"
  | "telescope"
  | "headphones"
  | "prism"
  | "vr"
  | "atom"
  | "claw"
  | "globe";
const color = "#84bbaa",
  pink = "#e4a9c2",
  yellow = "#e8c77a",
  ink = "#506072";
function Box({
  position = [0, 0, 0],
  scale = [1, 1, 1],
  tint = color,
}: {
  position?: [number, number, number];
  scale?: [number, number, number];
  tint?: string;
}) {
  return (
    <mesh position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={tint} roughness={0.5} />
    </mesh>
  );
}
function Ball({
  position = [0, 0, 0],
  size = 0.12,
  tint = pink,
}: {
  position?: [number, number, number];
  size?: number;
  tint?: string;
}) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[size, 16, 12]} />
      <meshStandardMaterial color={tint} roughness={0.4} />
    </mesh>
  );
}
function Ring({
  radius = 0.4,
  tube = 0.045,
  tint = ink,
}: {
  radius?: number;
  tube?: number;
  tint?: string;
}) {
  return (
    <mesh>
      <torusGeometry args={[radius, tube, 8, 40]} />
      <meshStandardMaterial color={tint} roughness={0.4} />
    </mesh>
  );
}
function OrbitingAtom() {
  const orbit = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (orbit.current) orbit.current.rotation.y += Math.min(delta, 0.05) * 0.45;
  });
  return (
    <group>
      <Ball size={0.15} tint={pink} />
      <group ref={orbit}>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[i * 0.9, i * 0.7, i * 0.6]}>
            <Ring radius={0.6} tube={0.02} tint="#8d9acb" />
            <Ball position={[0.6, 0, 0]} size={0.065} tint={yellow} />
          </group>
        ))}
      </group>
    </group>
  );
}
function Toy({ kind }: { kind: ToyKind }) {
  switch (kind) {
    case "controller":
      return (
        <group>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[0.27, 0.7, 4, 16]} />
            <meshStandardMaterial color="#c0dfd1" />
          </mesh>
          <Box
            position={[-0.31, 0.06, 0.25]}
            scale={[0.26, 0.08, 0.07]}
            tint={ink}
          />
          <Box
            position={[-0.31, 0.06, 0.25]}
            scale={[0.08, 0.26, 0.07]}
            tint={ink}
          />
          <Ball position={[0.32, 0.12, 0.25]} tint={pink} size={0.08} />
          <Ball position={[0.43, 0, 0.25]} tint={yellow} size={0.08} />
          <Ball position={[0.13, -0.12, 0.27]} tint={ink} size={0.06} />
        </group>
      );
    case "book":
      return (
        <group rotation={[-0.3, 0, -0.1]}>
          <group rotation={[0, 0.24, 0]}>
            <Box
              position={[-0.3, 0, 0]}
              scale={[0.58, 0.78, 0.09]}
              tint={pink}
            />
            <Box
              position={[-0.3, 0.01, 0.06]}
              scale={[0.51, 0.7, 0.04]}
              tint="#fff5d9"
            />
            {[-0.16, 0, 0.16].map((y) => (
              <Box
                key={y}
                position={[-0.3, y, 0.09]}
                scale={[0.35, 0.018, 0.01]}
                tint="#b4ac96"
              />
            ))}
          </group>
          <group rotation={[0, -0.24, 0]}>
            <Box
              position={[0.3, 0, 0]}
              scale={[0.58, 0.78, 0.09]}
              tint={pink}
            />
            <Box
              position={[0.3, 0.01, 0.06]}
              scale={[0.51, 0.7, 0.04]}
              tint="#fff5d9"
            />
            <Ball position={[0.3, 0.08, 0.1]} size={0.12} tint={yellow} />
          </group>
        </group>
      );
    case "rocket":
      return (
        <group rotation={[0, 0, -0.35]}>
          <mesh>
            <cylinderGeometry args={[0.18, 0.22, 0.65, 16]} />
            <meshStandardMaterial color="#f6f4ec" />
          </mesh>
          <mesh position={[0, 0.48, 0]}>
            <coneGeometry args={[0.2, 0.32, 16]} />
            <meshStandardMaterial color={pink} />
          </mesh>
          <mesh position={[0, -0.48, 0]} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.13, 0.35, 12]} />
            <meshStandardMaterial
              color={yellow}
              emissive={yellow}
              emissiveIntensity={0.2}
            />
          </mesh>
          <Ball position={[0, 0.09, 0.2]} tint={color} size={0.11} />
          {[-1, 1].map((x) => (
            <Box
              key={x}
              position={[x * 0.24, -0.23, 0]}
              scale={[0.14, 0.32, 0.12]}
              tint={color}
            />
          ))}
        </group>
      );
    case "magnifier":
      return (
        <group rotation={[0, 0, -0.5]}>
          <Ring radius={0.32} tube={0.07} tint={yellow} />
          <mesh>
            <circleGeometry args={[0.28, 32]} />
            <meshStandardMaterial
              color="#b4e6e4"
              transparent
              opacity={0.48}
              side={THREE.DoubleSide}
            />
          </mesh>
          <Box
            position={[0, -0.56, 0]}
            scale={[0.13, 0.52, 0.13]}
            tint={color}
          />
        </group>
      );
    case "drone":
      return (
        <group rotation={[0.3, 0, 0]}>
          <Box scale={[0.48, 0.2, 0.32]} tint={color} />
          {[-1, 1].flatMap((x) =>
            [-1, 1].map((z) => (
              <group key={`${x}${z}`} position={[x * 0.42, 0.02, z * 0.36]}>
                <Box
                  position={[-x * 0.12, -0.03, -z * 0.1]}
                  scale={[0.38, 0.05, 0.08]}
                  tint={ink}
                />
                <group rotation={[Math.PI / 2, 0, 0]}>
                  <Ring radius={0.2} tube={0.035} tint={ink} />
                </group>
                <Box
                  position={[0, 0.02, 0]}
                  scale={[0.34, 0.025, 0.06]}
                  tint={yellow}
                />
              </group>
            )),
          )}
          <Ball position={[0, -0.08, 0.2]} size={0.07} tint={ink} />
        </group>
      );
    case "telescope":
      return (
        <group>
          <group rotation={[0, 0, -0.5]} position={[0, 0.25, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.19, 0.14, 0.82, 16]} />
              <meshStandardMaterial color={yellow} />
            </mesh>
            <group position={[-0.42, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <Ring radius={0.18} tube={0.04} tint={ink} />
            </group>
          </group>
          {[-1, 1].map((x) => (
            <Box
              key={x}
              position={[x * 0.18, -0.35, 0]}
              scale={[0.04, 0.65, 0.05]}
              tint={ink}
            />
          ))}
          <Box
            position={[0, -0.2, -0.2]}
            scale={[0.05, 0.5, 0.05]}
            tint={ink}
          />
        </group>
      );
    case "headphones":
      return (
        <group>
          <mesh>
            <torusGeometry args={[0.4, 0.07, 8, 40, Math.PI]} />
            <meshStandardMaterial color={yellow} />
          </mesh>
          {[-1, 1].map((x) => (
            <group key={x} position={[x * 0.4, -0.18, 0]}>
              <Box scale={[0.2, 0.36, 0.23]} tint={color} />
              <Box
                position={[-x * 0.08, 0, 0]}
                scale={[0.08, 0.3, 0.25]}
                tint={ink}
              />
            </group>
          ))}
        </group>
      );
    case "prism":
      return (
        <group>
          <mesh>
            <octahedronGeometry args={[0.55, 0]} />
            <meshStandardMaterial
              color="#94d7d1"
              metalness={0.25}
              roughness={0.22}
              emissive="#67c0b9"
              emissiveIntensity={0.28}
            />
          </mesh>
          <group rotation={[Math.PI / 2, 0.3, 0]}>
            <Ring radius={0.72} tube={0.018} tint={yellow} />
          </group>
        </group>
      );
    case "vr":
      return (
        <group>
          <Box scale={[1, 0.48, 0.42]} tint="#c9cee9" />
          <Box position={[0, 0, 0.23]} scale={[0.9, 0.35, 0.04]} tint={ink} />
          {[-1, 1].map((x) => (
            <Ball
              key={x}
              position={[x * 0.23, 0, 0.27]}
              size={0.13}
              tint="#aadfef"
            />
          ))}
          <group rotation={[Math.PI / 2, 0, 0]}>
            <Ring radius={0.46} tube={0.05} tint={pink} />
          </group>
        </group>
      );
    case "atom":
      return <OrbitingAtom />;
    case "claw":
      return (
        <group rotation={[0, 0, 0.2]}>
          <Box position={[0, -0.4, 0]} scale={[0.23, 0.35, 0.25]} tint={ink} />
          <Box
            position={[0, -0.05, 0]}
            scale={[0.45, 0.28, 0.38]}
            tint="#b6c0d8"
          />
          {[-1, 0, 1].map((i) => (
            <group
              key={i}
              position={[i * 0.21, 0.1, 0]}
              rotation={[0, 0, -i * 0.3]}
            >
              <Box
                position={[0, 0.16, 0]}
                scale={[0.12, 0.35, 0.12]}
                tint={color}
              />
              <group position={[0, 0.35, 0]} rotation={[0.6, 0, 0]}>
                <Box
                  position={[0, 0.1, 0]}
                  scale={[0.11, 0.24, 0.11]}
                  tint={pink}
                />
              </group>
            </group>
          ))}
        </group>
      );
    case "globe":
      return (
        <group>
          <mesh>
            <sphereGeometry args={[0.52, 20, 14]} />
            <meshStandardMaterial
              color="#70bfb6"
              wireframe
              transparent
              opacity={0.8}
            />
          </mesh>
          <group rotation={[0.4, 0.3, 0.3]}>
            <Ring radius={0.67} tube={0.025} tint="#8d9acb" />
          </group>
          <mesh position={[0, -0.7, 0]}>
            <cylinderGeometry args={[0.37, 0.46, 0.06, 20]} />
            <meshStandardMaterial color="#c4cbec" />
          </mesh>
        </group>
      );
  }
}
const toys: Record<number, ToyKind[]> = {
  6: ["controller", "book", "rocket", "magnifier"],
  7: ["drone", "telescope", "headphones", "prism"],
  8: ["vr", "atom", "claw", "globe"],
};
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
    [-1.3, 0.65, 0],
    [1.2, 0.7, -0.3],
    [-1.15, -0.8, 0.15],
    [1.25, -0.8, 0],
  ];
  return (
    <group ref={group}>
      {(toys[grade] || toys[6]).map((kind, i) => (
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
            scale={1.15}
          >
            <Toy kind={kind} />
          </group>
        </Float>
      ))}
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
      aria-hidden="true"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.6], fov: 40 }}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      fallback={null}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={1.7} />
      <directionalLight position={[3, 4, 5]} intensity={2.5} />
      <Objects
        grade={grade}
        activityPulse={activityPulse}
        onFailure={onFailure}
        onReady={onReady}
      />
    </Canvas>
  );
}
