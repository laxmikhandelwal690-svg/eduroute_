import { COLLEGE_DEMO_MODE, COLLEGE_DEMO_TOKEN_PREFIX } from "./collegeMode";
import { getAuthToken } from "./rbacAuth";
/** College service boundary only. School Buddy and School state are untouched. */
export const collegeFetch: typeof globalThis.fetch = (input, init) => {
  if (
    COLLEGE_DEMO_MODE ||
    getAuthToken().startsWith(COLLEGE_DEMO_TOKEN_PREFIX)
  ) {
    return Promise.reject(
      new Error(
        "College backend is temporarily paused for demo mode. Changes stay on this device.",
      ),
    );
  }
  return globalThis.fetch(input, init);
};
