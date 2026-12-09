/**
 * ⏸️ TEMPORARY MASTER SWITCH (PR review / demo mode)
 * -----------------------------------------------
 * Set to `false` to run the entire app WITHOUT backend or database:
 *  - Sign in / Sign up accept anything (no credential / DB / API check)
 *  - All API requests short-circuit before touching the network
 *  - Buddy, profile dashboard fall back to their local stores
 *  - Social (OAuth) buttons show a friendly "temporarily disabled" message
 *
 * NOTHING is deleted — every original code path remains below its guard.
 * To restore full wiring later: flip this flag back to `true`.
 *
 * NOTE: the explicit `boolean` annotation matters — it keeps TypeScript from
 * treating the guarded-off code as statically unreachable (which would
 * disable catch-variable narrowing in the auth flows and add tsc errors).
 */
export const BACKEND_ENABLED: boolean = false;
