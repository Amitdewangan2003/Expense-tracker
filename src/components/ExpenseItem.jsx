import { CATEGORY_COLORS } from "../features/expenses/expensesSlice";

const CATEGORY_EMOJIS = {
  Food: "🍔",
  Transport: "🚌",
  Shopping: "🛍️",
  Bills: "🧾",
  Entertainment: "🎬",
  Other: "📦",
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount);

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export default function ExpenseItem({ expense, onEdit, onDelete }) {
  return (
    <article className="flex items-center justify-between rounded-xl border border-transparent bg-[var(--soft)] px-3 py-3 transition hover:border-[var(--border)] hover:bg-[var(--hover)]">
      <div className="flex min-w-0 items-center gap-3">
        <span className="text-xl" aria-hidden="true">
          {CATEGORY_EMOJIS[expense.category] || CATEGORY_EMOJIS.Other}
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold">{expense.name}</p>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
            <span
              className="rounded-[99px] px-2 py-0.5 font-medium text-white"
              style={{ backgroundColor: CATEGORY_COLORS[expense.category] || CATEGORY_COLORS.Other }}
            >
              {expense.category}
            </span>
            <span className="text-[var(--muted)]">{formatDate(expense.date)}</span>
          </div>
        </div>
      </div>

      <div className="ml-3 flex items-center gap-3">
        <p className="text-sm font-bold sm:text-base">{formatCurrency(expense.amount)}</p>
        <button
          onClick={() => onEdit(expense)}
          className="rounded-lg border border-[var(--border)] px-2 py-1 text-xs font-semibold hover:border-[#6366f1]"
          aria-label="Edit expense"
        >
          ✏️
        </button>
        <button
          onClick={() => {
            const isDeleteConfirmed = window.confirm("Delete this expense?");
            if (isDeleteConfirmed) onDelete(expense.id);
          }}
          className="rounded-lg border border-red-500/40 px-2 py-1 text-xs font-semibold text-red-400 hover:border-red-500"
          aria-label="Delete expense"
        >
          🗑️
        </button>
      </div>
    </article>
  );
}