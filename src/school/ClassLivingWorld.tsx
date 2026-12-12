import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/** One bounded renderer; all GPU resources and listeners belong to this effect. */
export default function ClassLivingWorld({
  grade,
  activityPulse,
}: {
  grade: number;
  activityPulse: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  const pulse = useRef(activityPulse);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    pulse.current = activityPulse;
  }, [activityPulse]);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    setReady(false);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let renderer: THREE.WebGLRenderer | undefined;
    let frame = 0;
    let stopped = false;
    let visible = !document.hidden;
    let last = 0;
    const scene = new THREE.Scene();
    const group = new THREE.Group();
    scene.add(group);
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 1, 9);
    const target = { x: 0, y: 0 };
    const color = grade === 6 ? 0x50c6a1 : grade === 7 ? 0xdbaa79 : 0x61d9ef;
    const material = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.55,
      metalness: grade === 7 ? 0.5 : 0.12,
      wireframe: grade === 8,
    });
    function mesh(
      geometry: THREE.BufferGeometry,
      x: number,
      y: number,
      scale = 1,
    ) {
      const m = new THREE.Mesh(geometry, material);
      m.position.set(x, y, 0);
      m.scale.setScalar(scale);
      group.add(m);
    }
    if (grade === 6) {
      mesh(new THREE.IcosahedronGeometry(1.4, 0), 0, -0.7);
      mesh(new THREE.OctahedronGeometry(0.7), -1.2, 0.5);
      mesh(new THREE.OctahedronGeometry(0.8), 1.1, 0.6);
    }
    if (grade === 7) {
      for (let i = 0; i < 3; i++) {
        mesh(new THREE.TorusGeometry(1 + i * 0.28, 0.09, 6, 48), 0, 0);
        group.children[i].rotation.set(i * 0.8, i * 0.7, 0);
      }
    }
    if (grade === 8) {
      const g = new THREE.PlaneGeometry(6, 4, 20, 14);
      g.rotateX(-Math.PI / 3);
      const positions = g.attributes.position;
      for (let i = 0; i < positions.count; i++)
        positions.setY(
          i,
          positions.getY(i) + Math.sin(positions.getX(i) * 2) * 0.2,
        );
      mesh(g, 0, -0.5);
    }
    const dots = new Float32Array(60 * 3);
    for (let i = 0; i < dots.length; i++) dots[i] = Math.sin(i * 127.1) * 5;
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(dots, 3),
    );
    const particlesMaterial = new THREE.PointsMaterial({
      color,
      size: 0.045,
      transparent: true,
      opacity: 0.7,
    });
    scene.add(new THREE.Points(particlesGeometry, particlesMaterial));
    scene.add(new THREE.HemisphereLight(0xffffff, 0x293b51, 3));
    const light = new THREE.DirectionalLight(0xffffff, 4);
    light.position.set(3, 5, 4);
    scene.add(light);
    const resize = () => {
      if (!renderer || !element) return;
      const w = element.clientWidth,
        h = element.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    };
    const draw = (time: number) => {
      if (stopped || !renderer) return;
      if (!visible) return;
      if (time - last > (innerWidth < 768 ? 32 : 16)) {
        last = time;
        const t = time * 0.001;
        if (!motion.matches) {
          group.rotation.y +=
            grade === 8 ? 0 : 0.003 + (grade === 7 ? pulse.current * 0.003 : 0);
          if (grade === 8) {
            const geometry = (group.children[0] as THREE.Mesh).geometry;
            const positions = geometry.attributes.position;
            for (let i = 0; i < positions.count; i++) {
              positions.setY(
                i,
                Math.sin(positions.getX(i) * 2 + t * 1.5) * 0.18 +
                  Math.cos(positions.getZ(i) * 2 + t) * 0.12,
              );
            }
            positions.needsUpdate = true;
          }
          group.position.y = Math.sin(t) * 0.12;
          group.rotation.x += (target.y - group.rotation.x) * 0.025;
          group.position.x += (target.x - group.position.x) * 0.025;
          group.scale.setScalar(
            1 + Math.sin(t * 3) * Math.min(0.06, pulse.current * 0.01),
          );
        }
        renderer.render(scene, camera);
      }
      if (!motion.matches) frame = requestAnimationFrame(draw);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };
    const visibility = () => {
      visible = !document.hidden;
      if (visible) restart();
      else cancelAnimationFrame(frame);
    };
    const pointer = (e: PointerEvent) => {
      target.x = (e.clientX / innerWidth - 0.5) * 0.35;
      target.y = (e.clientY / innerHeight - 0.5) * 0.15;
    };
    const lost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(frame);
      setReady(false);
    };
    const restored = () => {
      setReady(true);
      restart();
    };
    const observer = new ResizeObserver(resize);
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      element.appendChild(renderer.domElement);
      resize();
      observer.observe(element);
      renderer.domElement.addEventListener("webglcontextlost", lost);
      renderer.domElement.addEventListener("webglcontextrestored", restored);
      document.addEventListener("visibilitychange", visibility);
      window.addEventListener("pointermove", pointer, { passive: true });
      motion.addEventListener("change", restart);
      setReady(true);
      restart();
    } catch {
      setReady(false);
    }
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pointermove", pointer);
      motion.removeEventListener("change", restart);
      group.children.forEach((child) =>
        (child as THREE.Mesh).geometry.dispose(),
      );
      material.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      if (renderer) {
        renderer.domElement.removeEventListener("webglcontextlost", lost);
        renderer.domElement.removeEventListener(
          "webglcontextrestored",
          restored,
        );
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
      }
    };
  }, [grade]);
  return (
    <div
      className={`s-living-world s-world-${grade} ${ready ? "is-webgl" : "is-fallback"}`}
      aria-hidden="true"
    >
      <div className="s-world-fallback">
        <i />
        <i />
        <i />
      </div>
      <div ref={host} className="s-world-canvas" />
    </div>
  );
}
