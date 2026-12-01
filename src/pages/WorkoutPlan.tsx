import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronUp, Clock, Dumbbell, Lock, LockOpen, Play, Sparkles, Trophy } from "lucide-react";
import { useApp } from "@/lib/store";
import { exercises } from "@/data/exercises";
import { currentPlanWeek, workoutDate } from "@/lib/logic";
import type { Plan, Workout } from "@/lib/types";
import { Bar, Btn, Chip, Empty, IconTile, PageHeader, Photo, difficultyTone, fade, stagger } from "@/components/ui";
import { cn } from "@/utils/cn";

function WorkoutCard({ plan, w, accessible, expanded, onToggle, onStart, today }: { plan: Plan; w: Workout; accessible: boolean; expanded: boolean; onToggle: () => void; onStart: () => void; today: string }) {
  const date = new Date(workoutDate(plan, w) + "T00:00:00");
  const isToday = workoutDate(plan, w) === today;
  return (
    <div className={cn("overflow-hidden rounded-2xl border transition-colors", w.isCompleted ? "border-sage/40 bg-sagesoft/60" : accessible ? "border-line bg-surface hover:border-linestrong" : "border-line bg-sunken/60")}>
      <button onClick={onToggle} aria-expanded={expanded} className="flex w-full items-center gap-4 p-4 text-left sm:p-5">
        <IconTile icon={w.isCompleted ? CheckCircle2 : accessible ? Dumbbell : Lock} tone={w.isCompleted ? "sage" : accessible ? "clay" : "ink"} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className={cn("truncate text-[15px] font-semibold", accessible || w.isCompleted ? "text-ink" : "text-ink2")}>{w.name}</h3>
            {w.isRequired && <Chip tone="clay">Required</Chip>}
            {isToday && <Chip tone="blue">Today</Chip>}
          </div>
          <p className="mt-1 text-[13px] text-ink2">
            {date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} • {w.exercises.length} exercises • <span className="capitalize">{w.difficulty}</span>
          </p>
        </div>
        {expanded ? <ChevronUp className="h-5 w-5 text-ink2" /> : <ChevronDown className="h-5 w-5 text-ink2" />}
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line">
            <div className="space-y-5 p-4 sm:p-5">
              <p className="text-sm leading-relaxed text-ink2">{w.description}</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink2">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> {w.duration} min
                </span>
                <span className="flex items-center gap-1.5">
                  <Dumbbell className="h-4 w-4" /> {w.exercises.length} exercises
                </span>
                <span className="capitalize">{w.category}</span>
              </div>
              <div className="flex -space-x-2">
                {w.exercises.map((id) => {
                  const ex = exercises.find((e) => e.id === id);
                  return ex ? <Photo key={id} src={`/exercises/photos/${id}.jpg`} alt={ex.name} crop className="h-10 w-10 rounded-full ring-2 ring-surface" /> : null;
                })}
              </div>
              {!w.isCompleted && accessible && (
                <Btn className="w-full" size="lg" onClick={onStart}>
                  <Play className="h-4 w-4 fill-current" /> Start Workout
                </Btn>
              )}
              {w.isCompleted && (
                <div className="flex items-center gap-2 font-semibold text-sage">
                  <Trophy className="h-5 w-5" /> Workout Completed!
                </div>
              )}
              {!accessible && (
                <div className="flex items-center gap-2 text-sm text-ink2">
                  <Lock className="h-4 w-4" /> Complete previous workout to unlock
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Session({ w, onCancel, onFinish }: { w: Workout; onCancel: () => void; onFinish: (done: Set<string>) => void }) {
  const [done, setDone] = useState<Set<string>>(new Set());
  const list = w.exercises.map((id) => exercises.find((e) => e.id === id)).filter(Boolean) as typeof exercises;
  const pct = Math.round((done.size / list.length) * 100);
  const toggle = (id: string) =>
    setDone((p) => {
      const n = new Set(p);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <PageHeader
        index="02"
        kicker="Workout in progress"
        title={w.name}
        sub="Complete all exercises to finish"
        action={
          <Btn variant="outline" onClick={onCancel}>
            Cancel
          </Btn>
        }
      />
      <div className="card p-6 sm:p-8">
        <div className="mb-4 flex items-end justify-between">
          <span className="eyebrow text-ink">Workout Progress</span>
          <span className="display num text-4xl text-clay">{pct}%</span>
        </div>
        <Bar value={pct} height="h-3" />
        <p className="eyebrow mt-4">
          {done.size} of {list.length} exercises completed
        </p>
      </div>

      <div className="space-y-4">
        {list.map((m, i) => {
          const on = done.has(m.id);
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={cn("card flex flex-col gap-5 overflow-hidden p-4 transition-colors sm:flex-row sm:p-5", on && "!border-sage/50 !bg-sagesoft/60")}
            >
              <Photo src={`/exercises/photos/${m.id}.jpg`} alt={m.name} crop className="aspect-video w-full shrink-0 rounded-2xl sm:w-52" />
              <div className="flex flex-1 gap-4">
                <button
                  onClick={() => toggle(m.id)}
                  role="checkbox"
                  aria-checked={on}
                  aria-label={`Mark ${m.name} complete`}
                  className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-all", on ? "border-sage bg-sage text-paper" : "border-linestrong hover:border-clay")}
                >
                  {on && <Check className="h-4 w-4" strokeWidth={3} />}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <h3 className={cn("text-lg font-semibold", on ? "text-ink2 line-through" : "text-ink")}>{m.name}</h3>
                    <Chip tone={difficultyTone(m.difficulty)}>{m.difficulty}</Chip>
                  </div>
                  <p className="mb-3 text-sm capitalize text-ink2">{m.muscleGroups.join(", ")}</p>
                  <div className="num flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[12px]">
                    {m.sets && <span className="text-ink">{m.sets} sets</span>}
                    {m.reps && <span className="text-ink">{m.reps} reps</span>}
                    {m.duration && <span className="text-ink">{m.duration}s hold</span>}
                    {m.restSeconds && <span className="text-ink2">{m.restSeconds}s rest</span>}
                  </div>
                  <div className="mt-4">
                    <p className="eyebrow mb-2 text-ink">Instructions</p>
                    <ol className="list-inside list-decimal space-y-1 text-sm text-ink2">
                      {m.instructions.slice(0, 2).map((s, k) => (
                        <li key={k}>{s}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {done.size > 0 && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <Btn variant="success" size="lg" className="w-full" onClick={() => onFinish(done)}>
            <Trophy className="h-5 w-5" /> {done.size === list.length ? "Complete Workout" : `Complete (${done.size}/${list.length})`}
          </Btn>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function WorkoutPlan() {
  const { state, today, canAccessWorkout, dispatch, weeklyProgress: wp } = useApp();
  const plan = state.currentPlan;
  const [openWeek, setOpenWeek] = useState(plan ? currentPlanWeek(plan) : 1);
  const [openWorkout, setOpenWorkout] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);

  const weeks = useMemo(() => {
    const m: Record<number, Workout[]> = {};
    plan?.workouts.forEach((w) => (m[w.weekNumber] ||= []).push(w));
    return m;
  }, [plan]);

  const activeW = active ? plan?.workouts.find((w) => w.id === active) : null;

  if (activeW) {
    return (
      <Session
        w={activeW}
        onCancel={() => setActive(null)}
        onFinish={(done) => {
          dispatch({ type: "COMPLETE_WORKOUT", payload: { workoutId: activeW.id, duration: activeW.duration, caloriesBurned: Math.round(activeW.duration * (activeW.category === "cardio" ? 10 : 6)) } });
          done.forEach((id) => dispatch({ type: "COMPLETE_EXERCISE", payload: id }));
          setActive(null);
        }}
      />
    );
  }

  if (!plan) return <Empty icon={CalendarDays} title="No Active Plan" text="Complete onboarding to get your personalized workout plan." />;

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={fade}>
        <PageHeader
          index="02"
          kicker="Workout plan"
          title={plan.name.split(" - ")[0]}
          accent="— 4 Week Plan"
          sub={plan.description}
          action={
            <div className="flex flex-wrap items-center gap-2">
              <Chip tone="ink" icon={Sparkles} className="!px-3 !py-2 !text-xs">
                New Plan
              </Chip>
              <Chip tone={state.settings.enforceWorkouts ? "sage" : "ink"} icon={state.settings.enforceWorkouts ? Lock : LockOpen} className="!px-3 !py-2 !text-xs">
                {state.settings.enforceWorkouts ? "Enforced" : "Flexible"}
              </Chip>
            </div>
          }
        />
      </motion.div>

      <motion.div variants={fade} className="card p-6 sm:p-8">
        <div className="mb-4 flex items-end justify-between gap-4">
          <span className="eyebrow text-ink">Overall Progress</span>
          <span className="num text-sm font-semibold text-clay">
            {wp.completed}/{wp.total} workouts • {wp.percentage}%
          </span>
        </div>
        <Bar value={wp.percentage} height="h-3" />
      </motion.div>

      <motion.div variants={fade} className="space-y-4">
        {Object.keys(weeks)
          .map(Number)
          .sort((a, b) => a - b)
          .map((wk) => {
            const list = weeks[wk];
            const done = list.filter((w) => w.isCompleted).length;
            const open = openWeek === wk;
            return (
              <section key={wk} className="card overflow-hidden">
                <button onClick={() => setOpenWeek(open ? 0 : wk)} aria-expanded={open} className="flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-sunken/50 sm:p-6">
                  <div className="flex items-center gap-4">
                    <span className="display num w-12 text-5xl leading-none text-clay">{String(wk).padStart(2, "0")}</span>
                    <div>
                      <p className="eyebrow mb-1.5 flex items-center gap-1.5 text-ink">
                        <Calendar className="h-3.5 w-3.5 text-ink2" /> Week {wk}
                      </p>
                      <p className="text-sm text-ink2">
                        <span className="num">{done}</span>/<span className="num">{list.length}</span> done
                      </p>
                    </div>
                  </div>
                  {open ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line">
                      <div className="space-y-3 bg-paper/60 p-4 sm:p-5">
                        {list.map((w) => (
                          <WorkoutCard
                            key={w.id}
                            plan={plan}
                            w={w}
                            today={today}
                            accessible={canAccessWorkout(w.id)}
                            expanded={openWorkout === w.id}
                            onToggle={() => setOpenWorkout(openWorkout === w.id ? null : w.id)}
                            onStart={() => setActive(w.id)}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>
            );
          })}
      </motion.div>
    </motion.div>
  );
}
