const typeStyles = {
  added: "bg-emerald-600",
  deleted: "bg-red-600",
  updated: "bg-sky-600",
  cleared: "bg-amber-600",
};

export default function ToastNotification({ toast }) {
  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-40">
      <div className={`toast-slide-in rounded-lg px-4 py-3 text-sm font-medium text-white ${typeStyles[toast.type]}`}>
        {toast.message}
      </div>
    </div>
  );
}