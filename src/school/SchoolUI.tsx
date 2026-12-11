import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
export function SchoolDialog({
  title,
  children,
  close,
  drawer = false,
}: {
  title: string;
  children: ReactNode;
  close: () => void;
  drawer?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") closeRef.current();
      if (event.key !== "Tab") return;
      const items = ref.current?.querySelectorAll<HTMLElement>(
        'button:not(:disabled), a[href], input, select, textarea, [tabindex="0"]',
      );
      if (!items?.length) return;
      const first = items[0],
        last = items[items.length - 1];
      if (
        event.shiftKey &&
        (document.activeElement === first ||
          document.activeElement === ref.current)
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last ||
          document.activeElement === ref.current)
      ) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", key);
      previous?.focus();
    };
  }, []);
  return (
    <div
      className={`school-overlay ${drawer ? "is-drawer" : ""}`}
      onClick={close}
    >
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="school-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="s-between">
          <h2>{title}</h2>
          <button
            className="s-icon"
            onClick={close}
            aria-label={`Close ${title}`}
          >
            <X size={21} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  text,
  help,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  help?: string;
}) {
  return (
    <div className="s-section-heading">
      <span className="s-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {help && (
        <details className="s-context-help">
          <summary>How this works</summary>
          <p>{help}</p>
        </details>
      )}
    </div>
  );
}
