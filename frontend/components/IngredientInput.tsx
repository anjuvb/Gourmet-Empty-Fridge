type IngredientInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export default function IngredientInput({
  label,
  value,
  onChange
}: IngredientInputProps) {
  return (
    <label className="flex flex-col gap-2 text-sm">
      <span className="text-zinc-200">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="e.g. wild mushrooms"
        className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100 focus:border-amber-200 focus:outline-none"
      />
    </label>
  );
}
