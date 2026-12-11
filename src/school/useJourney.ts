import { useEffect, useRef, useState } from "react";
import { journalKey, restoreJournal, type JournalEntry } from "./journeyModel";
export function useJourney(grade: number) {
  const key = journalKey(grade);
  const memory = useRef<JournalEntry[]>([]);
  const read = () => {
    try {
      return restoreJournal(JSON.parse(localStorage.getItem(key) || "[]"));
    } catch {
      return memory.current;
    }
  };
  const [entries, setEntries] = useState<JournalEntry[]>(read);
  const [warning, setWarning] = useState("");
  useEffect(() => {
    setEntries(read());
    const sync = () => setEntries(read());
    window.addEventListener("school-journey", sync);
    return () => window.removeEventListener("school-journey", sync);
  }, [key]);
  function add(entry: Omit<JournalEntry, "id" | "at">, identity?: string) {
    if (identity && read().some((e) => e.id === identity)) return;
    const next = restoreJournal([
      ...read(),
      { ...entry, id: identity || crypto.randomUUID(), at: Date.now() },
    ]);
    memory.current = next;
    setEntries(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event("school-journey"));
    } catch {
      setWarning(
        "Storage unavailable: this entry lasts only while this panel is open.",
      );
    }
  }
  return { entries, add, warning };
}
