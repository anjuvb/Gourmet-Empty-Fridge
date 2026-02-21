"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

import IngredientInput from "@/components/IngredientInput";

export default function Home() {
  const router = useRouter();
  const [step, setStep] = useState<"count" | "ingredients">("count");
  const [count, setCount] = useState(3);
  const [ingredients, setIngredients] = useState<string[]>(["", "", ""]);
  const [error, setError] = useState("");

  const maxCount = 12;

  const normalizedCount = useMemo(() => {
    if (Number.isNaN(count) || count < 1) {
      return 1;
    }
    if (count > maxCount) {
      return maxCount;
    }
    return count;
  }, [count]);

  const handleCountSubmit = () => {
    const nextCount = normalizedCount;
    setIngredients((prev) => {
      const next = [...prev];
      while (next.length < nextCount) {
        next.push("");
      }
      return next.slice(0, nextCount);
    });
    setError("");
    setStep("ingredients");
  };

  const updateIngredient = (index: number, value: string) => {
    setIngredients((prev) =>
      prev.map((item, idx) => (idx === index ? value : item))
    );
  };

  const handleGenerate = () => {
    const cleaned = ingredients.map((item) => item.trim()).filter(Boolean);
    if (cleaned.length !== normalizedCount) {
      setError("Please fill every ingredient field.");
      return;
    }

    const params = new URLSearchParams();
    cleaned.forEach((item) => params.append("ingredient", item));
    router.push(`/recipe?${params.toString()}`);
  };

  return (
    <main className="min-h-screen px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto flex w-full max-w-4xl flex-col gap-10"
      >
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-4 rounded-3xl border border-amber-200/20 bg-gradient-to-br from-zinc-950/80 via-zinc-950/70 to-amber-200/10 p-8 shadow-2xl"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-amber-200">
            Scraps to Stars
          </p>
          <h1 className="text-4xl sm:text-6xl">
            Gourmet Empty Fridge
            <span className="block text-zinc-300 text-lg mt-4">
              Turn humble ingredients into a Michelin-inspired recipe.
            </span>
          </h1>
          <div className="flex flex-wrap gap-3 text-xs text-zinc-300">
            <span className="rounded-full border border-zinc-700 bg-zinc-900/60 px-3 py-1">
              🍝 Pasta
            </span>
            <span className="rounded-full border border-zinc-700 bg-zinc-900/60 px-3 py-1">
              🥬 Greens
            </span>
            <span className="rounded-full border border-zinc-700 bg-zinc-900/60 px-3 py-1">
              🍋 Citrus
            </span>
            <span className="rounded-full border border-zinc-700 bg-zinc-900/60 px-3 py-1">
              🧄 Aromatics
            </span>
          </div>
          <motion.div
            aria-hidden
            className="h-1 w-24 rounded-full bg-gradient-to-r from-amber-200/0 via-amber-200 to-amber-200/0"
            animate={{ width: ["6rem", "10rem", "6rem"], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.header>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-xl"
        >
          {step === "count" ? (
            <div className="space-y-5">
              <label className="flex flex-col gap-2 text-sm">
                <span className="text-zinc-200">
                  How many ingredients are on your counter?
                </span>
                <input
                  type="number"
                  min={1}
                  max={maxCount}
                  value={count}
                  onChange={(event) => setCount(Number(event.target.value))}
                  className="rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-zinc-100 focus:border-amber-200 focus:outline-none"
                />
                <p className="text-xs text-zinc-400">
                  Choose 1 to {maxCount} ingredients.
                </p>
              </label>
              <button
                type="button"
                onClick={handleCountSubmit}
                className="w-full rounded-md bg-amber-200 px-4 py-3 text-sm font-semibold text-zinc-950 shadow-md transition hover:bg-amber-100"
              >
                Continue to Ingredients
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-5"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {ingredients.map((value, index) => (
                  <IngredientInput
                    key={`ingredient-${index}`}
                    label={`Ingredient ${index + 1}`}
                    value={value}
                    onChange={(nextValue) => updateIngredient(index, nextValue)}
                  />
                ))}
              </div>
              {error ? <p className="text-sm text-red-300">{error}</p> : null}
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setStep("count")}
                  className="w-full rounded-md border border-zinc-700 px-4 py-3 text-sm font-semibold text-zinc-100 transition hover:border-amber-200 hover:text-amber-100"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleGenerate}
                  className="w-full rounded-md bg-amber-200 px-4 py-3 text-sm font-semibold text-zinc-950 shadow-md transition hover:bg-amber-100"
                >
                  Plate the Recipe
                </button>
              </div>
            </motion.div>
          )}
        </motion.section>
      </motion.div>
    </main>
  );
}
