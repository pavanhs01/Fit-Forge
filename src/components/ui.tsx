import { useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";

/* ───────── Tones ───────── */
export type Tone = "clay" | "sage" | "blue" | "rose" | "ochre" | "ink";

export const toneChip: Record<Tone, string> = {
  clay: "bg-claysoft text-clay",
  sage: "bg-sagesoft text-sage",
  blue: "bg-bluesoft text-blue",
  rose: "bg-rosesoft text-rose",
  ochre: "bg-ochresoft text-ochre",
  ink: "bg-sunken text-ink2",
};
export const toneText: Record<Tone, string> = {
  clay: "text-clay",
  sage: "text-sage",
  blue: "text-blue",
  rose: "text-rose",
  ochre: "text-ochre",
  ink: "text-ink",
};
export const toneBar: Record<Tone, string> = {
  clay: "bg-clay",
  sage: "bg-sage",
  blue: "bg-blue",
  rose: "bg-rose",
  ochre: "bg-ochre",
  ink: "bg-ink",
};

export const difficultyTone = (d: string): Tone => (d === "beginner" ? "sage" : d === "intermediate" ? "ochre" : "rose");
export const categoryTone = (c: string): Tone => (c === "strength" ? "blue" : c === "cardio" ? "rose" : c === "flexibility" ? "sage" : "ochre");

/* ───────── Buttons ───────── */
type BtnVariant = "primary" | "ink" | "outline" | "ghost" | "danger" | "success";
const btnVariants: Record<BtnVariant, string> = {
  primary: "bg-clay text-onclay hover:bg-clayhover shadow-[0_1px_0_rgba(255,255,255,0.18)_inset,0_8px_20px_-10px_var(--clay)]",
  ink: "bg-ink text-paper hover:opacity-90",
  outline: "bg-surface text-ink border border-linestrong hover:border-ink hover:bg-sunken",
  ghost: "text-ink2 hover:text-ink hover:bg-sunken",
  danger: "bg-rosesoft text-rose border border-rose/30 hover:border-rose",
  success: "bg-sage text-paper hover:opacity-90",
};
const btnSizes = { sm: "px-3.5 py-2 text-[13px] gap-1.5", md: "px-5 py-3 text-sm gap-2", lg: "px-7 py-4 text-base gap-2.5" };

export function Btn({
  variant = "primary",
  size = "md",
  className,
  ...p
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant; size?: keyof typeof btnSizes }) {
  return (
    <button
      {...p}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold tracking-tight transition-all duration-200 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none",
        btnVariants[variant],
        btnSizes[size],
        className,
      )}
    />
  );
}

export function IconBtn({ label, className, children, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      aria-label={label}
      title={label}
      {...p}
      className={cn("inline-flex h-10 w-10 items-center justify-center rounded-full text-ink2 transition-colors hover:bg-sunken hover:text-ink", className)}
    >
      {children}
    </button>
  );
}

/* ───────── Atoms ───────── */
export function Chip({ tone = "ink", children, className, icon: Icon }: { tone?: Tone; children: ReactNode; className?: string; icon?: LucideIcon }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize leading-none tracking-wide", toneChip[tone], className)}>
      {Icon && <Icon className="h-3 w-3" aria-hidden />}
      {children}
    </span>
  );
}

export function IconTile({ icon: Icon, tone = "clay", size = "md", className }: { icon: LucideIcon; tone?: Tone; size?: "sm" | "md" | "lg"; className?: string }) {
  const s = size === "sm" ? "h-9 w-9 rounded-xl" : size === "lg" ? "h-14 w-14 rounded-2xl" : "h-11 w-11 rounded-xl";
  const i = size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-5 w-5";
  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center", s, toneChip[tone], className)}>
      <Icon className={i} aria-hidden />
    </span>
  );
}

export function Bar({ value, tone = "clay", height = "h-2", className }: { value: number; tone?: Tone; height?: string; className?: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("w-full overflow-hidden rounded-full bg-sunken", height, className)} role="progressbar" aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100}>
      <motion.div className={cn("h-full rounded-full", toneBar[tone])} initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
    </div>
  );
}

export function Ring({ value, size = 96, stroke = 8, tone = "clay", children }: { value: number; size?: number; stroke?: number; tone?: Tone; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--sunken)" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          className={toneText[tone]}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c - (c * v) / 100 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={cn("relative h-7 w-12 shrink-0 rounded-full border transition-colors duration-200", checked ? "border-clay bg-clay" : "border-linestrong bg-sunken")}
    >
      <span className={cn("absolute top-0.5 h-5 w-5 rounded-full shadow-sm transition-all duration-200", checked ? "left-[1.4rem] bg-onclay" : "left-0.5 bg-ink3")} />
    </button>
  );
}

export function Label({ children, htmlFor, className }: { children: ReactNode; htmlFor?: string; className?: string }) {
  return (
    <label htmlFor={htmlFor} className={cn("mb-2 block text-[13px] font-semibold tracking-tight text-ink", className)}>
      {children}
    </label>
  );
}

export function Field({ label, className, ...p }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const id = useId();
  return (
    <div className={className}>
      <Label htmlFor={id}>{label}</Label>
      <input id={id} {...p} className="field" />
    </div>
  );
}

/* ───────── Headings ───────── */
export function PageHeader({
  index,
  kicker,
  title,
  accent,
  sub,
  action,
  center,
}: {
  index: string;
  kicker: string;
  title: ReactNode;
  accent?: ReactNode;
  sub?: ReactNode;
  action?: ReactNode;
  center?: boolean;
}) {
  return (
    <header className={cn("flex flex-col gap-5 pb-8 pt-2 md:flex-row md:items-end md:justify-between", center && "items-center text-center md:flex-col md:items-center")}>
      <div className={cn(center && "flex flex-col items-center")}>
        <p className="eyebrow mb-4 flex items-center gap-3">
          <span className="text-clay">{index}</span>
          <span aria-hidden className="h-px w-8 bg-linestrong" />
          <span>{kicker}</span>
        </p>
        <h1 className="display text-[2.75rem] text-ink sm:text-6xl">
          {title}
          {accent && <span className="italic text-clay"> {accent}</span>}
        </h1>
        {sub && <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink2">{sub}</p>}
      </div>
      {action}
    </header>
  );
}

export function SectionTitle({ icon: Icon, children, aside, tone = "ink" }: { icon?: LucideIcon; children: ReactNode; aside?: ReactNode; tone?: Tone }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <h3 className="eyebrow flex items-center gap-2.5 text-ink">
        {Icon && <Icon className={cn("h-4 w-4", toneText[tone])} aria-hidden />}
        {children}
      </h3>
      {aside}
    </div>
  );
}

export function Empty({ icon: Icon, title, text, action }: { icon: LucideIcon; title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <IconTile icon={Icon} tone="ink" size="lg" className="mb-5" />
      <h2 className="display text-3xl text-ink">{title}</h2>
      {text && <p className="mt-2 max-w-sm text-sm text-ink2">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

/* ───────── Image with graceful fallbacks ───────── */
const REMOTE = "https://fit-forge-rouge-sigma.vercel.app";
export function Photo({ src, alt, className, crop = false, contain = false, eager = false }: { src: string; alt: string; className?: string; crop?: boolean; contain?: boolean; eager?: boolean }) {
  const [stage, setStage] = useState(0);
  const url = stage === 0 ? src : stage === 1 ? REMOTE + src : "";
  return (
    <div className={cn("relative overflow-hidden bg-sunken", className)}>
      {stage < 2 ? (
        <img
          src={url}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          onError={() => setStage((s) => s + 1)}
          className={cn("h-full w-full", contain ? "object-contain" : "object-cover", crop && !contain && "scale-[1.36]")}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-claysoft">
          <span className="display text-5xl italic text-clay">{alt.charAt(0)}</span>
        </div>
      )}
    </div>
  );
}

/* ───────── Modal ───────── */
export function Modal({ open, onClose, children, width = "max-w-2xl", label }: { open: boolean; onClose: () => void; children: ReactNode; width?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus?.();
    };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/55 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            ref={ref}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={cn("max-h-[calc(100dvh-1rem)] w-full overflow-y-auto rounded-t-[1.75rem] border border-line bg-surface shadow-[var(--shadow-pop)] outline-none sm:max-h-[calc(100dvh-3rem)] sm:rounded-[1.75rem]", width)}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CloseBtn({ onClick, className }: { onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Close"
      className={cn("flex h-10 w-10 items-center justify-center rounded-full bg-paper/90 text-ink shadow-sm backdrop-blur transition-colors hover:bg-ink hover:text-paper", className)}
    >
      <X className="h-5 w-5" />
    </button>
  );
}

export const fade = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};
export const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };

export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const pretty = (s: string) => s.replace(/-/g, " ");
