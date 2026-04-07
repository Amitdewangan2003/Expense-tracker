# SpendSmart Expense Tracker

A complete expense tracker web app built with React, Redux Toolkit, Tailwind CSS, and Recharts.

## Tech Stack

- React (functional components and hooks)
- Redux Toolkit + React Redux
- Tailwind CSS
- Recharts
- localStorage for persistence

## Features

- Add, edit, and delete expenses
- Clear all expenses with one click
- Search, category filter, month filter, and sorting
- Dashboard stats with animated counters
- Bar chart and pie chart by category
- Dark and light theme toggle
- Toast notifications for add, update, delete, and clear actions
- Empty states for no data and no results

## Default State

- The app now starts with an empty expense list by default.
- If old data still appears, clear browser storage key `spendsmart-expenses`.

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

```text
src/
  app/store.js
  features/expenses/expensesSlice.js
  components/
    Navbar.jsx
    AddExpenseModal.jsx
    ExpenseList.jsx
    ExpenseItem.jsx
    Dashboard.jsx
    StatCard.jsx
    ToastNotification.jsx
    EmptyState.jsx
  App.jsx
  main.jsx
  index.css
```