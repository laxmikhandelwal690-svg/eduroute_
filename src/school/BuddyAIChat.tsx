import { useEffect, useRef, useState } from "react";
import { Bot, Send, WifiOff } from "lucide-react";
import { useSchool } from "./SchoolState";
import { SchoolDialog } from "./SchoolUI";
import { buddyFallback } from "./buddyFallback";
type Message = { role: "user" | "assistant"; content: string; source?: string };
export default function BuddyAIChat() {
  const { session, buddyPrompt, setBuddyOpen } = useSchool();
  const senior = session.grade >= 11;
  const [text, setText] = useState(buddyPrompt);
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  const request = useRef<AbortController | null>(null);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, busy]);
  async function send() {
    const message = text.trim();
    if (!message || inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setText("");
    setMessages((previous) => [
      ...previous,
      { role: "user", content: message },
    ]);
    const controller = new AbortController();
    request.current = controller;
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const work = async () => {
        const response = await fetch("/api/school-buddy", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message,
            grade: session.grade,
            stream: session.stream,
          }),
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Buddy unavailable");
        const data = await response.json();
        if (typeof data.reply !== "string" || !data.reply.trim())
          throw new Error("Invalid response");
        return {
          reply: data.reply as string,
          source: "Live AI · can make mistakes",
        };
      };
      const result = await Promise.race([
        work(),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => {
            controller.abort();
            reject(new Error("Timeout"));
          }, 4000);
        }),
      ]);
      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: result.reply, source: result.source },
      ]);
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: buddyFallback(message, senior),
          source: "Offline demo · pre-cached guidance",
        },
      ]);
    } finally {
      if (timer) clearTimeout(timer);
      inFlight.current = false;
      setBusy(false);
    }
  }
  return (
    <SchoolDialog
      drawer
      title="Buddy AI · School"
      close={() => setBuddyOpen(false)}
    >
      <div className="s-persona">
        <Bot size={22} />
        <span>
          {senior
            ? "Mode: Strict Exam Strategist"
            : "Mode: Socratic Game Master (Direct Answers Locked)"}
        </span>
      </div>
      <p className="s-small">
        <WifiOff size={14} /> Wi-Fi protection: pre-cached guidance after 4
        seconds. No name or phone number needed. Do not share personal details.
        Live requests send your message, grade and stream to the AI provider.
      </p>
      <div
        className="s-messages"
        role="log"
        aria-label="Buddy conversation"
        aria-live="polite"
      >
        {!messages.length && (
          <div className="s-message assistant">
            <b>Buddy</b>
            <p>
              {senior
                ? "Bring one formula, error, or exam strategy question. We will find your next step."
                : "Ready for a hint? Tell me what you tried, or paste your debate argument."}
            </p>
          </div>
        )}
        {messages.map((message, i) => (
          <div className={`s-message ${message.role}`} key={i}>
            <b>{message.role === "user" ? "You" : "Buddy"}</b>
            <p>{message.content}</p>
            {message.source && <small>{message.source}</small>}
          </div>
        ))}
        {busy && (
          <p className="s-small">
            Buddy is thinking… offline protection is ready.
          </p>
        )}
        <div ref={end} />
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send();
        }}
      >
        <label className="s-label" htmlFor="buddy-message">
          Ask a question or submit your debate
        </label>
        <textarea
          id="buddy-message"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={2000}
          placeholder="Help me think through…"
          required
        />
        <button
          className="s-button"
          disabled={busy || !text.trim()}
          type="submit"
        >
          <Send size={16} /> {busy ? "Thinking…" : "Send to Buddy"}
        </button>
      </form>
    </SchoolDialog>
  );
}
