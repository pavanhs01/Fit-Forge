import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Dumbbell, Info, Timer, Trophy } from "lucide-react";
import { useApp } from "@/lib/store";
import { fitnessTests } from "@/data/tests";
import type { FitnessTest as FT, TestResult } from "@/lib/types";
import { Btn, IconTile, PageHeader, SectionTitle, cap, fade, stagger } from "@/components/ui";
import { cn } from "@/utils/cn";

const levelBar: Record<string, string> = { elite: "bg-rose", advanced: "bg-blue", intermediate: "bg-sage", beginner: "bg-linestrong" };
const levelText: Record<string, string> = { elite: "text-rose", advanced: "text-blue", intermediate: "text-sage", beginner: "text-ink2" };
const levelChip: Record<string, string> = { elite: "bg-rosesoft text-rose", advanced: "bg-bluesoft text-blue", intermediate: "bg-sagesoft text-sage", beginner: "bg-sunken text-ink2" };
const nice = (id: string) => id.split("-").map(cap).join(" ");

export default function FitnessTest() {
  const { state, dispatch } = useApp();
  const [test, setTest] = useState<FT | null>(null);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [step, setStep] = useState(0);
  const [finished, setFinished] = useState(false);

  const start = (t: FT) => {
    setTest(t);
    setScores({});
    setStep(0);
    setFinished(false);
  };

  const complete = () => {
    if (!test) return;
    let sum = 0;
    test.exercises.forEach((e) => {
      const target = e.targetReps || e.targetTime || 1;
      sum += Math.min(100, ((scores[e.exerciseId] || 0) / target) * 100);
    });
    const pct = sum / test.exercises.length;
    const level: TestResult["level"] = pct >= test.scoring.elite ? "elite" : pct >= test.scoring.advanced ? "advanced" : pct >= test.scoring.intermediate ? "intermediate" : "beginner";
    dispatch({ type: "ADD_TEST_RESULT", payload: { testId: test.id, date: new Date().toISOString(), scores, totalScore: Math.round(pct), level, percentile: Math.round(pct) } });
    setFinished(true);
  };

  const next = () => (test && step < test.exercises.length - 1 ? setStep(step + 1) : complete());

  if (test && !finished) {
    const cur = test.exercises[step];
    return (
      <motion.div key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto max-w-xl space-y-6 pt-4">
        <div className="flex gap-2" aria-label={`Exercise ${step + 1} of ${test.exercises.length}`}>
          {test.exercises.map((_, i) => (
            <div key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors", i <= step ? "bg-clay" : "bg-line")} />
          ))}
        </div>
        <div className="card p-8 text-center sm:p-10">
          <IconTile icon={Dumbbell} tone="clay" size="lg" className="mx-auto mb-5" />
          <p className="eyebrow mb-3">
            Exercise {step + 1} of {test.exercises.length}
          </p>
          <h2 className="display mb-6 text-5xl text-ink">{nice(cur.exerciseId)}</h2>
          <div className="mb-7 rounded-2xl bg-paper p-5 ring-1 ring-line">
            <p className="eyebrow mb-2">Target</p>
            <p className="display num text-4xl text-clay">{cur.targetReps ? `${cur.targetReps} reps` : `${cur.targetTime} seconds`}</p>
            <p className="mt-2 text-sm text-ink2">Measurement: {cur.measurement}</p>
          </div>
          <label htmlFor="res" className="mb-3 block text-sm font-semibold text-ink">
            Your Result
          </label>
          <input
            id="res"
            type="number"
            min={0}
            value={scores[cur.exerciseId] || ""}
            onChange={(e) => setScores((s) => ({ ...s, [cur.exerciseId]: parseInt(e.target.value) || 0 }))}
            placeholder={cur.measurement === "time" ? "Seconds" : "Reps"}
            className="field mx-auto max-w-xs !py-4 text-center font-display !text-5xl placeholder:text-ink3/60"
          />
        </div>
        <Btn size="lg" className="w-full" disabled={!scores[cur.exerciseId]} onClick={next}>
          {step < test.exercises.length - 1 ? (
            <>
              Next Exercise <ArrowRight className="h-5 w-5" />
            </>
          ) : (
            <>
              Complete Test <Check className="h-5 w-5" />
            </>
          )}
        </Btn>
      </motion.div>
    );
  }

  if (test && finished) {
    const r = state.fitnessTestResults[state.fitnessTestResults.length - 1];
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto max-w-xl space-y-6 pt-4 text-center">
        <div className="card p-8 sm:p-10">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-clay text-onclay shadow-[0_20px_40px_-16px_var(--clay)]">
            <Trophy className="h-11 w-11" />
          </div>
          <p className="eyebrow mb-3">Test complete</p>
          <h2 className="display text-4xl text-ink">{test.name}</h2>
          <div className="display num my-6 text-[6rem] leading-none text-clay">
            {r.totalScore}
            <span className="text-4xl text-ink3">/100</span>
          </div>
          <span className={cn("inline-flex items-center rounded-full px-5 py-2.5 text-lg font-semibold", levelChip[r.level])}>{cap(r.level)} Level</span>
          <div className="mt-8 text-left">
            {test.exercises.map((e) => {
              const got = r.scores[e.exerciseId] || 0;
              const tgt = e.targetReps || e.targetTime || 1;
              return (
                <div key={e.exerciseId} className="flex items-center justify-between border-b border-line py-3.5 last:border-0">
                  <span className="text-ink2">{nice(e.exerciseId)}</span>
                  <span className="num">
                    <span className="font-semibold text-ink">{got}</span>
                    <span className="text-sm text-ink3">
                      /{tgt} ({Math.round((got / tgt) * 100)}%)
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <Btn size="lg" onClick={() => setTest(null)}>
          Back to Tests
        </Btn>
      </motion.div>
    );
  }

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={fade}>
        <PageHeader center index="07" kicker="Assessment" title="Fitness" accent="Tests" sub="Assess your fitness level and track improvement" />
      </motion.div>

      {state.fitnessTestResults.length > 0 && (
        <motion.section variants={fade} className="card p-6 sm:p-8">
          <SectionTitle icon={Trophy} tone="ochre">
            Your Progress
          </SectionTitle>
          {state.fitnessTestResults.slice(-3).map((s, i) => (
            <div key={i} className="flex items-center justify-between border-b border-line py-3.5 last:border-0">
              <div>
                <p className="font-medium text-ink">{fitnessTests.find((t) => t.id === s.testId)?.name}</p>
                <p className="num text-sm text-ink2">{new Date(s.date).toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <p className="display num text-3xl text-clay">{s.totalScore}/100</p>
                <p className={cn("text-sm font-medium capitalize", levelText[s.level])}>{s.level}</p>
              </div>
            </div>
          ))}
        </motion.section>
      )}

      <motion.div variants={fade}>
        <h3 className="eyebrow mb-4 text-ink">Available Tests</h3>
        <div className="bento lg:grid-cols-2">
          {fitnessTests.map((t, i) => (
            <button key={t.id} onClick={() => start(t)} className="group cell flex items-start gap-5 p-6 text-left transition-colors hover:bg-sunken/70 sm:p-7">
              <span className="display num w-10 shrink-0 text-4xl leading-none text-ink3 transition-colors group-hover:text-clay">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex-1">
                <div className="mb-1 flex items-center gap-2.5">
                  <Timer className="h-4 w-4 text-clay" aria-hidden />
                  <h3 className="text-lg font-semibold tracking-tight text-ink">{t.name}</h3>
                </div>
                <p className="mb-4 text-sm text-ink2">{t.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {t.exercises.map((e) => (
                    <span key={e.exerciseId} className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs text-ink2">
                      {nice(e.exerciseId)}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-clay">
                  Start Test <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      <motion.section variants={fade} className="card p-6 sm:p-8">
        <SectionTitle icon={Info}>Scoring Guide</SectionTitle>
        <div className="bento grid-cols-2 lg:grid-cols-4">
          {[
            ["elite", "Elite", "95-100%"],
            ["advanced", "Advanced", "80-94%"],
            ["intermediate", "Intermediate", "60-79%"],
            ["beginner", "Beginner", "Below 60%"],
          ].map(([k, l, r]) => (
            <div key={k} className="cell p-4 text-center">
              <p className={cn("font-semibold", levelText[k])}>{l}</p>
              <p className="num mt-1 font-mono text-xs text-ink2">{r}</p>
              <span className={cn("mx-auto mt-3 block h-1 w-8 rounded-full", levelBar[k])} />
            </div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}
