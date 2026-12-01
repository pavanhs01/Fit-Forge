import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Lock, ShieldCheck, Sparkles } from "lucide-react";
import type { AppState } from "@/lib/types";
import { openAccount, openGuest, type Session } from "@/lib/vault";
import { Btn, Label } from "./ui";
import { Brand } from "./Brand";
import { cn } from "@/utils/cn";

interface SessionCtx {
  guest: boolean;
  saving: boolean;
  error: string;
  lock: () => Promise<void>;
  retry: () => void;
}
const SessionContext = createContext<SessionCtx>({ guest: true, saving: false, error: "", lock: async () => {}, retry: () => {} });
export const useSession = () => useContext(SessionContext);

export function Gate({ children }: { children: (initial: Partial<AppState> | null, persist: (s: AppState) => void) => ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [create, setCreate] = useState(false);
  const [name, setName] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveErr, setSaveErr] = useState("");
  const last = useRef<AppState | null>(null);
  const ticket = useRef(0);

  const persist = useCallback(
    (s: AppState) => {
      if (!session) return;
      last.current = s;
      const t = ++ticket.current;
      setSaving(true);
      session
        .save(s)
        .then(() => {
          if (t === ticket.current) {
            setSaveErr("");
            setSaving(false);
          }
        })
        .catch(() => {
          if (t === ticket.current) {
            setSaving(false);
            setSaveErr("Records could not be saved. Free browser storage, then retry.");
          }
        });
    },
    [session],
  );

  useEffect(() => {
    if (!session || session.guest) return;
    const h = (e: BeforeUnloadEvent) => {
      if (saving || saveErr) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [saving, saveErr, session]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      if (create && pw !== pw2) throw new Error("Passwords do not match.");
      const s = await openAccount(name, pw, create);
      setPw("");
      setPw2("");
      last.current = null;
      setSession(s);
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : "Unable to open this account.");
    } finally {
      setBusy(false);
    }
  }

  async function lock() {
    if (!session) return;
    setBusy(true);
    try {
      await session.flush();
      session.close();
      setSession(null);
      setErr("");
      setName("");
      setPw("");
      setPw2("");
      setCreate(false);
      window.location.hash = "#/";
    } catch {
      setSaveErr("Save failed. Retry saving before locking to avoid losing changes.");
    } finally {
      setBusy(false);
    }
  }

  if (session) {
    return (
      <SessionContext.Provider value={{ guest: session.guest, saving, error: saveErr, lock, retry: () => last.current && persist(last.current) }}>
        <div key={session.id}>{children(session.initial, persist)}</div>
      </SessionContext.Provider>
    );
  }

  return (
    <main className="paper-grid relative grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      {/* editorial panel */}
      <section className="relative hidden flex-col justify-between overflow-hidden border-r border-line p-12 lg:flex xl:p-16">
        <Brand />
        <div>
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span className="text-clay">00</span>
            <span aria-hidden className="h-px w-8 bg-linestrong" />
            Your fitness engine
          </p>
          <h1 className="display text-[5.5rem] text-ink xl:text-[7rem]">
            Train with
            <br />
            <span className="italic text-clay">intent.</span>
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-ink2">Workouts, nutrition, yoga and recovery in one calm, private workspace. Everything is stored encrypted in this browser.</p>
        </div>
        <div className="bento max-w-lg grid-cols-3">
          {[
            ["67", "Exercises"],
            ["20", "Yoga poses"],
            ["10", "Recipes"],
          ].map(([n, l]) => (
            <div key={l} className="cell p-5">
              <div className="display num text-5xl text-ink">{n}</div>
              <div className="eyebrow mt-2">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* form */}
      <section className="flex items-center justify-center p-5 sm:p-10">
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="card w-full max-w-md p-7 sm:p-9"
        >
          <div className="mb-8 lg:hidden">
            <Brand />
          </div>
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-claysoft text-clay">
            {create ? <Sparkles className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
          </div>
          <h2 className="display text-4xl text-ink">{create ? "Create a local account" : "Unlock your FitForge account"}</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink2">Your records stay encrypted in this browser. Each person needs their own account and password. Lock your account before sharing this device.</p>

          <div className="mt-7 space-y-5">
            <div>
              <Label htmlFor="acct">Account name</Label>
              <input id="acct" required autoComplete="username" value={name} onChange={(e) => setName(e.target.value)} className="field" />
            </div>
            <div>
              <Label htmlFor="pw">Password</Label>
              <input id="pw" required type="password" autoComplete={create ? "new-password" : "current-password"} value={pw} onChange={(e) => setPw(e.target.value)} className="field" />
            </div>
            {create && (
              <>
                <div>
                  <Label htmlFor="pw2">Confirm password</Label>
                  <input id="pw2" required type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} className="field" />
                </div>
                <p className="rounded-xl bg-ochresoft p-3.5 text-[13px] leading-relaxed text-ochre">
                  Use a unique password of at least 12 characters. There is no password recovery. Clearing this site’s browser data deletes its accounts and records. Accounts do not sync to other devices.
                </p>
              </>
            )}
            {err && (
              <p role="alert" className="rounded-xl bg-rosesoft p-3.5 text-[13px] font-medium text-rose">
                {err}
              </p>
            )}
            <Btn disabled={busy} size="lg" className="w-full">
              {busy ? "Please wait…" : create ? "Create account" : "Unlock account"}
              {!busy && <ArrowRight className="h-4 w-4" />}
            </Btn>
            <button
              type="button"
              disabled={busy}
              className="w-full text-sm font-semibold text-clay underline-offset-4 hover:underline"
              onClick={() => {
                setCreate(!create);
                setPw("");
                setPw2("");
                setErr("");
              }}
            >
              {create ? "Use an existing account" : "Create a separate account"}
            </button>
          </div>

          <div className="mt-7 border-t border-line pt-6">
            <button
              type="button"
              onClick={() => setSession(openGuest())}
              className={cn("group flex w-full items-center justify-between rounded-2xl border border-line bg-paper px-4 py-3.5 text-left transition-colors hover:border-ink")}
            >
              <span>
                <span className="block text-sm font-semibold text-ink">Continue without an account</span>
                <span className="block text-xs text-ink2">Quick start on this device — not encrypted</span>
              </span>
              <Flame className="h-4 w-4 text-clay transition-transform group-hover:scale-125" />
            </button>
            <p className="mt-4 flex items-center gap-2 text-xs text-ink3">
              <ShieldCheck className="h-3.5 w-3.5" /> AES-256 · PBKDF2 key derivation · nothing leaves your device
            </p>
          </div>
        </motion.form>
      </section>
    </main>
  );
}
