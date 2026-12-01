import type {
  ActivityLevel,
  AppState,
  CheckIn,
  Exercise,
  Goal,
  HealthMetrics,
  Plan,
  Streak,
  TestResult,
  User,
  Workout,
  WorkoutLog,
} from "./types";

export const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;

export function toDateKey(d: Date | string): string {
  if (typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  const date = typeof d === "string" ? new Date(d) : d;
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export const todayKey = () => toDateKey(new Date());

export function calcBmi(weight: number, heightCm: number) {
  const m = heightCm / 100;
  return Math.round((weight / (m * m)) * 10) / 10;
}

export function bmiLabel(bmi: number) {
  return bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese";
}

const ACTIVITY: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  "very-active": 1.9,
};
const GOAL_DELTA: Record<Goal, number> = {
  "weight-loss": -500,
  "muscle-gain": 300,
  "general-fitness": 0,
  endurance: 0,
  strength: 200,
};
const SPLITS: Record<Goal, { protein: number; carbs: number; fat: number }> = {
  "weight-loss": { protein: 0.4, carbs: 0.3, fat: 0.3 },
  "muscle-gain": { protein: 0.3, carbs: 0.45, fat: 0.25 },
  "general-fitness": { protein: 0.3, carbs: 0.4, fat: 0.3 },
  endurance: { protein: 0.25, carbs: 0.5, fat: 0.25 },
  strength: { protein: 0.35, carbs: 0.4, fat: 0.25 },
};

export function calcHealthMetrics(u: Pick<User, "age" | "weight" | "height" | "gender" | "activityLevel" | "goal">): HealthMetrics {
  const bmi = calcBmi(u.weight, u.height);
  let bmr = 10 * u.weight + 6.25 * u.height - 5 * u.age;
  bmr += u.gender === "male" ? 5 : -161;
  bmr = Math.round(bmr);
  const tdee = Math.round(bmr * (ACTIVITY[u.activityLevel] || 1.2));
  const targetCalories = tdee + (GOAL_DELTA[u.goal] || 0);
  const s = SPLITS[u.goal] || SPLITS["general-fitness"];
  return {
    bmi,
    bmr,
    tdee,
    targetCalories,
    macros: {
      protein: Math.round((targetCalories * s.protein) / 4),
      carbs: Math.round((targetCalories * s.carbs) / 4),
      fat: Math.round((targetCalories * s.fat) / 9),
    },
  };
}

export function calcStreak(history: CheckIn[], fallbackLast = ""): Streak {
  const today = todayKey();
  const y = new Date();
  y.setDate(y.getDate() - 1);
  const yesterday = toDateKey(y);
  const done = [...history].filter((c) => c.completed).sort((a, b) => b.date.localeCompare(a.date));
  const set = new Set(done.map((c) => c.date));
  let current = 0;
  if (set.has(today) || set.has(yesterday)) {
    let cursor = set.has(today) ? today : yesterday;
    while (set.has(cursor)) {
      current++;
      const d = new Date(`${cursor}T00:00:00Z`);
      d.setUTCDate(d.getUTCDate() - 1);
      cursor = d.toISOString().slice(0, 10);
    }
  }
  let run = 0;
  let best = 0;
  const sorted = Array.from(set).sort();
  for (let i = 0; i < sorted.length; i++) {
    if (i === 0) run = 1;
    else {
      const diff = (new Date(sorted[i]).getTime() - new Date(sorted[i - 1]).getTime()) / 86400000;
      if (diff === 1) run++;
      else {
        best = Math.max(best, run);
        run = 1;
      }
    }
  }
  return { currentStreak: current, longestStreak: Math.max(best, run, current), lastActiveDate: done[0]?.date || fallbackLast };
}

export function calcFitnessScore(logs: WorkoutLog[], checkIns: CheckIn[], tests: TestResult[]) {
  const since = new Date();
  since.setDate(since.getDate() - 30);
  const workouts = logs.filter((l) => new Date(l.completedAt) >= since).length;
  const w = Math.min(40, (workouts / 12) * 40);
  const c = checkIns.filter((x) => new Date(x.date) >= since && x.completed).length;
  const ci = Math.min(20, (c / 30) * 20);
  const t = tests.length > 0 ? (tests[tests.length - 1].percentile / 100) * 40 : 0;
  return Math.round(w + ci + t);
}

const RANK = { beginner: 0, intermediate: 1, advanced: 2 } as const;

export function generatePlan(user: User, all: Exercise[]): Workout[] {
  const maxRank = user.activityLevel === "sedentary" ? 0 : user.activityLevel === "light" ? 1 : 2;
  const pool = all.filter((e) => RANK[e.difficulty] <= maxRank);
  const rotation: Record<Goal, string[]> = {
    "weight-loss": ["cardio", "strength", "flexibility", "balance"],
    "muscle-gain": ["strength", "strength", "cardio", "flexibility"],
    "general-fitness": ["strength", "cardio", "flexibility", "balance"],
    endurance: ["cardio", "cardio", "strength", "flexibility"],
    strength: ["strength", "strength", "cardio", "flexibility"],
  };
  const perWeek = user.activityLevel === "sedentary" ? 1 : 2;
  const used = new Set<string>();
  const out: Workout[] = [];

  const pick = (cats: string[], n: number) => {
    const free = pool.filter((e) => !used.has(e.id));
    const chosen: Exercise[] = [];
    for (const cat of cats) {
      for (const e of free) {
        if (chosen.length >= n) break;
        if (!chosen.some((c) => c.id === e.id) && e.category === cat) chosen.push(e);
      }
      if (chosen.length >= n) break;
    }
    for (const e of free) {
      if (chosen.length >= n) break;
      if (!chosen.some((c) => c.id === e.id)) chosen.push(e);
    }
    chosen.forEach((e) => used.add(e.id));
    return chosen;
  };

  for (let week = 1; week <= 4; week++) {
    const r = rotation[user.goal];
    for (let s = 0; s < perWeek; s++) {
      const k = (week + s - 1) % r.length;
      const cats = [r[k], r[(k + 1) % r.length], "strength", "cardio", "flexibility"];
      const chosen = pick(cats, 5);
      const lead = cats.find((c) => chosen.some((e) => e.category === c)) ?? chosen[0]?.category ?? "strength";
      const top = Math.max(...chosen.map((e) => RANK[e.difficulty]), 0);
      const difficulty = (Object.entries(RANK).find(([, v]) => v === top)?.[0] ?? "beginner") as Workout["difficulty"];
      const minutes = chosen.reduce((t, e) => t + (e.duration ? Math.ceil(e.duration / 60) : 4) + (e.restSeconds ? Math.ceil(e.restSeconds / 60) : 1), 5);
      out.push({
        id: uid(),
        name: `Week ${week} ${s === 0 ? "Foundation" : "Progression"} Session`,
        description: `A week ${week} ${lead} workout built from unique exercises so your plan stays fresh each week.`,
        difficulty,
        duration: Math.max(20, minutes),
        exercises: chosen.map((e) => e.id),
        category: lead === "balance" ? "mixed" : lead,
        isRequired: true,
        weekNumber: week,
        dayNumber: s === 0 ? 1 : 4,
        scheduledDate: "",
        isCompleted: false,
      });
    }
  }
  return out;
}

export function buildPlan(user: User, all: Exercise[]): Plan {
  const now = new Date().toISOString();
  const goalLabel = user.goal.replace("-", " ").replace(/\b\w/g, (m) => m.toUpperCase());
  return {
    id: uid(),
    name: `${goalLabel} - 4 Week Plan`,
    description: `Personalized ${user.activityLevel} level plan tailored to your ${user.goal.replace("-", " ")} goal`,
    duration: 4,
    difficulty: user.activityLevel === "sedentary" || user.activityLevel === "light" ? "beginner" : user.activityLevel === "moderate" ? "intermediate" : "advanced",
    goal: user.goal,
    workouts: generatePlan(user, all),
    createdAt: now,
    startDate: now,
  };
}

export function workoutDate(plan: Plan, w: Workout): string {
  const d = new Date(plan.startDate);
  d.setDate(d.getDate() + (w.weekNumber - 1) * 7 + (w.dayNumber - 1));
  return toDateKey(d);
}

export function currentPlanWeek(plan: Plan): number {
  const start = new Date(toDateKey(plan.startDate) + "T00:00:00");
  const days = Math.floor((Date.now() - start.getTime()) / 86400000);
  return Math.min(plan.duration, Math.max(1, Math.floor(days / 7) + 1));
}

export const emptyState = (): AppState => ({
  user: null,
  healthMetrics: null,
  currentPlan: null,
  todayWorkout: null,
  checkIn: null,
  checkInHistory: [],
  nutrition: null,
  progress: [],
  workoutLogs: [],
  streak: { currentStreak: 0, longestStreak: 0, lastActiveDate: "" },
  settings: {
    enforceWorkouts: true,
    requireCheckIn: true,
    reminderNotifications: true,
    soundEffects: true,
    darkMode: false,
    units: "metric",
  },
  fitnessTestResults: [],
  completedExercises: [],
});

export function chime(kind: "success" | "toggle" | "complete" = "complete") {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const t = ctx.currentTime;
    const notes = kind === "toggle" ? [800] : kind === "success" ? [523.25, 659.25, 783.99] : [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => osc.frequency.setValueAtTime(f, t + i * 0.1));
    const len = kind === "toggle" ? 0.1 : 0.6;
    gain.gain.setValueAtTime(kind === "toggle" ? 0.15 : 0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + len);
    osc.start(t);
    osc.stop(t + len);
  } catch {
    /* audio unavailable */
  }
}
