import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Beef, Clock, Cookie, Droplet, Flame, Plus, Salad, Sun, Sunrise, Moon, Wheat, type LucideIcon } from "lucide-react";
import { useApp } from "@/lib/store";
import { recipes } from "@/data/recipes";
import { uid } from "@/lib/logic";
import type { MealType, Recipe } from "@/lib/types";
import { Bar, Btn, Chip, CloseBtn, Empty, Field, IconTile, Modal, PageHeader, Photo, cap, fade, pretty, stagger, type Tone } from "@/components/ui";

const SLOTS: { id: MealType; label: string; icon: LucideIcon; tone: Tone }[] = [
  { id: "breakfast", label: "Breakfast", icon: Sunrise, tone: "ochre" },
  { id: "lunch", label: "Lunch", icon: Sun, tone: "clay" },
  { id: "dinner", label: "Dinner", icon: Moon, tone: "blue" },
  { id: "snack", label: "Snack", icon: Cookie, tone: "rose" },
];

function Macro({ label, current, target, unit, icon: Icon, tone }: { label: string; current: number; target: number; unit: string; icon: LucideIcon; tone: Tone }) {
  const pct = Math.min(100, Math.round((current / target) * 100));
  return (
    <div className="cell p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <span className="flex items-center gap-2 eyebrow">
          <Icon className="h-4 w-4" aria-hidden />
          {label}
        </span>
        <span className="num font-mono text-[11px] text-ink3">{pct}%</span>
      </div>
      <div className="display num mb-4 text-5xl text-ink">
        {current}
        <span className="font-mono text-xs text-ink3">
          {" "}
          /{target}
          {unit}
        </span>
      </div>
      <Bar value={pct} tone={tone} />
    </div>
  );
}

function AddMeal({ type, initialName, onClose, onAdd }: { type: MealType; initialName: string; onClose: () => void; onAdd: (m: { name: string; type: MealType; calories: number; protein: number; carbs: number; fat: number }) => void }) {
  const [name, setName] = useState(initialName);
  const [kind, setKind] = useState<MealType>(type);
  const [cal, setCal] = useState("");
  const [p, setP] = useState("");
  const [c, setC] = useState("");
  const [f, setF] = useState("");
  return (
    <form
      className="p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        onAdd({ name: name || "Quick Add", type: kind, calories: parseInt(cal) || 0, protein: parseInt(p) || 0, carbs: parseInt(c) || 0, fat: parseInt(f) || 0 });
      }}
    >
      <p className="eyebrow mb-3">New entry</p>
      <h2 className="display mb-6 text-4xl text-ink">Add {cap(kind)}</h2>
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Meal type">
          {SLOTS.map((s) => (
            <button
              type="button"
              key={s.id}
              aria-pressed={kind === s.id}
              onClick={() => setKind(s.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${kind === s.id ? "border-ink bg-ink text-paper" : "border-line text-ink2 hover:border-ink"}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <Field label="Meal Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Grilled Chicken Salad" />
        <Field label="Calories" type="number" value={cal} onChange={(e) => setCal(e.target.value)} placeholder="0" />
        <div className="grid grid-cols-3 gap-3">
          <Field label="Protein (g)" type="number" value={p} onChange={(e) => setP(e.target.value)} placeholder="0" />
          <Field label="Carbs (g)" type="number" value={c} onChange={(e) => setC(e.target.value)} placeholder="0" />
          <Field label="Fat (g)" type="number" value={f} onChange={(e) => setF(e.target.value)} placeholder="0" />
        </div>
      </div>
      <div className="mt-8 flex gap-3">
        <Btn type="button" variant="outline" className="flex-1" onClick={onClose}>
          Cancel
        </Btn>
        <Btn type="submit" className="flex-1">
          Add Meal
        </Btn>
      </div>
    </form>
  );
}

export default function Nutrition() {
  const { state, dispatch, today } = useApp();
  const [params] = useSearchParams();
  const [adding, setAdding] = useState(false);
  const [type, setType] = useState<MealType>("breakfast");
  const [name, setName] = useState("");
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  const addMealParam = params.get("addMeal");
  const mealNameParam = params.get("mealName");
  useEffect(() => {
    if (SLOTS.some((s) => s.id === addMealParam)) {
      setType(addMealParam as MealType);
      setName(mealNameParam ?? "");
      setAdding(true);
    }
  }, [addMealParam, mealNameParam]);

  const hm = state.healthMetrics;
  const n = state.nutrition?.date === today ? state.nutrition : null;
  const byType = useMemo(() => {
    const m: Record<string, NonNullable<typeof n>["meals"]> = {};
    n?.meals.forEach((x) => (m[x.type] ||= []).push(x));
    return m;
  }, [n]);

  if (!hm) return <Empty icon={Salad} title="Complete Your Profile" text="Finish onboarding to get personalized nutrition targets." />;

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-8">
      <motion.div variants={fade}>
        <PageHeader
          index="04"
          kicker="Fuel"
          title="Nutrition"
          sub="Track your daily intake"
          action={
            <Btn
              onClick={() => {
                setName("");
                setAdding(true);
              }}
            >
              <Plus className="h-4 w-4" /> Add Meal
            </Btn>
          }
        />
      </motion.div>

      <motion.div variants={fade} className="bento grid-cols-2 lg:grid-cols-4">
        <Macro label="Calories" current={n?.totalCalories || 0} target={hm.targetCalories} unit="" icon={Flame} tone="clay" />
        <Macro label="Protein" current={n?.totalProtein || 0} target={hm.macros.protein} unit="g" icon={Beef} tone="blue" />
        <Macro label="Carbs" current={n?.totalCarbs || 0} target={hm.macros.carbs} unit="g" icon={Wheat} tone="ochre" />
        <Macro label="Fat" current={n?.totalFat || 0} target={hm.macros.fat} unit="g" icon={Droplet} tone="rose" />
      </motion.div>

      <motion.div variants={fade} className="bento lg:grid-cols-2">
        {SLOTS.map((s) => {
          const items = byType[s.id] || [];
          const total = items.reduce((t, m) => t + m.calories, 0);
          return (
            <section key={s.id} className="cell p-6 sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <IconTile icon={s.icon} tone={s.tone} />
                  <div>
                    <h3 className="text-lg font-semibold text-ink">{s.label}</h3>
                    <p className="num text-sm text-ink2">{total} cal</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setName("");
                    setType(s.id);
                    setAdding(true);
                  }}
                  aria-label={`Add ${s.label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-linestrong text-ink transition-colors hover:border-clay hover:bg-clay hover:text-onclay"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              {items.length === 0 ? (
                <p className="text-sm italic text-ink3">No meals logged yet</p>
              ) : (
                <div>
                  {items.map((m) => (
                    <div key={m.id} className="flex items-center justify-between gap-3 border-b border-line py-3 last:border-0">
                      <div className="min-w-0">
                        <p className="truncate font-medium text-ink">{m.name}</p>
                        <p className="num font-mono text-[11px] text-ink2">
                          P: {m.protein}g • C: {m.carbs}g • F: {m.fat}g
                        </p>
                      </div>
                      <span className="num shrink-0 text-sm font-semibold text-ink">{m.calories} cal</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </motion.div>

      <motion.section variants={fade} className="space-y-6">
        <div className="border-t border-line pt-10">
          <p className="eyebrow mb-3 flex items-center gap-3">
            <span className="text-clay">∗</span>
            <span aria-hidden className="h-px w-8 bg-linestrong" />
            Recipes
          </p>
          <h2 className="display text-5xl text-ink">
            Diet <span className="italic text-clay">Recipes</span>
          </h2>
          <p className="mt-3 text-ink2">Measured, practical recipes matched to common fitness goals.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {recipes.map((r) => (
            <article key={r.id} className="group card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-linestrong">
              <button type="button" onClick={() => setRecipe(r)} className="block w-full text-left">
                <Photo src={r.imageUrl} alt={r.name} className="aspect-video w-full [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105" />
                <div className="flex items-start justify-between gap-3 p-5">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-ink">{r.name}</h3>
                    <p className="mt-1 text-sm font-medium capitalize text-clay">
                      {pretty(r.purpose)} • {r.meal}
                    </p>
                    <p className="num mt-2 flex items-center gap-1.5 font-mono text-[11px] text-ink2">
                      <Clock className="h-3 w-3" />
                      {r.prepTime} • {r.calories} kcal • {r.protein}g protein
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-all group-hover:border-clay group-hover:bg-clay group-hover:text-onclay">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </motion.section>

      <Modal open={!!recipe} onClose={() => setRecipe(null)} label={recipe?.name ?? "Recipe"}>
        {recipe && (
          <>
            <div className="relative">
              <Photo src={recipe.imageUrl} alt={recipe.name} eager className="aspect-video w-full" />
              <CloseBtn onClick={() => setRecipe(null)} className="absolute right-4 top-4" />
            </div>
            <div className="space-y-7 p-6 sm:p-8">
              <div>
                <h2 className="display text-4xl text-ink sm:text-5xl">{recipe.name}</h2>
                <p className="mt-2 font-medium capitalize text-clay">
                  {pretty(recipe.purpose)} • {recipe.meal} • {recipe.prepTime}
                </p>
                <div className="mt-4 flex gap-2">
                  <Chip tone="clay">{recipe.calories} kcal</Chip>
                  <Chip tone="blue">{recipe.protein}g protein</Chip>
                </div>
              </div>
              <div>
                <h3 className="eyebrow mb-3 text-ink">Ingredients</h3>
                <ul className="space-y-2">
                  {recipe.ingredients.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-[15px] text-ink">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="eyebrow mb-3 text-ink">Preparation</h3>
                <ol className="space-y-3">
                  {recipe.instructions.map((i, k) => (
                    <li key={i} className="flex gap-4 text-[15px] leading-relaxed text-ink">
                      <span className="num flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-claysoft font-mono text-xs font-semibold text-clay">{k + 1}</span>
                      {i}
                    </li>
                  ))}
                </ol>
              </div>
              <p className="rounded-2xl bg-sagesoft p-4 text-sm leading-relaxed text-sage">{recipe.nutritionNote}</p>
            </div>
          </>
        )}
      </Modal>

      <Modal open={adding} onClose={() => setAdding(false)} width="max-w-md" label="Add meal">
        <AddMeal
          key={`${type}-${name}-${adding}`}
          type={type}
          initialName={name}
          onClose={() => setAdding(false)}
          onAdd={(m) => {
            dispatch({ type: "ADD_MEAL", payload: { ...m, id: uid(), timestamp: new Date().toISOString() } });
            setAdding(false);
          }}
        />
      </Modal>
    </motion.div>
  );
}
