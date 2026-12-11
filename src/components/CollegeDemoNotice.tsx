import { useLocation } from "react-router-dom";
import { COLLEGE_DEMO_MODE } from "../utils/collegeMode";
export function CollegeDemoNotice() {
  const { pathname } = useLocation();
  if (
    !COLLEGE_DEMO_MODE ||
    pathname === "/" ||
    pathname.startsWith("/school") ||
    pathname.startsWith("/college-discovery")
  )
    return null;
  return (
    <div
      role="status"
      style={{
        position: "relative",
        zIndex: 60,
        padding: "8px 16px",
        background: "#422b08",
        color: "#fff1c2",
        fontSize: 13,
        textAlign: "center",
      }}
    >
      College demo mode · Authentication checks and backend/database calls are
      paused. Local demo data only; do not enter real credentials.
    </div>
  );
}
