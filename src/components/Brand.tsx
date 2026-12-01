import { cn } from "@/utils/cn";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("h-10 w-10", className)} aria-hidden>
      <rect width="64" height="64" rx="16" fill="var(--ink)" />
      <path d="M33 10c1 8-8 12-8 22 0 5 3 9 7 10-2-3-1-6 1-9 2 3 6 4 6 9 0 3-1 5-3 6 7-2 11-8 11-15 0-9-7-13-14-23z" fill="var(--clay)" />
      <rect x="14" y="48" width="36" height="5" rx="1.5" fill="var(--paper)" />
    </svg>
  );
}

export function Brand({ tagline = true, className }: { tagline?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Mark />
      <div className="leading-none">
        <div className="display text-[1.75rem] text-ink">FitForge</div>
        {tagline && <div className="eyebrow mt-1.5 text-[10px]">Your Fitness Engine</div>}
      </div>
    </div>
  );
}
