export interface ToastItem {
  id: number;
  tone: 'level' | 'achieve' | 'card' | 'offer' | 'warn';
  title: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastStackProps {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}

/** Non-blocking auto-fading corner celebration toasts (Level Up, Achievement, New Card, Invite). */
export function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  if (toasts.length === 0) return null;
  return (
    <div className="toast-stack" aria-live="polite" aria-label="Notifications">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast--${toast.tone}`} role="status">
          <div className="toast__body">
            <strong className="toast__title">{toast.title}</strong>
            <span className="toast__text">{toast.body}</span>
          </div>
          <div className="toast__actions">
            {toast.actionLabel && toast.onAction && (
              <button
                type="button"
                className="toast__cta"
                onClick={() => {
                  toast.onAction?.();
                  onDismiss(toast.id);
                }}
              >
                {toast.actionLabel}
              </button>
            )}
            <button
              type="button"
              className="toast__close"
              aria-label="Dismiss notification"
              onClick={() => onDismiss(toast.id)}
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
