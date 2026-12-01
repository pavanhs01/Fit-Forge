import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp, CirclePlay, Play, Video } from "lucide-react";
import { yogaPoses } from "@/data/yoga";
import type { YogaPose } from "@/lib/types";
import { Chip, CloseBtn, Modal, PageHeader, Photo } from "@/components/ui";
import { VideoFrame } from "./Exercises";

const img = (id: string) => `/yoga/photos/${id}.jpg`;

function Detail({ pose, autoPlay, onClose }: { pose: YogaPose; autoPlay: boolean; onClose: () => void }) {
  const [showSteps, setShowSteps] = useState(true);
  const [playing, setPlaying] = useState(autoPlay);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (playing) ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [playing]);

  return (
    <>
      <div className="relative">
        <Photo src={img(pose.id)} alt={`${pose.name} yoga demonstration`} contain eager className="h-[min(56vh,42rem)] min-h-[16rem] w-full bg-sunken" />
        <CloseBtn onClick={onClose} className="absolute right-4 top-4" />
      </div>
      <div className="space-y-6 p-6 sm:p-8">
        <div>
          <Chip tone="sage">{pose.level}</Chip>
          <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">{pose.name}</h2>
          <p className="mt-2 font-medium capitalize text-sage">
            {pose.level} • {pose.focus} • {pose.duration}
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink2">{pose.benefits}</p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-line">
          <button type="button" onClick={() => setShowSteps(!showSteps)} aria-expanded={showSteps} className="flex w-full items-center justify-between bg-paper p-4 font-semibold text-ink">
            <span>Alignment instructions</span>
            {showSteps ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
          </button>
          {showSteps && (
            <ol className="space-y-3 p-5">
              {pose.instructions.map((s, i) => (
                <li key={s} className="flex gap-4 text-[15px] leading-relaxed text-ink">
                  <span className="num flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sagesoft font-mono text-xs font-semibold text-sage">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          )}
        </div>

        {playing ? (
          <div ref={ref} className="aspect-video overflow-hidden rounded-2xl bg-black">
            {pose.videoId ? (
              <VideoFrame id={pose.videoId} title={pose.videoTitle ?? pose.name} />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-white/80">
                <Video className="h-10 w-10 opacity-60" />
                <p>No verified tutorial video is wired in for {pose.name} yet.</p>
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${pose.name} yoga pose tutorial`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black"
                >
                  <Play className="h-4 w-4" /> Find a tutorial on YouTube
                </a>
              </div>
            )}
          </div>
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="flex w-full items-center justify-center gap-2.5 rounded-full bg-sage py-4 font-semibold text-paper transition-opacity hover:opacity-90">
            <CirclePlay className="h-5 w-5" /> Watch form tutorial
          </button>
        )}
      </div>
    </>
  );
}

export default function Yoga() {
  const [params] = useSearchParams();
  const [sel, setSel] = useState<YogaPose | null>(null);
  const v = params.get("video");
  useEffect(() => {
    const p = yogaPoses.find((x) => x.id === v);
    if (p) setSel(p);
  }, [v]);

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <PageHeader index="08" kicker="Mobility & calm" title="Yoga" sub={`${yogaPoses.length} guided poses with alignment notes and video tutorials`} />
      <div className="grid gap-6 md:grid-cols-2">
        {yogaPoses.map((p, i) => (
          <motion.article key={p.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 12) * 0.03 }} className="group card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-linestrong">
            <button type="button" onClick={() => setSel(p)} className="block w-full text-left">
              <Photo src={img(p.id)} alt={`${p.name} yoga pose`} contain className="aspect-[4/3] w-full bg-sunken [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.04]" />
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-lg font-semibold tracking-tight text-ink">{p.name}</h2>
                  <Chip tone="sage">{p.level}</Chip>
                </div>
                <p className="mt-1 text-sm text-ink2">
                  {p.focus} • {p.duration}
                </p>
                <p className="mt-3 line-clamp-2 text-sm text-ink">{p.benefits}</p>
              </div>
            </button>
          </motion.article>
        ))}
      </div>
      <Modal open={!!sel} onClose={() => setSel(null)} width="max-w-[calc(100vw-2rem)] sm:max-w-[75vw]" label={sel?.name ?? "Yoga pose"}>
        {sel && <Detail key={sel.id} pose={sel} autoPlay={v === sel.id} onClose={() => setSel(null)} />}
      </Modal>
    </motion.div>
  );
}
