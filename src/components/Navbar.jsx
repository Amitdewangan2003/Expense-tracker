export default function Navbar({ theme, onToggleTheme }) {
  const currentMonthLabel = new Date().toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="text-2xl" aria-hidden="true">
            👛
          </span>
          <div>
            <p className="text-lg font-extrabold tracking-tight">SpendSmart</p>
            <p className="text-xs text-[var(--muted)]">{currentMonthLabel}</p>
          </div>
        </div>

        <button
          onClick={onToggleTheme}
          className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm font-medium transition hover:border-[#6366f1]"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </nav>
    </header>
  );
}