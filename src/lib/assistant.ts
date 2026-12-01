import { exercises } from "@/data/exercises";
import { yogaPoses } from "@/data/yoga";
import { recipes } from "@/data/recipes";
import type { AppState, MealType } from "./types";
import { todayKey, uid } from "./logic";

export interface AssistantReply {
  reply: string;
  subject?: string;
  navigateTo?: string;
  timerSeconds?: number;
  cancelTimer?: boolean;
}

interface Env {
  state: AppState;
  dispatch: (a: never) => void;
  weeklyProgress: { completed: number; total: number };
  fitnessScore: number;
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

function find<T>(list: T[], name: (t: T) => string, q: string): T | undefined {
  const n = norm(q);
  if (!n) return undefined;
  const exact = list.find((t) => norm(name(t)) === n);
  if (exact) return exact;
  const contains = list.filter((t) => norm(name(t)).includes(n) || n.includes(norm(name(t))));
  if (contains.length === 1) return contains[0];
  if (contains.length > 1) return contains.sort((a, b) => name(a).length - name(b).length)[0];
  return undefined;
}

const PAGES: Record<string, string> = {
  dashboard: "/",
  home: "/",
  "workout plan": "/workout-plan",
  workout: "/workout-plan",
  plan: "/workout-plan",
  exercises: "/exercises",
  exercise: "/exercises",
  nutrition: "/nutrition",
  food: "/nutrition",
  meals: "/nutrition",
  "check in": "/check-in",
  "check-in": "/check-in",
  checkin: "/check-in",
  progress: "/progress",
  "fitness test": "/fitness-test",
  test: "/fitness-test",
  yoga: "/yoga",
  settings: "/settings",
};

const MEALS: MealType[] = ["breakfast", "lunch", "dinner", "snack"];

export function runCommand(input: string, env: Env, subject?: string): AssistantReply {
  const dispatch = env.dispatch as (a: unknown) => void;
  const s = env.state;
  let l = input.toLowerCase().trim().replace(/[.?!]+$/, "");
  if (subject) l = l.replace(/\b(?:it|that|this exercise|this pose)\b/g, subject.toLowerCase());
  if (!l) return { reply: "I didn't catch that. Try again?" };

  if (/^(?:help|what can you do|commands)/.test(l))
    return { reply: 'I can play tutorials, explain form, log recipe meals, mark or unmark exercises, summarize your day, and run rest timers. Try "play tree pose", "how do I do it", "start a 30 second timer", or "my nutrition today".' };

  const un = /^(?:unmark|uncomplete|undo)\s+(.+)$/.exec(l);
  if (un) {
    const target = un[1].trim();
    if (/^(?:(?:today'?s|my|the)\s+)?check[ -]?in$/.test(target)) {
      const c = s.checkIn;
      if (!c || c.date !== todayKey() || !c.completed) return { reply: "Today's check-in is already incomplete." };
      dispatch({ type: "SET_CHECK_IN", payload: { ...c, completed: false } });
      return { subject: "today's check-in", reply: "Unmarked today's check-in. Your saved answers are still available.", navigateTo: "/check-in" };
    }
    const ex = find(exercises, (e) => e.name, target);
    if (ex)
      return s.completedExercises.includes(ex.id)
        ? (dispatch({ type: "UNCOMPLETE_EXERCISE", payload: ex.id }), { subject: ex.name, reply: `Unmarked ${ex.name} as complete.`, navigateTo: "/exercises" })
        : { subject: ex.name, reply: `${ex.name} is already incomplete.` };
    const w = /^(?:today'?s|my) workout$/.test(target) ? s.todayWorkout : find(s.currentPlan?.workouts ?? [], (x) => x.name, target);
    if (w) {
      if (!w.isCompleted) return { reply: `${w.name} is already incomplete.` };
      dispatch({ type: "UNCOMPLETE_WORKOUT", payload: w.id });
      return { subject: w.name, reply: `Unmarked ${w.name} as complete and updated your workout progress.`, navigateTo: "/workout-plan" };
    }
    return { reply: "Name one exercise or the full workout name to unmark. You can also say unmark today's check-in." };
  }

  const addForm = /^(?:add|log)(?:\s+(?:a|new))?\s+(?:meal|meals|breakfast|lunch|dinner|snack)(?:\s+(?:for\s+)?(breakfast|lunch|dinner|snack))?$/.exec(l);
  if (addForm) {
    const t = addForm[1] ?? MEALS.find((m) => new RegExp(`\\b${m}\\b`).test(l)) ?? "breakfast";
    return { reply: `Opening the ${t} meal form in Nutrition.`, navigateTo: `/nutrition?addMeal=${t}` };
  }

  const log = /^(?:log|add|i ate|i had)\s+(.+?)(?:\s+(?:for|to)\s+(breakfast|lunch|dinner|snack))?$/.exec(l);
  if (log) {
    const [, what, meal] = log;
    const r = find(recipes, (x) => x.name, what);
    if (r) {
      const type = (meal as MealType) ?? r.meal;
      const rest = Math.max(r.calories - r.protein * 4, 0);
      dispatch({
        type: "ADD_MEAL",
        payload: { id: uid(), name: r.name, type, calories: r.calories, protein: r.protein, carbs: Math.round((rest * 0.6) / 4), fat: Math.round((rest * 0.4) / 9), timestamp: new Date().toISOString() },
      });
      return { subject: r.name, reply: `Logged ${r.name} for ${type} in Nutrition, about ${r.calories} calories. Carbs and fat are estimates.`, navigateTo: "/nutrition" };
    }
    const t = meal ?? "breakfast";
    return { subject: what, reply: `Opening Nutrition to add ${what} for ${t}. Enter its nutrition values to save it.`, navigateTo: `/nutrition?addMeal=${t}&mealName=${encodeURIComponent(what)}` };
  }

  if (/^(?:cancel|stop|clear) (?:the )?(?:rest )?timer$/.test(l)) return { reply: "Timer cancelled.", cancelTimer: true };

  const timer = /^(?:start|set|begin)\s+(?:a\s+)?(?:(?:rest )?timer\s+(?:for\s+)?)?(\d+(?:\.\d+)?)\s*(seconds?|secs?|minutes?|mins?)(?:\s+(?:rest )?timer)?$/.exec(l);
  if (timer) {
    const secs = Math.round(Number(timer[1]) * (timer[2].startsWith("m") ? 60 : 1));
    return secs < 1 || secs > 3600 ? { reply: "Choose a timer between 1 second and 60 minutes." } : { reply: `Starting a ${secs} second timer.`, timerSeconds: secs };
  }

  if (/nutrition today|calories today|protein today|what (?:have i|did i) eat|meal summary/.test(l)) {
    const n = s.nutrition;
    return { reply: n?.date === todayKey() ? `Today you logged ${n.meals.length} meals, ${n.totalCalories} calories and ${n.totalProtein} grams of protein.` : 'No meals logged today. Say "log" followed by a recipe name and "for breakfast", lunch, dinner, or snack.' };
  }

  if (/today(?:s|'s)? workout|workout today/.test(l)) {
    const w = s.todayWorkout;
    return {
      reply: w ? `Today's workout is ${w.name}, about ${w.duration} minutes. Exercises: ${w.exercises.map((id) => exercises.find((e) => e.id === id)?.name ?? id).join(", ")}.` : "You have no workout scheduled today. Open your workout plan to see the next session.",
      navigateTo: "/workout-plan",
    };
  }

  if (/my day|daily summary|my progress|progress summary/.test(l)) {
    const p = env.weeklyProgress;
    return {
      reply: `You have completed ${p.completed} of ${p.total} workouts in your plan. Your streak is ${s.streak.currentStreak} days. ${s.checkIn?.date === todayKey() && s.checkIn.completed ? "Today's check-in is complete." : "Today's check-in is still pending."}`,
      navigateTo: "/progress",
    };
  }

  const play = /^(?:play|watch|show|open)\s+(?:me\s+)?(?:the\s+)?(.+?)(?:\s+(?:video|tutorial))?$/.exec(l);
  if (play) {
    const q = play[1].replace(/^(?:video|tutorial) (?:for|of) /, "");
    const y = find(yogaPoses, (p) => p.name, q);
    const e = find(exercises, (x) => x.name, q);
    if (y) return { reply: `Playing ${y.name}.`, subject: y.name, navigateTo: `/yoga?video=${y.id}` };
    if (e) return { reply: `Playing ${e.name}.`, subject: e.name, navigateTo: `/exercises?video=${e.id}` };
  }

  const nav = /(?:go to|open|show me|take me to|navigate to)\s+(?:the\s+)?([a-z\- ]+)/.exec(l);
  if (nav) {
    const q = nav[1].trim();
    const key = Object.keys(PAGES).find((k) => q === k || q === `${k} tab` || q === `${k} page`);
    if (key) return { reply: `Opening ${key}.`, navigateTo: PAGES[key] };
  }

  if (/streak/.test(l)) return { reply: `You're on a ${s.streak.currentStreak} day streak. Your best is ${s.streak.longestStreak} days.` };
  if (/(fitness )?score/.test(l)) return { reply: `Your current fitness score is ${env.fitnessScore}.` };

  const how = /(?:how do i do|how to do|instructions for|how do you do)\s+(?:a |an |the )?(.+)/.exec(l);
  if (how) {
    const q = how[1];
    const e = find(exercises, (x) => x.name, q);
    if (e) return { subject: e.name, reply: `${e.name}: ${e.instructions.slice(0, 3).join(". ")}.` };
    const y = find(yogaPoses, (p) => p.name, q);
    return y ? { subject: y.name, reply: `${y.name}: ${y.instructions.slice(0, 3).join(" ")}` } : { reply: `I couldn't find "${q}" in the exercise or yoga library.` };
  }

  const clean = l.replace(/^(?:(?:can|could|would) you\s+)?(?:please\s+)?/, "").replace(/\s+please$/, "").trim();
  const mark = /^(?:mark|complete(?:d)?|finish(?:ed)?|i (?:did|completed|finished))\s+(.+)$/.exec(clean);
  if (mark) {
    const q = mark[1].replace(/\s+(?:as\s+)?(?:done|complete(?:d)?|finished)$/, "").replace(/\b(push|pull|sit)ups?\b/g, "$1 ups");
    const e = find(exercises, (x) => x.name, q);
    if (!e) return { reply: `I couldn't identify a unique exercise for "${q}". Use the full card name so I mark the correct exercise.` };
    if (s.completedExercises.includes(e.id)) return { subject: e.name, reply: `${e.name} is already complete.` };
    dispatch({ type: "COMPLETE_EXERCISE", payload: e.id });
    return { subject: e.name, reply: `Marked ${e.name} as complete.` };
  }

  const rec = /(?:what'?s for|recommend a|suggest a)\s+(breakfast|lunch|dinner|snack)/.exec(l);
  if (rec) {
    const opts = recipes.filter((r) => r.meal === rec[1]);
    if (opts.length) {
      const r = opts[Math.floor(Math.random() * opts.length)];
      return { reply: `How about ${r.name}? It's about ${r.calories} calories with ${r.protein} grams of protein.` };
    }
  }

  const e = find(exercises, (x) => x.name, l);
  if (e && l.length > 3) return { subject: e.name, reply: `${e.name} targets ${e.muscleGroups.join(", ")}. Say "how do I do ${e.name}" for the steps.` };
  const y = find(yogaPoses, (p) => p.name, l);
  if (y && l.length > 3) return { subject: y.name, reply: `${y.name}: ${y.benefits}` };
  if (/^(hi|hello|hey)\b/.test(l)) return { reply: "Hi! Ask me to log a meal, mark an exercise done, look up a pose, or say 'go to yoga'." };
  return { reply: "I don't have a local answer for that yet. I can navigate the app, log meals, mark or unmark exercises and workouts, and explain any exercise or yoga pose. Say help for examples." };
}
