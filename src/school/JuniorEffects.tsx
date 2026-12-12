import { createContext, useContext, useState, type ReactNode } from "react";
const EffectsContext = createContext({ enabled: true, toggle: () => {} });
export function JuniorEffectsProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(() => {
    try {
      return localStorage.getItem("eduroute-ui-3d-effects") !== "off";
    } catch {
      return true;
    }
  });
  function toggle() {
    setEnabled((previous) => {
      const next = !previous;
      try {
        localStorage.setItem("eduroute-ui-3d-effects", next ? "on" : "off");
      } catch {
        /* In-memory accessibility preference still works. */
      }
      return next;
    });
  }
  return (
    <EffectsContext.Provider value={{ enabled, toggle }}>
      {children}
    </EffectsContext.Provider>
  );
}
export const useJuniorEffects = () => useContext(EffectsContext);
