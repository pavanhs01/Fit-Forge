import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Bell, CalendarCheck, Check, Lock, Moon, Ruler, Settings, Sun, Trash2, Volume2, VolumeX, type LucideIcon } from "lucide-react";
import { useApp } from "@/lib/store";
import { chime } from "@/lib/logic";
import type { Settings as S } from "@/lib/types";
import { Btn, IconTile, Modal, PageHeader, Toggle, type Tone } from "@/components/ui";
import { cn } from "@/utils/cn";

function Setting({ icon, tone = "clay", active, title, desc, extra, children }: { icon: LucideIcon; tone?: Tone; active: boolean; title: string; desc: string; extra?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line py-5 last:border-0">
      <div className="flex items-center gap-4">
        <IconTile icon={icon} tone={active ? tone : "ink"} />
        <div>
          <p className="font-semibold text-ink">{title}</p>
          <p className="text-sm text-ink2">{desc}</p>
          {extra}
        </div>
      </div>
      {children}
    </div>
  );
}

export default function SettingsPage() {
  const { state, dispatch, resetApp } = useApp();
  const st = state.settings;
  const [confirmReset, setConfirmReset] = useState(false);
  const [done, setDone] = useState(false);
  const [emailOpen, setEmailOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [emailErr, setEmailErr] = useState("");

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), 1500);
    return () => clearTimeout(t);
  }, [done]);

  const flip = (k: keyof Pick<S, "enforceWorkouts" | "requireCheckIn" | "reminderNotifications" | "soundEffects" | "darkMode">) => {
    dispatch({ type: "UPDATE_SETTINGS", payload: { [k]: !st[k] } });
    if (st.soundEffects && k !== "soundEffects") chime("toggle");
  };

  const enableNotifs = async () => {
    if (!email.includes("@")) {
      setEmailErr("Please enter a valid email address");
      return;
    }
    dispatch({ type: "UPDATE_SETTINGS", payload: { notificationEmail: email } });
    setEmailOpen(false);
    setEmailErr("");
    if ("Notification" in window) {
      const r = await Notification.requestPermission();
      if (r === "granted") {
        dispatch({ type: "UPDATE_SETTINGS", payload: { reminderNotifications: true } });
        new Notification("FitForge", { body: `Welcome! We'll send reminders to ${email}` });
      }
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl space-y-6">
      <PageHeader center index="09" kicker="Preferences" title="Settings" sub="Customize your FitForge experience" />

      <section className="card p-6 sm:p-8">
        <h3 className="eyebrow mb-1 flex items-center gap-2.5 text-ink">
          <Settings className="h-4 w-4 text-ink2" /> App Settings
        </h3>
        <Setting icon={Lock} active={st.enforceWorkouts} title="Enforce Workout Progression" desc="Require completing workouts in order to unlock next ones">
          <Toggle checked={st.enforceWorkouts} onChange={() => flip("enforceWorkouts")} label="Enforce Workout Progression" />
        </Setting>
        <Setting icon={CalendarCheck} active={st.requireCheckIn} title="Require Daily Check-in" desc="Enforce daily wellness check-ins for streak tracking">
          <Toggle checked={st.requireCheckIn} onChange={() => flip("requireCheckIn")} label="Require Daily Check-in" />
        </Setting>
        <Setting
          icon={Bell}
          active={st.reminderNotifications}
          title="Reminder Notifications"
          desc="Get reminded about workouts and check-ins"
          extra={st.notificationEmail && <span className="mt-1 flex items-center gap-1 text-xs font-medium text-sage"><Check className="h-3 w-3" /> {st.notificationEmail}</span>}
        >
          {st.reminderNotifications ? <Toggle checked onChange={() => flip("reminderNotifications")} label="Reminder Notifications" /> : <Btn size="sm" onClick={() => setEmailOpen(true)}>Enable</Btn>}
        </Setting>
        <Setting icon={st.soundEffects ? Volume2 : VolumeX} active={st.soundEffects} title="Sound Effects" desc="Play sounds on workout completion and achievements">
          <Toggle checked={st.soundEffects} onChange={() => flip("soundEffects")} label="Sound Effects" />
        </Setting>
        <Setting icon={st.darkMode ? Moon : Sun} tone={st.darkMode ? "blue" : "ochre"} active title={st.darkMode ? "Dark Mode" : "Light Mode"} desc={st.darkMode ? "Currently using dark theme" : "Currently using light theme"}>
          <Toggle checked={st.darkMode} onChange={() => flip("darkMode")} label="Dark mode" />
        </Setting>
      </section>

      <section className="card p-6 sm:p-8">
        <h3 className="eyebrow mb-5 flex items-center gap-2.5 text-ink">
          <Ruler className="h-4 w-4 text-ink2" /> Units
        </h3>
        <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Units">
          {(["metric", "imperial"] as const).map((u) => (
            <button
              key={u}
              role="radio"
              aria-checked={st.units === u}
              onClick={() => {
                dispatch({ type: "UPDATE_SETTINGS", payload: { units: u } });
                if (st.soundEffects) chime("toggle");
              }}
              className={cn("rounded-2xl border-2 px-4 py-4 font-semibold transition-all", st.units === u ? "border-clay bg-claysoft text-clay" : "border-line bg-paper text-ink2 hover:border-linestrong hover:text-ink")}
            >
              {u === "metric" ? "Metric (kg, cm)" : "Imperial (lbs, ft)"}
            </button>
          ))}
        </div>
      </section>

      <section className="card p-6 sm:p-8">
        <h3 className="eyebrow mb-5 text-ink">Data Management</h3>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-ink">Reset All Data</p>
            <p className="text-sm text-ink2">Clear all your progress and start fresh</p>
          </div>
          <Btn variant="danger" size="sm" onClick={() => setConfirmReset(true)}>
            <Trash2 className="h-4 w-4" /> Reset
          </Btn>
        </div>
      </section>

      <p className="eyebrow pb-4 text-center">FitForge v1.0.0</p>

      <Modal open={emailOpen} onClose={() => setEmailOpen(false)} width="max-w-md" label="Enable notifications">
        <div className="p-7">
          <IconTile icon={Bell} tone="clay" size="lg" className="mb-5" />
          <h3 className="display text-3xl text-ink">Enable Notifications</h3>
          <p className="mb-5 mt-2 text-ink2">Enter your email to receive workout and check-in reminders.</p>
          <label htmlFor="em" className="sr-only">
            Email
          </label>
          <input id="em" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" className="field" />
          {emailErr && <p role="alert" className="mt-2 text-sm font-medium text-rose">{emailErr}</p>}
          <div className="mt-6 flex gap-3">
            <Btn variant="outline" className="flex-1" onClick={() => setEmailOpen(false)}>
              Cancel
            </Btn>
            <Btn className="flex-1" onClick={enableNotifs}>
              Save &amp; Enable
            </Btn>
          </div>
        </div>
      </Modal>

      <Modal open={confirmReset} onClose={() => setConfirmReset(false)} width="max-w-md" label="Confirm reset">
        <div className="p-7 text-center">
          <IconTile icon={AlertTriangle} tone="rose" size="lg" className="mx-auto mb-5" />
          <h3 className="display text-3xl text-ink">Reset All Data?</h3>
          <p className="mb-6 mt-2 text-ink2">This will permanently delete all your progress, workouts, and settings. This action cannot be undone.</p>
          <div className="flex gap-3">
            <Btn variant="outline" className="flex-1" onClick={() => setConfirmReset(false)}>
              Cancel
            </Btn>
            <Btn
              className="flex-1 !bg-rose !text-paper"
              onClick={() => {
                resetApp();
                setConfirmReset(false);
                setDone(true);
                if (st.soundEffects) chime("success");
              }}
            >
              Yes, Reset Everything
            </Btn>
          </div>
        </div>
      </Modal>

      <Modal open={done} onClose={() => setDone(false)} width="max-w-md" label="Reset complete">
        <div className="p-7 text-center">
          <IconTile icon={Check} tone="sage" size="lg" className="mx-auto mb-5" />
          <h3 className="display text-3xl text-ink">Data Reset Complete</h3>
          <p className="mt-2 text-ink2">Reloading app...</p>
        </div>
      </Modal>
    </motion.div>
  );
}
