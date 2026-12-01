import { useId, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, CalendarDays, ChevronDown, ChevronUp, Plus, Scale, TrendingUp, Trophy, Dumbbell, type LucideIcon } from "lucide-react";
import { useApp } from "@/lib/store";
import type { ProgressEntry } from "@/lib/types";
import { Btn, Field, IconTile, Label, Modal, PageHeader, SectionTitle, fade, stagger, type Tone } from "@/components/ui";

function Stat({ icon, label, value, suffix, tone }: { icon: LucideIcon; label: string; value: number; suffix: string; tone: Tone }) {
  return (
    <div className="cell flex flex-col justify-between gap-8 p-5 sm:p-6">
      <IconTile icon={icon} tone={tone} size="sm" />
      <div>
        <div className="display num text-[2.6rem] text-ink sm:text-5xl">
          {value}
          <span className="font-mono text-xs text-ink3 sm:text-sm">{suffix}</span>
        </div>
        <div className="eyebrow mt-2.5">{label}</div>
      </div>
    </div>
  );
}

function LineChart({ data, color }: { data: { date: string; value: number }[]; color: string }) {
  const gid = useId();
  if (data.length < 2) return <ChartEmpty message="Need more data points" />;
  const vals = data.map((d) => d.value).filter((v) => v > 0);
  const min = Math.min(...vals);
  const range = Math.max(...vals) - min || 1;
  const W = 400;
  const H = 180;
  const pts = data.map((d, i) => ({ x: 12 + (i / (data.length - 1)) * (W - 24), y: H - 24 - ((d.value - min) / range) * (H - 56) }));
  const line = pts.map((p) => `${p.x},${p.y}`).join(" ");
  const area = `M${pts[0].x},${H - 8} L${line.replace(/ /g, " L")} L${pts[pts.length - 1].x},${H - 8} Z`;
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Trend chart">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1="0" x2={W} y1={16 + i * 48} y2={16 + i * 48} stroke="var(--line)" strokeWidth="1" strokeDasharray="3 5" />
        ))}
        <path d={area} fill={`url(#${gid})`} />
        <polyline points={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="4.5" fill="var(--surface)" stroke={color} strokeWidth="2.5" />
        ))}
      </svg>
      <div className="mt-2 flex justify-between font-mono text-[11px] text-ink3">
        {data
          .filter((_, i) => i === 0 || i === data.length - 1 || i % Math.ceil(data.length / 4) === 0)
          .map((d, i) => (
            <span key={i}>{new Date(d.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
          ))}
      </div>
    </div>
  );
}

function ChartEmpty({ message }: { message: string }) {
  return (
    <div className="flex h-48 items-center justify-center rounded-2xl border border-dashed border-linestrong">
      <p className="text-sm text-ink2">{message}</p>
    </div>
  );
}

function LogModal({ onClose, onAdd }: { onClose: () => void; onAdd: (e: Omit<ProgressEntry, "date">) => void }) {
  const [weight, setWeight] = useState("");
  const [fat, setFat] = useState("");
  const [chest, setChest] = useState("");
  const [waist, setWaist] = useState("");
  const [hips, setHips] = useState("");
  const [notes, setNotes] = useState("");
  return (
    <form
      className="p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        const m: ProgressEntry["measurements"] = {};
        if (chest) m.chest = parseFloat(chest);
        if (waist) m.waist = parseFloat(waist);
        if (hips) m.hips = parseFloat(hips);
        onAdd({ weight: weight ? parseFloat(weight) : undefined, bodyFat: fat ? parseFloat(fat) : undefined, measurements: Object.keys(m).length ? m : undefined, notes: notes || undefined });
      }}
    >
      <p className="eyebrow mb-3">New entry</p>
      <h2 className="display mb-6 text-4xl text-ink">Log Progress</h2>
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <Field label="Weight (kg)" type="number" step="0.1" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="0.0" />
          <Field label="Body Fat %" type="number" step="0.1" value={fat} onChange={(e) => setFat(e.target.value)} placeholder="0.0" />
        </div>
        <div>
          <Label>Measurements (cm)</Label>
          <div className="grid grid-cols-3 gap-3">
            <input aria-label="Chest" type="number" value={chest} onChange={(e) => setChest(e.target.value)} placeholder="Chest" className="field" />
            <input aria-label="Waist" type="number" value={waist} onChange={(e) => setWaist(e.target.value)} placeholder="Waist" className="field" />
            <input aria-label="Hips" type="number" value={hips} onChange={(e) => setHips(e.target.value)} placeholder="Hips" className="field" />
          </div>
        </div>
        <div>
          <Label htmlFor="pn">Notes</Label>
          <textarea id="pn" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="How are you feeling? Any observations?" className="field resize-none" />
        </div>
      </div>
      <div className="mt-8 flex gap-3">
        <Btn type="button" variant="outline" className="flex-1" onClick={onClose}>
          Cancel
        </Btn>
        <Btn type="submit" className="flex-1">
          Save Entry
        </Btn>
      </div>
    </form>
  );
}

export default function Progress() {
  const { state, dispatch, fitnessScore } = useApp();
  const [adding, setAdding] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  const recent = useMemo(
    () =>
      state.progress
        .filter((p) => new Date(p.date) > new Date(Date.now() - 2592e6))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    [state.progress],
  );
  const sorted = useMemo(() => [...state.progress].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()), [state.progress]);

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={fade}>
        <PageHeader
          index="06"
          kicker="Trends"
          title="Progress"
          sub="Track your fitness journey"
          action={
            <Btn onClick={() => setAdding(true)}>
              <Plus className="h-4 w-4" /> Log Progress
            </Btn>
          }
        />
      </motion.div>

      <motion.div variants={fade} className="bento grid-cols-2 lg:grid-cols-4">
        <Stat icon={Trophy} label="Fitness Score" value={fitnessScore} suffix="/100" tone="ochre" />
        <Stat icon={Scale} label="Current Weight" value={state.user?.weight || 0} suffix=" kg" tone="blue" />
        <Stat icon={Dumbbell} label="Workouts Done" value={state.workoutLogs.length} suffix="" tone="sage" />
        <Stat icon={CalendarDays} label="Check-ins" value={state.streak.currentStreak} suffix=" days" tone="clay" />
      </motion.div>

      <motion.div variants={fade} className="bento lg:grid-cols-2">
        <section className="cell p-6 sm:p-8">
          <SectionTitle icon={Scale} tone="blue">
            Weight History
          </SectionTitle>
          {recent.length > 0 && recent.some((p) => p.weight) ? <LineChart data={recent.map((p) => ({ date: p.date, value: p.weight || 0 }))} color="var(--blue)" /> : <ChartEmpty message="Log your weight to see progress" />}
        </section>
        <section className="cell p-6 sm:p-8">
          <SectionTitle icon={Trophy} tone="ochre">
            Fitness Score
          </SectionTitle>
          {state.fitnessTestResults.length > 0 ? <LineChart data={state.fitnessTestResults.map((r) => ({ date: r.date, value: r.totalScore }))} color="var(--ochre)" /> : <ChartEmpty message="Take a fitness test to see your score" />}
        </section>
      </motion.div>

      <motion.section variants={fade} className="card p-6 sm:p-8">
        <SectionTitle icon={TrendingUp}>Progress Log</SectionTitle>
        {sorted.length === 0 ? (
          <div className="flex flex-col items-center py-10 text-center">
            <IconTile icon={Scale} tone="ink" size="lg" className="mb-4" />
            <p className="display text-3xl text-ink">No progress entries yet</p>
            <p className="mt-1 text-sm text-ink2">Log your first entry to start tracking</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-line">
            {sorted.map((e) => {
              const on = open === e.date;
              return (
                <div key={e.date} className="border-b border-line bg-paper/60 last:border-0">
                  <button onClick={() => setOpen(on ? null : e.date)} aria-expanded={on} className="flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-sunken/60">
                    <div className="flex items-center gap-4">
                      <IconTile icon={Calendar} tone="blue" size="sm" />
                      <div>
                        <p className="font-semibold text-ink">{new Date(e.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</p>
                        <p className="num text-sm text-ink2">
                          {e.weight && `${e.weight} kg`}
                          {e.weight && e.bodyFat && " • "}
                          {e.bodyFat && `${e.bodyFat}% body fat`}
                        </p>
                      </div>
                    </div>
                    {on ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </button>
                  {on && (
                    <div className="space-y-3 px-4 pb-4">
                      {e.measurements && (
                        <div className="grid grid-cols-3 gap-2 text-sm">
                          {(["chest", "waist", "hips"] as const).map(
                            (k) =>
                              e.measurements?.[k] && (
                                <div key={k} className="rounded-xl bg-sunken p-3">
                                  <p className="eyebrow mb-1 text-[10px]">{k}</p>
                                  <p className="num font-semibold text-ink">{e.measurements[k]} cm</p>
                                </div>
                              ),
                          )}
                        </div>
                      )}
                      {e.notes && <p className="text-sm text-ink2">{e.notes}</p>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </motion.section>

      <Modal open={adding} onClose={() => setAdding(false)} width="max-w-md" label="Log progress">
        <LogModal
          onClose={() => setAdding(false)}
          onAdd={(e) => {
            dispatch({ type: "ADD_PROGRESS", payload: { ...e, date: new Date().toISOString() } });
            setAdding(false);
          }}
        />
      </Modal>
    </motion.div>
  );
}
