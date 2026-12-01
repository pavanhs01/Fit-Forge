import { useId, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { BatteryLow, Brain, ChevronDown, ChevronUp, ClipboardList, Droplets, Flame, Frown, Meh, Moon, Save, Smile, Sun, Check, Zap, type LucideIcon } from "lucide-react";
import { useApp } from "@/lib/store";
import type { CheckIn as CI, Mood } from "@/lib/types";
import { Btn, Label, PageHeader, SectionTitle, toneText, type Tone } from "@/components/ui";
import { cn } from "@/utils/cn";

const MOODS: { id: Mood; label: string; icon: LucideIcon; tone: Tone }[] = [
  { id: "great", label: "Great", icon: Sun, tone: "ochre" },
  { id: "good", label: "Good", icon: Smile, tone: "sage" },
  { id: "okay", label: "Okay", icon: Meh, tone: "blue" },
  { id: "tired", label: "Tired", icon: BatteryLow, tone: "clay" },
  { id: "bad", label: "Bad", icon: Frown, tone: "rose" },
];
const moodActive: Record<Tone, string> = {
  ochre: "border-ochre bg-ochresoft text-ochre",
  sage: "border-sage bg-sagesoft text-sage",
  blue: "border-blue bg-bluesoft text-blue",
  clay: "border-clay bg-claysoft text-clay",
  rose: "border-rose bg-rosesoft text-rose",
  ink: "",
};

function Slider({ icon: Icon, tone, label, value, display, min, max, step, onChange, marks }: { icon: LucideIcon; tone: Tone; label: string; value: number; display: ReactNode; min: number; max: number; step: number; onChange: (v: number) => void; marks: string[] }) {
  const id = useId();
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <label htmlFor={id} className="flex items-center gap-2.5 text-sm font-semibold text-ink">
          <Icon className={cn("h-4 w-4", toneText[tone])} aria-hidden />
          {label}
        </label>
        <span className={cn("display num text-3xl leading-none", toneText[tone])}>{display}</span>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} className="h-2 w-full cursor-pointer appearance-none rounded-full bg-sunken accent-clay" />
      <div className="mt-2 flex justify-between font-mono text-[11px] text-ink3">
        {marks.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
}

export default function CheckIn() {
  const { today } = useApp();
  return <Form key={today} today={today} />;
}

function Form({ today }: { today: string }) {
  const { state, dispatch } = useApp();
  const saved = state.checkIn?.date === today ? state.checkIn : null;
  const [mood, setMood] = useState<Mood>(saved?.mood ?? "good");
  const [sleep, setSleep] = useState(saved?.sleep ?? 7);
  const [water, setWater] = useState(saved?.water ?? 1.5);
  const [energy, setEnergy] = useState(saved?.energy ?? 5);
  const [stress, setStress] = useState(saved?.stress ?? 3);
  const [notes, setNotes] = useState(saved?.notes ?? "");
  const [open, setOpen] = useState<string | null>(null);

  const changed = !saved?.completed || mood !== saved?.mood || sleep !== saved?.sleep || water !== saved?.water || energy !== saved?.energy || stress !== saved?.stress || notes !== saved?.notes;
  const isSaved = !!saved?.completed && !changed;
  const history: CI[] = state.checkInHistory.length > 0 ? state.checkInHistory : state.checkIn ? [state.checkIn] : [];

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl space-y-6">
      <PageHeader center index="05" kicker="Wellness" title="Daily" accent="Check-In" sub={saved?.completed ? "You checked in today. Update if needed." : "How are you feeling today? Let's track your wellness."} />

      <div className="card space-y-9 p-6 sm:p-9">
        <fieldset>
          <legend className="mb-4 text-sm font-semibold text-ink">How's your mood today?</legend>
          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {MOODS.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={mood === m.id}
                onClick={() => setMood(m.id)}
                className={cn("flex flex-col items-center gap-2 rounded-2xl border-2 px-1 py-4 transition-all", mood === m.id ? moodActive[m.tone] : "border-line bg-paper text-ink2 hover:border-linestrong hover:text-ink")}
              >
                <m.icon className="h-6 w-6" aria-hidden />
                <span className="text-xs font-semibold">{m.label}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <Slider icon={Moon} tone="blue" label="Sleep Duration" value={sleep} display={`${sleep}h`} min={0} max={12} step={0.5} onChange={setSleep} marks={["0h", "6h", "12h"]} />
        <Slider icon={Droplets} tone="blue" label="Water Intake (Litres)" value={water} display={`${water} L`} min={0} max={5} step={0.1} onChange={(v) => setWater(Math.round(v * 10) / 10)} marks={["0L", "2.5L", "5L"]} />
        <Slider icon={Zap} tone="ochre" label="Energy Level" value={energy} display={`${energy}/10`} min={1} max={10} step={1} onChange={setEnergy} marks={["Low", "Moderate", "High"]} />
        <Slider icon={Brain} tone="rose" label="Stress Level" value={stress} display={`${stress}/10`} min={1} max={10} step={1} onChange={setStress} marks={["Calm", "Moderate", "High"]} />

        <div>
          <Label htmlFor="notes">Notes (optional)</Label>
          <textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="How are you feeling? Any observations about your health?" className="field resize-none" />
        </div>

        <Btn
          variant={isSaved ? "success" : "primary"}
          size="lg"
          disabled={!changed}
          className="w-full"
          onClick={() => dispatch({ type: "SET_CHECK_IN", payload: { date: today, mood, sleep, water, energy, stress, notes, completed: true } })}
        >
          {isSaved ? (
            <>
              <Check className="h-5 w-5" /> Saved!
            </>
          ) : (
            <>
              <Save className="h-5 w-5" /> {saved?.completed ? "Update Check-In" : "Complete Check-In"}
            </>
          )}
        </Btn>
      </div>

      <section className="card p-6 sm:p-8">
        <SectionTitle icon={ClipboardList} tone="sage">
          Check-in Records
        </SectionTitle>
        {history.length === 0 ? (
          <p className="text-sm text-ink2">Completed check-ins will appear here.</p>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-line">
            {history.map((r) => {
              const on = open === r.date;
              return (
                <div key={r.date} className="border-b border-line bg-paper/60 last:border-0">
                  <button type="button" onClick={() => setOpen(on ? null : r.date)} aria-expanded={on} className="flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-sunken/60">
                    <span>
                      <span className="num block font-semibold text-ink">{new Date(`${r.date}T00:00:00`).toLocaleDateString()}</span>
                      <span className="text-sm capitalize text-ink2">
                        {r.mood} mood • {r.sleep}h sleep • {r.energy}/10 energy
                      </span>
                    </span>
                    {on ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </button>
                  {on && (
                    <div className="space-y-1 px-4 pb-4 text-sm text-ink">
                      <p>Water: {r.water} L</p>
                      <p>Stress: {r.stress}/10</p>
                      {r.notes && <p className="text-ink2">{r.notes}</p>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {state.streak.currentStreak > 0 && (
        <div className="text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-claysoft px-5 py-2.5">
            <Flame className="h-5 w-5 text-clay" />
            <span className="font-semibold text-clay">{state.streak.currentStreak} Day Streak!</span>
          </div>
          <p className="mt-3 text-sm text-ink2">Keep it up! Consistency is key to achieving your fitness goals.</p>
        </div>
      )}
    </motion.div>
  );
}
