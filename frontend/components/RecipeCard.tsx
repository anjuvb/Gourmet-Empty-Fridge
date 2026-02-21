import { motion } from "framer-motion";

export type Recipe = {
  name: string;
  prep_time: string;
  instructions: string[];
  plating_tip: string;
};

type RecipeCardProps = {
  recipe: Recipe;
};

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-8 rounded-2xl border border-amber-200/30 bg-zinc-950/80 p-6 shadow-lg"
    >
      <h2 className="text-2xl text-amber-200">{recipe.name}</h2>
      <p className="mt-2 text-sm text-zinc-300">
        Prep Time: <span className="text-zinc-100">{recipe.prep_time}</span>
      </p>
      <div className="mt-4">
        <h3 className="text-lg text-amber-200">Instructions</h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-zinc-100">
          {recipe.instructions.map((step, index) => (
            <li key={`${step}-${index}`}>{step}</li>
          ))}
        </ol>
      </div>
      <div className="mt-4 rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
        <h3 className="text-sm uppercase tracking-wide text-amber-200">
          Plating Tip
        </h3>
        <p className="mt-2 text-zinc-100">{recipe.plating_tip}</p>
      </div>
    </motion.div>
  );
}
