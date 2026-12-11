import { isValidElement, type CSSProperties, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  CircleDashed,
  MousePointer2,
  Play,
  Sparkles,
} from "lucide-react";
/** All presentation: the real values and existing native controls remain the source of truth. */
export function FlowStrip({
  steps,
  complete = false,
}: {
  steps: [string, string, string];
  complete?: boolean;
}) {
  const icons = [MousePointer2, Play, complete ? Check : Sparkles];
  return (
    <ol
      className={`s-flow-strip ${complete ? "is-complete" : ""}`}
      aria-label="How this activity works"
    >
      {steps.map((step, i) => {
        const Icon = icons[i];
        return (
          <li key={step}>
            <span className="s-flow-icon">
              <Icon size={12} />
            </span>
            <span>{step}</span>
            {i < 2 && (
              <ArrowRight
                className="s-flow-arrow"
                size={11}
                aria-hidden="true"
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
export function AnimatedNumber({ value }: { value: number }) {
  return (
    <span
      className="s-countup"
      style={{ "--s-count": Math.round(value) } as CSSProperties}
    >
      <span className="s-count-value">{value}</span>
    </span>
  );
}
export function ProgressRing({
  value,
  total,
  label,
}: {
  value: number;
  total: number;
  label: string;
}) {
  const progress = Math.max(0, Math.min(1, value / Math.max(1, total)));
  return (
    <span
      className="s-progress-ring"
      role="img"
      aria-label={`${label}: ${value} of ${total}`}
    >
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="18" className="s-ring-track" />
        <circle
          cx="22"
          cy="22"
          r="18"
          className="s-ring-value"
          strokeDasharray="113.1"
          strokeDashoffset={113.1 * (1 - progress)}
        />
      </svg>
      <b aria-hidden="true">
        {value}/{total}
      </b>
    </span>
  );
}
export function VisualMeter({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <span
      className="s-visual-meter"
      role="meter"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <i style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </span>
  );
}
export function RangeBubble({
  value,
  min,
  max,
  children,
}: {
  value: string;
  min: number;
  max: number;
  children: ReactNode;
}) {
  const current = isValidElement<{ value?: number | string }>(children)
    ? Number(children.props.value)
    : min;
  const position = Number.isFinite(current)
    ? Math.max(
        0,
        Math.min(100, ((current - min) / Math.max(1, max - min)) * 100),
      )
    : 0;
  return (
    <span
      className="s-range-wrap"
      style={
        {
          "--s-range-min": min,
          "--s-range-max": max,
          "--s-range-position": `${position}%`,
        } as CSSProperties
      }
    >
      <span className="s-range-bubble" aria-hidden="true">
        {value}
      </span>
      {children}
    </span>
  );
}
export function VisualBadge({
  level,
  icon,
  caption,
}: {
  level: number;
  icon?: ReactNode;
  caption: string;
}) {
  return (
    <div className="s-visual-badge">
      <span className="s-badge-icon">{icon || <CircleDashed size={22} />}</span>
      <div>
        <small>{caption}</small>
        <span
          className="s-difficulty"
          role="img"
          aria-label={`Activity level ${level} of 5`}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <i key={n} className={n <= level ? "filled" : ""} />
          ))}
        </span>
      </div>
    </div>
  );
}
