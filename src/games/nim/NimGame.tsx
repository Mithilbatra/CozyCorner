"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GameTable } from "@/components/play/GameTable";
import { useGame } from "@/components/play/table";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import { createNim, sticksLeft, takeSticks, type NimMove } from "./logic";

const NOTHING: NimMove = { row: -1, sticks: [] };

export default function NimGame() {
  const { state, move, undo, underway } = useGame(createNim, takeSticks);
  const [held, setHeld] = useState(NOTHING);
  const players = usePlayers();

  const toggle = (row: number, stick: number) => {
    const sticks = held.row === row ? held.sticks : [];
    setHeld({ row, sticks: sticks.includes(stick) ? sticks.filter((s) => s !== stick) : [...sticks, stick] });
    play("tap");
  };

  const count = held.sticks.length;
  return (
    <GameTable state={state} underway={underway} undo={() => { setHeld(NOTHING); undo(); }} prompt="pick sticks from one row">
      <div className="w-[min(calc(100vw-3rem),600px)] rounded-2xl bg-cream px-3 py-5 text-lid-ink sm:px-8">
        <p className="mb-3 text-center font-bold">
          Whoever takes the last stick {state.lastLoses ? "loses" : "wins"}. {sticksLeft(state)} left.
        </p>
        <div className="flex flex-col gap-1.5">
          {state.rows.map((sticks, row) => (
            <div key={row} role="group" aria-label={`Row ${row + 1}`} className="flex h-[clamp(64px,calc((var(--room)-9rem)/var(--rows)),104px)] justify-center border-b-2 border-dashed border-lid-ink/15 last:border-0" style={{ "--rows": state.rows.length } as React.CSSProperties}>
              {sticks.map((there, i) => {
                const picked = held.row === row && held.sticks.includes(i);
                return (
                  <motion.button key={i} disabled={!there || !!state.outcome} onClick={() => toggle(row, i)} aria-pressed={picked} aria-label={`Stick ${i + 1}${there ? "" : ", taken"}`}
                    className="flex h-full max-w-13 min-w-0 flex-1 justify-center disabled:pointer-events-none"
                    initial={false}
                    animate={{ y: there ? (picked ? -12 : 0) : -70, opacity: there ? 1 : 0, rotate: there ? ((i * 7 + row * 5) % 7) - 3 : 40 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}>
                    <svg viewBox="0 0 24 100" className={`h-full ${picked ? "drop-shadow-[0_0_5px_#c4933a]" : ""}`} aria-hidden>
                      <rect x="8" y="16" width="9" height="82" rx="2.5" fill="#e3bd93" /> <rect x="13.5" y="16" width="3.5" height="82" rx="1.5" fill="#c4996b" />
                      <ellipse cx="12.5" cy="14" rx="8" ry="12" fill={picked ? "#f0a045" : "#cf5f58"} /> <ellipse cx="10" cy="10" rx="2.5" ry="4" fill="#fff" opacity=".45" />
                    </svg>
                  </motion.button>
                );
              })}
            </div>
          ))}
        </div>
        <div className="mt-4 flex min-h-14 flex-col items-center justify-center">
          {!state.outcome && (
            <button className="key px-7 text-lg" disabled={count === 0} onClick={() => { if (move(held)) play("capture"); setHeld(NOTHING); }}>
              {count === 0 ? "Pick some sticks" : `Take ${count} ${count === 1 ? "stick" : "sticks"}`}
            </button>
          )}
          {state.last && !state.outcome && (
            <p className="mt-2 text-sm">{players[state.last.seat].name} just took {state.last.count}.</p>
          )}
        </div>
      </div>
    </GameTable>
  );
}
