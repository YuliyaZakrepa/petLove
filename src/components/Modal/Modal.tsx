import {
  useCallback,
  useEffect,
  useRef,
  type MouseEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import Icon from "../Icon/Icon";
import css from "./Modal.module.css";

interface ModalProps {
  onClose?: () => void;
  children: ReactNode;
  className?: string;
  backdropClassName?: string;
  closeClassName?: string;
}

const FOCUSABLE =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Modal({
  onClose,
  children,
  className,
  backdropClassName,
  closeClassName,
}: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const handleClose = useCallback(() => {
    if (onClose) {
      onClose();
    } else {
      navigate(-1);
    }
  }, [onClose, navigate]);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.currentTarget === event.target) {
      handleClose();
    }
  };

  useEffect(() => {
    const previousElement = document.activeElement as HTMLElement | null;
    modalRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      previousElement?.focus();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
        return;
      }
      if (e.key !== "Tab") return;

      const focusable = Array.from(
        modalRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [],
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const index = focusable.indexOf(document.activeElement as HTMLElement);

      if (e.shiftKey && index <= 0) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && (index < 0 || index === focusable.length - 1)) {
        e.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleClose]);

  return createPortal(
    <div
      className={`${css.backdrop} ${backdropClassName ?? ""}`}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
    >
      <div ref={modalRef} className={`${css.modal} ${className ?? ""}`}>
        <button
          type="button"
          className={`${css.closeButton} ${closeClassName ?? ""}`}
          onClick={handleClose}
          aria-label="Close"
        >
          <Icon className={css.icon} size={32} name="icon-x" />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
