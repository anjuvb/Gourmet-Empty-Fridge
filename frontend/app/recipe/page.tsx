"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";

import LoadingChef from "@/components/LoadingChef";
import RecipeCard, { Recipe } from "@/components/RecipeCard";

export default function RecipePage() {
  const searchParams = useSearchParams();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const ingredients = useMemo(
    () => searchParams.getAll("ingredient").map((item) => item.trim()).filter(Boolean),
    [searchParams]
  );

  useEffect(() => {
    const fetchRecipe = async () => {
      if (!ingredients.length) {
        setError("No ingredients provided.");
        return;
      }

      setIsLoading(true);
      setError("");
      setRecipe(null);

      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ingredients })
        });

        if (!response.ok) {
          throw new Error("Failed to generate recipe.");
        }

        const data = (await response.json()) as Recipe;
        setRecipe(data);
      } catch (err) {
        setError("The chef is taking a break. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecipe();
  }, [ingredients]);

  return (
    <main className="min-h-screen px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto flex w-full max-w-4xl flex-col gap-8"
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
          <h1 className="text-4xl sm:text-5xl">Your Gourmet Recipe</h1>
          <p className="text-sm text-zinc-300">
            Curated like a tasting menu, crafted for what you have on hand.
          </p>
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
          <p className="text-sm uppercase tracking-[0.35em] text-amber-200">
            Market Basket
          </p>
          <p className="mt-3 text-sm text-zinc-300">
            Ingredients:{" "}
            <span className="text-zinc-100">
              {ingredients.length ? ingredients.join(", ") : "None"}
            </span>
          </p>
        </motion.section>

        {isLoading ? <LoadingChef /> : null}
        {error ? (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-200">
            {error}
          </div>
        ) : null}
        {recipe ? <RecipeCard recipe={recipe} /> : null}

        <Link
          href="/"
          className="text-sm text-amber-200 transition hover:text-amber-100"
        >
          ← Start over
        </Link>
      </motion.div>
    </main>
  );
}
