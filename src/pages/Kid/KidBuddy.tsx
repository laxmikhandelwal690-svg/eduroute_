import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, Sparkles } from 'lucide-react';

import { cn } from '../../utils/cn';
import { getAuthUser } from '../../utils/rbacAuth';
import { sendBuddyMessage } from '../../services/buddyApi';
import { KidPage, staggerItem, useKidAge } from './parts';
import { kidBuddyFallback } from './buddyReplies';

/**
 * Kid section — AI Buddy chat.
 * Uses the platform's real Buddy API (with its built-in local fallback).
 * When the API is in limited/offline mode we swap in the kid-safe
 * local responder and say so honestly.
 */

type ChatMsg = { id: number; role: 'user' | 'assistant'; text: string; offline?: boolean };

const SUGGESTIONS: Record<string, string[]> = {
  magic: ['Tell me a story 📖', 'Sing a rhyme 🎵', 'Why is the sky blue?'],
  junior: ['Why do plants grow?', 'Help with 12 × 8', 'Tell me about dinosaurs'],
  explorer: ['How does photosynthesis work?', 'Give me a quiz question', 'What is gravity?'],
  excellence: ["Explain Newton's laws", 'Tips for board exams', 'What is a quadratic equation?'],
  senior: ['Career options after PCM', 'Make a study plan', 'Explain Ohm’s law'],
};

export const KidBuddy = () => {
  const group = useKidAge();
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 0,
      role: 'assistant',
      text:
        group.navDensity === 'cozy'
          ? "Hi! I'm your learning buddy 🧸 Ask me anything — a story, a rhyme, or a school question!"
          : "Hey! I'm your learning buddy. Ask me about any subject, or pick a suggestion below — I'll explain it step by step.",
    },
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, busy]);

  const send = async (raw: string) => {
    const message = raw.trim();
    if (!message || busy) return;
    setInput('');
    setMessages((prev) => [...prev, { id: nextId.current++, role: 'user', text: message }]);
    setBusy(true);
    try {
      const userId = getAuthUser()?.id || 'kid-local';
      const res = await sendBuddyMessage({ userId, message, language: 'english' });
      const apiText = typeof res?.reply === 'string' ? res.reply : '';
      const limited = !res?.ok || /limited mode/i.test(apiText);
      setMessages((prev) => [
        ...prev,
        {
          id: nextId.current++,
          role: 'assistant',
          text: limited ? kidBuddyFallback(message, group.key) : apiText,
          offline: limited || undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: nextId.current++, role: 'assistant', text: kidBuddyFallback(message, group.key), offline: true },
      ]);
    } finally {
      setBusy(false);
    }
  };

  const suggestions = SUGGESTIONS[group.key] ?? SUGGESTIONS.junior;

  return (
    <KidPage className="flex h-[calc(100vh-140px)] max-w-3xl flex-col">
      {/* Header */}
      <motion.div variants={staggerItem} className="flex items-center gap-3">
        <span
          className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl text-white shadow-md"
          style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
          aria-hidden
        >
          {group.navDensity === 'cozy' ? '🧸' : '🤖'}
        </span>
        <div>
          <h1 className="text-xl font-black tracking-tight sm:text-2xl">Buddy</h1>
          <p className="text-xs font-bold" style={{ color: group.accent }}>
            {group.navDensity === 'cozy' ? 'Your playful learning friend' : 'Your AI study companion'}
          </p>
        </div>
      </motion.div>

      {/* Messages */}
      <motion.div
        variants={staggerItem}
        className="mt-4 flex-1 space-y-3 overflow-y-auto rounded-3xl border border-slate-200/80 bg-white/70 p-4 dark:border-white/10 dark:bg-slate-900/70"
      >
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}
          >
            <div
              className={cn(
                'max-w-[85%] rounded-2xl px-4 py-3 text-sm font-medium leading-relaxed shadow-sm',
                msg.role === 'user'
                  ? 'rounded-br-md text-white'
                  : 'rounded-bl-md border border-slate-100 bg-white text-slate-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200',
              )}
              style={
                msg.role === 'user'
                  ? { background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }
                  : undefined
              }
            >
              {msg.role === 'assistant' && (
                <span className="mb-1 flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider" style={{ color: group.accent }}>
                  <Bot className="h-3.5 w-3.5" aria-hidden /> Buddy
                  {msg.offline && <span className="font-bold text-slate-400">· offline tip</span>}
                </span>
              )}
              <span className="whitespace-pre-wrap">{msg.text}</span>
            </div>
          </motion.div>
        ))}

        {busy && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 px-2 text-sm font-bold text-slate-400">
            <Sparkles className="h-4 w-4 animate-pulse" style={{ color: group.accent }} aria-hidden />
            Buddy is thinking…
          </motion.div>
        )}
        <div ref={bottomRef} />
      </motion.div>

      {/* Suggestions */}
      <div className="mt-3 flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => send(s)}
            disabled={busy}
            className="rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-black text-slate-600 transition hover:border-slate-300 disabled:opacity-50 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Composer */}
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void send(input);
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={group.navDensity === 'cozy' ? 'Ask Buddy anything…' : 'Ask anything about your studies…'}
          aria-label="Message Buddy"
          className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold outline-none ring-[var(--kid-accent)]/40 focus:ring-2 dark:border-white/10 dark:bg-slate-900"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          aria-label="Send message"
          className="flex h-[50px] w-[50px] items-center justify-center rounded-2xl text-white shadow-md disabled:opacity-50"
          style={{ background: `linear-gradient(135deg, ${group.accent}, ${group.accentDeep})` }}
        >
          <Send className="h-5 w-5" />
        </button>
      </form>
    </KidPage>
  );
};

export default KidBuddy;
