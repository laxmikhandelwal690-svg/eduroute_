import { COLLEGE_DEMO_MODE, COLLEGE_DEMO_TOKEN_PREFIX } from "./collegeMode";
import { saveAuthSession, type UserRole } from "./rbacAuth";
import { saveUserProfile } from "./userProfile";
/** Deliberately accepts no password: demo credentials must never be stored or sent. */
export function enterCollegeDemo(
  role: UserRole = "student",
  identifier = "",
  name = "",
) {
  if (!COLLEGE_DEMO_MODE) throw new Error("College demo access is disabled.");
  const user = {
    id: `college-preview-${role}`,
    name: name.trim().slice(0, 80) || `Demo ${role}`,
    email: identifier.trim().slice(0, 160) || "demo@example.invalid",
    role,
    verificationStatus: "verified", // Local UI access only; not server verification.
    ...(role === "college" ? { institutionName: "Demo College" } : {}),
  };
  saveAuthSession(`${COLLEGE_DEMO_TOKEN_PREFIX}${role}`, user);
  saveUserProfile({ name: user.name, email: user.email });
}
