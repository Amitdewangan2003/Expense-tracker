import { useEffect, useMemo, useState } from "react";

export default function AddExpenseModal({ isOpen, onClose, onSubmit, expenseData, categories }) {
  const todayDate = useMemo(() => new Date().toISOString().split("T")[0], []);

  const [formValues, setFormValues] = useState({
    name: "",
    amount: "",
    category: "Food",
    date: todayDate,
  });

  const [formErrors, setFormErrors] = useState({
    name: "",
    amount: "",
  });

  useEffect(() => {
    if (!isOpen) return;

    if (expenseData) {
      setFormValues({
        name: expenseData.name,
        amount: expenseData.amount,
        category: expenseData.category,
        date: expenseData.date,
      });
    } else {
      setFormValues({ name: "", amount: "", category: "Food", date: todayDate });
    }

    setFormErrors({ name: "", amount: "" });
  }, [isOpen, expenseData, todayDate]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormValues((previousValues) => ({ ...previousValues, [name]: value }));
    setFormErrors((previousErrors) => ({ ...previousErrors, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {
      name: formValues.name.trim() ? "" : "Name is required",
      amount: Number(formValues.amount) > 0 ? "" : "Amount should be greater than 0",
    };

    setFormErrors(nextErrors);

    if (nextErrors.name || nextErrors.amount) return;

    onSubmit({
      name: formValues.name.trim(),
      amount: Number(formValues.amount),
      category: formValues.category,
      date: formValues.date,
    });
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-black/55 p-4 modal-overlay-animation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-xl bg-[var(--card)] p-5 text-[var(--text)] modal-panel-animation">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">{expenseData ? "Edit Expense" : "Add Expense"}</h2>
          <button onClick={onClose} className="rounded-lg px-2 py-1 text-[var(--muted)] hover:bg-[var(--soft)]">
            X
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={formValues.name}
              onChange={handleInputChange}
              className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 outline-none focus:border-[#6366f1]"
              placeholder="Enter expense name"
            />
            {formErrors.name ? <p className="mt-1 text-xs text-red-400">{formErrors.name}</p> : null}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Amount</label>
            <input
              type="number"
              name="amount"
              value={formValues.amount}
              onChange={handleInputChange}
              className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 outline-none focus:border-[#6366f1]"
              placeholder="Enter amount"
              min="0"
            />
            {formErrors.amount ? <p className="mt-1 text-xs text-red-400">{formErrors.amount}</p> : null}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Category</label>
            <select
              name="category"
              value={formValues.category}
              onChange={handleInputChange}
              className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 outline-none focus:border-[#6366f1]"
            >
              {categories.map((category) => (
                <option key={category} value={category} className="text-black">
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Date</label>
            <input
              type="date"
              name="date"
              value={formValues.date}
              onChange={handleInputChange}
              className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 outline-none focus:border-[#6366f1]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-semibold"
            >
              Cancel
            </button>
            <button type="submit" className="rounded-lg bg-[#6366f1] px-4 py-2 text-sm font-semibold text-white">
              {expenseData ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}