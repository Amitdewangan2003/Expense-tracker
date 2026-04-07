import { useEffect, useState } from "react";

export default function StatCard({ title, value, formatter, note }) {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    let currentValue = 0;
    const totalSteps = 24;
    const stepValue = value / totalSteps;
    const intervalId = setInterval(() => {
      currentValue += stepValue;

      if (currentValue >= value) {
        setAnimatedValue(value);
        clearInterval(intervalId);
      } else {
        setAnimatedValue(currentValue);
      }
    }, 25);

    return () => clearInterval(intervalId);
  }, [value]);

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
      <p className="mb-2 text-sm font-medium text-[var(--muted)]">{title}</p>
      <p className="text-2xl font-bold tracking-tight text-[var(--text)]">{formatter(Math.round(animatedValue))}</p>
      {note ? <p className="mt-1 text-xs font-medium text-[#6366f1]">{note}</p> : null}
    </div>
  );
}