export default function EmptyState({ variant }) {
  const isNoResults = variant === "no-results";

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border)] px-4 py-10 text-center">
      <p className="mb-2 text-4xl" aria-hidden="true">
        {isNoResults ? "🔍" : "💸"}
      </p>
      <h3 className="text-lg font-semibold">{isNoResults ? "No matching expenses" : "No expenses yet"}</h3>
      <p className="mt-1 text-sm text-[var(--muted)]">
        {isNoResults
          ? "Try changing filters or search terms to find expenses."
          : "Add your first expense to start tracking where your money goes."}
      </p>
    </div>
  );
}