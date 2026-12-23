"use client";

import { motion } from "framer-motion";
import { GameTable } from "@/components/play/GameTable";
import { SQUARE_BOARD, useGame } from "@/components/play/table";
import { play } from "@/lib/sound";
import type { Seat } from "../types";
import { createTicTacToe, mark } from "./logic";

const centre = (at: number) => ({ x: (at % 3) * 100 + 50, y: Math.floor(at / 3) * 100 + 50 });

export function Mark({ seat, faint }: { seat: Seat; faint?: boolean }) {
  const strokes = seat === 0 ? ["M27 26C40 41 58 58 74 75", "M75 25C59 42 42 57 25 76"] : ["M52 22C30 21 21 37 22 52c1 17 15 27 31 25 16-1 26-14 25-29C77 32 66 21 49 23"];
  return (
    <svg viewBox="0 0 100 100" className="size-full" aria-hidden>
      {strokes.map((d, i) => (
        <motion.path key={d} d={d} fill="none" stroke={seat ? "var(--color-p2-deep)" : "var(--color-p1-deep)"} strokeWidth="12" strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: faint ? 0.3 : 1 }}
          transition={{ pathLength: { duration: seat ? 0.32 : 0.16, delay: i * 0.17 }, opacity: { duration: faint ? 0.3 : 0.01, delay: faint ? 0 : i * 0.17 } }} />
      ))}
    </svg>
  );
}

export default function TicTacToeGame() {
  const { state, move, undo, underway } = useGame(createTicTacToe, mark);
  const line = state.line && [centre(state.line[0]), centre(state.line[2])];
  return (
    <GameTable state={state} underway={underway} undo={undo} prompt={`draw ${state.turn ? "an O" : "an X"}`}>
      {/* A sheet of squared paper */}
      <div className={`${SQUARE_BOARD} relative aspect-square max-w-[560px] rounded-lg bg-cream bg-[linear-gradient(#b8d5e966_1px,transparent_1px),linear-gradient(90deg,#b8d5e966_1px,transparent_1px)] bg-[size:6.25%_6.25%] p-[4%]`}>
        <div className="relative size-full">
          <svg viewBox="0 0 300 300" className="absolute inset-0" aria-hidden>
            <path d="M101 6c-3 90 2 190-1 288M199 8c3 96-3 180 2 285M7 99c98 3 190-3 287 2M6 201c90-3 200 3 288-2" fill="none" stroke="#46332c" strokeWidth="7" strokeLinecap="round" opacity=".8" />
          </svg>
          <div className="relative grid size-full grid-cols-3 grid-rows-3">
            {state.cells.map((seat, at) => (
              <button key={at} disabled={seat !== null || !!state.outcome} onClick={() => move(at) && play("scribble")}
                aria-label={`Row ${Math.floor(at / 3) + 1}, column ${(at % 3) + 1}, ${seat === null ? "empty" : seat ? "O" : "X"}`}
                className="min-h-0 rounded-2xl p-[8%] enabled:hover:bg-butter/50">
                {seat !== null && <Mark seat={seat} faint={!!state.line && !state.line.includes(at)} />}
              </button>
            ))}
          </div>
          {line && (
            <svg viewBox="0 0 300 300" className="pointer-events-none absolute inset-0" aria-hidden>
              <motion.path d={`M${line[0].x} ${line[0].y}L${line[1].x} ${line[1].y}`} stroke="#c4933a" strokeWidth="9" strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.9 }} transition={{ delay: 0.4, duration: 0.45 }} />
            </svg>
          )}
        </div>
      </div>
    </GameTable>
  );
}
