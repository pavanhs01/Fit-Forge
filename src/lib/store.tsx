import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from "react";
import { exercises } from "@/data/exercises";
import type { AppState, CheckIn, Meal, ProgressEntry, Settings, TestResult, User, Plan, Workout } from "./types";
import {
  buildPlan,
  calcFitnessScore,
  calcHealthMetrics,
  calcStreak,
  chime,
  emptyState,
  todayKey,
  uid,
  workoutDate,
} from "./logic";

type Action =
  | { type: "SET_USER"; payload: User }
  | { type: "SET_PLAN"; payload: Plan }
  | { type: "COMPLETE_WORKOUT"; payload: { workoutId: string; duration: number; caloriesBurned: number } }
  | { type: "UNCOMPLETE_WORKOUT"; payload: string }
  | { type: "SET_TODAY_WORKOUT"; payload: Workout | null }
  | { type: "SET_CHECK_IN"; payload: CheckIn }
  | { type: "ADD_MEAL"; payload: Meal }
  | { type: "ADD_PROGRESS"; payload: ProgressEntry }
  | { type: "ADD_TEST_RESULT"; payload: TestResult }
  | { type: "UPDATE_SETTINGS"; payload: Partial<Settings> }
  | { type: "COMPLETE_EXERCISE"; payload: string }
  | { type: "UNCOMPLETE_EXERCISE"; payload: string }
  | { type: "HYDRATE_STATE"; payload: Partial<AppState> }
  | { type: "RESET_STATE" };

function reducer(state: AppState, a: Action): AppState {
  switch (a.type) {
    case "SET_USER":
      return { ...state, user: a.payload, healthMetrics: calcHealthMetrics(a.payload) };
    case "SET_PLAN":
      return { ...state, currentPlan: a.payload };
    case "COMPLETE_WORKOUT": {
      const w = state.currentPlan?.workouts.find((x) => x.id === a.payload.workoutId);
      const log = {
        id: uid(),
        workoutId: a.payload.workoutId,
        workoutName: w?.name || "Unknown",
        completedAt: new Date().toISOString(),
        duration: a.payload.duration,
        caloriesBurned: a.payload.caloriesBurned,
      };
      if (state.settings.soundEffects) chime("complete");
      if (state.settings.reminderNotifications && "Notification" in window && Notification.permission === "granted") {
        new Notification("FitForge - Workout Complete! 🎉", { body: `Great job completing ${log.workoutName}! Keep up the momentum!` });
      }
      const plan = state.currentPlan
        ? {
            ...state.currentPlan,
            workouts: state.currentPlan.workouts.map((x) =>
              x.id === a.payload.workoutId ? { ...x, isCompleted: true, completedAt: new Date().toISOString() } : x,
            ),
          }
        : null;
      return { ...state, workoutLogs: [...state.workoutLogs, log], currentPlan: plan };
    }
    case "UNCOMPLETE_WORKOUT": {
      const fix = (w: Workout): Workout => (w.id === a.payload ? { ...w, isCompleted: false, completedAt: undefined } : w);
      return {
        ...state,
        currentPlan: state.currentPlan ? { ...state.currentPlan, workouts: state.currentPlan.workouts.map(fix) } : null,
        todayWorkout: state.todayWorkout ? fix(state.todayWorkout) : null,
        workoutLogs: state.workoutLogs.filter((l) => l.workoutId !== a.payload),
      };
    }
    case "SET_TODAY_WORKOUT":
      return { ...state, todayWorkout: a.payload };
    case "SET_CHECK_IN": {
      const history = [...state.checkInHistory.filter((c) => c.date !== a.payload.date), a.payload].sort((x, y) => y.date.localeCompare(x.date));
      return { ...state, checkIn: a.payload, checkInHistory: history, streak: calcStreak(history, state.streak.lastActiveDate) };
    }
    case "ADD_MEAL": {
      const day = todayKey();
      const base =
        state.nutrition?.date === day
          ? state.nutrition
          : { date: day, meals: [], totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFat: 0 };
      return {
        ...state,
        nutrition: {
          ...base,
          meals: [...base.meals, a.payload],
          totalCalories: base.totalCalories + a.payload.calories,
          totalProtein: base.totalProtein + a.payload.protein,
          totalCarbs: base.totalCarbs + a.payload.carbs,
          totalFat: base.totalFat + a.payload.fat,
        },
      };
    }
    case "ADD_PROGRESS":
      return { ...state, progress: [...state.progress, a.payload] };
    case "ADD_TEST_RESULT":
      return { ...state, fitnessTestResults: [...state.fitnessTestResults, a.payload] };
    case "UPDATE_SETTINGS":
      return { ...state, settings: { ...state.settings, ...a.payload } };
    case "COMPLETE_EXERCISE":
      return state.completedExercises.includes(a.payload) ? state : { ...state, completedExercises: [...state.completedExercises, a.payload] };
    case "UNCOMPLETE_EXERCISE":
      return { ...state, completedExercises: state.completedExercises.filter((x) => x !== a.payload) };
    case "HYDRATE_STATE":
      return { ...state, ...a.payload };
    case "RESET_STATE":
      return { ...emptyState(), settings: { ...emptyState().settings, darkMode: state.settings.darkMode } };
    default:
      return state;
  }
}

interface Ctx {
  state: AppState;
  dispatch: (a: Action) => void;
  today: string;
  isOnboardingComplete: boolean;
  canAccessWorkout: (id: string) => boolean;
  fitnessScore: number;
  weeklyProgress: { completed: number; total: number; percentage: number };
  startJourney: (u: User) => void;
  resetApp: () => void;
}

const AppContext = createContext<Ctx | undefined>(undefined);

export function AppProvider({ initial, persist, children }: { initial: Partial<AppState> | null; persist: (s: AppState) => void; children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => {
    const base = emptyState();
    return initial ? { ...base, ...initial, settings: { ...base.settings, ...initial.settings } } : base;
  });
  const [today, setToday] = useState(todayKey());

  useEffect(() => {
    persist(state);
  }, [state, persist]);

  useEffect(() => {
    const id = window.setInterval(() => setToday(todayKey()), 60000);
    return () => window.clearInterval(id);
  }, []);

  // theme class
  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.settings.darkMode);
    try {
      localStorage.setItem("fitforge_theme", JSON.stringify(state.settings.darkMode ? "dark" : "light"));
    } catch {
      /* ignore */
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", state.settings.darkMode ? "#14110e" : "#f3eee6");
  }, [state.settings.darkMode]);

  // keep streak in sync with date rollover
  useEffect(() => {
    if (state.checkInHistory.length === 0) return;
    const s = calcStreak(state.checkInHistory, state.streak.lastActiveDate);
    if (s.currentStreak !== state.streak.currentStreak || s.longestStreak !== state.streak.longestStreak || s.lastActiveDate !== state.streak.lastActiveDate) {
      dispatch({ type: "HYDRATE_STATE", payload: { streak: s } });
    }
  }, [state.checkInHistory, state.streak, today]);

  // today's workout
  useEffect(() => {
    const plan = state.currentPlan;
    if (!plan) {
      if (state.todayWorkout) dispatch({ type: "SET_TODAY_WORKOUT", payload: null });
      return;
    }
    const w = plan.workouts.find((x) => workoutDate(plan, x) === today);
    if (w && (state.todayWorkout?.id !== w.id || state.todayWorkout.isCompleted !== w.isCompleted)) dispatch({ type: "SET_TODAY_WORKOUT", payload: w });
    else if (!w && state.todayWorkout) dispatch({ type: "SET_TODAY_WORKOUT", payload: null });
  }, [state.currentPlan, state.todayWorkout, today]);

  const canAccessWorkout = useCallback(
    (id: string) => {
      if (!state.settings.enforceWorkouts) return true;
      const list = state.currentPlan?.workouts ?? [];
      const i = list.findIndex((w) => w.id === id);
      if (i <= 0) return true;
      const prev = list[i - 1];
      return prev.isRequired ? prev.isCompleted : true;
    },
    [state.currentPlan, state.settings.enforceWorkouts],
  );

  const value = useMemo<Ctx>(() => {
    const list = state.currentPlan?.workouts ?? [];
    const done = list.filter((w) => w.isCompleted).length;
    return {
      state,
      dispatch,
      today,
      isOnboardingComplete: !!state.user && !!state.currentPlan,
      canAccessWorkout,
      fitnessScore: calcFitnessScore(state.workoutLogs, state.checkInHistory, state.fitnessTestResults),
      weeklyProgress: { completed: done, total: list.length, percentage: list.length ? Math.round((done / list.length) * 100) : 0 },
      startJourney: (u: User) => {
        dispatch({ type: "SET_USER", payload: u });
        dispatch({ type: "SET_PLAN", payload: buildPlan(u, exercises) });
      },
      resetApp: () => dispatch({ type: "RESET_STATE" }),
    };
  }, [state, today, canAccessWorkout]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const c = useContext(AppContext);
  if (!c) throw new Error("useApp must be used within AppProvider");
  return c;
}
