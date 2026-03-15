import { createPortal } from "react-dom";
import { useEffect } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal = ({ open, onClose, children }: ModalProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (open) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const modalRoot = document.getElementById("modal-root") || document.body;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-[#1E1E1E]/40 backdrop-blur-[2px] transition-all"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-fit max-h-[95vh] overflow-y-auto overflow-x-hidden rounded-xl shadow-2xl">
        {children}

        <button
          onClick={onClose}
          className="absolute top-3.5 right-4 text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors w-8 h-8 flex items-center justify-center rounded-md hover:bg-[var(--color-primary)]/20"
          aria-label="Закрыть"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>,
    modalRoot,
  );
};

export default Modal;
