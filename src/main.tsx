import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import "./index.css";
import { App } from "./App";
import { SoundProvider } from "./contexts/SoundContext";
import { ThemeProvider } from "./contexts/ThemeContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <SoundProvider>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </SoundProvider>
    </MotionConfig>
  </StrictMode>
);
