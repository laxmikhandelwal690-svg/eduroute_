import { useEffect, useState } from "react";
import { useSchool } from "./SchoolState";
import {
  activeProfile,
  ACTIVE_PROFILE,
  PROFILE_INDEX,
  schoolStorageKey,
  journalKey,
  restoreJournal,
  validateBackup,
} from "./journeyModel";
import { useJourney } from "./useJourney";
type Profile = { id: string; name: string };
function profiles(): Profile[] {
  try {
    const raw = JSON.parse(localStorage.getItem(PROFILE_INDEX) || "[]");
    return Array.isArray(raw)
      ? raw
          .filter(
            (p) =>
              p && /^[a-z0-9-]{1,80}$/.test(p.id) && typeof p.name === "string",
          )
          .slice(0, 12)
      : [];
  } catch {
    return [];
  }
}
function download(name: string, data: unknown) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export default function SchoolTools() {
  const { session } = useSchool();
  const { add } = useJourney(session.grade);
  const [list, setList] = useState(profiles);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [report, setReport] = useState("");
  const [online, setOnline] = useState(navigator.onLine);
  const [offline, setOffline] = useState("Not enabled");
  const [large, setLarge] = useState(false);
  const [motion, setMotion] = useState(false);
  const [contrast, setContrast] = useState(false);
  useEffect(() => {
    if ("serviceWorker" in navigator && navigator.serviceWorker.controller)
      setOffline("Ready: School core activities are saved for offline use.");
    const change = () => setOnline(navigator.onLine);
    window.addEventListener("online", change);
    window.addEventListener("offline", change);
    return () => {
      window.removeEventListener("online", change);
      window.removeEventListener("offline", change);
    };
  }, []);
  useEffect(() => {
    try {
      const p = JSON.parse(
        localStorage.getItem("eduroute-school-accessibility") || "{}",
      );
      setLarge(!!p.large);
      setMotion(!!p.motion);
      setContrast(!!p.contrast);
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("school-large-text", large);
    document.documentElement.classList.toggle("school-reduced-motion", motion);
    document.documentElement.classList.toggle("school-high-contrast", contrast);
    try {
      localStorage.setItem(
        "eduroute-school-accessibility",
        JSON.stringify({ large, motion, contrast }),
      );
    } catch {}
  }, [large, motion, contrast]);
  function switchProfile(id: string) {
    try {
      if (id) localStorage.setItem(ACTIVE_PROFILE, id);
      else localStorage.removeItem(ACTIVE_PROFILE);
      window.location.assign("/school");
    } catch {
      setMessage("Storage is unavailable. Cannot switch profiles safely.");
    }
  }
  async function enableOffline() {
    try {
      if (!("serviceWorker" in navigator))
        throw Error("Service workers are not supported here.");
      const registration = await navigator.serviceWorker.register(
        "/school-sw.js",
        { scope: "/school" },
      );
      await Promise.race([
        navigator.serviceWorker.ready,
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Offline setup timed out")), 12000),
        ),
      ]);
      const worker =
        registration.active || registration.waiting || registration.installing;
      if (worker?.state === "activated")
        setOffline("Ready: School core activities are saved for offline use.");
      else {
        setOffline("Saving core activities…");
        worker?.addEventListener("statechange", () => {
          if (worker.state === "activated")
            setOffline(
              "Ready: School core activities are saved for offline use.",
            );
        });
      }
    } catch {
      setOffline(
        "Offline setup failed. Reconnect and retry on the deployed site.",
      );
    }
  }
  return (
    <details className="s-card s-school-tools s-no-print">
      <summary>
        Device tools · profiles, backup, accessibility & content feedback
      </summary>
      <p role="status">
        {online ? "Online" : "Offline"} · Core quizzes, labs, portfolios, and
        revision run locally. Buddy AI needs a network for live answers and
        otherwise uses its offline fallback. External links and college login
        need a connection.
      </p>
      <button className="s-button secondary" onClick={enableOffline}>
        Save School for offline use
      </button>
      <p role="status">{offline}</p>
      <div className="s-two">
        <section>
          <h3>Private device profiles</h3>
          <p>
            Current:{" "}
            <b>
              {list.find((p) => p.id === activeProfile())?.name || "Booth demo"}
            </b>
            . These are local nicknames—not authenticated accounts or cloud
            backups. Anyone using this browser can access them. Avoid real names
            and personal information.
          </p>
          <label className="s-field">
            Switch local profile
            <select
              aria-label="Switch local profile"
              value={activeProfile()}
              onChange={(e) => switchProfile(e.target.value)}
            >
              <option value="">Booth demo</option>
              {list.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
          <label className="s-field">
            New profile nickname
            <input
              maxLength={30}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="For example: Explorer Blue"
            />
          </label>
          <button
            className="s-button secondary"
            disabled={!name.trim() || list.length >= 12}
            onClick={() => {
              try {
                const id = crypto.randomUUID();
                localStorage.setItem(
                  PROFILE_INDEX,
                  JSON.stringify([...list, { id, name: name.trim() }]),
                );
                switchProfile(id);
              } catch {
                setMessage("Storage unavailable: profile was not created.");
              }
            }}
          >
            Create separate profile
          </button>
          {activeProfile() && (
            <button
              className="s-button secondary"
              onClick={() => {
                if (
                  !confirm(
                    "Permanently delete this local profile and its School progress?",
                  )
                )
                  return;
                try {
                  const id = activeProfile();
                  Object.keys(localStorage)
                    .filter((k) =>
                      k.startsWith(`eduroute-personal-school-${id}-`),
                    )
                    .forEach((k) => localStorage.removeItem(k));
                  const next = list.filter((p) => p.id !== id);
                  localStorage.setItem(PROFILE_INDEX, JSON.stringify(next));
                  setList(next);
                  switchProfile("");
                } catch {
                  setMessage("Could not delete profile.");
                }
              }}
            >
              Delete this profile
            </button>
          )}
          <p>
            Reset Booth Demo clears demo data only and returns to demo mode.
            Personal profiles are preserved.
          </p>
        </section>
        <section>
          <h3>Backup / restore current profile</h3>
          <p>
            Downloads contain local learning activity and your writing. Store
            privately. Imports replace this profile only; college data is never
            imported.
          </p>
          <button
            className="s-button secondary"
            onClick={() => {
              try {
                const journals = Object.fromEntries(
                  [6, 7, 8, 9, 10, 11, 12].map((g) => [
                    g,
                    restoreJournal(
                      JSON.parse(localStorage.getItem(journalKey(g)) || "[]"),
                    ),
                  ]),
                );
                download("eduroute-school-backup.json", {
                  version: 1,
                  session,
                  journals,
                });
                setMessage("Backup downloaded. Keep it private.");
              } catch {
                setMessage("Could not export backup.");
              }
            }}
          >
            Export School backup
          </button>
          <label className="s-field">
            Import School backup
            <input
              type="file"
              accept="application/json,.json"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                try {
                  if (file.size > 2000000)
                    throw Error("File too large. Maximum 2 MB.");
                  const raw = JSON.parse(await file.text());
                  if (!validateBackup(raw))
                    throw Error("This is not a supported School backup.");
                  if (
                    !confirm(
                      "Replace current local profile progress with this backup?",
                    )
                  )
                    return;
                  const changes: [string, string][] = [
                    [schoolStorageKey(), JSON.stringify(raw.session)],
                    ...[6, 7, 8, 9, 10, 11, 12].map(
                      (g) =>
                        [
                          journalKey(g),
                          JSON.stringify(restoreJournal(raw.journals[g])),
                        ] as [string, string],
                    ),
                  ];
                  const old = changes.map(
                    ([k]) => [k, localStorage.getItem(k)] as const,
                  );
                  try {
                    for (const [k, v] of changes) localStorage.setItem(k, v);
                  } catch (error) {
                    for (const [k, v] of old) {
                      if (v === null) localStorage.removeItem(k);
                      else localStorage.setItem(k, v);
                    }
                    throw error;
                  }
                  window.location.assign("/school/dashboard");
                } catch (error) {
                  setMessage(
                    error instanceof Error
                      ? error.message
                      : "Import failed; existing progress was not replaced.",
                  );
                } finally {
                  e.target.value = "";
                }
              }}
            />
          </label>
        </section>
      </div>
      <fieldset>
        <legend>Accessibility preferences</legend>
        {[
          [large, setLarge, "Larger text"],
          [motion, setMotion, "Reduce animation"],
          [contrast, setContrast, "Higher contrast"],
        ].map(([value, set, label]) => (
          <label className="s-block" key={label as string}>
            <input
              type="checkbox"
              checked={value as boolean}
              onChange={(e) => (set as (b: boolean) => void)(e.target.checked)}
            />
            {label as string}
          </label>
        ))}
        <p>
          All new tasks support keyboard controls. Radar values are also
          provided as text. Your operating system’s reduced-motion setting is
          respected.
        </p>
      </fieldset>
      <h3>Content quality & feedback</h3>
      <p>
        Discovery content revision: 10 December 2026. Examples are educational
        simplifications. College examples remain fictional; always verify
        eligibility on official institution websites.
      </p>
      <details>
        <summary>Wonder-fact reading sources</summary>
        <ul>
          <li>
            <a
              href="https://www.britannica.com/art/animation"
              target="_blank"
              rel="noreferrer"
            >
              Britannica: animation and sequential images
            </a>
          </li>
          <li>
            <a
              href="https://spaceplace.nasa.gov/"
              target="_blank"
              rel="noreferrer"
            >
              NASA Space Place: space exploration
            </a>
          </li>
          <li>
            <a
              href="https://www.britannica.com/topic/hydroponics"
              target="_blank"
              rel="noreferrer"
            >
              Britannica: hydroponics
            </a>
          </li>
          <li>
            <a
              href="https://www.britannica.com/technology/computer"
              target="_blank"
              rel="noreferrer"
            >
              Britannica: computers and instructions
            </a>
          </li>
          <li>
            Money and sharing examples use arithmetic models, not investment
            advice.
          </li>
        </ul>
        <p>
          Reading references, not endorsements. Links require internet access.
        </p>
      </details>
      <label className="s-field">
        Report a confusing question
        <textarea
          maxLength={1000}
          value={report}
          onChange={(e) => setReport(e.target.value)}
          placeholder="Include the activity title and what was unclear. No personal details."
        />
      </label>
      <button
        className="s-button secondary"
        disabled={!report.trim()}
        onClick={() => {
          add({
            kind: "report",
            title: "Content feedback",
            detail: report.trim(),
            selfReported: true,
          });
          download("eduroute-content-feedback.json", {
            grade: session.grade,
            page: location.pathname,
            feedback: report.trim(),
          });
          setReport("");
          setMessage(
            "Feedback saved locally and downloaded. It was NOT sent to a team; share the file with your teacher or maintainer.",
          );
        }}
      >
        Save / download feedback
      </button>
      <p role="status">{message}</p>
    </details>
  );
}
