import { useEffect, useState, type ReactNode } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, ClipboardCheck, Dumbbell, Flame, Flower2, LayoutDashboard, LogOut, Menu, Moon, RotateCcw, Salad, Settings, Sun, TrendingUp, Trophy, X } from "lucide-react";
import { useApp } from "@/lib/store";
import { cn } from "@/utils/cn";
import { Brand } from "./Brand";
import { Assistant } from "./Assistant";
import { useSession } from "./Gate";
import { pretty } from "./ui";

export const NAV = [
  { path: "/", icon: LayoutDashboard, label: "Dashboard" },
  { path: "/workout-plan", icon: CalendarDays, label: "Workout Plan" },
  { path: "/exercises", icon: Dumbbell, label: "Exercises" },
  { path: "/nutrition", icon: Salad, label: "Nutrition" },
  { path: "/check-in", icon: ClipboardCheck, label: "Daily Check-in" },
  { path: "/progress", icon: TrendingUp, label: "Progress" },
  { path: "/fitness-test", icon: Trophy, label: "Fitness Test" },
  { path: "/yoga", icon: Flower2, label: "Yoga" },
  { path: "/settings", icon: Settings, label: "Settings" },
];

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Primary" className="space-y-0.5">
      {NAV.map((n, i) => (
        <NavLink
          key={n.path}
          to={n.path}
          end={n.path === "/"}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium transition-colors duration-150",
              isActive ? "bg-ink text-paper" : "text-ink2 hover:bg-sunken hover:text-ink",
            )
          }
        >
          {({ isActive }) => (
            <>
              <span className={cn("num w-5 font-mono text-[10px] tracking-wider", isActive ? "text-clay" : "text-ink3")}>{String(i + 1).padStart(2, "0")}</span>
              <n.icon className="h-[18px] w-[18px]" aria-hidden />
              <span className="flex-1">{n.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

function StreakCard() {
  const { state } = useApp();
  return (
    <div className="rounded-2xl border border-line bg-claysoft p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Flame className="h-5 w-5 text-clay" aria-hidden />
          <span className="display num text-3xl leading-none text-ink">{state.streak.currentStreak}</span>
          <span className="text-sm font-semibold text-ink">Day Streak</span>
        </div>
      </div>
      <p className="eyebrow mt-3 text-[10px]">Best: {state.streak.longestStreak} days</p>
    </div>
  );
}

function ThemeButton() {
  const { state, dispatch } = useApp();
  const dark = state.settings.darkMode;
  return (
    <button
      type="button"
      onClick={() => dispatch({ type: "UPDATE_SETTINGS", payload: { darkMode: !dark } })}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink2 transition-colors hover:border-ink hover:text-ink"
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const { state, fitnessScore, resetApp } = useApp();
  const session = useSession();
  const loc = useLocation();
  const [open, setOpen] = useState(false);
  const user = state.user;

  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [loc.pathname]);

  if (!user) return <>{children}</>;

  return (
    <div className="min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>

      {/* Mobile header */}
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-line bg-paper/85 px-4 py-2.5 backdrop-blur-xl lg:hidden">
        <Brand tagline={false} className="[&_svg]:h-8 [&_svg]:w-8 [&_.display]:text-2xl" />
        <div className="flex items-center gap-2">
          <ThemeButton />
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-30 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-0 right-0 top-0 flex w-[19rem] max-w-[88vw] flex-col gap-5 overflow-y-auto border-l border-line bg-paper p-4 pt-20"
            >
              <StreakCard />
              <NavList onNavigate={() => setOpen(false)} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[17.5rem] flex-col border-r border-line bg-paper lg:flex">
        <div className="p-6 pb-5">
          <Brand />
        </div>
        <div className="px-4 pb-4">
          <StreakCard />
        </div>
        <div className="noscroll flex-1 overflow-y-auto px-3 py-1">
          <NavList />
        </div>
        <div className="border-t border-line p-4">
          <div className="flex items-center gap-3 rounded-2xl bg-surface p-3 ring-1 ring-line">
            <div className="display flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-2xl text-paper">{user.name.charAt(0).toUpperCase()}</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
              <p className="truncate text-xs capitalize text-ink2">{pretty(user.goal)}</p>
            </div>
            <div className="text-right">
              <p className="eyebrow text-[9px]">Score</p>
              <p className="display num text-2xl leading-none text-clay">{fitnessScore}</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <button
              onClick={() => confirm("Are you sure you want to reset your profile?") && resetApp()}
              className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium text-ink2 transition-colors hover:bg-sunken hover:text-ink"
            >
              <RotateCcw className="h-3 w-3" /> Reset Profile
            </button>
            <div className="flex items-center gap-2">
              {!session.guest && (
                <button
                  onClick={() => session.lock()}
                  disabled={session.saving}
                  aria-label="Lock account"
                  title="Lock account"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink2 transition-colors hover:border-ink hover:text-ink disabled:opacity-40"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              )}
              <ThemeButton />
            </div>
          </div>
          <p className="eyebrow mt-3 text-[9px]" role="status">
            {session.saving ? "Saving…" : session.guest ? "Guest · this device" : "Local account · encrypted"}
          </p>
        </div>
      </aside>

      {session.error && (
        <div role="alert" className="fixed right-4 top-4 z-[100] max-w-sm rounded-2xl bg-rose p-4 text-sm text-paper shadow-xl">
          {session.error}
          <button className="mt-2 block font-semibold underline" onClick={session.retry}>
            Retry saving
          </button>
        </div>
      )}

      <main id="main" className="paper-grid min-h-screen pt-16 lg:pl-[17.5rem] lg:pt-0">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 lg:px-12 lg:py-12">{children}</div>
      </main>

      <Assistant />
    </div>
  );
}
