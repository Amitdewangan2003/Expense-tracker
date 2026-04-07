import { createSelector, createSlice } from "@reduxjs/toolkit";

export const CATEGORY_COLORS = {
  Food: "#f97316",
  Transport: "#3b82f6",
  Shopping: "#ec4899",
  Bills: "#ef4444",
  Entertainment: "#8b5cf6",
  Other: "#6b7280",
};

const initialState = {
  expenses: [],
  filters: {
    category: "All",
    month: "All",
    searchQuery: "",
  },
  sortBy: "date-desc",
  theme: "dark",
};

const expensesSlice = createSlice({
  name: "expenses",
  initialState,
  reducers: {
    addExpense: (state, action) => {
      state.expenses.unshift({
        id: Date.now(),
        ...action.payload,
      });
    },
    deleteExpense: (state, action) => {
      state.expenses = state.expenses.filter((expense) => expense.id !== action.payload);
    },
    editExpense: (state, action) => {
      const expenseIndex = state.expenses.findIndex((expense) => expense.id === action.payload.id);

      if (expenseIndex !== -1) {
        state.expenses[expenseIndex] = action.payload;
      }
    },
    setFilter: (state, action) => {
      const { key, value } = action.payload;

      if (Object.prototype.hasOwnProperty.call(state.filters, key)) {
        state.filters[key] = value;
      }
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "dark" ? "light" : "dark";
    },
    hydrateExpenses: (state, action) => {
      if (Array.isArray(action.payload)) {
        state.expenses = action.payload;
      }
    },
    clearExpenses: (state) => {
      state.expenses = [];
    },
  },
});

export const { addExpense, deleteExpense, editExpense, setFilter, setSortBy, toggleTheme, hydrateExpenses, clearExpenses } =
  expensesSlice.actions;

const selectExpensesState = (state) => state.expenses;

export const selectAllExpenses = createSelector([selectExpensesState], (expensesState) => expensesState.expenses);

export const selectFilteredExpenses = createSelector([selectExpensesState], (expensesState) => {
  const { expenses, filters, sortBy } = expensesState;
  const normalizedSearchText = filters.searchQuery.trim().toLowerCase();

  const filtered = expenses.filter((expense) => {
    const matchesCategory = filters.category === "All" || expense.category === filters.category;
    const matchesMonth = filters.month === "All" || expense.date.slice(0, 7) === filters.month;
    const matchesSearch = expense.name.toLowerCase().includes(normalizedSearchText);

    return matchesCategory && matchesMonth && matchesSearch;
  });

  const sorted = [...filtered].sort((firstExpense, secondExpense) => {
    if (sortBy === "date-desc") return new Date(secondExpense.date) - new Date(firstExpense.date);
    if (sortBy === "date-asc") return new Date(firstExpense.date) - new Date(secondExpense.date);
    if (sortBy === "amount-desc") return secondExpense.amount - firstExpense.amount;
    if (sortBy === "amount-asc") return firstExpense.amount - secondExpense.amount;
    return 0;
  });

  return sorted;
});

export const selectTotalSpent = createSelector([selectAllExpenses], (expenses) =>
  expenses.reduce((total, expense) => total + Number(expense.amount || 0), 0)
);

export const selectThisMonthTotal = createSelector([selectAllExpenses], (expenses) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  return expenses.reduce((total, expense) => {
    const expenseDate = new Date(expense.date);
    const isCurrentMonth = expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
    return isCurrentMonth ? total + Number(expense.amount || 0) : total;
  }, 0);
});

export const selectByCategory = createSelector([selectAllExpenses], (expenses) =>
  expenses.reduce((categoryTotals, expense) => {
    const currentValue = categoryTotals[expense.category] || 0;
    categoryTotals[expense.category] = currentValue + Number(expense.amount || 0);
    return categoryTotals;
  }, {})
);

export const selectHighestCategory = createSelector([selectByCategory], (categoryTotals) => {
  const categories = Object.entries(categoryTotals);

  if (!categories.length) {
    return { category: "N/A", amount: 0 };
  }

  const [category, amount] = categories.reduce((largest, current) => (current[1] > largest[1] ? current : largest));
  return { category, amount };
});

export default expensesSlice.reducer;