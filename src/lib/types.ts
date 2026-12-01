export type Category = "strength" | "cardio" | "flexibility" | "balance";
export type Difficulty = "beginner" | "intermediate" | "advanced";
export type Goal = "weight-loss" | "muscle-gain" | "general-fitness" | "endurance" | "strength";
export type ActivityLevel = "sedentary" | "light" | "moderate" | "active" | "very-active";
export type MealType = "breakfast" | "lunch" | "dinner" | "snack";
export type Mood = "great" | "good" | "okay" | "tired" | "bad";

export interface Exercise {
  id: string;
  name: string;
  description: string;
  muscleGroups: string[];
  category: Category;
  difficulty: Difficulty;
  equipment: string[];
  instructions: string[];
  tips: string[];
  sets?: number;
  reps?: string;
  duration?: number;
  restSeconds?: number;
}

export interface YogaPose {
  id: string;
  name: string;
  focus: string;
  level: string;
  duration: string;
  benefits: string;
  instructions: string[];
  videoId?: string;
  videoTitle?: string;
}

export interface Recipe {
  id: string;
  name: string;
  purpose: string;
  meal: MealType;
  imageUrl: string;
  prepTime: string;
  calories: number;
  protein: number;
  ingredients: string[];
  instructions: string[];
  nutritionNote: string;
}

export interface FitnessTest {
  id: string;
  name: string;
  description: string;
  exercises: { exerciseId: string; targetReps?: number; targetTime?: number; measurement: "reps" | "time" }[];
  scoring: { beginner: number; intermediate: number; advanced: number; elite: number };
}

export interface User {
  id: string;
  name: string;
  age: number;
  gender: string;
  weight: number;
  height: number;
  goal: Goal;
  activityLevel: ActivityLevel;
  createdAt: string;
  updatedAt: string;
}

export interface HealthMetrics {
  bmi: number;
  bmr: number;
  tdee: number;
  targetCalories: number;
  macros: { protein: number; carbs: number; fat: number };
}

export interface Workout {
  id: string;
  name: string;
  description: string;
  difficulty: Difficulty;
  duration: number;
  exercises: string[];
  category: string;
  isRequired: boolean;
  weekNumber: number;
  dayNumber: number;
  scheduledDate: string;
  isCompleted: boolean;
  completedAt?: string;
}

export interface Plan {
  id: string;
  name: string;
  description: string;
  duration: number;
  difficulty: Difficulty;
  goal: Goal;
  workouts: Workout[];
  createdAt: string;
  startDate: string;
}

export interface WorkoutLog {
  id: string;
  workoutId: string;
  workoutName: string;
  completedAt: string;
  duration: number;
  caloriesBurned: number;
}

export interface CheckIn {
  date: string;
  mood: Mood;
  sleep: number;
  water: number;
  energy: number;
  stress: number;
  notes: string;
  completed: boolean;
}

export interface Meal {
  id: string;
  name: string;
  type: MealType;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  timestamp: string;
}

export interface Nutrition {
  date: string;
  meals: Meal[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export interface ProgressEntry {
  date: string;
  weight?: number;
  bodyFat?: number;
  measurements?: { chest?: number; waist?: number; hips?: number };
  notes?: string;
}

export interface TestResult {
  testId: string;
  date: string;
  scores: Record<string, number>;
  totalScore: number;
  level: "beginner" | "intermediate" | "advanced" | "elite";
  percentile: number;
}

export interface Streak {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
}

export interface Settings {
  enforceWorkouts: boolean;
  requireCheckIn: boolean;
  reminderNotifications: boolean;
  soundEffects: boolean;
  darkMode: boolean;
  units: "metric" | "imperial";
  notificationEmail?: string;
}

export interface AppState {
  user: User | null;
  healthMetrics: HealthMetrics | null;
  currentPlan: Plan | null;
  todayWorkout: Workout | null;
  checkIn: CheckIn | null;
  checkInHistory: CheckIn[];
  nutrition: Nutrition | null;
  progress: ProgressEntry[];
  workoutLogs: WorkoutLog[];
  streak: Streak;
  settings: Settings;
  fitnessTestResults: TestResult[];
  completedExercises: string[];
}
