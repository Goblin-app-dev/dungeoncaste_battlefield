import { useLayoutEffect, useRef, type ReactNode } from 'react';

interface DialogProps {
  className: string;
  /** The id of its heading. */
  labelledBy: string;
  /** Escape, or a press outside it. */
  onClose: () => void;
  children: ReactNode;
}

/** The browser's own dialog: it holds the focus, and gives it back to whatever opened it. */
export function Dialog({ className, labelledBy, onClose, children }: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  // Closed while it is still on the page, or the browser could not give the focus back.
  useLayoutEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      className={`dialog ${className}`}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog__body">{children}</div>
    </dialog>
  );
}
