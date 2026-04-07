import { useMemo } from "react";
import ExpenseItem from "./ExpenseItem";
import EmptyState from "./EmptyState";

export default function ExpenseList({
  expenses,
  allExpenses,
  filters,
  sortBy,
  onSearchChange,
  onCategoryChange,
  onMonthChange,
  onSortChange,
  onEdit,
  onDelete,
  hasAnyExpenses,
}) {
  const categoryOptions = ["All", "Food", "Transport", "Shopping", "Bills", "Entertainment", "Other"];

  const monthOptions = useMemo(() => {
    const uniqueMonths = [...new Set(allExpenses.map((expense) => expense.date.slice(0, 7)))];
    return ["All", ...uniqueMonths.sort((a, b) => b.localeCompare(a))];
  }, [allExpenses]);

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
      <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
        <input
          type="text"
          value={filters.searchQuery}
          onChange={onSearchChange}
          placeholder="Search by expense name"
          className="rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm outline-none focus:border-[#6366f1]"
        />

        <select
          value={filters.category}
          onChange={onCategoryChange}
          className="rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm outline-none focus:border-[#6366f1]"
        >
          {categoryOptions.map((category) => (
            <option key={category} value={category} className="text-black">
              {category}
            </option>
          ))}
        </select>

        <select
          value={filters.month}
          onChange={onMonthChange}
          className="rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm outline-none focus:border-[#6366f1]"
        >
          {monthOptions.map((month) => (
            <option key={month} value={month} className="text-black">
              {month === "All" ? "All Months" : month}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={onSortChange}
          className="rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm outline-none focus:border-[#6366f1]"
        >
          <option value="date-desc" className="text-black">
            Newest
          </option>
          <option value="date-asc" className="text-black">
            Oldest
          </option>
          <option value="amount-desc" className="text-black">
            High to Low
          </option>
          <option value="amount-asc" className="text-black">
            Low to High
          </option>
        </select>
      </div>

      <p className="mb-3 text-sm text-[var(--muted)]">Showing {expenses.length} expenses</p>

      <div className="space-y-2">
        {expenses.length === 0 ? (
          <EmptyState variant={hasAnyExpenses ? "no-results" : "empty"} />
        ) : (
          expenses.map((expense) => (
            <ExpenseItem key={expense.id} expense={expense} onEdit={onEdit} onDelete={onDelete} />
          ))
        )}
      </div>
    </section>
  );
}