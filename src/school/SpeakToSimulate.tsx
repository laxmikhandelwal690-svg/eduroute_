import { useRef, useState } from "react";
import { Mic, MicOff, Send } from "lucide-react";
import { parseVoiceIntent, describeIntent, type VoiceIntent } from "./voiceIntentModel";

type Props = {
  language: "en" | "hi";
  placeholder?: string;
  examples: string;
  onIntent: (intent: VoiceIntent, raw: string) => string | void;
  onRun?: () => void;
  onReset?: () => void;
};

export default function SpeakToSimulate({ language, placeholder, examples, onIntent, onRun, onReset }: Props) {
  const hi = language === "hi";
  const say = (en: string, h: string) => (hi ? h : en);
  const [text, setText] = useState("");
  const [feedback, setFeedback] = useState("");
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  function speak(message: string) {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(message);
      u.lang = hi ? "hi-IN" : "en-IN";
      u.rate = 0.95;
      window.speechSynthesis.speak(u);
    } catch {
      // text feedback is enough
    }
  }

  function apply(raw: string) {
    const command = raw.trim();
    if (!command) return;
    const intent = parseVoiceIntent(command);
    const custom = onIntent(intent, command);
    const message = custom || describeIntent(intent, language);
    setFeedback(message);
    speak(message);
  }

  function startListening() {
    const Ctor = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!Ctor) {
      setFeedback(say("Voice input unavailable here. Type a command instead.", "Voice input yahan unavailable hai. Command type karo."));
      return;
    }
    try {
      recognitionRef.current?.abort?.();
      const rec = new Ctor();
      recognitionRef.current = rec;
      rec.lang = hi ? "hi-IN" : "en-IN";
      rec.continuous = false;
      rec.interimResults = false;
      rec.onresult = (event: any) => {
        const transcript = event?.results?.[0]?.[0]?.transcript?.slice(0, 160) || "";
        setText(transcript);
        setListening(false);
        if (transcript) apply(transcript);
      };
      rec.onerror = () => { setListening(false); setFeedback(say("Microphone unavailable. Type the command instead.", "Mic unavailable. Command type karo.")); };
      rec.onend = () => setListening(false);
      rec.start();
      setListening(true);
      setFeedback(say("Listening…", "Sun raha hoon…"));
    } catch {
      setListening(false);
      setFeedback(say("Microphone could not start. Type the command instead.", "Mic start nahi hua. Command type karo."));
    }
  }

  return (
    <div className="s-voice-sim" aria-label={say("Speak to Simulate", "Speak to Simulate")}>
      <div className="s-voice-sim-head">
        <span className="s-eyebrow">{say("SPEAK-TO-SIMULATE · EN / HINGLISH", "SPEAK-TO-SIMULATE · EN / HINGLISH")}</span>
        <small>{examples}</small>
      </div>
      <div className="s-voice-sim-row">
        <button type="button" className="s-voice-mic" aria-pressed={listening} aria-label={listening ? say("Stop listening", "Suno band karo") : say("Speak command", "Command bolo")} onClick={() => { if (listening) { recognitionRef.current?.abort?.(); setListening(false); } else startListening(); }}>
          {listening ? <MicOff size={16} /> : <Mic size={16} />}
          {listening ? say("Listening…", "Sun raha…") : say("Speak", "Bolo")}
        </button>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder ?? say("Type a command…", "Command type karo…")} aria-label={say("Simulation command", "Simulation command")} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); apply(text); } }} />
        <button type="button" className="s-button secondary" onClick={() => apply(text)}><Send size={14} /> {say("Apply", "Apply")}</button>
        {onRun && <button type="button" className="s-button secondary" onClick={onRun}>{say("Run", "Run")}</button>}
        {onReset && <button type="button" className="s-text-button" onClick={onReset}>{say("Reset", "Reset")}</button>}
      </div>
      {feedback && <p role="status" className="s-voice-feedback">{feedback}</p>}
    </div>
  );
}
