import { useEffect, useRef, useState } from "react";
import type { VisualLesson } from "./visualLessonModel";
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult:
    | ((event: {
        results: ArrayLike<ArrayLike<{ transcript: string }>>;
      }) => void)
    | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  abort: () => void;
};
type RecognitionConstructor = new () => Recognition;
export function useBrowserTutor() {
  const [playing, setPlaying] = useState(false),
    [paused, setPaused] = useState(false),
    [listening, setListening] = useState(false),
    [notice, setNotice] = useState("");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const generation = useRef(0);
  const ownsSpeech = useRef(false);
  const mic = useRef<Recognition | null>(null);
  const supported =
    typeof window !== "undefined" &&
    typeof window.speechSynthesis?.speak === "function" &&
    typeof window.SpeechSynthesisUtterance === "function";
  const RecognitionAPI =
    typeof window === "undefined"
      ? undefined
      : (
          window as unknown as {
            SpeechRecognition?: RecognitionConstructor;
            webkitSpeechRecognition?: RecognitionConstructor;
          }
        ).SpeechRecognition ||
        (
          window as unknown as {
            webkitSpeechRecognition?: RecognitionConstructor;
          }
        ).webkitSpeechRecognition;
  function stop() {
    generation.current++;
    if (supported && ownsSpeech.current) window.speechSynthesis.cancel();
    ownsSpeech.current = false;
    setPlaying(false);
    setPaused(false);
  }
  useEffect(() => {
    if (!supported) return;
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    return () =>
      window.speechSynthesis.removeEventListener("voiceschanged", load);
  }, [supported]);
  useEffect(
    () => () => {
      generation.current++;
      if (supported && ownsSpeech.current) window.speechSynthesis.cancel();
      if (mic.current) {
        mic.current.onresult = null;
        mic.current.onerror = null;
        mic.current.onend = null;
        mic.current.abort();
      }
    },
    [supported],
  );
  function narrate(
    lesson: VisualLesson,
    start: number,
    lang: "en" | "hi",
    onStep: (step: number) => void,
    singleStep = false,
  ) {
    if (!supported) {
      setNotice(
        "Voice Tutor is unavailable in this browser. Read the steps below.",
      );
      return;
    }
    stop();
    const id = generation.current;
    ownsSpeech.current = true;
    setPlaying(true);
    setPaused(false);
    const voice = voices.find((v) => v.lang.toLowerCase().startsWith(lang));
    setNotice(
      voice
        ? ""
        : `${lang === "hi" ? "Hindi" : "English"} voice not listed; your browser may use its default voice. Text is always available.`,
    );
    function speak(step: number) {
      if (generation.current !== id) return;
      onStep(step);
      const utterance = new SpeechSynthesisUtterance(
        `${lesson.steps[step].title[lang]}. ${lesson.steps[step].explanation[lang]}`,
      );
      utterance.lang = lang === "hi" ? "hi-IN" : "en-IN";
      if (voice) utterance.voice = voice;
      utterance.rate = 0.9;
      utterance.onend = () => {
        if (generation.current !== id) return;
        if (!singleStep && step < 2) speak(step + 1);
        else {
          ownsSpeech.current = false;
          setPlaying(false);
          setPaused(false);
        }
      };
      utterance.onerror = () => {
        if (generation.current !== id) return;
        ownsSpeech.current = false;
        setPlaying(false);
        setPaused(false);
        setNotice("Narration stopped. You can continue using the text steps.");
      };
      window.speechSynthesis.speak(utterance);
    }
    speak(start);
  }
  function pause() {
    if (supported && playing) {
      window.speechSynthesis.pause();
      setPaused(true);
    }
  }
  function resume() {
    if (supported && playing) {
      window.speechSynthesis.resume();
      setPaused(false);
    }
  }
  function startMic(lang: "en" | "hi", onText: (text: string) => void) {
    if (!RecognitionAPI) {
      setNotice("Voice input is unavailable here. Type your topic instead.");
      return;
    }
    if (mic.current) {
      mic.current.onend = null;
      mic.current.onerror = null;
      mic.current.onresult = null;
      mic.current.abort();
    }
    const recognition = new RecognitionAPI();
    mic.current = recognition;
    recognition.lang = lang === "hi" ? "hi-IN" : "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      onText(event.results[0]?.[0]?.transcript?.slice(0, 400) || "");
      setListening(false);
    };
    recognition.onerror = () => {
      setListening(false);
      setNotice(
        "Microphone unavailable or permission denied. Please type instead.",
      );
    };
    recognition.onend = () => setListening(false);
    try {
      stop();
      recognition.start();
      setListening(true);
      setNotice(
        "Listening… Your browser may use an online speech service. Nothing is submitted until you press Explain.",
      );
    } catch {
      setListening(false);
      setNotice("Microphone could not start. Please type your topic.");
    }
  }
  function stopMic() {
    mic.current?.abort();
    setListening(false);
  }
  return {
    playing,
    paused,
    listening,
    notice,
    supported,
    micSupported: !!RecognitionAPI,
    narrate,
    pause,
    resume,
    stop,
    startMic,
    stopMic,
  };
}
