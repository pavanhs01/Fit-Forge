import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, Filter, Lightbulb, ListChecks, Play, Search, Target, CirclePlay } from "lucide-react";
import { useApp } from "@/lib/store";
import { exerciseVideos, exercises } from "@/data/exercises";
import type { Exercise } from "@/lib/types";
import { Chip, CloseBtn, Modal, PageHeader, Photo, categoryTone, cap, difficultyTone } from "@/components/ui";
import { cn } from "@/utils/cn";

const MUSCLES = ["all", "chest", "back", "legs", "arms", "shoulders", "core", "triceps", "full-body"];
const CATS = [
  { id: "all", emoji: "📊" },
  { id: "strength", emoji: "💪" },
  { id: "cardio", emoji: "❤️" },
  { id: "flexibility", emoji: "🤸" },
  { id: "balance", emoji: "⚖️" },
];
const LEVELS = ["all", "beginner", "intermediate", "advanced"];

export function VideoFrame({ id, title }: { id: string; title: string }) {
  return (
    <iframe
      className="h-full w-full border-0 bg-black"
      src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&playsinline=1&rel=0`}
      title={title}
      referrerPolicy="strict-origin-when-cross-origin"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
      allowFullScreen
    />
  );
}

function Detail({ ex, done, autoPlay, onClose }: { ex: Exercise; done: boolean; autoPlay: boolean; onClose: () => void }) {
  const [playing, setPlaying] = useState(autoPlay);
  const ref = useRef<HTMLDivElement>(null);
  const video = exerciseVideos[ex.id];
  const play = () => {
    setPlaying(true);
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const stats = [
    ex.sets && { v: ex.sets, l: "Sets" },
    ex.reps && { v: ex.reps, l: "Reps" },
    ex.duration && { v: `${ex.duration}s`, l: "Duration" },
    ex.restSeconds && { v: `${ex.restSeconds}s`, l: "Rest" },
  ].filter(Boolean) as { v: string | number; l: string }[];

  return (
    <>
      <div className="relative" ref={ref}>
        <div className={`relative h-[min(56vh,42rem)] min-h-[16rem] w-full bg-sunken ${playing ? "aspect-video" : ""}`}>
          {playing && video ? (
            <VideoFrame id={video.id} title={video.title} />
          ) : (
            <>
              <Photo src={`/exercises/photos/${ex.id}.jpg`} alt={`${ex.name} correct form demonstration`} contain eager className="h-full w-full" />
              <div className="absolute inset-0 flex items-center justify-center bg-ink/25">
                <button onClick={play} aria-label={`Play ${ex.name} tutorial`} className="flex h-20 w-20 items-center justify-center rounded-full bg-clay text-onclay shadow-2xl transition-transform hover:scale-110">
                  <Play className="ml-1 h-8 w-8 fill-current" />
                </button>
              </div>
            </>
          )}
        </div>
        <CloseBtn onClick={onClose} className="absolute right-4 top-4" />
        {done && (
          <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-sage px-3.5 py-2 text-sm font-semibold text-paper">
            <Check className="h-4 w-4" strokeWidth={3} /> Completed
          </div>
        )}
      </div>
      <div className="space-y-7 p-6 sm:p-8">
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Chip tone={categoryTone(ex.category)}>{ex.category}</Chip>
            <Chip tone={difficultyTone(ex.difficulty)}>{ex.difficulty}</Chip>
          </div>
          <h2 className="display text-4xl text-ink sm:text-5xl">{ex.name}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink2">{ex.description}</p>
        </div>

        <div>
          <h3 className="eyebrow mb-3 flex items-center gap-2 text-ink">
            <Target className="h-4 w-4 text-ink2" /> Target Muscles
          </h3>
          <div className="flex flex-wrap gap-2">
            {ex.muscleGroups.map((m) => (
              <span key={m} className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-sm capitalize text-ink">
                {m}
              </span>
            ))}
          </div>
        </div>

        {ex.equipment.length > 0 && ex.equipment[0] !== "none" && (
          <div>
            <h3 className="eyebrow mb-3 text-ink">Equipment Needed</h3>
            <div className="flex flex-wrap gap-2">
              {ex.equipment.map((m) => (
                <span key={m} className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-sm capitalize text-ink">
                  {m.replace(/-/g, " ")}
                </span>
              ))}
            </div>
          </div>
        )}

        {stats.length > 0 && (
          <div className="bento" style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0,1fr))` }}>
            {stats.map((s) => (
              <div key={s.l} className="cell p-4 text-center">
                <p className="display num text-4xl text-clay">{s.v}</p>
                <p className="eyebrow mt-2">{s.l}</p>
              </div>
            ))}
          </div>
        )}

        <div>
          <h3 className="eyebrow mb-4 flex items-center gap-2 text-ink">
            <ListChecks className="h-4 w-4 text-ink2" /> Instructions
          </h3>
          <ol className="space-y-3">
            {ex.instructions.map((s, i) => (
              <li key={i} className="flex gap-4">
                <span className="num flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-claysoft font-mono text-xs font-semibold text-clay">{i + 1}</span>
                <span className="pt-0.5 text-[15px] leading-relaxed text-ink">{s}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl bg-bluesoft p-5">
          <h3 className="eyebrow mb-3 flex items-center gap-2 text-blue">
            <Lightbulb className="h-4 w-4" /> Pro Tips
          </h3>
          <ul className="space-y-2">
            {ex.tips.map((t, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-ink">
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <button onClick={play} className="flex w-full items-center justify-center gap-2.5 rounded-full bg-ink py-4 font-semibold text-paper transition-opacity hover:opacity-90">
          <CirclePlay className="h-5 w-5" /> Watch {video ? "YouTube" : "Video"} Tutorial
        </button>
      </div>
    </>
  );
}

export default function Exercises() {
  const { state } = useApp();
  const [params] = useSearchParams();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [lvl, setLvl] = useState("all");
  const [muscle, setMuscle] = useState("all");
  const [sel, setSel] = useState<Exercise | null>(null);
  const videoParam = params.get("video");

  useEffect(() => {
    if (videoParam) setSel(exercises.find((e) => e.id === videoParam) ?? null);
  }, [videoParam]);

  const done = new Set(state.completedExercises);
  const list = useMemo(() => {
    const s = q.toLowerCase();
    return exercises
      .filter((e) => {
        const m = !s || e.name.toLowerCase().includes(s) || e.muscleGroups.some((g) => g.toLowerCase().includes(s)) || e.description.toLowerCase().includes(s);
        return m && (cat === "all" || e.category === cat) && (lvl === "all" || e.difficulty === lvl) && (muscle === "all" || e.muscleGroups.some((g) => g.toLowerCase().includes(muscle.toLowerCase())));
      })
      .sort((a, b) => Number(!!exerciseVideos[b.id]) - Number(!!exerciseVideos[a.id]));
  }, [q, cat, lvl, muscle]);

  const count = (c: string) => exercises.filter((e) => e.category === c).length;

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <PageHeader
        index="03"
        kicker="Exercise library"
        title="Exercise"
        accent="Library"
        sub={`${exercises.length} exercises • ${count("strength")} strength • ${count("cardio")} cardio • ${count("flexibility")} flexibility • ${count("balance")} balance`}
      />

      <div className="space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink3" aria-hidden />
            <input type="search" aria-label="Search exercises" placeholder="Search by name, muscle group, or description..." value={q} onChange={(e) => setQ(e.target.value)} className="field !pl-12" />
          </div>
          <div className="flex items-center gap-3">
            <Filter className="h-5 w-5 text-ink2" aria-hidden />
            <label htmlFor="muscle" className="text-sm text-ink2">
              Muscle:
            </label>
            <select id="muscle" value={muscle} onChange={(e) => setMuscle(e.target.value)} className="field min-w-[10rem]">
              {MUSCLES.map((m) => (
                <option key={m} value={m}>
                  {m === "all" ? "All Muscles" : cap(m)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Category">
          {CATS.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              aria-pressed={cat === c.id}
              className={cn("rounded-full border px-4 py-2 text-sm font-semibold transition-colors", cat === c.id ? "border-ink bg-ink text-paper" : "border-line bg-surface text-ink2 hover:border-ink hover:text-ink")}
            >
              {c.emoji} {cap(c.id)}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Difficulty">
          {LEVELS.map((l) => (
            <button
              key={l}
              onClick={() => setLvl(l)}
              aria-pressed={lvl === l}
              className={cn("rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors", lvl === l ? "border-clay bg-claysoft text-clay" : "border-line text-ink2 hover:border-linestrong hover:text-ink")}
            >
              {l === "all" ? "All Levels" : cap(l)}
            </button>
          ))}
          <span className="eyebrow ml-auto">{list.length} shown</span>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="card py-20 text-center">
          <p className="display text-3xl text-ink">No exercises match</p>
          <p className="mt-2 text-sm text-ink2">Try a different search or clear a filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {list.map((e, i) => (
            <motion.button
              key={e.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i, 12) * 0.03 }}
              onClick={() => setSel(e)}
              className="group card overflow-hidden text-left transition-all duration-300 hover:-translate-y-1 hover:border-linestrong"
            >
              <div className="relative">
                <Photo src={`/exercises/photos/${e.id}.jpg`} alt={`${e.name} correct form`} contain className="aspect-[4/3] w-full bg-sunken [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.04]" />
                <div className="absolute left-3 top-3">
                  <Chip tone={categoryTone(e.category)} className="!bg-paper/95 shadow-sm">
                    {e.category}
                  </Chip>
                </div>
                {done.has(e.id) && (
                  <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-sage text-paper shadow-sm">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </div>
                )}
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-clay">{e.name}</h3>
                <p className="mb-4 mt-1 line-clamp-2 text-sm capitalize text-ink2">{e.muscleGroups.join(", ")}</p>
                <div className="flex items-center justify-between">
                  <Chip tone={difficultyTone(e.difficulty)}>{e.difficulty}</Chip>
                  <span className="num font-mono text-xs text-ink2">{e.sets ? `${e.sets}×${e.reps || e.duration + "s"}` : `${e.duration}s`}</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      )}

      <Modal open={!!sel} onClose={() => setSel(null)} width="max-w-[calc(100vw-2rem)] sm:max-w-[75vw]" label={sel?.name ?? "Exercise"}>
        {sel && <Detail key={`${sel.id}-${videoParam}`} ex={sel} done={done.has(sel.id)} autoPlay={videoParam === sel.id} onClose={() => setSel(null)} />}
      </Modal>
    </motion.div>
  );
}
