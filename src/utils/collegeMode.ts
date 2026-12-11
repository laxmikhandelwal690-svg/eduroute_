/// <reference types="vite/client" />
/** Temporary College demo wiring. PR previews opt in in netlify.toml; live production stays unchanged. */
export const COLLEGE_DEMO_MODE =
  import.meta.env.VITE_COLLEGE_DEMO_MODE === "true" ||
  (import.meta.env.VITE_COLLEGE_DEMO_MODE === undefined && import.meta.env.DEV);
export const COLLEGE_DEMO_TOKEN_PREFIX = "college-preview-demo:";
