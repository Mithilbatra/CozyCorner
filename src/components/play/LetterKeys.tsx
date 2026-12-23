"use client";

import { useEffect } from "react";

export type Mark = "hit" | "near" | "miss";

const ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
const LOOKS: Record<Mark, string> = {
  hit: "bg-sage-deep text-cream",
  near: "bg-butter text-lid-ink",
  miss: "bg-lid-ink/15 text-lid-ink/50",
};
const cap = "font-display grid h-12 min-w-0 flex-1 place-items-center rounded-lg pt-0.5 text-lg font-bold transition-transform enabled:active:translate-y-0.5 sm:h-13 sm:text-xl";

/** An on-screen keyboard that listens to the real one too. */
export function LetterKeys({ marks, onLetter, onEnter, onDelete, once, disabled }: {
  marks: Record<string, Mark>;
  onLetter: (letter: string) => void;
  onEnter?: () => void;
  onDelete?: () => void;
  /** Each letter can only be used one time. */
  once?: boolean;
  disabled?: boolean;
}) {
  useEffect(() => {
    if (disabled) return;
    const press = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target instanceof HTMLInputElement || document.querySelector("dialog[open]")) return;
      const letter = e.key.toUpperCase();
      const action = e.key === "Enter" ? onEnter : e.key === "Backspace" ? onDelete : /^[A-Z]$/.test(letter) ? () => onLetter(letter) : undefined;
      if (!action) return;
      e.preventDefault(); // or Enter would also press whichever key was tapped last
      action();
    };
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  });

  return (
    <div role="group" aria-label="Letters" className="flex w-full max-w-lg flex-col gap-1.5">
      {ROWS.map((row, i) => (
        <div key={row} className={`flex gap-1 sm:gap-1.5 ${i === 1 ? "px-[4%]" : ""}`}>
          {i === 2 && onEnter && <button disabled={disabled} onClick={onEnter} className={`${cap} flex-[1.7] bg-berry text-sm text-cream sm:text-base`}>Enter</button>}
          {i === 2 && !onEnter && <span className="flex-[1.2]" />}
          {[...row].map((letter) => (
            <button key={letter} disabled={disabled || (once && letter in marks)} onClick={() => onLetter(letter)} aria-label={marks[letter] ? `${letter}, ${marks[letter]}` : letter}
              className={`${cap} ${marks[letter] ? LOOKS[marks[letter]] : "bg-lid-ink/8 text-lid-ink enabled:hover:bg-butter"}`}>{letter}</button>
          ))}
          {i === 2 && onDelete && <button disabled={disabled} onClick={onDelete} aria-label="Delete letter" className={`${cap} flex-[1.7] bg-lid-ink/8 text-lid-ink`}>⌫</button>}
          {i === 2 && !onDelete && <span className="flex-[1.2]" />}
        </div>
      ))}
    </div>
  );
}
