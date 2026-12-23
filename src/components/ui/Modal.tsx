"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
  /** Drawn behind the panel, e.g. confetti. */
  backdrop?: ReactNode;
}

export function Modal({ open, onClose, title, children, wide, backdrop }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    if (open) ref.current?.showModal();
    else ref.current?.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="room-dialog"
      aria-labelledby={id}
      // `close` also fires after we close it ourselves; only Escape needs reporting.
      onClose={() => open && onClose()}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {open && (
        <>
          {backdrop}
          <div className={`pop-in relative w-full rounded-[2rem] border-2 border-line bg-card p-6 shadow-lift sm:p-8 ${wide ? "max-w-2xl" : "max-w-md"}`}>
            <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 grid size-11 place-items-center rounded-full text-soft hover:bg-paper hover:text-ink">
              <X size={22} />
            </button>
            <h2 id={id} className="pr-10 text-2xl sm:text-3xl">{title}</h2>
            <div className="mt-4">{children}</div>
          </div>
        </>
      )}
    </dialog>
  );
}
