import {
  Component,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import { useJuniorEffects } from "./JuniorEffects";
const FloatingScene = lazy(() => import("./JuniorFloatingScene"));
class WorldBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
/** R3F owns geometry/material disposal and its animation loop. Fallback never blocks content. */
export default function ClassLivingWorld({
  grade,
  activityPulse,
}: {
  grade: number;
  activityPulse: number;
}) {
  const { enabled } = useJuniorEffects();
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [capable, setCapable] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const [visible, setVisible] = useState(
    () => typeof document === "undefined" || !document.hidden,
  );
  const fail = useCallback(() => setFailed(true), []);
  useEffect(() => {
    setReady(false);
    setFailed(false);
    setCapable(false);
    if (!enabled || reduced || !visible) return;
    // R3F initializes asynchronously: probe before mounting so unavailable
    // WebGL cannot escape a React error boundary as an unhandled rejection.
    try {
      const probe = document.createElement("canvas");
      const context = probe.getContext("webgl2", {
        powerPreference: "low-power",
      });
      setCapable(!!context);
      setFailed(!context);
      context?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      setFailed(true);
    }
  }, [grade, enabled, visible, reduced]);
  useEffect(() => {
    const change = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", change);
    return () => document.removeEventListener("visibilitychange", change);
  }, []);
  const renderCanvas = enabled && !reduced && visible && !failed && capable;
  return (
    <div
      className={`s-living-world s-world-${grade} ${renderCanvas && ready ? "is-webgl" : "is-fallback"} ${!enabled || reduced ? "is-static" : ""}`}
      aria-hidden="true"
      data-world-grade={grade}
      data-render-state={
        failed
          ? "unavailable"
          : !enabled
            ? "off"
            : reduced
              ? "reduced"
              : ready
                ? "ready"
                : "loading"
      }
    >
      <div className="s-world-fallback">
        <i />
        <i />
        <i />
      </div>
      {renderCanvas && (
        <div className="s-world-canvas">
          <WorldBoundary key={`${grade}-${enabled}`} onFailure={fail}>
            <Suspense fallback={null}>
              <FloatingScene
                grade={grade}
                activityPulse={activityPulse}
                onFailure={fail}
                onReady={onReady}
              />
            </Suspense>
          </WorldBoundary>
        </div>
      )}
    </div>
  );
}
