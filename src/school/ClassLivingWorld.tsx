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
import type { CreationInput } from "./creationModel";
import type { WeatherSnapshot } from "./weatherModel";

const FloatingScene = lazy(() => import("./JuniorFloatingScene"));
const SimulationScene = lazy(() => import("./JuniorSimulationScene"));

type EvalResult = {
  safe: boolean;
  water: number;
  served: string[];
  profit: number;
  waste: number;
  sold: number;
};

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
  weather = null,
  input,
  result = null,
  running = false,
  interactive = false,
  label,
}: {
  grade: number;
  activityPulse: number;
  weather?: WeatherSnapshot | null;
  input?: CreationInput;
  result?: EvalResult | null;
  running?: boolean;
  interactive?: boolean;
  label?: string;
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
  const simulationMode = interactive && !!input;
  return (
    <div
      className={`s-living-world s-world-${grade} ${renderCanvas && ready ? "is-webgl" : "is-fallback"} ${!enabled || reduced ? "is-static" : ""} ${simulationMode ? "is-interactive" : ""}`}
      aria-label={label ?? (simulationMode ? `Interactive 3D lab for class ${grade}` : undefined)}
      aria-hidden={simulationMode ? undefined : "true"}
      role={simulationMode ? "img" : undefined}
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
        {simulationMode && (
          <div className="s-world-fallback-note">
            <strong>3D preview unavailable</strong>
            <span>WebGL is off or unavailable. The simulation controls below still work.</span>
          </div>
        )}
      </div>
      {renderCanvas && (
        <div className={`s-world-canvas ${simulationMode ? "is-interactive-canvas" : ""}`}>
          <WorldBoundary key={`${grade}-${enabled}-${simulationMode ? "sim" : "toy"}`} onFailure={fail}>
            <Suspense fallback={null}>
              {simulationMode ? (
                <SimulationScene
                  grade={grade}
                  activityPulse={activityPulse}
                  weather={weather}
                  input={input!}
                  result={result}
                  running={running}
                  onFailure={fail}
                  onReady={onReady}
                />
              ) : (
                <FloatingScene
                  grade={grade}
                  activityPulse={activityPulse}
                  onFailure={fail}
                  onReady={onReady}
                />
              )}
            </Suspense>
          </WorldBoundary>
        </div>
      )}
      {simulationMode && renderCanvas && ready && (
        <p className="s-world-controls-hint">Drag to orbit · scroll to zoom · arrow keys rotate</p>
      )}
    </div>
  );
}
