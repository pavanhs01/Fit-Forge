import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CalendarDays, CheckCircle2, Clock, Dumbbell, Droplets, Flame, HeartPulse, Moon, Salad, Smile, TrendingUp, type LucideIcon } from "lucide-react";
import { useApp } from "@/lib/store";
import { bmiLabel, currentPlanWeek } from "@/lib/logic";
import { Bar, Btn, Chip, IconTile, Ring, SectionTitle, fade, pretty, stagger, type Tone } from "@/components/ui";
import { cn } from "@/utils/cn";

function Stat({ icon, value, suffix, label, tone }: { icon: LucideIcon; value: string | number; suffix?: string; label: string; tone: Tone }) {
  return (
    <div className="cell flex flex-col justify-between gap-8 p-5 sm:p-6">
      <IconTile icon={icon} tone={tone} size="sm" />
      <div>
        <div className="display num flex items-baseline gap-1 text-[2.6rem] text-ink sm:text-5xl">
          {value}
          {suffix && <span className="font-mono text-xs font-medium tracking-tight text-ink3 sm:text-sm">{suffix}</span>}
        </div>
        <div className="eyebrow mt-2.5">{label}</div>
      </div>
    </div>
  );
}

function Row({ label, value, suffix = "", highlight, icon: Icon }: { label: string; value: string; suffix?: string; highlight?: boolean; icon?: LucideIcon }) {
  return (
    <div className="flex items-center justify-between border-b border-line py-3.5 last:border-0">
      <span className="flex items-center gap-2.5 text-sm text-ink2">
        {Icon && <Icon className="h-4 w-4 text-ink3" aria-hidden />}
        {label}
      </span>
      <span className={cn("num text-[15px] font-semibold capitalize", highlight ? "text-clay" : "text-ink")}>
        {value}
        {suffix && <span className="font-normal text-ink2">{suffix}</span>}
      </span>
    </div>
  );
}

function Macro({ label, current, target, unit, tone }: { label: string; current: number; target: number; unit: string; tone: Tone }) {
  const pct = Math.min(100, Math.round((current / target) * 100));
  return (
    <div>
      <div className="mb-2.5 flex items-baseline justify-between">
        <span className="eyebrow">{label}</span>
        <span className="num font-mono text-[11px] text-ink3">{pct}%</span>
      </div>
      <div className="display num mb-3 text-4xl text-ink">
        {current}
        <span className="font-mono text-xs text-ink3">
          {" "}
          /{target}
          {unit}
        </span>
      </div>
      <Bar value={pct} tone={tone} />
    </div>
  );
}

export default function Dashboard() {
  const { state, today, fitnessScore, weeklyProgress } = useApp();
  const nav = useNavigate();
  useEffect(() => {
    if (!state.user) nav("/onboarding");
  }, [state.user, nav]);

  const hour = new Date().getHours();
  const dateStr = useMemo(() => new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }), []);
  const weekAgo = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() - 7);
    return state.workoutLogs.filter((l) => new Date(l.completedAt) >= d).length;
  }, [state.workoutLogs]);

  if (!state.user || !state.healthMetrics) return null;
  const hm = state.healthMetrics;
  const checkedIn = state.checkIn?.date === today && state.checkIn.completed ? state.checkIn : null;
  const n = state.nutrition?.date === today ? state.nutrition : null;
  const tw = state.todayWorkout;
  const week = state.currentPlan ? currentPlanWeek(state.currentPlan) : 1;

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">
      <motion.header variants={fade} className="pb-4">
        <p className="eyebrow mb-4 flex items-center gap-3">
          <span className="text-clay">01</span>
          <span aria-hidden className="h-px w-8 bg-linestrong" />
          {dateStr}
        </p>
        <h1 className="display text-[2.9rem] text-ink sm:text-6xl lg:text-7xl">
          Good {hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening"},<br className="sm:hidden" /> <span className="italic text-clay">{state.user.name}</span>
        </h1>
      </motion.header>

      <motion.div variants={fade} className="bento grid-cols-2 lg:grid-cols-4">
        <Stat icon={Flame} value={state.streak.currentStreak} label="Day Streak" tone="clay" />
        <Stat icon={Dumbbell} value={`${weekAgo}/4`} label="Workouts This Week" tone="sage" />
        <Stat icon={Salad} value={n?.totalCalories ?? 0} suffix={`/${hm.targetCalories}`} label="Calories Today" tone="blue" />
        <Stat icon={TrendingUp} value={fitnessScore} suffix="/100" label="Fitness Score" tone="ochre" />
      </motion.div>

      {tw && (
        <motion.button
          variants={fade}
          onClick={() => nav("/workout-plan")}
          className="group relative block w-full overflow-hidden rounded-[1.5rem] bg-ink p-7 text-left text-paper shadow-[var(--shadow)] sm:p-9"
        >
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-clay opacity-90 blur-[90px] transition-opacity duration-500 group-hover:opacity-100" />
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(var(--paper) 1px,transparent 1px),linear-gradient(90deg,var(--paper) 1px,transparent 1px)", backgroundSize: "48px 48px" }} />
          <div className="relative flex items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="mb-5 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f6a07a] dark:text-[#9c3a14]">
                <Dumbbell className="h-4 w-4" /> Today's Workout
              </p>
              <h2 className="display mb-3 text-4xl sm:text-5xl">{tw.name}</h2>
              <p className="mb-6 max-w-xl text-[15px] leading-relaxed opacity-70">{tw.description}</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm opacity-90">
                <span className="flex items-center gap-1.5">
                  <Dumbbell className="h-4 w-4" /> {tw.exercises.length} exercises
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> ~{tw.duration} min
                </span>
                {tw.isRequired && <span className="rounded-full bg-paper/15 px-2.5 py-1 text-[11px] font-semibold">Required</span>}
              </div>
            </div>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              <ArrowUpRight className="h-6 w-6" />
            </span>
          </div>
        </motion.button>
      )}

      <motion.div variants={fade} className="bento lg:grid-cols-2">
        <section className="cell p-6 sm:p-8">
          <SectionTitle icon={HeartPulse} tone="rose">
            Health Profile
          </SectionTitle>
          <div>
            <Row label="BMI" value={`${hm.bmi}`} suffix={` (${bmiLabel(hm.bmi)})`} />
            <Row label="Weight" value={`${state.user.weight}`} suffix=" kg" />
            <Row label="Goal" value={pretty(state.user.goal)} highlight />
            <Row label="Daily Target" value={`${hm.targetCalories}`} suffix=" cal" />
          </div>
        </section>

        <section className="cell p-6 sm:p-8">
          <SectionTitle
            icon={CheckCircle2}
            tone="sage"
            aside={
              checkedIn && (
                <Chip tone="sage" icon={CheckCircle2}>
                  Checked in today
                </Chip>
              )
            }
          >
            Daily Check-in
          </SectionTitle>
          {checkedIn ? (
            <div>
              <Row icon={Smile} label="Mood" value={checkedIn.mood} />
              <Row icon={Moon} label="Sleep" value={`${checkedIn.sleep}h`} />
              <Row icon={Droplets} label="Water" value={`${checkedIn.water} L`} />
            </div>
          ) : (
            <div className="flex flex-col items-start gap-5 py-2">
              <p className="display text-3xl leading-tight text-ink2">You haven't checked in today</p>
              <Btn variant="primary" onClick={() => nav("/check-in")}>
                Check In Now <ArrowRight className="h-4 w-4" />
              </Btn>
            </div>
          )}
        </section>

        <section className="cell p-6 sm:p-8 lg:col-span-2">
          <SectionTitle
            icon={Salad}
            tone="sage"
            aside={
              <button onClick={() => nav("/nutrition")} className="flex items-center gap-1.5 text-sm font-semibold text-ink2 transition-colors hover:text-clay">
                View Details <ArrowRight className="h-4 w-4" />
              </button>
            }
          >
            Nutrition Today
          </SectionTitle>
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
            <Macro label="Calories" current={n?.totalCalories ?? 0} target={hm.targetCalories} unit="" tone="clay" />
            <Macro label="Protein" current={n?.totalProtein ?? 0} target={hm.macros.protein} unit="g" tone="blue" />
            <Macro label="Carbs" current={n?.totalCarbs ?? 0} target={hm.macros.carbs} unit="g" tone="ochre" />
            <Macro label="Fat" current={n?.totalFat ?? 0} target={hm.macros.fat} unit="g" tone="rose" />
          </div>
        </section>

        <section className="cell p-6 sm:p-8 lg:col-span-2">
          <SectionTitle icon={CalendarDays} tone="blue">
            Weekly Progress
          </SectionTitle>
          <div className="flex items-center gap-7">
            <Ring value={weeklyProgress.percentage} size={112} stroke={9} tone="blue">
              <span className="display num text-3xl text-ink">{weeklyProgress.percentage}%</span>
            </Ring>
            <div>
              <p className="display text-4xl text-ink">
                <span className="num">{weeklyProgress.completed}</span> of <span className="num">{weeklyProgress.total}</span> workouts
              </p>
              <p className="mt-1 text-ink2">completed this week</p>
              {state.currentPlan && (
                <p className="eyebrow mt-3">
                  Week {week} of {state.currentPlan.duration}
                </p>
              )}
            </div>
          </div>
        </section>
      </motion.div>
    </motion.div>
  );
}
