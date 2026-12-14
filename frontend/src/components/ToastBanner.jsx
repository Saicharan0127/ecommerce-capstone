import { useEffect } from "react";

export default function ToastBanner({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(onDismiss, 4500);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div
      className={`toast-banner ${toast.type === "error" ? "toast-error" : "toast-success"}`}
      role="status"
      aria-live="polite"
    >
      <span>{toast.message}</span>
      <button type="button" className="toast-close" onClick={onDismiss} aria-label="Dismiss notification">
        &times;
      </button>
    </div>
  );
}
