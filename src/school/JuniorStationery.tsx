import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { gsap } from "gsap";

export function useDeskEntrance(
  root: RefObject<HTMLDivElement | null>,
  junior: boolean,
  reduced: boolean | null,
  grade: number,
) {
  useEffect(() => {
    if (!junior || reduced) return;
    const context = gsap.context(() => {
      gsap.from(".s-junior-portal-slot", {
        y: 18,
        rotation: -1.5,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: "back.out(1.6)",
        clearProps: "all",
      });
    }, root);
    return () => context.revert();
  }, [root, junior, reduced, grade]);
}

/** Tilt has a separate transform owner from GSAP entrance and Framer lift. */
export function StationeryPortal({
  junior,
  reduced,
  children,
}: {
  junior: boolean;
  reduced: boolean | null;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  if (!junior) return <>{children}</>;
  return (
    <div
      className="s-junior-portal-slot"
      ref={ref}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse" || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        ref.current.style.setProperty(
          "--desk-tilt-x",
          `${Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1)) * -4}deg`,
        );
        ref.current.style.setProperty(
          "--desk-tilt-y",
          `${Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1)) * 4}deg`,
        );
      }}
      onPointerLeave={() => {
        ref.current?.style.setProperty("--desk-tilt-x", "0deg");
        ref.current?.style.setProperty("--desk-tilt-y", "0deg");
      }}
    >
      <div className="s-junior-card-tilt">{children}</div>
    </div>
  );
}
