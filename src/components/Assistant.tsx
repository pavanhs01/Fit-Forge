import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Mic, Send, Sparkles, Square, Timer, Volume2, VolumeX, X } from "lucide-react";
import { useApp } from "@/lib/store";
import { runCommand } from "@/lib/assistant";
import { cn } from "@/utils/cn";

const SUGGESTIONS = ["Play Tree Pose", "Unmark Push-Ups", "Add a meal", "My nutrition today"];

type Msg = { role: "user" | "assistant"; text: string };
type Phase = "idle" | "listening" | "thinking" | "speaking";

interface SR {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}
const getSR = (): (new () => SR) | undefined => {
  const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

export function Assistant() {
  const app = useApp();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [voice, setVoice] = useState(true);
  const [interim, setInterim] = useState("");
  const [error, setError] = useState("");
  const [remaining, setRemaining] = useState<number | null>(null);
  const timerEnd = useRef<number | null>(null);
  const subject = useRef<string | undefined>(undefined);
  const log = useRef<HTMLDivElement>(null);
  const rec = useRef<SR | null>(null);
  const canListen = !!getSR();

  const speak = (t: string) => {
    if (!voice || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.onend = () => setPhase("idle");
    u.onerror = () => setPhase("idle");
    setPhase("speaking");
    window.speechSynthesis.speak(u);
  };

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [msgs, interim]);

  useEffect(
    () => () => {
      rec.current?.stop();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    },
    [],
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      if (timerEnd.current === null) return;
      const left = Math.max(0, Math.ceil((timerEnd.current - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) {
        timerEnd.current = null;
        setMsgs((m) => [...m, { role: "assistant", text: "Your timer is finished." }]);
        setOpen(true);
        speak("Your timer is finished.");
      }
    }, 250);
    return () => window.clearInterval(id);
  });

  const send = (raw: string) => {
    const t = raw.trim();
    if (!t) return;
    setError("");
    setMsgs((m) => [...m, { role: "user" as const, text: t }].slice(-60));
    setPhase("thinking");
    const r = runCommand(t, { state: app.state, dispatch: app.dispatch as never, weeklyProgress: app.weeklyProgress, fitnessScore: app.fitnessScore }, subject.current);
    if (r.subject) subject.current = r.subject;
    if (r.cancelTimer) {
      timerEnd.current = null;
      setRemaining(null);
    }
    if (r.timerSeconds) {
      timerEnd.current = Date.now() + r.timerSeconds * 1000;
      setRemaining(r.timerSeconds);
    }
    setMsgs((m) => [...m, { role: "assistant", text: r.reply }]);
    if (r.navigateTo) nav(r.navigateTo);
    setPhase("idle");
    speak(r.reply);
  };

  const listen = () => {
    if (phase === "listening") {
      rec.current?.stop();
      return;
    }
    const SRC = getSR();
    if (!SRC) return;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    const r = new SRC();
    r.lang = "en-US";
    r.continuous = false;
    r.interimResults = true;
    let final = "";
    r.onresult = (e) => {
      const parts = Array.from(e.results);
      const t = parts.map((p) => p[0]?.transcript ?? "").join(" ").trim();
      setInterim(t);
      if (parts.every((p) => p.isFinal)) final = t;
    };
    r.onerror = (e) => {
      setError(e.error === "not-allowed" ? "Microphone access is blocked. Allow it in your browser settings or type below." : "Voice input stopped. Try again or type below.");
    };
    r.onend = () => {
      setInterim("");
      setPhase("idle");
      if (final) send(final);
    };
    rec.current = r;
    setPhase("listening");
    try {
      r.start();
    } catch {
      setPhase("idle");
    }
  };

  const close = () => {
    rec.current?.stop();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setPhase("idle");
    setOpen(false);
  };

  const status = phase === "listening" ? "Listening… tap mic to stop" : phase === "speaking" ? "Speaking…" : phase === "thinking" ? "Working…" : "Tutorials, tracking, and timers";

  return (
    <>
      <motion.button
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-5 right-5 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-clay text-onclay shadow-[0_14px_30px_-10px_var(--clay)] ring-4 ring-paper transition-transform hover:scale-105"
        aria-label={open ? "Close FitForge assistant" : "Open FitForge assistant"}
        aria-expanded={open}
      >
        {open ? <X className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="FitForge Assistant"
            className="fixed bottom-24 right-5 z-[70] flex max-h-[calc(100dvh-8rem)] w-[24rem] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-[var(--shadow-pop)]"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <p className="display text-2xl leading-none text-ink">FitForge Assistant</p>
                <p className="eyebrow mt-2 text-[10px]" role="status">
                  {status}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setVoice((v) => !v);
                    if (voice && "speechSynthesis" in window) window.speechSynthesis.cancel();
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-ink2 hover:bg-sunken hover:text-ink"
                  aria-label={voice ? "Mute assistant voice" : "Enable assistant voice"}
                  aria-pressed={!voice}
                >
                  {voice ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </button>
                <button type="button" onClick={close} className="flex h-9 w-9 items-center justify-center rounded-full text-ink2 hover:bg-sunken hover:text-ink" aria-label="Close assistant">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {remaining !== null && (
              <div role="timer" className="flex items-center gap-2 bg-claysoft px-5 py-2.5 text-sm font-semibold text-clay">
                <Timer className="h-4 w-4" />
                <span className="num">{remaining === 0 ? "Timer complete" : `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")} remaining`}</span>
                <button
                  type="button"
                  className="ml-auto"
                  aria-label="Cancel timer"
                  onClick={() => {
                    timerEnd.current = null;
                    setRemaining(null);
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <div ref={log} role="log" aria-live="polite" className="min-h-0 max-h-80 flex-1 space-y-2.5 overflow-y-auto px-5 py-4">
              {msgs.length === 0 && (
                <>
                  <p className="text-sm leading-relaxed text-ink2">Play a tutorial, mark or unmark completion, or add a meal to Nutrition. After looking up a pose, try “how do I do it”.</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {SUGGESTIONS.map((s) => (
                      <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-linestrong px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-clay hover:text-clay">
                        {s}
                      </button>
                    ))}
                  </div>
                </>
              )}
              {msgs.map((m, i) => (
                <div key={i} className={cn("max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed", m.role === "user" ? "ml-auto rounded-br-md bg-ink text-paper" : "rounded-bl-md bg-sunken text-ink")}>
                  {m.text}
                </div>
              ))}
              {interim && <p className="text-xs italic text-ink2">{interim}</p>}
              {error && (
                <p className="text-xs font-medium text-rose" role="alert">
                  {error}
                </p>
              )}
              {!canListen && <p className="text-xs text-ink2">Voice input is unavailable in this browser. All commands work by typing.</p>}
            </div>

            {phase === "speaking" && (
              <button
                type="button"
                onClick={() => {
                  window.speechSynthesis.cancel();
                  setPhase("idle");
                }}
                className="mx-5 mb-2 flex items-center gap-2 text-xs font-medium text-ink2 hover:text-ink"
              >
                <Square className="h-3 w-3" /> Stop speaking
              </button>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const t = text;
                setText("");
                send(t);
              }}
              className="flex items-center gap-2 border-t border-line p-3"
            >
              {canListen && (
                <button
                  type="button"
                  onClick={listen}
                  aria-label={phase === "listening" ? "Stop listening" : "Speak a command"}
                  className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors", phase === "listening" ? "bg-rose text-paper" : "bg-sunken text-ink hover:bg-line")}
                >
                  {phase === "listening" ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </button>
              )}
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a command…" aria-label="Assistant command" className="field min-w-0 flex-1 !rounded-full !py-2.5" />
              <button type="submit" disabled={!text.trim()} aria-label="Send" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-clay text-onclay transition-opacity hover:bg-clayhover disabled:opacity-40">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
