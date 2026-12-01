import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Flame, Moon, Sun, Target, User as UserIcon, Zap } from "lucide-react";
import { useApp } from "@/lib/store";
import { uid } from "@/lib/logic";
import type { ActivityLevel, Goal } from "@/lib/types";
import { Btn, Field, IconTile, Label, pretty, type Tone } from "@/components/ui";
import { Brand } from "@/components/Brand";
import { cn } from "@/utils/cn";

const STEPS = ["welcome", "profile", "goals", "activity", "review"] as const;
type Step = (typeof STEPS)[number];

interface Form {
  name: string;
  age: string;
  gender: string;
  weight: string;
  height: string;
  goal: string;
  activityLevel: string;
}
const EMPTY: Form = { name: "", age: "", gender: "", weight: "", height: "", goal: "", activityLevel: "" };

const GOALS = [
  { id: "weight-loss", label: "Weight Loss", desc: "Burn fat and get lean", icon: "🔥" },
  { id: "muscle-gain", label: "Muscle Gain", desc: "Build strength and size", icon: "💪" },
  { id: "general-fitness", label: "General Fitness", desc: "Stay healthy and active", icon: "⭐" },
  { id: "endurance", label: "Endurance", desc: "Improve stamina and cardio", icon: "🏃" },
  { id: "strength", label: "Strength", desc: "Maximize power output", icon: "🏋️" },
];
const LEVELS = [
  { id: "sedentary", label: "Sedentary", desc: "Little to no exercise", details: "Desk job, mostly sitting" },
  { id: "light", label: "Lightly Active", desc: "1-2 days per week", details: "Light exercise or walking" },
  { id: "moderate", label: "Moderately Active", desc: "3-4 days per week", details: "Regular exercise routine" },
  { id: "active", label: "Very Active", desc: "5-6 days per week", details: "Daily intense workouts" },
  { id: "very-active", label: "Extremely Active", desc: "7 days per week", details: "Athlete or physical job" },
];

function StepHead({ icon, tone, title, sub }: { icon: typeof Target; tone: Tone; title: string; sub: string }) {
  return (
    <div className="mb-8 text-center">
      <IconTile icon={icon} tone={tone} size="lg" className="mx-auto mb-5" />
      <h2 className="display text-4xl text-ink sm:text-5xl">{title}</h2>
      <p className="mt-3 text-ink2">{sub}</p>
    </div>
  );
}

const slide = { initial: { opacity: 0, x: 40 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -40 }, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const } };

export default function Onboarding() {
  const { startJourney, state, dispatch } = useApp();
  const nav = useNavigate();
  const [step, setStep] = useState<Step>("welcome");
  const [f, setF] = useState<Form>(EMPTY);
  const [busy, setBusy] = useState(false);
  const idx = STEPS.indexOf(step);
  const set = (k: keyof Form, v: string) => setF((p) => ({ ...p, [k]: v }));

  const can = step === "profile" ? !!(f.name && f.age && f.gender && f.weight && f.height) : step === "goals" ? !!f.goal : step === "activity" ? !!f.activityLevel : true;

  const finish = async () => {
    setBusy(true);
    const now = new Date().toISOString();
    startJourney({
      id: uid(),
      name: f.name.trim(),
      age: parseInt(f.age),
      gender: f.gender,
      weight: parseFloat(f.weight),
      height: parseFloat(f.height),
      goal: f.goal as Goal,
      activityLevel: f.activityLevel as ActivityLevel,
      createdAt: now,
      updatedAt: now,
    });
    await new Promise((r) => setTimeout(r, 500));
    nav("/");
  };

  const dark = state.settings.darkMode;

  return (
    <div className="paper-grid relative flex min-h-screen flex-col">
      <header className="flex items-center justify-between p-5 sm:px-10 sm:py-7">
        <Brand />
        <button
          onClick={() => dispatch({ type: "UPDATE_SETTINGS", payload: { darkMode: !dark } })}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink2 hover:border-ink hover:text-ink"
        >
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </header>

      <div className="flex flex-1 items-center justify-center p-4 pb-16">
        <div className="w-full max-w-2xl">
          {step !== "welcome" && (
            <div className="mb-6">
              <div className="mb-3 flex items-center justify-between">
                <span className="eyebrow text-ink">
                  Step {idx} of {STEPS.length - 1}
                </span>
                <span className="num font-mono text-xs font-semibold text-clay">{Math.round((idx / (STEPS.length - 1)) * 100)}%</span>
              </div>
              <div className="flex gap-1.5">
                {STEPS.slice(1).map((s, i) => (
                  <div key={s} className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                    <motion.div className="h-full bg-clay" initial={false} animate={{ width: i < idx ? "100%" : "0%" }} transition={{ duration: 0.4 }} />
                  </div>
                ))}
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            {step === "welcome" && (
              <motion.div key="w" {...slide} className="py-6 text-center">
                <p className="eyebrow mb-6 flex items-center justify-center gap-3">
                  <span className="text-clay">00</span>
                  <span aria-hidden className="h-px w-8 bg-linestrong" />
                  Your personal fitness engine
                </p>
                <h1 className="display text-[3.4rem] text-ink sm:text-[5.5rem]">
                  Welcome to
                  <br />
                  <span className="italic text-clay">FitForge</span>
                </h1>
                <p className="mx-auto mt-7 max-w-md text-lg leading-relaxed text-ink2">Your personal fitness engine. Let's create a personalized plan to help you achieve your health and fitness goals.</p>
                <Btn size="lg" className="mt-10" onClick={() => setStep("profile")}>
                  Get Started <ArrowRight className="h-5 w-5" />
                </Btn>
                <p className="eyebrow mt-7">Takes about 2 minutes</p>
              </motion.div>
            )}

            {step === "profile" && (
              <motion.div key="p" {...slide} className="card p-6 sm:p-10">
                <StepHead icon={UserIcon} tone="blue" title="Tell us about yourself" sub="This helps us calculate your metrics accurately" />
                <div className="space-y-5">
                  <Field label="Your Name" value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="John Doe" />
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Age" type="number" value={f.age} onChange={(e) => set("age", e.target.value)} placeholder="25" />
                    <div>
                      <Label htmlFor="gender">Gender</Label>
                      <select id="gender" value={f.gender} onChange={(e) => set("gender", e.target.value)} className="field">
                        <option value="">Select</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Weight (kg)" type="number" value={f.weight} onChange={(e) => set("weight", e.target.value)} placeholder="70" />
                    <Field label="Height (cm)" type="number" value={f.height} onChange={(e) => set("height", e.target.value)} placeholder="175" />
                  </div>
                </div>
              </motion.div>
            )}

            {step === "goals" && (
              <motion.div key="g" {...slide} className="card p-6 sm:p-10">
                <StepHead icon={Target} tone="clay" title="What's your main goal?" sub="We'll tailor your plan accordingly" />
                <div role="radiogroup" aria-label="Main goal" className="grid gap-3">
                  {GOALS.map((g) => {
                    const on = f.goal === g.id;
                    return (
                      <button
                        key={g.id}
                        role="radio"
                        aria-checked={on}
                        onClick={() => set("goal", g.id)}
                        className={cn("flex items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all", on ? "border-clay bg-claysoft" : "border-line bg-surface hover:border-linestrong")}
                      >
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-paper text-2xl">{g.icon}</span>
                        <span className="flex-1">
                          <span className="block text-lg font-semibold text-ink">{g.label}</span>
                          <span className="block text-sm text-ink2">{g.desc}</span>
                        </span>
                        <span className={cn("flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors", on ? "border-clay bg-clay text-onclay" : "border-linestrong")}>{on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === "activity" && (
              <motion.div key="a" {...slide} className="card p-6 sm:p-10">
                <StepHead icon={Zap} tone="sage" title="How active are you?" sub="This helps determine your workout intensity" />
                <div role="radiogroup" aria-label="Activity level" className="grid gap-3">
                  {LEVELS.map((l) => {
                    const on = f.activityLevel === l.id;
                    return (
                      <button
                        key={l.id}
                        role="radio"
                        aria-checked={on}
                        onClick={() => set("activityLevel", l.id)}
                        className={cn("flex items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all", on ? "border-sage bg-sagesoft" : "border-line bg-surface hover:border-linestrong")}
                      >
                        <span className="flex-1">
                          <span className="flex flex-wrap items-baseline gap-x-3">
                            <span className="text-lg font-semibold text-ink">{l.label}</span>
                            <span className="eyebrow">{l.desc}</span>
                          </span>
                          <span className="mt-1 block text-sm text-ink2">{l.details}</span>
                        </span>
                        <span className={cn("flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors", on ? "border-sage bg-sage text-paper" : "border-linestrong")}>{on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === "review" && (
              <motion.div key="r" {...slide} className="card p-6 sm:p-10">
                <StepHead icon={Check} tone="sage" title="Review your profile" sub="Everything look good?" />
                <dl className="rounded-2xl border border-line bg-paper px-5">
                  {[
                    ["Name", f.name],
                    ["Age", `${f.age} years`],
                    ["Gender", f.gender],
                    ["Weight", `${f.weight} kg`],
                    ["Height", `${f.height} cm`],
                    ["Goal", pretty(f.goal)],
                    ["Activity Level", pretty(f.activityLevel)],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between border-b border-line py-3.5 last:border-0">
                      <dt className="text-sm text-ink2">{k}</dt>
                      <dd className="num font-semibold capitalize text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 text-center text-sm text-ink2">We'll create a personalized 4-week workout plan based on your profile.</p>
              </motion.div>
            )}
          </AnimatePresence>

          {step !== "welcome" && (
            <div className="mt-6 flex justify-between">
              <Btn variant="outline" onClick={() => setStep(STEPS[idx - 1])}>
                <ArrowLeft className="h-4 w-4" /> Back
              </Btn>
              {step !== "review" ? (
                <Btn disabled={!can} onClick={() => setStep(STEPS[idx + 1])}>
                  Next <ArrowRight className="h-4 w-4" />
                </Btn>
              ) : (
                <Btn variant="success" size="lg" disabled={busy} onClick={finish}>
                  {busy ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-paper/30 border-t-paper" />
                      Creating Plan...
                    </>
                  ) : (
                    <>
                      Start Your Journey <Flame className="h-4 w-4" />
                    </>
                  )}
                </Btn>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
