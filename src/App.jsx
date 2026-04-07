import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import AddExpenseModal from "./components/AddExpenseModal";
import Dashboard from "./components/Dashboard";
import ExpenseList from "./components/ExpenseList";
import Navbar from "./components/Navbar";
import ToastNotification from "./components/ToastNotification";
import {
  addExpense,
  clearExpenses,
  deleteExpense,
  editExpense,
  hydrateExpenses,
  selectAllExpenses,
  selectByCategory,
  selectFilteredExpenses,
  selectHighestCategory,
  selectThisMonthTotal,
  selectTotalSpent,
  setFilter,
  setSortBy,
  toggleTheme,
} from "./features/expenses/expensesSlice";

const STORAGE_KEY = "spendsmart-expenses";

const categories = ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Other"];

export default function App() {
  const dispatch = useDispatch();
  const allExpenses = useSelector(selectAllExpenses);
  const filteredExpenses = useSelector(selectFilteredExpenses);
  const totalSpent = useSelector(selectTotalSpent);
  const thisMonthTotal = useSelector(selectThisMonthTotal);
  const highestCategory = useSelector(selectHighestCategory);
  const totalsByCategory = useSelector(selectByCategory);

  const filters = useSelector((state) => state.expenses.filters);
  const sortBy = useSelector((state) => state.expenses.sortBy);
  const theme = useSelector((state) => state.expenses.theme);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const localStorageData = localStorage.getItem(STORAGE_KEY);

    if (localStorageData) {
      try {
        const parsedExpenses = JSON.parse(localStorageData);
        dispatch(hydrateExpenses(parsedExpenses));
      } catch (error) {
        console.error("Could not parse localStorage expenses", error);
      }
    }
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allExpenses));
  }, [allExpenses]);

  useEffect(() => {
    if (!toast) return undefined;

    const timeoutId = setTimeout(() => {
      setToast(null);
    }, 3000);

    return () => clearTimeout(timeoutId);
  }, [toast]);

  const handleOpenCreateModal = useCallback(() => {
    setEditingExpense(null);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingExpense(null);
  }, []);

  const handleSaveExpense = useCallback(
    (expenseData) => {
      if (editingExpense) {
        dispatch(editExpense({ ...editingExpense, ...expenseData }));
        setToast({ type: "updated", message: "Expense updated successfully" });
      } else {
        dispatch(addExpense(expenseData));
        setToast({ type: "added", message: "Expense added successfully" });
      }

      handleCloseModal();
    },
    [dispatch, editingExpense, handleCloseModal]
  );

  const handleDeleteExpense = useCallback(
    (expenseId) => {
      dispatch(deleteExpense(expenseId));
      setToast({ type: "deleted", message: "Expense deleted" });
    },
    [dispatch]
  );

  const handleClearAllExpenses = useCallback(() => {
    if (!allExpenses.length) return;
    const isClearConfirmed = window.confirm("Clear all expenses?");
    if (!isClearConfirmed) return;

    dispatch(clearExpenses());
    setToast({ type: "cleared", message: "All expenses cleared" });
  }, [allExpenses.length, dispatch]);

  const handleEditExpense = useCallback((expense) => {
    setEditingExpense(expense);
    setIsModalOpen(true);
  }, []);

  const handleSearchChange = useCallback(
    (event) => {
      dispatch(setFilter({ key: "searchQuery", value: event.target.value }));
    },
    [dispatch]
  );

  const handleCategoryFilterChange = useCallback(
    (event) => {
      dispatch(setFilter({ key: "category", value: event.target.value }));
    },
    [dispatch]
  );

  const handleMonthFilterChange = useCallback(
    (event) => {
      dispatch(setFilter({ key: "month", value: event.target.value }));
    },
    [dispatch]
  );

  const handleSortChange = useCallback(
    (event) => {
      dispatch(setSortBy(event.target.value));
    },
    [dispatch]
  );

  const handleToggleTheme = useCallback(() => {
    dispatch(toggleTheme());
  }, [dispatch]);

  const totalTransactions = useMemo(() => allExpenses.length, [allExpenses.length]);

  return (
    <div
      className={`${theme} min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-300`}
      data-theme={theme}
    >
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main className="mx-auto w-full max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        <section className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Track expenses with confidence</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={handleClearAllExpenses}
              disabled={!allExpenses.length}
              className="rounded-lg border border-red-500/40 px-4 py-3 text-sm font-semibold text-red-400 transition hover:border-red-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Clear All
            </button>
            <button
              onClick={handleOpenCreateModal}
              className="rounded-lg bg-[#6366f1] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
            >
              + Add Expense
            </button>
          </div>
        </section>

        <Dashboard
          totalSpent={totalSpent}
          thisMonthTotal={thisMonthTotal}
          highestCategory={highestCategory}
          totalTransactions={totalTransactions}
          categoryTotals={totalsByCategory}
        />

        <ExpenseList
          expenses={filteredExpenses}
          allExpenses={allExpenses}
          filters={filters}
          sortBy={sortBy}
          onSearchChange={handleSearchChange}
          onCategoryChange={handleCategoryFilterChange}
          onMonthChange={handleMonthFilterChange}
          onSortChange={handleSortChange}
          onEdit={handleEditExpense}
          onDelete={handleDeleteExpense}
          hasAnyExpenses={allExpenses.length > 0}
        />
      </main>

      <AddExpenseModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSaveExpense}
        expenseData={editingExpense}
        categories={categories}
      />

      <ToastNotification toast={toast} />
    </div>
  );
}